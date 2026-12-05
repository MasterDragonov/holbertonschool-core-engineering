#!/usr/bin/env python3
import asyncio
from websockets.asyncio.server import serve


async def connection_handler(websocket):
    # Continuously listen for incoming messages on this client's connection
    async for message in websocket:
        # Send the exact same message back to the sender
        await websocket.send(message)


async def main():
    # Start the server on localhost at port 8765
    async with serve(connection_handler, "localhost", 8765):
        # Run forever until manually stopped (e.g., Ctrl+C)
        await asyncio.Future()


if __name__ == "__main__":
    asyncio.run(main())

