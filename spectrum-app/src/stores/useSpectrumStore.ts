import { create } from 'zustand';
import type { Message, User, StationState } from '../types';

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

    addMessage: (message) => set((state) => ({
        messages: [...state.messages, message]
    })),

    setConnected: (status) => set({ isConnected: status }),

    resetSession: () => set({
        messages: [],
        isConnected: true
    }),
}));
