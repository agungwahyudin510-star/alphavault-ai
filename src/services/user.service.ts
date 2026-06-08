import { userRepository } from '@/repositories/implementations/user-repository.impl';
import { UserRow } from '@/types/database.types';

export class UserService {
  async getOrCreateUser(telegramId: number, username: string | null): Promise<UserRow> {
    return userRepository.findOrCreate(telegramId, username);
  }

  async getUserByTelegramId(telegramId: number): Promise<UserRow | null> {
    return userRepository.findByTelegramId(telegramId);
  }
}
export const userService = new UserService();
