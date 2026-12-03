import { useCallback, useEffect, useRef, useState } from "react";

import { useGameSocket } from "@/context/GameSocketContext";
import { MatchFinishedEvent, MatchState } from "@/models/match";
import { PlayerPosition } from "@/models/player";

interface UseGameProps {
  matchId: string | undefined;
  onFinished?: (data: MatchFinishedEvent) => void;
  onCancelled?: () => void;
}

function useGame({ matchId, onFinished, onCancelled }: UseGameProps) {
  const { socket } = useGameSocket();
  const onFinishedRef = useRef(onFinished);
  const onCancelledRef = useRef(onCancelled);

  const [gameState, setGameState] = useState<{
    matchId: string;
    state: MatchState;
  }>();
  const matchState = gameState && gameState.matchId === matchId ? gameState.state : undefined;

  const emitPosition = useCallback(
    (column: number) => {
      if (!socket || !matchId) return;

      socket.emit("position", {
        column,
      });
    },
    [matchId, socket],
  );

  const emitAttack = useCallback(
    (pos: PlayerPosition[]) => {
      if (!socket || !matchId) return;

      socket.emit("attack", {
        pos,
      });
    },
    [matchId, socket],
  );

  const emitFlashlight = useCallback(
    (pos: PlayerPosition[]) => {
      if (!socket || !matchId) return;

      socket.emit("flashlight", {
        pos,
      });
    },
    [matchId, socket],
  );

  const emitMove = useCallback(
    (pos: PlayerPosition[]) => {
      if (!socket || !matchId) return;

      socket.emit("move", {
        pos,
      });
    },
    [matchId, socket],
  );

  const emitSurrender = useCallback((): Promise<boolean> => {
    if (!socket?.connected || !matchId) return Promise.resolve(false);

    return new Promise((resolve) => {
      socket
        .timeout(10000)
        .emit("surrender", (error: Error | null, response?: { success: boolean }) => {
          resolve(!error && response?.success === true);
        });
    });
  }, [matchId, socket]);

  useEffect(() => {
    if (!socket || !matchId) return;

    let active = true;
    const updateState = (state: MatchState) => {
      if (!active) return;
      setGameState((current) =>
        current?.matchId === matchId && current.state.round > state.round
          ? current
          : { matchId, state },
      );
    };

    const handleGetGameState = () => {
      socket.emit("getGameState", (state: MatchState) => {
        updateState(state);
      });
    };

    const handleMatchUpdated = (state: MatchState) => {
      updateState(state);
    };

    const handleFinished = (data: MatchFinishedEvent) => {
      if (onFinishedRef.current) onFinishedRef.current(data);
    };

    const handleCancelled = () => {
      if (onCancelledRef.current) onCancelledRef.current();
    };

    socket.on("matchUpdated", handleMatchUpdated);
    socket.on("matchFinished", handleFinished);
    socket.on("matchCancelled", handleCancelled);
    socket.on("gameReady", handleGetGameState);

    return () => {
      active = false;
      socket.off("matchUpdated", handleMatchUpdated);
      socket.off("matchFinished", handleFinished);
      socket.off("matchCancelled", handleCancelled);
      socket.off("gameReady", handleGetGameState);
    };
  }, [socket, matchId]);

  useEffect(() => {
    onFinishedRef.current = onFinished;
  }, [onFinished]);

  return {
    matchState,
    isPlayerTurn: matchState?.currentTurnPlayerId === matchState?.player.id,
    position: emitPosition,
    attack: emitAttack,
    flashlight: emitFlashlight,
    move: emitMove,
    surrender: emitSurrender,
  };
}

export default useGame;
