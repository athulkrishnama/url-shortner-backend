import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { HTTPResponse } from '../../types/HTTPResponse';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Response } from 'express';

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<
  T,
  HTTPResponse<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<HTTPResponse<T>> {
    const ctx = context.switchToHttp();
    const response = ctx.getResponse<Response>();

    return next.handle().pipe(
      map((data) => {
        let message = 'Operation Successful';
        let responseData: T = data as T;

        if (data && typeof data === 'object' && !Array.isArray(data)) {
          const obj = data as Record<string, unknown>;

          if (typeof obj.message === 'string') {
            message = obj.message;
          }

          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { message: _, ...rest } = obj;
          responseData = rest as T;
        }
        return {
          success: true,
          statusCode: response.statusCode,
          message,
          data: responseData,
        };
      }),
    );
  }
}
