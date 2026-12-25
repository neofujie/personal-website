import Navbar from "./components/Navbar";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

// Animated Backgrounds 
import GhostFibers from "./components/GhostFibers";
const showGhostFibers = true;

import Galaxy from "./components/Galaxy";
const showGalaxy = false;

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Neo Fu Jie | Personal Portfolio",
  description:
    "Business Analytics student passionate about leveraging data and technology to solve real-world problems.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="relative isolate min-h-full">

        {/* Ghost Fibers */}
        {showGhostFibers && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 opacity-100 motion-reduce:hidden"
          >
            <GhostFibers
              glowColor="#C3A469"
              lineColor="#E9DDC7"
              secondaryColor="#355B43"
              speed={0.25}
              layers={2}
              threads={48}
              fiberStyle="lines"
              brightness={0.8}
              glow={0.6}
              mouseInteraction={true}
              pulseOnClick={false}
              dpr={1}
              hoverEffect="focus"
              mouseStrength={1.0}
            />
          </div>
        )}

        {/* Galaxy Background */}
        {showGalaxy && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 motion-reduce:hidden"
          >
            <Galaxy
              starColors={["#D8C8A5", "#A89A79", "#789486"]}
              transparent={true}
              density={0.9}
              starSpeed={0.2}
              speed={0.4}
              starSize={0.9}
              glowIntensity={0.5}
              flareIntensity={0.3}
              twinkleIntensity={0.5}
              rotationSpeed={0.025}
              mouseInteraction={true}
              mouseRepulsion={true}
              repulsionStrength={0.6}
              clickWarp={false}
              layers={3}
              opacity={0.4}
              dpr={1}
            />
          </div>
        )}

        {/* Website Content */}
        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          {children}
        </div>

      </body>
    </html>
  );
}