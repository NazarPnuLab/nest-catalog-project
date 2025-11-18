import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';
import { UsersService } from './users/users.service';
import { UserRole } from './users/user.entity';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly usersService: UsersService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('init-admin')
  async initAdmin(@Body() body: { username: string; password: string }) {
    const existingUser = await this.usersService.findOne(body.username);
    if (existingUser) {
      return { message: 'Admin already exists' };
    }
    const admin = await this.usersService.create(body.username, body.password, UserRole.ADMIN);
    return { message: 'Admin created', username: admin.username };
  }
}

