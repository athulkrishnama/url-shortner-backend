import { Injectable } from '@nestjs/common';
import { UserRepository } from '../user.repository';
import { User, UserDocument } from '../../schema/user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MongooseBaseRepository } from '../../../common/repository/mongoose-base.repository';

@Injectable()
export class MongooseUserRepository
  extends MongooseBaseRepository<UserDocument>
  implements UserRepository
{
  constructor(
    @InjectModel(User.name)
    private readonly _userModel: Model<UserDocument>,
  ) {
    super(_userModel);
  }

  async createUser(user: User): Promise<UserDocument> {
    return this.create(user);
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.findOne({ email });
  }
}
