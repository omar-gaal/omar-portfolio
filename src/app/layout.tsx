import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Omar Gaal | Frontend Developer",
  description:
    "Portfolio for Omar Gaal, a frontend developer focused on responsive web experiences and headless CMS projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
