import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Robert Schulte",
    template: "%s | Robert Schulte",
  },
  description:
    "Robert Schulte: founder, operator and AI-native strategist building outcome-based business models.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans leading-[1.55]">
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
