import "@/styles/globals.css";

import type { Metadata } from "next";
import { Julius_Sans_One, Teachers } from "next/font/google";

import Modal from "@/components/ui/Modal";

import { AppProviders } from "./providers";

const teachers = Teachers({
  variable: "--font-teachers",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const juliusSansOne = Julius_Sans_One({
  variable: "--font-julius-sans-one",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Battleship",
  description: "Battleship sign up page",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${teachers.variable} ${juliusSansOne.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AppProviders>
          {children}
          <Modal />
        </AppProviders>
      </body>
    </html>
  );
}
