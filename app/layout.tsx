import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const manrope = localFont({
  src: [
    { path: "../public/fonts/manrope-latin-400-normal.woff2", weight: "400" },
    { path: "../public/fonts/manrope-latin-600-normal.woff2", weight: "600" },
    { path: "../public/fonts/manrope-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TermChime | Give your terminal a voice",
  description:
    "Talk through ideas, ask questions about code, and hear your coding agent respond.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={manrope.variable}
      lang="en"
    >
      <body>{children}</body>
    </html>
  );
}
