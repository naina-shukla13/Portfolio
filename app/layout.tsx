import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Naina Shukla - Software Developer & AI Enthusiast",
  description:
    "B.Tech CSE (AI) student | Full-stack developer | AI & Web enthusiast. Check out my projects and experience.",
  keywords: "developer, AI, MERN, React, Node.js, portfolio",
  openGraph: {
    title: "Naina Shukla - Software Developer",
    description: "Passionate about AI, full-stack development, and building impactful tech solutions",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased bg-background text-foreground`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
