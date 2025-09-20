import type { Metadata } from "next";
import localFont from "next/font/local";
import { Limelight } from "next/font/google";
import "./index.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const limelight = Limelight({
  weight: "400",
  variable: "--font-limelight",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Brookdale Diner - A Slice of Americana",
  description: "Step back in time at The Brookdale Diner, a brand-new retro 1950s-style diner located at the historic Brookdale Lodge. Enjoy classic diner cuisine in our vintage red, white, and black interior.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${limelight.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
