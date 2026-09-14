import { Socket } from "socket.io-client";

import { SOCKET_GAME_GATEWAY } from "@/constants/endpoint";

import { disconnectSocket, ensureSocket } from "./handleSocket";

const socket: Socket | null = null;

export function getGameSocket(matchId: string) {
  return ensureSocket({
    socket,
    gateway: SOCKET_GAME_GATEWAY,
    matchId,
  });
}

export function disconnectGameSocket() {
  disconnectSocket(socket);
}
