import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { HeroProvider } from "@/providers/HeroProvider";
import Navbar from "@/components/global/Navbar";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ChatPulse",
  description: "Your new way of messaging",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50`}
      >
        <HeroProvider>
          <div className="fixed top-0 left-0 w-full h-16 bg-zinc-900 border-b border-zinc-800 shadow-md z-50">
            <Navbar />
            <main className="min-h-screen px-4 py-8">{children}</main>
          </div>
        </HeroProvider>
      </body>
    </html>
  );
}
