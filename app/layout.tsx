import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Solar Storm That Almost Ended the Internet",
  description:
    "Complete YouTube video package crafted by an automation expert, ready for production and deployment.",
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
