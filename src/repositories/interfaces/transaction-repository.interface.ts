import { TransactionRow } from '@/types/database.types';
import { TransactionInput } from '@/types/portfolio';
import { SupabaseClient } from '@supabase/supabase-js';

export interface TransactionRepository {
  create(tx: TransactionInput, client?: SupabaseClient): Promise<TransactionRow>;
  findRecentByUserId(userId: string, limit?: number): Promise<TransactionRow[]>;
}
