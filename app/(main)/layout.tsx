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
    if (!loading && !userIsLoggedIn) redirect("/");
  }, [loading, userIsLoggedIn]);

  return <>{loading ? <LoadingSpinner /> : children}</>;
}
