/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import LobbyError from "@/components/feature/Lobby/LobbyError";
import Button from "@/components/ui/Button";
import { LoadingDots } from "@/components/ui/Loading";
import { MIN_PLAYERS } from "@/constants/game";
import { useToast } from "@/context/ToastContext";
import useLobby from "@/hooks/useLobby";
import { MatchStatus } from "@/models/match";
import { Player } from "@/models/player";
import { cancelMatch, joinMatch } from "@/services/match";

export default function LobbyPage() {
  const { id: matchId } = useParams<{ id: string }>();
  const router = useRouter();

  const { showToast } = useToast();

  const [isCancelling, setIsCancelling] = useState(false);
  const [player, setPlayer] = useState<Player | null>(null);
  const [players, setPlayers] = useState<string[]>([]);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const handleCancelMatch = async () => {
    if (isCancelling) return;
    setIsCancelling(true);
    const response = await cancelMatch(matchId);
    showToast(response.message, response.success ? "success" : "error");
    if (response.success) router.push("/");
    else setIsCancelling(false);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Link copied successfully", "success");
    } catch {
      showToast("Failed to copy link", "error");
    }
  };

  const handleJoinMatch = async () => {
    const response = await joinMatch(matchId);
    if (response.success) {
      if (response.data.status === MatchStatus.CHARACTER_SELECTION) {
        router.push(`/lobby/${matchId}/character-selection`);
      } else if (response.data.status === MatchStatus.PLAYING) {
        router.push(`/game/${matchId}`);
      } else {
        setPlayer(response.data.player);
      }
    } else setErrorStatus(response.status.toString());
  };

  useEffect(() => {
    if (matchId) handleJoinMatch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matchId]);

  useLobby({
    matchId,
    enabled: Boolean(player),
    isCancelling,
    onPlayersChanged: (players) => setPlayers(players),
    onPlayerJoined: (playerId) =>
      setPlayers((current) => {
        if (current.includes(playerId)) return current;
        return [...current, playerId];
      }),
    onPlayerLeft: (playerId) =>
      setPlayers((current) => current.filter((player) => player !== playerId)),
    onMatchReady: () => {
      router.push(`/lobby/${matchId}/character-selection`);
    },
  });

  return (
    <>
      {errorStatus ? (
        <LobbyError errorStatus={errorStatus} />
      ) : (
        <>
          <h1 className="font-sans font-bold text-2xl/7 lg:text-3xl/14 text-white uppercase tracking-[0.08em]">
            Waiting for players
            <LoadingDots />
          </h1>
          <p className="text-highlight mt-4 text-center text-base/6 lg:text-lg/7">
            {players.length} player(s) have joined
            <br />
            At least {MIN_PLAYERS} players are required to start the match.
          </p>
          <p className="text-white mt-6 text-center text-lg/6 lg:text-xl/7">
            Invite a friend by clicking the button below and sharing the link with them.
          </p>
          <Button
            className="mt-4 w-full max-w-62.5 mt-12"
            variant="primary"
            type="button"
            onClick={handleCopyLink}
          >
            Copy Link
          </Button>
          <Button
            className="mt-4 w-full max-w-62.5"
            variant="danger"
            disabled={!player || isCancelling}
            isLoading={isCancelling}
            onClick={handleCancelMatch}
          >
            Cancel match
          </Button>
        </>
      )}
    </>
  );
}
