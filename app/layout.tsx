import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TypeQuest – Gamified Typing Practice",
  description: "Level up your typing speed with books, code, and articles. RPG-style progression, real-time stats, and competitions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6e960160-1e3e-418d-8df3-a881dac91ee7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
