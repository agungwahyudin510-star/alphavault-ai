import { PortfolioRow } from '@/types/database.types';
import { PortfolioInput } from '@/types/portfolio';
import { SupabaseClient } from '@supabase/supabase-js';

export interface PortfolioRepository {
  getPortfolio(userId: string, asset: string): Promise<PortfolioRow | null>;
  getPortfolioForUpdate(userId: string, asset: string, client?: SupabaseClient): Promise<PortfolioRow | null>;
  upsert(portfolio: PortfolioInput, client?: SupabaseClient): Promise<PortfolioRow>;
  findByUserId(userId: string): Promise<PortfolioRow[]>;
}
