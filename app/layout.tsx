import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "We Code Your Dreams | Shape Your Future",
  description: "Passionate software engineering and digital product development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakartaSans.variable}>
      <body className="min-h-screen bg-[#070506] font-sans text-white antialiased selection:bg-red-600/40 selection:text-white">
        {children}
      </body>
    </html>
  );
}