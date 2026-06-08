import { UserRow } from '@/types/database.types';

export interface UserRepository {
  findByTelegramId(telegramId: number): Promise<UserRow | null>;
  create(telegramId: number, username: string | null): Promise<UserRow>;
  findOrCreate(telegramId: number, username: string | null): Promise<UserRow>;
}
