import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ERROR_MESSAGES } from '../../constants/ErrorMessages';

@Catch()
export class HTTPExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const statusCode =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let message = ERROR_MESSAGES.INTERNAL_SERVER_ERROR;
    let errorDetails: unknown = null;

    if (exception instanceof HttpException) {
      const resResponse = exception.getResponse();

      if (typeof resResponse === 'string') {
        message = resResponse;
      } else if (typeof resResponse === 'object' && resResponse !== null) {
        const record = resResponse as Record<string, unknown>;
        const targetMessage = record.message; // Extract to a standalone variable

        if (typeof targetMessage === 'string') {
          message = targetMessage;
        } else if (Array.isArray(targetMessage)) {
          const firstItem: unknown = targetMessage[0];
          message =
            typeof firstItem === 'string' ? firstItem : exception.message;
        } else {
          message = exception.message;
        }

        errorDetails = record.error || null;
      }
    } else if (exception instanceof Error) {
      message = exception.message;
    }

    response.status(statusCode).json({
      success: false,
      statusCode,
      message,
      data: errorDetails,
    });
  }
}
