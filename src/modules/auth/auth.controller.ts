import { Body, Controller, Get, Post, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserService } from '../user/user.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { UserEntity } from '../user/user.entity';
import { LocalAuthGuard } from './guards/local.guard';
import { JwtGuard } from './guards/jwt-auth.guard';
import type { IRequestAuth } from './request-auth';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  @Post('/register')
  async register(@Body() body: CreateUserDto) {
    return await this.userService.createUser(body);
  }

  @UseGuards(LocalAuthGuard)
  @Post('/login')
  async login(@Request() req) {
    return await this.authService.login(req.user as UserEntity);
  }

  @UseGuards(JwtGuard)
  @Get('/profile')
  async getProfile(@Request() req: IRequestAuth){
    return await this.userService.getUserById(req.user.userId);
  }
}
