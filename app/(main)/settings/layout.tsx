import Image from "next/image";
import Link from "next/link";

import Sidebar from "@/components/feature/Sidebar";

export default function SettingsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <header className="flex w-full py-8 px-16">
        <Link
          href="/lobby"
          className="size-auto hover:opacity-80 focus:opacity-80 active:opacity-80"
        >
          <Image src="/logos/logo_sm.png" alt="Logo" width={193} height={120} />
        </Link>
      </header>
      <div className="flex flex-col md:flex-row w-full p-6 sm:py-12">
        <Sidebar />
        <section className="flex w-full max-w-300 flex-col items-center justify-start text-center">
          {children}
        </section>
      </div>
    </>
  );
}
