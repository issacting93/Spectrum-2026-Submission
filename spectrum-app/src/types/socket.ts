import type { Message, User, StationState } from './index';

export interface SessionState extends StationState {
    isActive: boolean;
    startTime: number;
    messages: Message[];
    clientProfile: User;
    connectionStatus: {
        client: boolean;
        officer: boolean;
        reflection: boolean;
    };
}

export interface ServerToClientEvents {
    'state:sync': (state: SessionState) => void;
    'message:broadcast': (message: Message) => void;
    'ai:suggestion': (suggestions: string[]) => void;
    'error': (error: { message: string }) => void;
}

export interface ClientToServerEvents {
    'client:join': (data: { type: 'client' | 'officer' | 'reflection' }) => void;
    'message:send': (message: Message) => void;
    'session:reset': () => void;
}

export interface InterServerEvents {
    ping: () => void;
}

export interface SocketData {
    type: 'client' | 'officer' | 'reflection';
}
