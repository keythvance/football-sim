#!/bin/bash
# Football Sim Launcher

cd "$(dirname "$0")"

echo "Starting Football Sim Server..."

# Kill any existing server on port 8080
lsof -ti:8080 | xargs kill -9 2>/dev/null

# Start a simple Python HTTP server
python3 -m http.server 8080 &
SERVER_PID=$!

# Wait a moment for server to start
sleep 1

echo "Server running at http://localhost:8080"
echo "Opening game in browser..."

# Open the game in browser
open "http://localhost:8080"

echo ""
echo "Press Ctrl+C to stop the server when done playing."
echo ""

# Keep the script running so server stays alive
wait $SERVER_PID
