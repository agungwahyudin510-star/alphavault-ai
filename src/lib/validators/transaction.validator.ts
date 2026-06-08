import { TransactionType } from '@/types/portfolio';

export interface ParsedTransaction {
  type: TransactionType;
  asset: string;
  quantity: number;
  price: number;
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

// Regex to capture: BUY/SELL [ASSET] [QUANTITY] [PRICE]
// Supports spaces, decimal quantity, decimal price.
const TX_REGEX = /^(BUY|SELL)\s+([A-Z0-9]+)\s+([0-9]+(?:\.[0-9]+)?)\s+([0-9]+(?:\.[0-9]+)?)$/i;

export function parseTransactionCommand(text: string): ParsedTransaction {
  const trimmed = text.trim();
  const match = trimmed.match(TX_REGEX);

  if (!match) {
    throw new ValidationError(
      'Format command transaksi tidak valid. Gunakan format:\n' +
      '<code>[BUY/SELL] [ASET] [JUMLAH] [HARGA]</code>\n\n' +
      'Contoh:\n' +
      '<code>BUY BTC 0.01 105000000</code>\n' +
      '<code>SELL ETH 0.5 56000000</code>'
    );
  }

  const type = match[1].toUpperCase() as TransactionType;
  const asset = match[2].toUpperCase();
  const quantity = parseFloat(match[3]);
  const price = parseFloat(match[4]);

  if (isNaN(quantity) || quantity <= 0) {
    throw new ValidationError('Jumlah (quantity) harus berupa angka positif lebih besar dari 0.');
  }

  if (isNaN(price) || price <= 0) {
    throw new ValidationError('Harga (price) harus berupa angka positif lebih besar dari 0.');
  }

  return {
    type,
    asset,
    quantity,
    price,
  };
}
