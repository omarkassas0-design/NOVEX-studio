import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "NOVEX Studio — Digital, with direction.", description: "Independent digital studio building distinctive brands, websites and digital products." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
