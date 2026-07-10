import { Module } from '@nestjs/common';
import { MissionsService } from './missions.service';
import { MissionsController } from './missions.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mission } from './entities/mission.entity';
import { SettingsModule } from '../settings/settings.module';
@Module({
  imports: [
    SettingsModule,
    TypeOrmModule.forFeature([Mission])
  ],
  controllers: [MissionsController],
  providers: [MissionsService],
  exports: [TypeOrmModule, MissionsService]
})
export class MissionsModule { }
