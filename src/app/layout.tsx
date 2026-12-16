import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "NOVEX Studio — Make your next move matter", template: "%s | NOVEX Studio" },
  description: "NOVEX is an independent digital studio bringing strategy, design and technology together.",
  openGraph: { type: "website", title: "NOVEX Studio", description: "Make your next move matter." },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
