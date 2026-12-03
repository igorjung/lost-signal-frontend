"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import CharacterCarousel from "@/components/feature/Character/CharacterCarousel";
import Button from "@/components/ui/Button";
import { LoadingDots, LoadingSpinner } from "@/components/ui/Loading";
import { GET_PLAYER_ACTIVE_MATCH_ENDPOINT } from "@/constants/endpoint";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import useApi from "@/hooks/useApi";
import useAvailableCharacters from "@/hooks/useAvailableCharacters";
import useLobby from "@/hooks/useLobby";
import { PlayerWithActiveMatch } from "@/models/player";
import { assignCharacter } from "@/services/player";

export default function CharacterSelectionPage() {
  const { id: matchId } = useParams<{ id: string }>();
  const { user, loading: authLoading } = useAuth();

  const router = useRouter();
  const { showToast } = useToast();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPlayerReady, setIsPlayerReady] = useState(false);

  const {
    data: player,
    loading: playerLoading,
    refetch: playerRefetch,
  } = useApi<PlayerWithActiveMatch>({
    url: GET_PLAYER_ACTIVE_MATCH_ENDPOINT.replace(":id", `${user?.id}`),
    autoStart: false,
  });

  const { data: characters, loading: charactersLoading } = useAvailableCharacters({ matchId });

  const { readyToPlay } = useLobby({
    matchId,
    enabled: Boolean(player),
    onMatchStarted: () => {
      router.push(`/game/${matchId}`);
    },
  });

  const handleSubmit = async () => {
    if (isSubmitting || !player?.type || !selectedId) return;

    setIsSubmitting(true);

    const response = await assignCharacter(player, selectedId);
    if (response.success) {
      readyToPlay();
      showToast(response.message, "success");
      setIsPlayerReady(true);
    } else {
      showToast(response.message, "error");
    }

    setIsSubmitting(false);
  };

  useEffect(() => {
    if (user?.id) playerRefetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  useEffect(() => {
    if (!charactersLoading && !playerLoading && !authLoading && (!player || !user)) {
      router.push("/lobby");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authLoading, charactersLoading, player, playerLoading, user]);

  return (
    <div className="flex w-full flex-col items-center gap-6 lg:gap-12">
      {charactersLoading || playerLoading || authLoading ? (
        <div role="status" aria-label="Loading characters">
          <LoadingSpinner />
        </div>
      ) : (
        <>
          <CharacterCarousel
            characters={characters}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
          {player?.hero || player?.monster || isPlayerReady ? (
            <p className="text-center text-white">
              Waiting for all players to get ready
              <LoadingDots />
            </p>
          ) : (
            <Button
              variant="primary"
              disabled={!selectedId || !player?.type || isSubmitting}
              isLoading={isSubmitting}
              onClick={handleSubmit}
              className="text-base!"
            >
              SUBMIT
            </Button>
          )}
        </>
      )}
    </div>
  );
}
