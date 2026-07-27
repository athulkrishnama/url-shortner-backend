import { Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import * as jwt from 'jsonwebtoken';
import { JwtPayload, TokenResult } from '../types/jwt.types';
import { registerENV } from '../config/envConfig';

@Injectable()
export class JwtService {
  constructor(
    @Inject(registerENV.KEY)
    private readonly env: ConfigType<typeof registerENV>,
  ) {}

  createToken(payload: JwtPayload, type: 'access' | 'refresh'): TokenResult {
    const secret =
      type === 'access'
        ? this.env.ACCESS_TOKEN_SECRET
        : this.env.REFRESH_TOKEN_SECRET;

    const expiresIn =
      type === 'access'
        ? this.env.ACCESS_TOKEN_EXPIRES_IN
        : this.env.REFRESH_TOKEN_EXPIRES_IN;

    const token = jwt.sign(payload, secret, {
      expiresIn: expiresIn as unknown as jwt.SignOptions['expiresIn'],
    });
    return { token, expiresIn };
  }

  verifyToken(token: string, type: 'access' | 'refresh'): JwtPayload {
    const secret =
      type === 'access'
        ? this.env.ACCESS_TOKEN_SECRET
        : this.env.REFRESH_TOKEN_SECRET;

    return jwt.verify(token, secret) as JwtPayload;
  }
}
