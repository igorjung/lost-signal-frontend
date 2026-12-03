import "@/styles/globals.css";

import type { Metadata } from "next";
import { Space_Mono, VT323 } from "next/font/google";

import Modal from "@/components/ui/Modal";

import { AppProviders } from "./providers";

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const vt323 = VT323({
  variable: "--font-vt323",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Battleship",
  description: "Battleship sign up page",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${spaceMono.variable} ${vt323.variable} h-full antialiased`}>
      <body className="h-full flex flex-col bg-gray-600 p-16 pb-0 border-t-10 border-t-gray-100">
        <main className="h-[calc(100vh-138px)] bg-background rounded-4xl pb-4 h-full overflow-auto scrollbar-thin scrollbar-gutter-stable scrollbar-thumb-gray-100 scrollbar-track-gray-600">
          <AppProviders>
            {children}
            <Modal />
          </AppProviders>
        </main>
        <footer className="h-16 w-full flex items-center justify-center">
          <span className="text-xs text-white font-pixel">
            Created by @igorjung | Icons by{" "}
            <a
              href="https://www.flaticon.com/authors/frelayasia"
              target="_blank"
              className="cursor-pointer text-highlight"
              title="pixel icons"
            >
              frelayasia - Flaticon
            </a>
          </span>
        </footer>
      </body>
    </html>
  );
}
