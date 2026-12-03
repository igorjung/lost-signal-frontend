import Image from "next/image";

import { PlayerType } from "@/models/player";

interface GameHeaderProps {
  round: number;
  currentTurn: PlayerType;
}

export default function GameHeader({ round, currentTurn }: GameHeaderProps) {
  return (
    <header className="relative flex min-h-38 w-full flex-col items-center justify-end sm:justify-center">
      <Image
        src="/logos/logo_sm.png"
        alt="Lost Signal"
        width={193}
        height={120}
        className="h-auto w-32 self-start sm:absolute sm:top-2 sm:left-5 lg:w-48.25"
      />
      <div className="text-center font-pixel sm:pt-6">
        <h1 className="text-3xl leading-9 text-white">Round {round}</h1>
        <p className="text-4xl leading-12 text-highlight lg:text-5xl">
          Is {currentTurn === PlayerType.HERO ? "Hero" : "Monster"} Turn
        </p>
      </div>
    </header>
  );
}
