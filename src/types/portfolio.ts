export type TransactionType = 'BUY' | 'SELL';

export interface TransactionInput {
  userId: string;
  asset: string;
  type: TransactionType;
  quantity: number;
  price: number;
}

export interface PortfolioInput {
  userId: string;
  asset: string;
  quantity: number;
  averagePrice: number;
}

export interface TransactionResult {
  success: boolean;
  asset: string;
  type: TransactionType;
  quantity: number;
  price: number;
  totalValue: number;
  averagePrice: number;
  realizedPL: number;
  newQuantity: number;
}

export interface PortfolioSummary {
  totalInvested: number;
  portfolios: {
    asset: string;
    quantity: number;
    averagePrice: number;
    totalInvested: number;
  }[];
}
