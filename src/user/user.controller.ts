import { Body, Controller, Inject, Post } from '@nestjs/common';
import { type ConfigType } from '@nestjs/config';
import { registerENV } from '../config/envConfig';
import { createUserRequestDTO } from './dto/createUser.dto';
import { UserService } from './user.service';
import { HTTPMessages } from '../constants/HTTPMessages';

@Controller('user')
export class UserController {
  constructor(
    @Inject(registerENV.KEY) private _env: ConfigType<typeof registerENV>,
    private _userSerivce: UserService,
  ) {}

  @Post()
  async createUser(@Body() user: createUserRequestDTO) {
    await this._userSerivce.createUser(user);
    return {
      message: HTTPMessages.USER_CREATED_SUCCESSFULLY,
    };
  }
}
