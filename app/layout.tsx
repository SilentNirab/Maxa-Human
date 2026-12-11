import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maxa Human — Know your body. Fix what matters.",
  description:
    "Home blood tests with 100+ biomarkers, a doctor-made health plan, and treatments delivered to your door — all in one place across the UAE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#030405]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
