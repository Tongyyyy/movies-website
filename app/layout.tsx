import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Classic Movies",
  description: "Browse the finest classic movies from around the world",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
