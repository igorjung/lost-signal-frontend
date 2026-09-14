import { useCallback, useEffect, useRef, useState } from "react";

import { useGameSocket } from "@/context/GameSocketContext";
import { MatchFinishedEvent, MatchState, MoveDirection } from "@/models/match";

interface UseGameProps {
  matchId: string | undefined;
  onFinished?: (data: MatchFinishedEvent) => void;
  onCancelled?: () => void;
}

function useGame({ matchId, onFinished, onCancelled }: UseGameProps) {
  const { socket } = useGameSocket();
  const onFinishedRef = useRef(onFinished);
  const onCancelledRef = useRef(onCancelled);

  const [matchState, setMatchState] = useState<MatchState | undefined>(undefined);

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
    (row: number, column: number) => {
      if (!socket || !matchId) return;

      socket.emit("attack", {
        row,
        column,
      });
    },
    [matchId, socket],
  );

  const emitMove = useCallback(
    (direction: MoveDirection) => {
      if (!socket || !matchId) return;

      socket.emit("move", {
        direction,
      });
    },
    [matchId, socket],
  );

  const emitSurrender = useCallback(() => {
    if (!socket || !matchId) return;

    socket.emit("surrender");
  }, [matchId, socket]);

  useEffect(() => {
    if (!socket || !matchId) return;

    const handleGetGameState = () => {
      socket.emit("getGameState", (state: MatchState) => {
        setMatchState(state);
      });
    };

    const handleMatchUpdated = (state: MatchState) => {
      setMatchState(state);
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
    move: emitMove,
    surrender: emitSurrender,
  };
}

export default useGame;
