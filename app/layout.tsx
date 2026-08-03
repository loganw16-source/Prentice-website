import type { Metadata } from "next";
import { Header } from "@/components/Header"; import { Footer } from "@/components/Footer"; import "./globals.css";
export const metadata: Metadata = { title:{default:"Prentice Cup | Compete with Purpose",template:"%s | Prentice Cup"}, description:"Prentice Cup brings athletes and communities together through competition, character, and connection." };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/></body></html>}
