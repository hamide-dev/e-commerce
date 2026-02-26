import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from '../src/users.service';

@Module({
  providers: [AuthService ,UsersService]
})
export class AuthModule {}
