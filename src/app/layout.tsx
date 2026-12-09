import type {Metadata} from "next";
import "./globals.css";
import {LanguageProvider} from "@/components/LanguageProvider";
export const metadata:Metadata={
 title:{default:"NOVEX Studio — Digital experiences",template:"%s | NOVEX Studio"},
 description:"We turn ideas into digital experiences. Websites, e-commerce and digital solutions.",
 metadataBase:new URL("https://novex.studio")
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><LanguageProvider>{children}</LanguageProvider></body></html>;
}
