import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Poppins } from "next/font/google"
import "./globals.css"

// Headings / serif italic (exists already)
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
})

// Brand title font (Poppins 400-700)
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})

export const metadata: Metadata = {
  title: "MetalCow Robotics • Part Sport, Part Technology, 100% Awesome",
  description: "FIRST Robotics team providing McLean County students hands-on STEM education since 2011.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      {/* Arial remains body default, Poppins / Playfair available via CSS vars */}
      <body>{children}</body>
    </html>
  )
}
