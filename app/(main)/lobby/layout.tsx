"use client";

import { LobbySocketProvider } from "@/context/LobbySocketContext";

export default function LobbyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LobbySocketProvider>
      <section className="mx-auto flex w-full max-w-300 flex-col items-center justify-start text-center py-10 lg:py-18 px-6 sm:px-0">
        {children}
      </section>
    </LobbySocketProvider>
  );
}
