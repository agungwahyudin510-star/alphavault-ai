import { portfolioRepository } from '@/repositories/implementations/portfolio-repository.impl';
import { transactionRepository } from '@/repositories/implementations/transaction-repository.impl';
import { PortfolioRow, TransactionRow } from '@/types/database.types';

export class PortfolioService {
  async getUserPortfolios(userId: string): Promise<PortfolioRow[]> {
    return portfolioRepository.findByUserId(userId);
  }

  async getRecentTransactions(userId: string, limit: number = 20): Promise<TransactionRow[]> {
    return transactionRepository.findRecentByUserId(userId, limit);
  }

  async getPortfolioSummary(userId: string) {
    const portfolios = await portfolioRepository.findByUserId(userId);
    
    let totalInvested = 0;
    const items = portfolios.map(p => {
      const quantity = Number(p.quantity);
      const averagePrice = Number(p.average_price);
      const investedValue = quantity * averagePrice;
      totalInvested += investedValue;

      return {
        asset: p.asset,
        quantity,
        averagePrice,
        totalInvested: investedValue,
      };
    });

    return {
      totalInvested,
      portfolios: items,
    };
  }
}
export const portfolioService = new PortfolioService();
