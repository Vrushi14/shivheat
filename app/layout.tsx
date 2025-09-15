import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shiv heat tech",
  description: "Created",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="">
        {children}
      </body>
    </html>
  );
}
