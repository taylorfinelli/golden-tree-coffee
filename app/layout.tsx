import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Cormorant_Garamond } from "next/font/google";
import { SanityLive } from "@/sanity/lib/live";
import NavBar from "./components/navbar";
import Footer from "./components/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Golden Tree Coffee",
    template: "%s · Golden Tree Coffee",
  },
  description:
    "A Vietnamese coffee pop-up. Phin-brewed cà phê, homemade syrups, and a table worth sitting at.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${cormorant.variable} font-sans antialiased`}
      >
        <NavBar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <SanityLive />
      </body>
    </html>
  );
}
