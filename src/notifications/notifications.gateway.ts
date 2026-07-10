import { WebSocketGateway } from '@nestjs/websockets';
import { Socket } from "socket.io";

@WebSocketGateway()
export class NotificationsGateway {
  private users = new Map<number, Socket>();

  sendToUser(userId: number, payload: any) {

    const socket = this.users.get(userId);

    if (!socket) {
      return false;
    }

    socket.emit('mission_notification', payload);

    return true;
  }
}
