import { sendTelegramMessage } from '@/lib/telegram/client';
import { parseTransactionCommand, ValidationError } from '@/lib/validators/transaction.validator';
import { userService } from './user.service';
import { transactionService } from './transaction.service';
import { portfolioService } from './portfolio.service';
import { formatCurrency, formatQuantity } from '@/utils/formatter';

export class TelegramBotService {
  async handleUpdate(telegramId: number, username: string | null, text: string): Promise<boolean> {
    const trimmedText = text.trim();

    // 1. Handle Commands
    if (trimmedText.startsWith('/')) {
      const parts = trimmedText.split(' ');
      const command = parts[0].toLowerCase();

      switch (command) {
        case '/start':
          return this.handleStart(telegramId, username);
        case '/help':
          return this.handleHelp(telegramId);
        case '/portfolio':
          return this.handlePortfolio(telegramId, username);
        case '/summary':
          return this.handleSummary(telegramId, username);
        case '/history':
          return this.handleHistory(telegramId, username);
        default:
          return sendTelegramMessage(
            telegramId,
            `❌ Command <b>${command}</b> tidak dikenali. Ketik /help untuk panduan penggunaan.`
          );
      }
    }

    // 2. Parse and Process Buy/Sell Command
    try {
      const parsed = parseTransactionCommand(trimmedText);

      // Auto register or get user
      const user = await userService.getOrCreateUser(telegramId, username);

      // Execute transaction using transactional database RPC
      const result = await transactionService.processTransaction(
        telegramId,
        username,
        parsed.asset,
        parsed.type,
        parsed.quantity,
        parsed.price
      );

      const typeEmoji = result.type === 'BUY' ? '📥 BUY (Beli)' : '📤 SELL (Jual)';
      const typeColor = result.type === 'BUY' ? '🟢' : '🔴';

      let message = `${typeColor} <b>Transaksi Berhasil Dicatat!</b>\n\n`;
      message += `<b>Aksi</b>: ${typeEmoji}\n`;
      message += `<b>Aset</b>: ${result.asset}\n`;
      message += `<b>Jumlah</b>: ${formatQuantity(result.quantity)} ${result.asset}\n`;
      message += `<b>Harga/Unit</b>: ${formatCurrency(result.price)}\n`;
      message += `<b>Total Nilai</b>: ${formatCurrency(result.totalValue)}\n\n`;
      message += `📊 <b>Status Portofolio Baru</b>:\n`;
      message += `• Saldo: <code>${formatQuantity(result.newQuantity)} ${result.asset}</code>\n`;
      message += `• Rata-rata Beli: <code>${formatCurrency(result.averagePrice)}</code>\n`;

      if (result.type === 'SELL' && result.realizedPL !== 0) {
        const plEmoji = result.realizedPL >= 0 ? '🟢 +' : '🔴';
        message += `• Realized P/L: <b>${plEmoji}${formatCurrency(result.realizedPL)}</b>\n`;
      }

      return sendTelegramMessage(telegramId, message);

    } catch (error) {
      if (error instanceof ValidationError) {
        return sendTelegramMessage(telegramId, `❌ <b>Format Salah</b>\n\n${error.message}`);
      }

      console.error('Error handling transaction message:', error);
      return sendTelegramMessage(
        telegramId,
        `❌ <b>Error memproses transaksi</b>:\n${error instanceof Error ? error.message : 'Terjadi kesalahan sistem internal.'}`
      );
    }
  }

  private async handleStart(telegramId: number, username: string | null): Promise<boolean> {
    // Register user automatically on start
    await userService.getOrCreateUser(telegramId, username);

    const welcome =
      `👋 <b>Selamat datang di AlphaVault AI!</b>\n\n` +
      `Asisten kecerdasan portofolio kripto bertenaga AI untuk mempermudah pencatatan transaksi Anda dan melacak performa portofolio secara otomatis.\n\n` +
      `📌 <b>Fitur Utama:</b>\n` +
      `• Catat pembelian: Ketik <code>BUY [ASET] [QTY] [HARGA]</code>\n` +
      `• Catat penjualan: Ketik <code>SELL [ASET] [QTY] [HARGA]</code>\n` +
      `• Cek saldo aset: Ketik /portfolio\n` +
      `• Laporan ringkas modal & P/L: Ketik /summary\n` +
      `• Riwayat transaksi: Ketik /history\n\n` +
      `💡 <i>Ketik /help kapan saja untuk melihat panduan lengkap dengan contoh.</i>`;

    return sendTelegramMessage(telegramId, welcome);
  }

  private async handleHelp(telegramId: number): Promise<boolean> {
    const helpText =
      `📖 <b>Panduan Penggunaan AlphaVault AI</b>\n\n` +
      `Asisten ini menggunakan parsing command berbasis teks untuk mencatat transaksi dengan cepat. Pastikan format penulisan Anda benar.\n\n` +
      `📥 <b>Mencatat Pembelian (BUY):</b>\n` +
      `Format: <code>BUY [NAMA_ASET] [JUMLAH] [HARGA_SATUAN]</code>\n` +
      `Contoh: <code>BUY BTC 0.015 105000000</code>\n` +
      `<i>Artinya: Membeli 0.015 BTC di harga Rp 105.000.000 per BTC (Total: Rp 1.575.000)</i>\n\n` +
      `📤 <b>Mencatat Penjualan (SELL):</b>\n` +
      `Format: <code>SELL [NAMA_ASET] [JUMLAH] [HARGA_SATUAN]</code>\n` +
      `Contoh: <code>SELL BTC 0.005 110000000</code>\n` +
      `<i>Artinya: Menjual 0.005 BTC di harga Rp 110.000.000 per BTC (Total: Rp 550.000)</i>\n\n` +
      `⚙️ <b>Daftar Perintah (Commands):</b>\n` +
      `• /portfolio - Menampilkan daftar saldo crypto, harga rata-rata beli, dan total nilai modal Anda.\n` +
      `• /summary - Menampilkan total modal bersih terinvestasi di seluruh aset.\n` +
      `• /history - Menampilkan daftar 20 transaksi terbaru Anda.\n` +
      `• /help - Menampilkan panduan bantuan ini.`;

    return sendTelegramMessage(telegramId, helpText);
  }

  private async handlePortfolio(telegramId: number, username: string | null): Promise<boolean> {
    try {
      const user = await userService.getUserByTelegramId(telegramId);
      if (!user) {
        return sendTelegramMessage(telegramId, `⚠️ Akun Anda belum terdaftar. Silakan ketik /start terlebih dahulu.`);
      }

      const portfolios = await portfolioService.getUserPortfolios(user.id);

      if (portfolios.length === 0) {
        return sendTelegramMessage(telegramId, `💼 <b>Portofolio Anda Kosong</b>\n\nSilakan catat transaksi pertama Anda dengan format:\n<code>BUY BTC 0.01 105000000</code>`);
      }

      let response = `💼 <b>Portofolio Crypto Anda</b>\n\n`;
      let totalPortfolioValue = 0;

      portfolios.forEach(p => {
        const qty = Number(p.quantity);
        const avgPrice = Number(p.average_price);
        const investedValue = qty * avgPrice;
        totalPortfolioValue += investedValue;

        response += `🪙 <b>${p.asset}</b>\n`;
        response += `• Saldo: <code>${formatQuantity(qty)} ${p.asset}</code>\n`;
        response += `• Rata-rata Beli: <code>${formatCurrency(avgPrice)}</code>\n`;
        response += `• Nilai Modal: <code>${formatCurrency(investedValue)}</code>\n\n`;
      });

      response += `💰 <b>Total Estimasi Modal Portofolio:</b>\n`;
      response += `👉 <b>${formatCurrency(totalPortfolioValue)}</b>\n\n`;
      response += `ℹ️ <i>Valuasi berdasarkan harga rata-rata beli. Integrasi harga pasar real-time akan tersedia di Fase 2.</i>`;

      return sendTelegramMessage(telegramId, response);
    } catch (error) {
      console.error('Error handling portfolio command:', error);
      return sendTelegramMessage(telegramId, `❌ Gagal mengambil data portofolio. Silakan coba beberapa saat lagi.`);
    }
  }

  private async handleSummary(telegramId: number, username: string | null): Promise<boolean> {
    try {
      const user = await userService.getUserByTelegramId(telegramId);
      if (!user) {
        return sendTelegramMessage(telegramId, `⚠️ Akun Anda belum terdaftar. Silakan ketik /start terlebih dahulu.`);
      }

      const summary = await portfolioService.getPortfolioSummary(user.id);

      if (summary.portfolios.length === 0) {
        return sendTelegramMessage(telegramId, `📊 <b>Ringkasan Portofolio</b>\n\nBelum ada modal terinvestasi.`);
      }

      let response = `📊 <b>Ringkasan Portofolio Anda</b>\n\n`;
      response += `• Jumlah Aset Aktif: <b>${summary.portfolios.length}</b>\n`;
      response += `• Total Modal Terinvestasi: <b>${formatCurrency(summary.totalInvested)}</b>\n\n`;

      response += `<b>Pembagian Alokasi Aset:</b>\n`;
      summary.portfolios.forEach(p => {
        const percentage = summary.totalInvested > 0 ? (p.totalInvested / summary.totalInvested) * 100 : 0;
        response += `• ${p.asset}: ${formatCurrency(p.totalInvested)} (<b>${percentage.toFixed(1)}%</b>)\n`;
      });

      return sendTelegramMessage(telegramId, response);
    } catch (error) {
      console.error('Error handling summary command:', error);
      return sendTelegramMessage(telegramId, `❌ Gagal memproses ringkasan portofolio.`);
    }
  }

  private async handleHistory(telegramId: number, username: string | null): Promise<boolean> {
    try {
      const user = await userService.getUserByTelegramId(telegramId);
      if (!user) {
        return sendTelegramMessage(telegramId, `⚠️ Akun Anda belum terdaftar. Silakan ketik /start terlebih dahulu.`);
      }

      const history = await portfolioService.getRecentTransactions(user.id, 20);

      if (history.length === 0) {
        return sendTelegramMessage(telegramId, `🕒 <b>Riwayat Transaksi</b>\n\nBelum ada transaksi tercatat.`);
      }

      let response = `🕒 <b>20 Transaksi Terakhir Anda</b>\n\n`;

      history.forEach((tx, idx) => {
        const date = new Date(tx.created_at).toLocaleDateString('id-ID', {
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit'
        });
        const typeSign = tx.type === 'BUY' ? '🟢 BUY' : '🔴 SELL';

        response += `${idx + 1}. <b>${typeSign} ${tx.asset}</b>\n`;
        response += `   Qty: ${formatQuantity(Number(tx.quantity))} | Harga: ${formatCurrency(Number(tx.price))}\n`;
        response += `   Total: ${formatCurrency(Number(tx.total_value))} | <i>${date}</i>\n\n`;
      });

      return sendTelegramMessage(telegramId, response);
    } catch (error) {
      console.error('Error handling history command:', error);
      return sendTelegramMessage(telegramId, `❌ Gagal mengambil riwayat transaksi.`);
    }
  }
}
export const telegramBotService = new TelegramBotService();
