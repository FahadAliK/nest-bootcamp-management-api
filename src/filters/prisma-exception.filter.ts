import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { PrismaClientKnownRequestError } from 'generated/prisma/internal/prismaNamespace';

@Catch(PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter<PrismaClientKnownRequestError> {
  private readonly logger = new Logger(PrismaExceptionFilter.name);
  catch(exception: PrismaClientKnownRequestError, host: ArgumentsHost) {
    this.logger.error('Prisma Error:', exception);
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal Server Error';

    const rawId = request.params?.id;
    const resourceId = Array.isArray(rawId) ? rawId[0] : rawId;

    switch (exception.code) {
      case 'P2023':
        status = HttpStatus.BAD_REQUEST;
        message = `Invalid ID format ${resourceId}`;
        break;

      case 'P2025':
        status = HttpStatus.NOT_FOUND;
        message = `Resource not found with ID ${resourceId}`;
        break;

      case 'P2010':
        status = HttpStatus.INTERNAL_SERVER_ERROR;
        message = 'Database connection failed';
        break;
    }

    response.status(status).json({
      success: false,
      statusCode: status,
      message,
    });
  }
}
