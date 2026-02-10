export interface Message {
    text: string;
    sender: 'client' | 'officer';
    time: string;
    method?: 'script' | 'composed' | 'typed' | 'quick';
}

export interface User {
    name: string;
    id: string;
    "Date of Birth"?: string;
    "Education"?: string;
    "Occupation"?: string;
    "Marital Status"?: string;
    "Housing Type"?: string;
}

export interface SessionState {
    isActive: boolean;
    startTime: number;
    messages: Message[];
    clientProfile: User;
    connectionStatus: {
        client: boolean;
        officer: boolean;
        reflection: boolean;
    };
    currentStation?: 'client' | 'officer' | 'reflection' | 'home'; // Track active view per socket if needed, but mainly we sync state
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
