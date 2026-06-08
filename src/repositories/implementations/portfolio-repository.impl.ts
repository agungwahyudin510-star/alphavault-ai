import { supabase } from '@/lib/supabase/client';
import { PortfolioRow } from '@/types/database.types';
import { PortfolioInput } from '@/types/portfolio';
import { PortfolioRepository } from '../interfaces/portfolio-repository.interface';

export class PortfolioRepositoryImpl implements PortfolioRepository {
  async getPortfolio(userId: string, asset: string): Promise<PortfolioRow | null> {
    const { data, error } = await supabase
      .from('portfolios')
      .select('*')
      .eq('user_id', userId)
      .eq('asset', asset)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw new Error(`Error getting portfolio: ${error.message}`);
    }

    return data;
  }

  // Under normal conditions, process_transaction_wac RPC handles locking.
  // This client-side helper is provided for completeness or separate updates.
  async getPortfolioForUpdate(userId: string, asset: string): Promise<PortfolioRow | null> {
    return this.getPortfolio(userId, asset);
  }

  async upsert(portfolio: PortfolioInput): Promise<PortfolioRow> {
    const { data, error } = await supabase
      .from('portfolios')
      .upsert({
        user_id: portfolio.userId,
        asset: portfolio.asset,
        quantity: portfolio.quantity,
        average_price: portfolio.averagePrice,
      }, { onConflict: 'user_id, asset' })
      .select('*')
      .single();

    if (error) {
      throw new Error(`Error upserting portfolio: ${error.message}`);
    }

    return data;
  }

  async findByUserId(userId: string): Promise<PortfolioRow[]> {
    const { data, error } = await supabase
      .from('portfolios')
      .select('*')
      .eq('user_id', userId)
      .gt('quantity', 0) // Only fetch positive quantities
      .order('asset', { ascending: true });

    if (error) {
      throw new Error(`Error retrieving user portfolios: ${error.message}`);
    }

    return data;
  }
}
export const portfolioRepository = new PortfolioRepositoryImpl();
