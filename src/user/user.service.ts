import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UserRepository } from './repository/user.repository';
import { User, UserDocument } from './schema/user.schema';
import { HashServiceService } from '../hash-service/hash-service.service';
import { ERROR_MESSAGES } from '../constants/ErrorMessages';
import { LoginUserRequestDTO } from './dto/loginUser.dto';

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

  async validateUser(loginDto: LoginUserRequestDTO): Promise<UserDocument> {
    const user = await this._userRepository.findByEmail(loginDto.email);
    if (!user) {
      throw new UnauthorizedException(ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    const isPasswordValid = await this._hashService.comparePassword(
      loginDto.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException(ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    return user as UserDocument;
  }
}
