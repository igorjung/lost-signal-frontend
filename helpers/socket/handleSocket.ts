import { io, Socket } from "socket.io-client";

import getAuthData from "../getAuthData";

interface EnsureSocketParams {
  socket: Socket | null;
  gateway: string;
  matchId?: string;
}

export function ensureSocket({ socket, gateway, matchId }: EnsureSocketParams) {
  if (socket) {
    return socket;
  }

  const authData = getAuthData();

  if (!authData?.accessToken) {
    throw new Error("User is not authenticated");
  }

  socket = io(`${process.env.NEXT_PUBLIC_API_URL}${gateway}`, {
    autoConnect: false,
    auth: {
      token: authData.accessToken,
      matchId: matchId || undefined,
    },
  });

  return socket;
}

export function disconnectSocket(socket: Socket | null) {
  if (!socket) return;

  socket.disconnect();
  socket = null;
}
