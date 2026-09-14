import { Socket } from "socket.io-client";

import { SOCKET_LOBBY_GATEWAY } from "@/constants/endpoint";

import { disconnectSocket, ensureSocket } from "./handleSocket";

const socket: Socket | null = null;

export function getLobbySocket() {
  return ensureSocket({
    socket,
    gateway: SOCKET_LOBBY_GATEWAY,
  });
}

export function disconnectLobbySocket() {
  disconnectSocket(socket);
}
