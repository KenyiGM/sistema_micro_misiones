import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { Setting } from '../settings/entities/setting.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Setting)
    private readonly settingRepository: Repository<Setting>
  ) { }

  async create(createUserDto: CreateUserDto): Promise<User> {

    const newUser = new User();

    newUser.username = createUserDto.username;
    newUser.email = createUserDto.email;
    newUser.hashPassword = createUserDto.password;

    const salt = await bcrypt.genSalt();
    newUser.hashPassword = await bcrypt.hash(newUser.hashPassword, salt);

    const createdUser = await this.userRepository.save(newUser);

    await this.settingRepository.save({ userId: createdUser.id });

    return createdUser;
  }

  findAll(): Promise<User[]> {
    return this.userRepository.find();
  }

  findOne(id: number): Promise<User | null> {
    return this.userRepository.findOneBy({ id });
  }

  findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOneBy({ email: email });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    const { password, ...updateData } = updateUserDto;

    const data: Partial<User> = {
      ...updateData,
    };

    if (password) {
      const salt = await bcrypt.genSalt();
      data.hashPassword = await bcrypt.hash(password, salt);
    }

    return this.userRepository.update(id, data);
  }

  async remove(id: number) {
    return this.userRepository.delete(id);
  }
}
