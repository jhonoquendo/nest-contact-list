import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './database/prisma.service';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { ContactModule } from './modules/contact/contact.module';
import { ContactController } from './modules/contact/contact.controller';

@Module({
  imports: [AuthModule, UserModule, ContactModule],
  controllers: [AppController],
  providers: [AppService,PrismaService],
})
export class AppModule {}
