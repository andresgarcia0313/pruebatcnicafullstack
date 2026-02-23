import bcrypt from 'bcryptjs';
import { IHashService } from '../../domain/services/hash.service';

const SALT_ROUNDS = 10;

export class BcryptHashService implements IHashService {
  async hash(value: string): Promise<string> {
    return bcrypt.hash(value, SALT_ROUNDS);
  }

  async compare(value: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(value, hashed);
  }
}
