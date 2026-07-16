import type { Metadata } from "next";
import { Figtree, Source_Serif_4 } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-app-sans",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-app-serif",
  display: "swap",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Toupee Mart | Premium Hair Marketplace",
  description: "The professional centralized marketplace for toupees and hair systems.",
};

import FCMHandler from "@/components/FCMHandler";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <FCMHandler />
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}

