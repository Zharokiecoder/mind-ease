import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MindEase — A calmer space for your mind",
  description: "You don't have to carry it alone. MindEase is your personal emotional support companion.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}