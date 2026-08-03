import { User, UserDocument } from '../schema/user.schema';
import { BaseRepository } from '../../common/repository/base.repository';

export abstract class UserRepository extends BaseRepository<UserDocument> {
  abstract createUser(user: User): Promise<UserDocument>;
  abstract findByEmail(email: string): Promise<UserDocument | null>;
}
