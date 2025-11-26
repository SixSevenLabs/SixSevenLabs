import type { Metadata } from "next";
import { Geist_Mono, Major_Mono_Display } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const majorMonoDisplay = Major_Mono_Display({
  variable: "--font-major-mono-display",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "SixSevenLabs - Next Generation Data Processing",
  description: "Build better products with our suite of developer tools, APIs, and integrations. Join developers building the next generation of products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistMono.variable} ${majorMonoDisplay.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
