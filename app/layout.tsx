import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Angle Lab — 8-Ball Pool Practice",
  description: "Interactive 8-ball pool angle, ghost-ball aiming, and position-play practice coach.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
