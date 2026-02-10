#!/bin/bash

# Kill any existing processes on ports 3000 and 3001
echo "Cleaning up ports..."
lsof -ti:3000 | xargs kill -9 2>/dev/null
lsof -ti:3001 | xargs kill -9 2>/dev/null

# Start Backend Server
echo "Starting Backend Server..."
cd spectrum-server
npm run build
npm start &
SERVER_PID=$!
cd ..

# Wait for server to be ready
sleep 2

# Start Frontend Application
echo "Starting Frontend Application..."
cd spectrum-app
npm install # Ensure deps are installed
npm run dev -- --port 3000 &
FRONTEND_PID=$!
cd ..

echo "Spectrum System Running!"
echo "Backend: http://localhost:3001"
echo "Frontend: http://localhost:3000"
echo "Press CTRL+C to stop both."

# Trap INT signal to kill both processes
trap "kill $SERVER_PID $FRONTEND_PID; exit" INT

wait
