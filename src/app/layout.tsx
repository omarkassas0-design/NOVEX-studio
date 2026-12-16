import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOVEX Studio — Make your mark.",
  description: "An independent creative and digital studio building distinctive brands and digital experiences.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
