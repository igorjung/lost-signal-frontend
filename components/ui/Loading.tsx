"use client";

import { useEffect, useState } from "react";

export const LoadingDots = () => {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((current) => (current.length === 3 ? "" : `${current}.`));
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return <span className="inline-block w-6 text-left">{dots}</span>;
};

export const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center py-18 lg:py-30">
      <div className="size-10 animate-spin rounded-full border-3 border-white border-t-transparent" />
    </div>
  );
};
