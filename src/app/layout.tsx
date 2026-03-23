import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { CanvasBackground } from "@/components/canvas-background";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Football Analytics Pro",
  description: "Premium real-time football analytics platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable} dark antialiased`}>
      <body className="min-h-screen bg-background text-foreground selection:bg-white/10 flex flex-col relative overflow-x-hidden">
        <CanvasBackground />
        <SmoothScroll>
          <main className="relative z-10 flex-1 flex flex-col">{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
