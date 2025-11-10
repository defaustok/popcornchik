import { INestApplication, Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
  }

  async enableShutdownHooks(app: INestApplication) {
    // Prisma 5+ library engine does not expose $on('beforeExit')
    // Use Node's process hook to gracefully close the Nest app
    process.on('beforeExit', async () => {
      await app.close();
    });
  }
}
