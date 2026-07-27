import { Body, Controller, Inject, Post, Res } from '@nestjs/common';
import { type ConfigType } from '@nestjs/config';
import { Response } from 'express';
import { plainToInstance } from 'class-transformer';
import { registerENV } from '../config/envConfig';
import { createUserRequestDTO } from './dto/createUser.dto';
import { LoginUserRequestDTO, LoginUserResponseDTO } from './dto/loginUser.dto';
import { UserService } from './user.service';
import { HTTPMessages } from '../constants/HTTPMessages';
import { USER_ROUTES } from '../constants/routes/userRoutes';
import { JwtService } from '../jwt/jwt.service';
import { UserDocument } from './schema/user.schema';

@Controller('user')
export class UserController {
  constructor(
    @Inject(registerENV.KEY) private _env: ConfigType<typeof registerENV>,
    private _userSerivce: UserService,
    private _jwtService: JwtService,
  ) {}

  @Post()
  async createUser(@Body() user: createUserRequestDTO) {
    await this._userSerivce.createUser(user);
    return {
      message: HTTPMessages.USER_CREATED_SUCCESSFULLY,
    };
  }

  @Post(USER_ROUTES.LOGIN)
  async login(
    @Body() loginDto: LoginUserRequestDTO,
    @Res({ passthrough: true }) res: Response,
  ) {
    const user: UserDocument = await this._userSerivce.validateUser(loginDto);
    const userId = user.id;

    const accessTokenResult = this._jwtService.createToken(
      { userId },
      'access',
    );
    const refreshTokenResult = this._jwtService.createToken(
      { userId },
      'refresh',
    );

    res.cookie('refreshToken', refreshTokenResult.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const userResponse = plainToInstance(
      LoginUserResponseDTO,
      user.toObject(),
      { excludeExtraneousValues: true },
    );

    return {
      message: HTTPMessages.USER_LOGIN_SUCCESSFULLY,
      accessToken: accessTokenResult.token,
      user: userResponse,
    };
  }
}
