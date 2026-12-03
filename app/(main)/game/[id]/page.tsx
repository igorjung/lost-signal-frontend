"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import GameGrid from "@/components/feature/Game/GameGrid";
import GameHeader from "@/components/feature/Game/GameHeader";
import PlayerHUD from "@/components/feature/Game/PlayerHUD";
import { LoadingSpinner } from "@/components/ui/Loading";
import { GET_MATCH_GAME_ENDPOINT } from "@/constants/endpoint";
import { GENERIC_ERROR_MESSAGE } from "@/constants/error";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import useApi from "@/hooks/useApi";
import useGame from "@/hooks/useGame";
import { CharacterPresentation, HeroActionType } from "@/models/character";
import { CellPos } from "@/models/grid";
import { GetMatchResponse } from "@/models/match";
import { PlayerType } from "@/models/player";

export default function GamePage() {
  const { id: matchId } = useParams<{ id: string }>();
  const { user, loading: authLoading } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  const [isSurrendering, setIsSurrendering] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [heroActionType, setHeroActionType] = useState<HeroActionType>("ATTACK");
  const [selectedCells, setSelectedCells] = useState<CellPos[]>([]);

  const { data, loading, error } = useApi<GetMatchResponse>({
    url: GET_MATCH_GAME_ENDPOINT.replace(":id", encodeURIComponent(matchId)),
  });
  const { matchState, surrender, position, attack, flashlight, move } = useGame({
    matchId,
    onFinished: () => {
      router.push("/lobby");
    },
  });

  const player = data?.players.find((player) => player.userId === user?.id);
  const character: CharacterPresentation | undefined =
    player?.type === PlayerType.HERO && player.hero
      ? { ...player.hero, type: PlayerType.HERO }
      : player?.type === PlayerType.MONSTER && player.monster
        ? { ...player.monster, type: PlayerType.MONSTER }
        : undefined;
  const currentPlayer = data?.players.find(
    (player) => player.id === matchState?.currentTurnPlayerId,
  );

  const handleSurrender = async () => {
    if (isSurrendering || player?.surrendered) return;
    setIsSurrendering(true);
    const success = await surrender();

    if (!success) {
      showToast(GENERIC_ERROR_MESSAGE, "error");
      setIsSurrendering(false);
    } else {
      showToast("Match surrendered successfully", "success");
      //TODO: Add modal
    }
  };

  const handleSubmit = () => {
    if (currentPlayer?.id !== player?.id || isSubmitting || !matchState) return;
    setIsSubmitting(true);

    if (matchState.round <= 1) {
      position(selectedCells[0].column);
    } else if (player?.type === PlayerType.MONSTER) {
      move(selectedCells);
    } else if (player?.type === PlayerType.HERO) {
      if (heroActionType === "ATTACK") {
        attack(selectedCells);
      } else if (heroActionType === "FLASHLIGHT") {
        flashlight(selectedCells);
      }
    }

    setIsSubmitting(false);
  };

  useEffect(() => {
    if (!error && !loading && !authLoading && (!player || !user)) {
      router.push("/lobby");
    }
  }, [authLoading, error, loading, player, router, user]);

  if (error || (!loading && !authLoading && !character)) {
    return (
      <p role="alert" className="text-center text-white">
        {GENERIC_ERROR_MESSAGE}
      </p>
    );
  }

  return (
    <>
      {loading || authLoading || !data || !character || !matchState || !currentPlayer ? (
        <LoadingSpinner />
      ) : (
        <>
          <GameHeader round={matchState.round} currentTurn={currentPlayer.type} />
          <GameGrid
            matchState={matchState}
            players={data.players}
            selectedCells={selectedCells}
            isEnabled={currentPlayer.id === player?.id}
            onSelectCell={(cells) => setSelectedCells(cells)}
          />
          <div className="mt-4.5 grid w-full grid-cols-1 gap-5 lg:grid-cols-[minmax(0,866fr)_minmax(0,359fr)]">
            <PlayerHUD
              character={character}
              onSurrender={handleSurrender}
              isSurrendering={isSurrendering || !!player?.surrendered}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
              isSubmitEnabled={currentPlayer.id === player?.id && selectedCells.length > 0}
              heroActionType={heroActionType}
              onSetHeroActionType={setHeroActionType}
            />
          </div>
        </>
      )}
    </>
  );
}
