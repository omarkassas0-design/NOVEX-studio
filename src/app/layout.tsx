import type { Metadata } from "next";import "./globals.css";
export const metadata:Metadata={title:"NOVEX Studio — Digital experiences with purpose",description:"NOVEX Studio creates distinctive brands, websites and digital products."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}