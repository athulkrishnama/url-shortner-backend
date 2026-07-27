import { Injectable } from '@nestjs/common';
import { hash, compare } from 'bcrypt';

@Injectable()
export class HashServiceService {
  async hashPassword(password: string): Promise<string> {
    return hash(password, 10);
  }

  async comparePassword(password: string, hash: string): Promise<boolean> {
    try {
      const result = await compare(password, hash);
      if (result) return true;
      return false;
    } catch {
      return false;
    }
  }
}
