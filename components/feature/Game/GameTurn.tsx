import { MatchState } from "@/models/match";
import { Player, PlayerType } from "@/models/player";

interface GameStatusProps {
  matchState: MatchState;
  players: Player[];
}

const GameStatus = ({ matchState, players }: GameStatusProps) => {
  const currentPlayer = players.find((player) => player.id === matchState.currentTurnPlayerId);

  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <h1 className="font-display text-xl/7 lg:text-4xl/14 text-primary uppercase tracking-[0.08em]">
        Round {matchState.round}
      </h1>
      <p className="font-display text-white text-lg/5 lg:text-2xl/7">
        Is {currentPlayer?.type === PlayerType.MONSTER ? "Monster" : "Hero"} Turn
      </p>
    </div>
  );
};

export default GameStatus;
