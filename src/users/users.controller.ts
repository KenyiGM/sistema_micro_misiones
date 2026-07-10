import { Controller, Request, Post, Body, Patch, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Patch()
  update(@Body() updateUserDto: UpdateUserDto, @Request() req) {
    const userId = req.user.sub;
    return this.usersService.update(userId, updateUserDto);
  }

  @Delete()
  remove(@Request() req) {
    const userId = req.user.sub;
    return this.usersService.remove(userId);
  }
}
