import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CursorSpotlight from "@/components/CursorSpotlight";
import { HireModalProvider } from "@/context/HireModalContext";
import HireModal from "@/components/HireModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Supreetha — Freelance Developer & Designer",
  description:
    "Freelance developer & designer crafting beautiful websites, web apps, and mobile experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen flex flex-col">
        <HireModalProvider>
          <CursorSpotlight />
          {children}
          <HireModal />
        </HireModalProvider>
      </body>
    </html>
  );
}
