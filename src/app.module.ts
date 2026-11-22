import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { createObserveModule } from '@nestjs/observe';

import { TaskController } from './tasks/task.controller.js';
import { TaskService } from './tasks/task.service.js';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

import { PrismaModule } from './prisma/prisma.module.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';

export const { ObserveModule, ObserveInstrument } =
  createObserveModule();

@Module({
  imports: [
    // Environment variables
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Prisma database connection
    PrismaModule,

    // Observability
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'nest-crud',
    }),

    UsersModule,

    AuthModule,
  ],

  controllers: [
    AppController,
    TaskController,
  ],

  providers: [
    AppService,
    TaskService,
  ],
})
export class AppModule {}