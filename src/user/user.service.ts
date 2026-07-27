import { ConflictException, Injectable } from '@nestjs/common';
import { UserRepository } from './repository/user.repository';
import { User } from './schema/user.schema';
import { HashServiceService } from '../hash-service/hash-service.service';
import { ERROR_MESSAGES } from '../constants/ErrorMessages';

@Injectable()
export class UserService {
  constructor(
    private readonly _userRepository: UserRepository,
    private readonly _hashService: HashServiceService,
  ) {}

  async createUser(user: User) {
    const existingUser = await this._userRepository.findByEmail(user.email);

    if (existingUser) {
      throw new ConflictException(ERROR_MESSAGES.EXISTING_EMAIL);
    }
    user.password = await this._hashService.hashPassword(user.password);
    await this._userRepository.createUser(user);
  }
}
