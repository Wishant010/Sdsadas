import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Karan Maikoe",
  description: "Karan Maikoe website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
