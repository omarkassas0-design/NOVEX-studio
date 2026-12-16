import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "NOVEX Studio — Digital, made distinctive", description: "NOVEX Studio creates distinctive digital experiences, websites and products for ambitious businesses." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
