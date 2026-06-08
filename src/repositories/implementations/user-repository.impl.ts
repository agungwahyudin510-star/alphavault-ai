import { supabase } from '@/lib/supabase/client';
import { UserRow } from '@/types/database.types';
import { UserRepository } from '../interfaces/user-repository.interface';

export class UserRepositoryImpl implements UserRepository {
  async findByTelegramId(telegramId: number): Promise<UserRow | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('telegram_id', telegramId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null; // No user found
      }
      throw new Error(`Error finding user by telegram ID: ${error.message}`);
    }

    return data;
  }

  async create(telegramId: number, username: string | null): Promise<UserRow> {
    const { data, error } = await supabase
      .from('users')
      .insert({ telegram_id: telegramId, username })
      .select('*')
      .single();

    if (error) {
      throw new Error(`Error creating user: ${error.message}`);
    }

    return data;
  }

  async findOrCreate(telegramId: number, username: string | null): Promise<UserRow> {
    const existing = await this.findByTelegramId(telegramId);
    if (existing) {
      // Option to update username if it changed
      if (username && existing.username !== username) {
        const { data, error } = await supabase
          .from('users')
          .update({ username })
          .eq('telegram_id', telegramId)
          .select('*')
          .single();
        if (!error && data) return data;
      }
      return existing;
    }
    return this.create(telegramId, username);
  }
}
export const userRepository = new UserRepositoryImpl();
