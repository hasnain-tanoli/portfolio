import type { Metadata } from "next";
import { Syncopate, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navigation from "@/components/ui/Navigation";

const syncopate = Syncopate({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-syncopate",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Hasnain Tanoli | AI Engineer & Creative Developer",
  description: "Futuristic 3D Portfolio of Hasnain Tanoli, transitioning from Full Stack to AI Engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${syncopate.variable} ${spaceGrotesk.variable} antialiased bg-background text-foreground selection:bg-neon-cyan selection:text-background font-sans`}
      >
        <SmoothScroll>
          <Navigation />
          <main className="relative min-h-screen w-full overflow-hidden">
            {children}
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}
