import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Assaad Shreim — Full-Stack Software Developer",
  description:
    "Full-stack developer in Beirut building web, mobile, and desktop applications with React, Next.js, Java, C#/.NET, and Python. Explore my projects, experience, and skills.",
  openGraph: {
    title: "Assaad Shreim — Full-Stack Software Developer",
    description:
      "Full-stack developer building web, mobile, and desktop applications — from polished UIs to backend architecture.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
