import { io, Socket } from 'socket.io-client';
import type { ServerToClientEvents, ClientToServerEvents } from '../types/socket';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001';

class SocketService {
    public socket: Socket<ServerToClientEvents, ClientToServerEvents> | null = null;

    public connect() {
        if (!this.socket) {
            this.socket = io(SOCKET_URL);
            console.log('Connecting to socket server at', SOCKET_URL);
        }
        return this.socket;
    }

    public disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
        }
    }

    public emit<Event extends keyof ClientToServerEvents>(event: Event, ...args: Parameters<ClientToServerEvents[Event]>) {
        if (!this.socket) this.connect();
        this.socket?.emit(event, ...args);
    }

    public on<Event extends keyof ServerToClientEvents>(event: Event, callback: ServerToClientEvents[Event]) {
        if (!this.socket) this.connect();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        this.socket?.on(event, callback as any);
    }

    public off<Event extends keyof ServerToClientEvents>(event: Event) {
        this.socket?.off(event);
    }
}

export const socketService = new SocketService();
