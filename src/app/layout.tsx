import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: {
    default: "Ariel Ventures | Finance & Business Advisory",
    template: "%s | Ariel Ventures",
  },
  description:
    "100% women-owned finance advisory firm. Over $2B in public-private transactions. Experts in NMTC, tax credits, and economic development. Cleveland, Ohio.",
  keywords: [
    "NMTC",
    "New Markets Tax Credits",
    "tax credit financing",
    "economic development",
    "women-owned business",
    "Cleveland Ohio",
    "public-private partnerships",
    "real estate finance",
    "CDFI",
    "community development",
  ],
  authors: [{ name: "Ariel Ventures, LLC" }],
  creator: "Ariel Ventures, LLC",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://arielventures.com",
    siteName: "Ariel Ventures",
    title: "Ariel Ventures | Finance & Business Advisory",
    description:
      "100% women-owned finance advisory firm with over $2B in public-private transactions.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
