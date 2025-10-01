import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blackbeard Detailing - Premium Auto Detailing Services",
  description: "Transform your ride with Blackbeard Detailing. Premium auto detailing services including ceramic coating, mobile detailing, and complete interior/exterior detailing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
