import { supabase } from '@/lib/supabase/client';
import { TransactionResult, TransactionType } from '@/types/portfolio';

export class TransactionService {
  async processTransaction(
    telegramId: number,
    username: string | null,
    asset: string,
    type: TransactionType,
    quantity: number,
    price: number
  ): Promise<TransactionResult> {
    const { data, error } = await supabase.rpc('process_transaction_wac', {
      p_telegram_id: telegramId,
      p_username: username || null,
      p_asset: asset,
      p_type: type,
      p_quantity: quantity,
      p_price: price,
    });

    if (error) {
      throw new Error(`Database transaction error: ${error.message}`);
    }

    const result = data && data[0];

    if (!result) {
      throw new Error('Tidak ada respon dari sistem pemroses transaksi.');
    }

    if (!result.success) {
      throw new Error(result.error_message || 'Gagal memproses transaksi.');
    }

    return {
      success: true,
      asset,
      type,
      quantity,
      price,
      totalValue: Number(result.total_value),
      averagePrice: Number(result.new_average_price),
      realizedPL: Number(result.realized_pl),
      newQuantity: Number(result.new_quantity),
    };
  }
}
export const transactionService = new TransactionService();
