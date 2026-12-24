import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TermChime — Signal Room",
  description: "Local design foundation for the TermChime landing page.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
