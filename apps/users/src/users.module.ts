import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [TypeOrmModule.forRootAsync({
    inject:[ConfigService] ,
    useFactory:(config)=>({
      type: config.get('DB_TYPE'),
      host: config.get('DB_HOST'),
      port: config.get('DB_PORT'),
      username: config.get('DB_USER'),
      password: config.get('DB_PASS'),
      database: config.get('AUTH_DB_NAME'), 
      entities: [User],
      synchronize: config.get('DB_SYNCHRONIZE'), 
    })
  })],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
