"use client";

import { AxiosError } from "axios";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import CancelledGameModalContent from "@/components/feature/Game/CancelledGameModalContent";
import EndGameModalContent from "@/components/feature/Game/EndGameModalContent";
import GameControls from "@/components/feature/Game/GameControls";
import GameGrid from "@/components/feature/Game/GameGrid";
import GamePlayerList from "@/components/feature/Game/GamePlayerList";
import GameStatus from "@/components/feature/Game/GameTurn";
import { LoadingSpinner } from "@/components/ui/Loading";
import { GET_MATCH_GAME_ENDPOINT } from "@/constants/endpoint";
import { FORBIDDEN_ERROR_STATUS } from "@/constants/error";
import { useModal } from "@/context/ModalContext";
import { useToast } from "@/context/ToastContext";
import mapCellToMoveDirection from "@/helpers/mapCellToMoveDirection";
import useApi from "@/hooks/useApi";
import useGame from "@/hooks/useGame";
import { GetMatchResponse, MatchFinishedEvent } from "@/models/match";
import { PlayerType } from "@/models/player";

export default function GamePage() {
  const { id: matchId } = useParams<{ id: string }>();
  const router = useRouter();
  const { showToast } = useToast();
  const { openModal } = useModal();

  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | undefined>(
    undefined,
  );

  const handleErrors = (error: AxiosError) => {
    if (!error) return;

    showToast(error?.message, "error");
    if (error?.status === FORBIDDEN_ERROR_STATUS) router.push("/");
  };

  const { data: game, loading: gameLoading } = useApi<GetMatchResponse>({
    url: GET_MATCH_GAME_ENDPOINT.replace(":id", `${matchId}`),
    options: {},
    onError: (error) => handleErrors(error),
  });

  const handleFinishGame = useCallback(
    (data: MatchFinishedEvent) => {
      const winner = game?.players.find((player) => player.id === data.winnerId);

      if (winner) {
        openModal({
          content: <EndGameModalContent winner={winner} isSurrendered={data.isSurrendered} />,
        });
      }
    },
    [game, openModal],
  );

  const handleCancelGame = () => {
    openModal({
      content: <CancelledGameModalContent />,
    });
  };

  const { matchState, isPlayerTurn, attack, move, surrender, position } = useGame({
    matchId,
    onFinished: handleFinishGame,
    onCancelled: handleCancelGame,
  });

  const handleFinishTurn = () => {
    if (!selectedCell || !isPlayerTurn) return;

    if (matchState?.player?.type === PlayerType.HERO) {
      attack(selectedCell.row, selectedCell.col);
    } else if (matchState?.round === 0) {
      position(selectedCell.col);
    } else if (matchState?.player?.pos) {
      move(mapCellToMoveDirection(selectedCell, matchState.player.pos));
    }
    setSelectedCell(undefined);
  };

  useEffect(() => {
    if (!gameLoading && game?.match.status !== "PLAYING") {
      showToast("This game is already finished. Please create a new game!", "error");
      router.push(`/`);
    }
  }, [game, gameLoading, matchId, router, showToast]);

  return (
    <>
      {gameLoading || !game || !matchState ? (
        <LoadingSpinner />
      ) : (
        <div className="w-full flex flex-col justify-center md:flex-row gap-8">
          <div className="flex flex-col gap-12">
            <GameStatus matchState={matchState} players={game.players} />
            <GameGrid
              isEnabled={isPlayerTurn}
              matchState={matchState}
              selectedCell={selectedCell}
              onSelectCell={(row, col) => setSelectedCell({ row, col })}
            />
          </div>
          <aside className="w-full flex flex-col max-w-62.5 mt-35 gap-8">
            <GamePlayerList players={game.players} matchState={matchState} />
            <GameControls
              isEnabled={isPlayerTurn}
              hasSelectedCell={!!selectedCell}
              onFinishTurn={handleFinishTurn}
              onSurrender={surrender}
            />
          </aside>
        </div>
      )}
    </>
  );
}
