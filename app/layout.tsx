import type { Metadata, Viewport } from "next"
import { Inter, Poppins } from "next/font/google"
import "./globals.css"
import Head from "next/head"

const _inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const _poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
})

export const metadata = {
  title: "Greenyas Consultancy Services & Solutions",
  description: "Digital marketing, real estate & legal solutions under one roof.",
  openGraph: {
    title: "Greenyas Consultancy Services & Solutions",
    description: "Digital marketing, real estate & legal solutions under one roof.",
    url: "https://greenyas.com",
    siteName: "Greenyas Consultancy Services & Solutions",
    images: [
      {
        url: "/favicon.ico",
        width: 32,
        height: 32,
        alt: "Greenyas Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1F3A",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${_inter.variable} ${_poppins.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
