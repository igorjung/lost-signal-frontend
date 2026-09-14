"use client";

import { redirect } from "next/navigation";
import { useEffect } from "react";

import { useAuth } from "@/context/AuthContext";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { userIsLoggedIn, loading, user } = useAuth();

  useEffect(() => {
    if (!loading && userIsLoggedIn) redirect("/");
  }, [loading, userIsLoggedIn, user]);

  return (
    <main className="min-h-screen bg-background px-6 py-10 text-foreground sm:px-10">
      <section className="mx-auto flex w-full max-w-300 flex-col items-center justify-start pt-18 text-center sm:pt-30">
        {children}
      </section>
    </main>
  );
}
