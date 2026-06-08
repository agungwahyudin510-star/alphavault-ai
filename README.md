# AlphaVault AI

**AlphaVault AI** adalah sebuah *AI-powered Crypto Portfolio Intelligence Platform* yang terintegrasi dengan Telegram Bot. Aplikasi ini dirancang untuk mempermudah pencatatan transaksi crypto, melacak kinerja portofolio secara real-time, dan menganalisis profit & loss aset Anda.

## 🚀 Fitur Utama

- **Portfolio Tracking**: Pantau total valuasi investasi Anda dalam USD/IDR, alokasi koin secara visual, dan pergerakan aset portofolio.
- **Transaction Recording**: Catat transaksi Buy/Sell crypto secara instan menggunakan perintah chatting Telegram yang ringkas.
- **Profit Analysis**: Perhitungan otomatis harga rata-rata beli (DCA), unrealized P/L, realized P/L, serta analisis performa portofolio.
- **AI Portfolio Intelligence**: Rekomendasi pengelolaan portofolio pintar berdasarkan rasio dan volatilitas pasar.

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4 & Vanilla CSS
- **Database**: Supabase PostgreSQL
- **Bot Platform**: Telegram Bot API

## 📋 Panduan Instalasi & Penggunaan

### 1. Prasyarat & Variabel Lingkungan
Salin file `.env.example` menjadi `.env.local` dan lengkapi konfigurasi berikut:
```bash
cp .env.example .env.local
```
Isi variabel dengan detail koneksi Supabase Anda dan Token Telegram Bot Anda.

### 2. Menjalankan Server Lokal
Instal dependensi dan jalankan development server:
```bash
npm install
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser untuk melihat landing page interaktif.

### 3. Daftar Perintah Bot Telegram
Kirimkan perintah berikut di obrolan bot Telegram Anda:
- `/start` - Memulai interaksi dengan AlphaVault AI.
- `BUY [ASET] [QTY] [HARGA]` - Mencatat pembelian aset. Contoh: `BUY BTC 0.05 67200`
- `SELL [ASET] [QTY] [HARGA]` - Mencatat penjualan aset. Contoh: `SELL ETH 0.5 3500`
- `/portfolio` - Menampilkan status kepemilikan aset saat ini.
- `/summary` - Menampilkan ringkasan modal terinvestasi dan alokasinya.
- `/history` - Menampilkan riwayat transaksi terbaru.
- `/help` - Menampilkan panduan bantuan lengkap.
