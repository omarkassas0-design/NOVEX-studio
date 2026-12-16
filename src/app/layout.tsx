import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://novex-studio.novex-studio.workers.dev"),
  title: {
    default: "NOVEX Studio — Independent Digital Studio",
    template: "%s | NOVEX Studio",
  },
  description:
    "NOVEX is an independent digital studio bringing strategy, design and technology together to create distinctive websites, digital products and business solutions.",
  applicationName: "NOVEX Studio",
  openGraph: {
    type: "website",
    siteName: "NOVEX Studio",
    title: "NOVEX Studio — Digital work with a point of view",
    description:
      "Strategy, design and technology for distinctive digital experiences.",
    images: [{ url: "/novex-approved-logo.jpg", width: 1200, height: 630, alt: "NOVEX Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVEX Studio — Independent Digital Studio",
    description: "Strategy, design and technology for distinctive digital experiences.",
    images: ["/novex-approved-logo.jpg"],
  },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
