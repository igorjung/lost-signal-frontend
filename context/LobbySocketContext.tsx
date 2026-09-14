"use client";

import { createContext, ReactNode, useContext, useEffect } from "react";
import { Socket } from "socket.io-client";

import { getLobbySocket } from "@/helpers/socket/lobbySocket";

import { useAuth } from "./AuthContext";

interface LobbySocketContextProps {
  socket: Socket | null;
}

const LobbySocketContext = createContext<LobbySocketContextProps | undefined>(undefined);

export function LobbySocketProvider({ children }: { children: ReactNode }) {
  const { userIsLoggedIn } = useAuth();

  const socket = userIsLoggedIn ? getLobbySocket() : null;

  useEffect(() => {
    if (!socket) return;

    if (!socket.connected) socket.connect();
  }, [socket]);

  return (
    <LobbySocketContext.Provider value={{ socket: socket }}>{children}</LobbySocketContext.Provider>
  );
}

export function useLobbySocket() {
  const context = useContext(LobbySocketContext);

  if (!context) {
    throw new Error("useLobbySocket must be used within a LobbySocketProvider");
  }

  return context;
}
