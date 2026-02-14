import { Global, Injectable } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma/client';

@Global()
@Injectable()
export class PrismaService {
  public prisma: PrismaClient;
  constructor() {
    this.prisma = new PrismaClient();
  }
}
