import { Injectable } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { User, UserDocument } from '../schema/user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class MongooseUserRepository implements UserRepository {
  constructor(
    @InjectModel(User.name)
    private readonly _userRepository: Model<UserDocument>,
  ) {}

  async createUser(user: User): Promise<User> {
    const doc = await this._userRepository.create(user);
    return doc;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this._userRepository.findOne({ email });

    if (user) {
      return user;
    }
    return null;
  }
}
