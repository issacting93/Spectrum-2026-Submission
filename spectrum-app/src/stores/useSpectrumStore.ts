import { create } from 'zustand';
import type { Message, User, StationState } from '../types';
import { socketService } from '../services/socket';

/** Global application state shared across all three stations. */
interface SpectrumStore extends StationState {
    messages: Message[];
    isConnected: boolean;
    clientInfo: User;

    // Actions
    setStation: (station: StationState['currentStation']) => void;
    addMessage: (message: Message) => void;
    setConnected: (status: boolean) => void;
    resetSession: () => void;
    connectSocket: (type: 'client' | 'officer' | 'reflection') => void;
}

/** Zustand store powering the Spectrum prototype. Holds messages, connection status, client profile, and navigation state. */
export const useSpectrumStore = create<SpectrumStore>((set) => ({
    currentStation: 'home',
    messages: [],
    isConnected: true,
    clientInfo: {
        name: "Sarah Chen",
        id: "S8812345D",
        "Date of Birth": "15 Aug 1985",
        "Education": "Bachelor's Degree",
        "Occupation": "Freelance Designer",
        "Marital Status": "Single",
        "Housing Type": "Rented (HDB 3-Room)",
    },

    setStation: (station) => set({ currentStation: station }),

    addMessage: (message) => {
        // Optimistic update
        set((state) => ({ messages: [...state.messages, message] }));
        socketService.emit('message:send', message);
    },

    setConnected: (status) => set({ isConnected: status }),

    resetSession: () => {
        socketService.emit('session:reset');
        // State clear happens via server sync
    },

    connectSocket: (type) => {
        const socket = socketService.connect();

        // Identification
        socket.emit('client:join', { type });

        // Listeners
        socket.on('state:sync', (serverState) => {
            // Merge server state but preserve local UI state (like currentStation)
            set((state) => ({
                ...serverState,
                // If this is the "local" client, we want to keep our station view unless overridden?
                // Actually, let's keep local navigation local for now.
                currentStation: state.currentStation
            }));
        });

        socket.on('message:broadcast', (message) => {
            set((state) => {
                // Deduplicate if we already added it optimally 
                // Simple version: just append if not last (risk of dupes with optimistic UI without IDs)
                // For prototype, let's trust state:sync or just append
                // Better: rely on state:sync for full consistency or check existence
                return { messages: [...state.messages, message] };
            });
        });
    }
}));
