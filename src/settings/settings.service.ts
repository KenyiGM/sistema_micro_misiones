import { Injectable } from '@nestjs/common';
import { CreateSettingDto } from './dto/create-setting.dto';
import { UpdateSettingDto } from './dto/update-setting.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Setting } from './entities/setting.entity';

@Injectable()
export class SettingsService {
  constructor(
    @InjectRepository(Setting)
    private readonly settingRepository: Repository<Setting>,
  ) { }
  
  create(createSettingDto: CreateSettingDto): Promise<Setting> {
    return this.settingRepository.save(createSettingDto);
  }

  findOne(userId: number): Promise<Setting | null> {
    return this.settingRepository.findOneBy({ userId });
  }

  async update(userId: number, updateSettingDto: UpdateSettingDto) {
    return this.settingRepository.update({ userId }, updateSettingDto);
  }
}
