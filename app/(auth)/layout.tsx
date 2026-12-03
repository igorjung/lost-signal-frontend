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
    if (!loading && userIsLoggedIn) redirect("/lobby");
  }, [loading, userIsLoggedIn, user]);

  return <section className="flex w-full py-8 px-16 flex-col">{children}</section>;
}
