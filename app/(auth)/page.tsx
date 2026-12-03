"use client";

import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Image src="/logos/logo_lg.svg" alt="Logo" width={482} height={189} />
      <ul className="flex flex-col items-start justify-start gap-2 mt-30">
        <Link
          href="/signup"
          className="group flex items-center text-white font-bold text-2xl cursor-pointer hover:text-highlight focus:text-highlight active:text-highlight"
        >
          <Image
            src="/icons/chavron-right-highlight.svg"
            alt="Chavron Right"
            width={16}
            height={16}
            className="h-4 w-auto pr-2 invisible group-hover:visible group-focus:visible group-active:visible"
          />
          Create new account
        </Link>
        <Link
          href="/signin"
          className="group flex items-center text-white font-bold text-2xl cursor-pointer hover:text-highlight focus:text-highlight active:text-highlight"
        >
          <Image
            src="/icons/chavron-right-highlight.svg"
            alt="Chavron Right"
            width={16}
            height={16}
            className="h-4 w-auto pr-2 invisible group-hover:visible group-focus:visible group-active:visible"
          />
          Log in
        </Link>
      </ul>
    </>
  );
}
