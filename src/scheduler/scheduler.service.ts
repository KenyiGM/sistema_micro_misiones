import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { MissionsService } from '../missions/missions.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class SchedulerService {

    constructor(
        private readonly missionsService: MissionsService,
        private readonly notificationService: NotificationsService,
    ) { }

    private readonly logger = new Logger(SchedulerService.name);

    @Cron(CronExpression.EVERY_MINUTE)
    async checkMissions() {
        this.logger.log('Initial verification of all missions');

        const missionToNotify = await this.missionsService.findNextMissionToNotify();

        if (!missionToNotify) {
            return;
        }

        const send = await this.notificationService.sendMissionNotification(missionToNotify);

        if (send) {
            await this.missionsService.markAsNotified(missionToNotify.id);
        }
    }
}
