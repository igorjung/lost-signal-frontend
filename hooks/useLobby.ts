import { useRouter } from "next/navigation";
import { useCallback, useEffect, useEffectEvent } from "react";

import { useLobbySocket } from "@/context/LobbySocketContext";
import { useToast } from "@/context/ToastContext";
import { PlayerMatchEvent, PlayerUserEvent } from "@/models/player";

interface useLobbyProps {
  matchId: string | undefined;
  enabled: boolean;
  isCancelling?: boolean;
  onPlayersChanged?: (players: string[]) => void;
  onPlayerJoined?: (playerId: string) => void;
  onPlayerLeft?: (playerId: string) => void;
  onMatchReady?: () => void;
  onMatchStarted?: () => void;
  onError?: (error: string) => void;
}

function useLobby({
  matchId,
  enabled,
  isCancelling = false,
  onPlayersChanged,
  onPlayerJoined,
  onPlayerLeft,
  onMatchReady,
  onMatchStarted,
}: useLobbyProps) {
  const { socket } = useLobbySocket();
  const router = useRouter();
  const { showToast } = useToast();
  const handleCancelled = useEffectEvent(() => {
    if (isCancelling) return;
    showToast("Match cancelled", "success");
    router.push("/");
  });
  const handlePlayersChanged = useEffectEvent((players: string[]) => onPlayersChanged?.(players));
  const handleJoined = useEffectEvent((playerId: string) => onPlayerJoined?.(playerId));
  const handleLeft = useEffectEvent((playerId: string) => onPlayerLeft?.(playerId));
  const handleReady = useEffectEvent(() => onMatchReady?.());
  const handleStarted = useEffectEvent(() => onMatchStarted?.());

  const emitReadyToPlay = useCallback(() => {
    if (!socket?.connected || !matchId || !enabled) return;

    socket.emit("readyToPlay", { matchId });
  }, [socket, matchId, enabled]);

  useEffect(() => {
    if (!socket || !matchId || !enabled) return;

    const handlePlayers = ({ players }: { players: PlayerUserEvent[] }) =>
      handlePlayersChanged(players.map((player) => player.playerId));

    const handlePlayerJoined = (data: PlayerMatchEvent) => {
      if (data.matchId !== matchId) return;
      handleJoined(data.playerId);
    };

    const handlePlayerLeft = (data: PlayerMatchEvent) => {
      if (data.matchId !== matchId) return;
      handleLeft(data.playerId);
    };

    let cancelled = false;
    const handleMatchCancelled = (data: { matchId: string }) => {
      if (data.matchId !== matchId || cancelled) return;
      cancelled = true;
      handleCancelled();
    };

    const joinMatch = () =>
      socket.emit("joinMatch", {
        matchId,
      });

    socket.on("matchCancelled", handleMatchCancelled);
    socket.on("matchPlayers", handlePlayers);
    socket.on("playerJoined", handlePlayerJoined);
    socket.on("playerLeft", handlePlayerLeft);
    const handleMatchReady = () => {
      if (!cancelled) handleReady();
    };
    const handleMatchStarted = () => {
      if (!cancelled) handleStarted();
    };

    socket.on("matchReady", handleMatchReady);
    socket.on("matchStarted", handleMatchStarted);

    if (socket.connected) joinMatch();
    else socket.once("connect", joinMatch);

    return () => {
      socket.emit("leaveMatch", { matchId });
      socket.off("matchCancelled", handleMatchCancelled);
      socket.off("matchPlayers", handlePlayers);
      socket.off("playerJoined", handlePlayerJoined);
      socket.off("playerLeft", handlePlayerLeft);
      socket.off("matchReady", handleMatchReady);
      socket.off("matchStarted", handleMatchStarted);
      socket.off("connect", joinMatch);
    };
  }, [socket, matchId, enabled]);

  return { readyToPlay: emitReadyToPlay };
}

export default useLobby;
