"use client";

import Image from "next/image";
import Link from "next/link";

import { useAuth } from "@/context/AuthContext";
import { LobbySocketProvider } from "@/context/LobbySocketContext";

export default function LobbyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { signOut } = useAuth();

  return (
    <LobbySocketProvider>
      <header className="flex w-full items-center justify-between py-8 px-16">
        <Image src="/logos/logo_sm.png" alt="Logo" width={193} height={120} />
        <nav className="flex items-center justify-end gap-4">
          <Link
            href="/settings/profile"
            className="size-auto hover:opacity-80 focus:opacity-80 active:opacity-80"
          >
            <Image src="/icons/folder.svg" alt="Logout" width={32} height={32} />
          </Link>
          <button
            type="button"
            className="size-auto cursor-pointer hover:opacity-80 focus:opacity-80 active:opacity-80"
            onClick={signOut}
          >
            <Image src="/icons/logout.svg" alt="Logout" width={32} height={32} />
          </button>
        </nav>
      </header>
      <section className="mx-auto flex w-full max-w-300 flex-col items-center justify-start text-center px-6 xl:px-0">
        {children}
      </section>
    </LobbySocketProvider>
  );
}
