import { Injectable } from '@nestjs/common';
import { Mission } from '../missions/entities/mission.entity';
import { NotificationsGateway } from './notifications.gateway';

@Injectable()
export class NotificationsService {

    constructor(
        private readonly gateway: NotificationsGateway,
    ) { }

    async sendMissionNotification(mission: Mission) {
        const payload = {
            title: "Micro-Misión",
            message: `${mission.title}`,
            user_id: mission.userId,
        }

        await this.gateway.sendToUser(mission.userId, payload);

        return true;
    }
}
