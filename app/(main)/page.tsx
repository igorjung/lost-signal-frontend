"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import Header from "@/components/feature/Header";
import Button from "@/components/ui/Button";
import { LoadingSpinner } from "@/components/ui/Loading";
import { GET_PLAYER_ACTIVE_MATCH_ENDPOINT } from "@/constants/endpoint";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import useApi from "@/hooks/useApi";
import { PlayerWithActiveMatch } from "@/models/player";
import { createMatch } from "@/services/match";

export default function HomePage() {
  const router = useRouter();
  const { user } = useAuth();

  const { showToast } = useToast();

  const [isLoading, setIsLoading] = useState(false);

  const {
    data: player,
    loading: playerLoading,
    refetch,
  } = useApi<PlayerWithActiveMatch>({
    url: GET_PLAYER_ACTIVE_MATCH_ENDPOINT.replace(":id", `${user?.id}`),
    options: {},
  });

  const handleCreateGame = async () => {
    setIsLoading(true);

    const res = await createMatch();

    if (res.success) {
      const { matchId } = res.data;
      router.push(`/lobby/${matchId}`);
    }

    showToast(res.message, res.success ? "success" : "error");
    setIsLoading(false);
  };

  useEffect(() => {
    if (user?.id) refetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  return (
    <>
      <Header />
      {playerLoading ? (
        <LoadingSpinner />
      ) : (
        <section className="mx-auto flex w-full max-w-300 flex-col items-center justify-start text-center py-10 lg:py-18 px-6 sm:px-0">
          {player ? (
            <>
              <h1 className="font-display text-2xl/7 lg:text-5xl/14 text-primary uppercase tracking-[0.08em]">
                Return to your game
              </h1>
              <Button
                className="mt-4 w-full max-w-62.5 mt-12"
                variant="primary"
                disabled={isLoading}
                type="button"
                isLoading={isLoading}
                onClick={() => router.push(`/lobby/${player.match.id}`)}
              >
                Play Now!
              </Button>
            </>
          ) : (
            <>
              <h1 className="font-display text-2xl/7 lg:text-5xl/14 text-primary uppercase tracking-[0.08em]">
                Start New Game
              </h1>
              <Button
                className="mt-4 w-full max-w-62.5 mt-12"
                variant="primary"
                disabled={isLoading}
                type="button"
                isLoading={isLoading}
                onClick={handleCreateGame}
              >
                Play Now!
              </Button>
            </>
          )}
        </section>
      )}
    </>
  );
}
