import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title: { default: "NOVEX Studio — Digital experiences, engineered with purpose", template: "%s | NOVEX Studio" },
  description: "NOVEX Studio designs and engineers distinctive websites, e-commerce experiences and custom digital products.",
  metadataBase: new URL("https://novex.studio"),
  openGraph: {
    title: "NOVEX Studio — Design. Engineer. Deliver.",
    description: "Thoughtful digital experiences built to move businesses forward.",
    siteName: "NOVEX Studio",
    type: "website"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><LanguageProvider>{children}</LanguageProvider></body></html>;
}
