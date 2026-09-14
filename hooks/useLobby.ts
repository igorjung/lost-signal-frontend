import { useEffect } from "react";

import { useLobbySocket } from "@/context/LobbySocketContext";
import { PlayerMatchEvent, PlayerUserEvent } from "@/models/player";

interface useLobbyProps {
  matchId: string | undefined;
  enabled: boolean;
  onPlayersChanged: (players: string[]) => void;
  onPlayerJoined: (playerId: string) => void;
  onPlayerLeft: (playerId: string) => void;
  onMatchStarted: () => void;
  onError?: (error: string) => void;
}

function useLobby({
  matchId,
  enabled,
  onPlayersChanged,
  onPlayerJoined,
  onPlayerLeft,
  onMatchStarted,
}: useLobbyProps) {
  const { socket } = useLobbySocket();

  useEffect(() => {
    if (!socket || !matchId || !enabled) return;

    const handlePlayers = ({ players }: { players: PlayerUserEvent[] }) =>
      onPlayersChanged(players.map((player) => player.playerId));

    const handlePlayerJoined = (data: PlayerMatchEvent) => {
      if (data.matchId !== matchId) return;
      onPlayerJoined(data.playerId);
    };

    const handlePlayerLeft = (data: PlayerMatchEvent) => {
      if (data.matchId !== matchId) return;
      onPlayerLeft(data.playerId);
    };

    const joinMatch = () =>
      socket.emit("joinMatch", {
        matchId,
      });

    socket.on("matchPlayers", handlePlayers);
    socket.on("playerJoined", handlePlayerJoined);
    socket.on("playerLeft", handlePlayerLeft);
    socket.on("matchStarted", onMatchStarted);

    if (socket.connected) joinMatch();
    else socket.once("connect", joinMatch);

    return () => {
      socket.off("matchPlayers", handlePlayers);
      socket.off("playerJoined", handlePlayerJoined);
      socket.off("playerLeft", handlePlayerLeft);
      socket.off("matchStarted", onMatchStarted);
      socket.off("connect", joinMatch);
    };
  }, [socket, matchId, enabled, onPlayerJoined, onPlayerLeft, onPlayersChanged, onMatchStarted]);
}

export default useLobby;
