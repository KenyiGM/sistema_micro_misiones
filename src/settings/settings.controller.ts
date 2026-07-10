import { Controller, Get, Post, Body, Patch, Request } from '@nestjs/common';
import { SettingsService } from './settings.service';
import { CreateSettingDto } from './dto/create-setting.dto';
import { UpdateSettingDto } from './dto/update-setting.dto';

@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Post()
  create(@Body() createSettingDto: CreateSettingDto) {
    return this.settingsService.create(createSettingDto);
  }

  @Get()
  findOne(@Request() req) {
    return this.settingsService.findOne(req.user.sub);
  }

  @Patch()
  update(@Body() updateSettingDto: UpdateSettingDto, @Request() req) {
    return this.settingsService.update(req.user.sub, updateSettingDto);
  }
}
