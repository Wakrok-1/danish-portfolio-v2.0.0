import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans, Space_Mono } from "next/font/google";
import { bootScript } from "@/lib/boot";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heading",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: "400",
  preload: false, // only the small running text far below uses it
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Danish Raimi | Portfolio",
  description:
    "Software Engineer in Penang, building full stack apps and machine learning end to end.",
  keywords: [
    "Danish Raimi",
    "Portfolio",
    "Software Engineer",
    "Penang",
    "Full Stack Developer",
    "AI Engineer",
    "Machine Learning",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning // the boot script edits these attributes before React starts
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${spaceMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="bg-[var(--bg)] text-[var(--text)] font-body antialiased">
        {children}
      </body>
    </html>
  );
}
