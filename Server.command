#!/bin/bash
# Football Sim - Server Mode

cd "$(dirname "$0")"

echo "========================================"
echo "   FOOTBALL SIM - Starting Server"
echo "========================================"
echo ""

# Kill any existing server on port 8080
lsof -ti:8080 | xargs kill -9 2>/dev/null

# Start Python HTTP server
echo "Starting local server on port 8080..."
python3 -m http.server 8080 &
SERVER_PID=$!

sleep 1

echo ""
echo "Server is running!"
echo "Opening game at: http://localhost:8080"
echo ""

# Open browser
open "http://localhost:8080"

echo "========================================"
echo "  Press Ctrl+C to stop the server"
echo "========================================"

wait $SERVER_PID
