import { User } from '../../../domain/entities/user.entity';
import { IUserRepository } from '../../../domain/repositories/user.repository';
import { UserModel } from '../models/user.model';

export class MongoUserRepository implements IUserRepository {
  async findByEmail(email: string): Promise<User | null> {
    const doc = await UserModel.findOne({ email: email.toLowerCase() });
    if (!doc) return null;

    return {
      id: doc._id.toString(),
      email: doc.email,
      password: doc.password,
      nombre: doc.nombre,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    };
  }

  async create(
    user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<User> {
    const doc = await UserModel.create(user);

    return {
      id: doc._id.toString(),
      email: doc.email,
      password: doc.password,
      nombre: doc.nombre,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    };
  }
}
