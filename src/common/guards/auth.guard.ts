import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { JwtService } from '../../jwt/jwt.service';
import { ERROR_MESSAGES } from '../../constants/ErrorMessages';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly _jwtService: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException(ERROR_MESSAGES.MISSING_ACCESS_TOKEN);
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      throw new UnauthorizedException(ERROR_MESSAGES.MISSING_ACCESS_TOKEN);
    }

    try {
      const payload = this._jwtService.verifyToken(token, 'access');
      request.user = payload;
      return true;
    } catch {
      throw new UnauthorizedException(
        ERROR_MESSAGES.INVALID_OR_EXPIRED_ACCESS_TOKEN,
      );
    }
  }
}
