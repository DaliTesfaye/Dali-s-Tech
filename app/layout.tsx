import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import SnowEffect from "@/components/sections/SnowEffect"


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Dali's Tech",
  description: "Modern developer portfolio by Dali.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} antialiased scroll-smooth`}
    >
      <body className="min-h-screen bg-background text-foreground">
        <SnowEffect />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}