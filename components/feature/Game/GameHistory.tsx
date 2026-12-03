import Image from "next/image";

import { GameHistoryEntry } from "@/models/game-presentation";

interface GameHistoryProps {
  entries: readonly GameHistoryEntry[];
}

export default function GameHistory({ entries }: GameHistoryProps) {
  return (
    <section
      tabIndex={0}
      className="h-48 min-w-0 overflow-y-auto rounded-xs border-2 border-highlight px-7 py-7 font-pixel text-xs text-white focus-visible:ring-2 focus-visible:ring-highlight"
    >
      <ol className="flex flex-col gap-3">
        {entries.map((entry) => (
          <li key={entry.id} className="flex items-baseline gap-1.5">
            <Image src="/icons/game/history.svg" alt="" width={3.17157} height={6} />
            <span>{entry.text}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
