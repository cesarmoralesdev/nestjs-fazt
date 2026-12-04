import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { UsersController } from './users.controller';
import { LoggerMiddleware } from './logger/logger.middleware';
import { AuthMiddleware } from './auth/auth.middleware';
import { UsersService } from './users.service';
import { Prisma } from '@prisma/client/extension';
import { PrismaService } from '../prisma.service';

@Module({
  providers: [UsersService, PrismaService],
  controllers: [UsersController]
})
export class UsersModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // // Aplica a todo el modulo
    // consumer.apply(LoggerMiddleware).forRoutes('users');
    // // Aplica a algunas rutas del modulo
    consumer
      .apply(LoggerMiddleware).forRoutes(
        { path: 'users', method: RequestMethod.GET },
      )
      .apply(AuthMiddleware).forRoutes('users');
  }
}
