import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  async onModuleInit() {
    try {
      await this.$connect();
      //console.log('Connected database');
    } catch (error) {
      if (error instanceof Error)
        console.log('Error connect to database', error.message);
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
