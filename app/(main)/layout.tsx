"use client";

import { redirect } from "next/navigation";
import { useEffect } from "react";

import { LoadingSpinner } from "@/components/ui/Loading";
import { useAuth } from "@/context/AuthContext";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { userIsLoggedIn, loading } = useAuth();

  useEffect(() => {
    if (!loading && !userIsLoggedIn) redirect("/signup");
  }, [loading, userIsLoggedIn]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      {loading ? <LoadingSpinner /> : children}
    </main>
  );
}
