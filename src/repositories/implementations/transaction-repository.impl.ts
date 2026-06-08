import { supabase } from '@/lib/supabase/client';
import { TransactionRow } from '@/types/database.types';
import { TransactionInput } from '@/types/portfolio';
import { TransactionRepository } from '../interfaces/transaction-repository.interface';

export class TransactionRepositoryImpl implements TransactionRepository {
  async create(tx: TransactionInput): Promise<TransactionRow> {
    const totalValue = tx.quantity * tx.price;
    const { data, error } = await supabase
      .from('transactions')
      .insert({
        user_id: tx.userId,
        asset: tx.asset,
        type: tx.type,
        quantity: tx.quantity,
        price: tx.price,
        total_value: totalValue,
      })
      .select('*')
      .single();

    if (error) {
      throw new Error(`Error inserting transaction: ${error.message}`);
    }

    return data;
  }

  async findRecentByUserId(userId: string, limit: number = 20): Promise<TransactionRow[]> {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      throw new Error(`Error retrieving transaction history: ${error.message}`);
    }

    return data;
  }
}
export const transactionRepository = new TransactionRepositoryImpl();
