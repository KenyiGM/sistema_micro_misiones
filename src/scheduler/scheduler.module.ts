import { Module } from '@nestjs/common';
import { SchedulerService } from './scheduler.service';
import { MissionsModule } from 'src/missions/missions.module';
import { NotificationsModule } from 'src/notifications/notifications.module';


@Module({
  imports: [MissionsModule, NotificationsModule],
  providers: [SchedulerService],
})
export class SchedulerModule { }
