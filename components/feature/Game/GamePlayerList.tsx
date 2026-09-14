"use client";

import GamePlayerCard from "@/components/feature/Game/GamePlayerCard";
import { MatchState } from "@/models/match";
import { PlayerWithUser } from "@/models/player";

interface GamePlayerListProps {
  players: PlayerWithUser[];
  matchState: MatchState;
}

const GamePlayerList = ({ players, matchState }: GamePlayerListProps) => {
  return (
    <ul className="w-full flex flex-col gap-8">
      {players.map((player) => (
        <GamePlayerCard
          key={player.id}
          player={player}
          enabled={matchState.currentTurnPlayerId === player.id}
        />
      ))}
    </ul>
  );
};

export default GamePlayerList;
