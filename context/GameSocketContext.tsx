"use client";

import { useParams } from "next/navigation";
import { createContext, ReactNode, useContext, useEffect } from "react";
import { Socket } from "socket.io-client";

import { getGameSocket } from "@/helpers/socket/gameSocket";

import { useAuth } from "./AuthContext";

interface GameSocketContextProps {
  socket: Socket | null;
}

const GameSocketContext = createContext<GameSocketContextProps | undefined>(undefined);

export function GameSocketProvider({ children }: { children: ReactNode }) {
  const { userIsLoggedIn } = useAuth();
  const { id: matchId } = useParams<{ id: string }>();

  const socket = userIsLoggedIn ? getGameSocket(matchId) : null;

  useEffect(() => {
    if (!socket) return;

    if (!socket.connected) socket.connect();
  }, [socket]);

  return (
    <GameSocketContext.Provider value={{ socket: socket }}>{children}</GameSocketContext.Provider>
  );
}

export function useGameSocket() {
  const context = useContext(GameSocketContext);

  if (!context) {
    throw new Error("useGameSocket must be used within a GameSocketProvider");
  }

  return context;
}
