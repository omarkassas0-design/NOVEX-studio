import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "NOVEX Studio — Creative Digital Studio", description: "Distinctive brands, thoughtful websites and digital products by NOVEX Studio." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
