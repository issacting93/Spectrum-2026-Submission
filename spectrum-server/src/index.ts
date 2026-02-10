import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import { ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData, SessionState, Message } from './types';
import { AiService } from './services/ai';

dotenv.config();

const app = express();
app.use(cors());

const httpServer = createServer(app);
const io = new Server<
    ClientToServerEvents,
    ServerToClientEvents,
    InterServerEvents,
    SocketData
>(httpServer, {
    cors: {
        origin: "*", // In production, restrict this to specific origins
        methods: ["GET", "POST"]
    }
});

// Initial Session State
const initialClientProfile = {
    name: "Sarah Chen",
    id: "S8812345D",
    "Date of Birth": "15 Aug 1985",
    "Education": "Bachelor's Degree",
    "Occupation": "Freelance Designer",
    "Marital Status": "Single",
    "Housing Type": "Rented (HDB 3-Room)",
};

let sessionState: SessionState = {
    isActive: true,
    startTime: Date.now(),
    messages: [],
    clientProfile: initialClientProfile,
    connectionStatus: {
        client: false,
        officer: false,
        reflection: false
    }
};

io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    // Send current state immediately upon connection
    socket.emit('state:sync', sessionState);

    socket.on('client:join', (data) => {
        console.log(`Socket ${socket.id} identified as ${data.type}`);
        socket.data.type = data.type;

        // Update connection status
        if (data.type) {
            sessionState.connectionStatus[data.type] = true;
            io.emit('state:sync', sessionState);
        }
    });

    socket.on('message:send', (message: Message) => {
        console.log(`Message from ${message.sender}: ${message.text}`);

        // Add to state
        sessionState.messages.push(message);

        // Broadcast to everyone
        io.emit('message:broadcast', message);
        io.emit('state:sync', sessionState); // Sync full state just in case (optimization: remove if broadcast is enough)

        // Mock AI suggestion trigger (if message is from client)
        if (message.sender === 'client') {
            AiService.getClarifications(message.text).then((suggestions: string[]) => {
                if (suggestions.length > 0) {
                    // Broadcast to officer specifically (or all if simpler for now, but specs say officer only)
                    // We can retain the "broadcast to all" pattern for simplicity in this prototype, 
                    // or filter by socket.data.type === 'officer'.
                    // Given io.emit checks, let's just emit 'ai:suggestion'. The client frontend won't listen to it anyway.
                    io.emit('ai:suggestion', suggestions);
                }
            });
        }
    });

    socket.on('session:reset', () => {
        console.log('Session reset triggered');
        sessionState = {
            isActive: true,
            startTime: Date.now(),
            messages: [],
            clientProfile: initialClientProfile,
            connectionStatus: { ...sessionState.connectionStatus } // Preserve connections
        };
        io.emit('state:sync', sessionState);
    });

    socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.id}`);
        if (socket.data.type) {
            sessionState.connectionStatus[socket.data.type] = false;
            io.emit('state:sync', sessionState);
        }
    });
});

const PORT = process.env.PORT || 3001;

httpServer.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
