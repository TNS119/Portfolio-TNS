import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nikhilendar Sai Tirupathi | Software Engineer",
  description: "Portfolio of Nikhilendar Sai Tirupathi, a full-stack and AI application builder.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
