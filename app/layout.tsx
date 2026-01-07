import type { Metadata } from "next";
import { Schibsted_Grotesk,Martian_Mono } from "next/font/google";
import "./globals.css";
import React from "react";
import LightPillar from "@/components/LightPillar";
import NavBar from "@/components/NavBar";

const SchibstedGrotesked = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

const martianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Devents",
  description: "The Hub For Events",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${SchibstedGrotesked.variable} ${martianMono.variable} antialiased bg-black`}
      >
      <NavBar/>

          <div className="absolute inset-0 top-0 z-[-1] min-h-screen">
              <LightPillar/>
          </div>
        {children}
      </body>
    </html>
  );
}
