#!/usr/bin/env python3
import asyncio
from websockets.asyncio.server import serve
from websockets.exceptions import ConnectionClosed

connected_clients = set()


async def broadcast(message: str):
    payload = f"B:{message}"
    for client in list(connected_clients):
        try:
            await client.send(payload)
        except ConnectionClosed:
            connected_clients.discard(client)


async def connection_handler(websocket):
    connected_clients.add(websocket)
    try:
        async for message in websocket:
            await broadcast(message)
    except ConnectionClosed:
        pass
    finally:
        connected_clients.discard(websocket)


async def main():
    async with serve(connection_handler, "127.0.0.1", 8765):
        await asyncio.Future()


if __name__ == "__main__":
    asyncio.run(main())
