import { WebSocketGateway, WebSocketServer, SubscribeMessage, OnGatewayConnection } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' } })
export class NotificationGateway implements OnGatewayConnection {
    @WebSocketServer() server: Server;

    handleConnection(client: Socket) {
        console.log(`🔌 Client connected: ${client.id}`);
    }

    // Hàm này để các Service khác gọi để bắn tin nhắn cho User
    sendToUser(event: string, data: any) {
        this.server.emit(event, data);
    }
}