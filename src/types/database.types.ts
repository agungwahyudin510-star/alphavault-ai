export interface UserRow {
  id: string;
  telegram_id: number;
  username: string | null;
  created_at: string;
}

export interface TransactionRow {
  id: string;
  user_id: string;
  asset: string;
  type: 'BUY' | 'SELL';
  quantity: number;
  price: number;
  total_value: number;
  created_at: string;
}

export interface PortfolioRow {
  id: string;
  user_id: string;
  asset: string;
  quantity: number;
  average_price: number;
  updated_at: string;
}
