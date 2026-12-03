import { ReactNode } from "react";

import { GameSocketProvider } from "@/context/GameSocketContext";

export default function GameLayout({ children }: { children: ReactNode }) {
  return (
    <GameSocketProvider>
      <section className="mx-auto flex w-full max-w-300 flex-col items-center justify-start px-6 xl:px-0">
        {children}
      </section>
    </GameSocketProvider>
  );
}
