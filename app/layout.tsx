import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { AOSProvider } from "@/components/aos-provider"
import { AnimatedBackground } from "@/components/animated-background"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "UTC Decoration - Home Decor Solutions | مصنع زجاج حديد المونيوم ستيل",
  description:
    "UTC's mission is to conduct a thorough study of its clients' needs through a careful and professional assessment to provide the best services related to all aspects of home decor. Glass factory, Iron factory, Stainless steel factory, Aluminum factory, Glass accessories, Mirrors, Steel, Iron, Awnings, Stair railings, Balcony railings, Laser cutting, Decorations, Wood decorations, Car parking. مصنع زجاج، مصنع حديد، مصنع ستيل، مصنع المونيوم، اكسسورات زجاج، مرايا، درابزين، قص ليزر، ديكورات، مواقف سيارات.",
  keywords: "glass factory, iron factory, stainless steel factory, aluminum factory, glass accessories, glass, mirrors, steel, iron, awnings, canopies, stair railings, balcony railings, laser cutting, decorations, interior design, wood decorations, wooden decorations, car parking, parking solutions, مصنع زجاج, مصنع حديد, مصنع ستنليس ستيل, مصنع المونيوم, اكسورات زجاج, زجاج, مرايا, ستيل, حديد, مظلات, درابزين ادراج, درابزين بلوكونات, قص ليزر, ديكورات, ديكورات خشب, مواقف سيارات, home decor, aluminum services, steel services, glass services, decoration, railings, parking canopies, UTC decoration, glass manufacturing, iron manufacturing, stainless steel manufacturing, aluminum manufacturing, glass decorations, stair handrails, balcony handrails, laser cut, interior decoration, wood interior, parking design, parking layout",
  authors: [{ name: "UTC Decoration" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
    languages: {
      'en': '/',
      'ar': '/',
    },
  },
  openGraph: {
    title: "UTC Decoration - Home Decor Solutions | مصنع زجاج حديد المونيوم ستيل",
    description: "Providing the best services related to all aspects of home decor including aluminum, steel, glass, and decoration services. Glass factory, Iron factory, Stainless steel factory, Aluminum factory, Glass accessories, Mirrors, Steel, Iron, Awnings, Stair railings, Balcony railings, Laser cutting, Decorations, Wood decorations, Car parking. مصنع زجاج، مصنع حديد، مصنع ستيل، مصنع المونيوم، اكسسورات زجاج، مرايا، درابزين، قص ليزر، ديكورات، مواقف سيارات.",
    type: "website",
    locale: 'en_US',
    alternateLocale: 'ar_SA',
  },
  twitter: {
    card: 'summary_large_image',
    title: "UTC Decoration - Home Decor Solutions | مصنع زجاج حديد المونيوم ستيل",
    description: "Glass factory, Iron factory, Stainless steel factory, Aluminum factory, Glass accessories, Mirrors, Steel, Iron, Awnings, Stair railings, Balcony railings, Laser cutting, Decorations, Wood decorations, Car parking. مصنع زجاج، مصنع حديد، مصنع ستيل، مصنع المونيوم، اكسسورات زجاج، مرايا، درابزين، قص ليزر، ديكورات، مواقف سيارات.",
  },
  icons: {
    icon: [
      { url: "/images/logo-20utc-20decoration.png", type: "image/png", sizes: "32x32" },
      { url: "/images/logo-20utc-20decoration.png", type: "image/png", sizes: "64x64" },
    ],
    apple: [
      { url: "/images/logo-20utc-20decoration.png", sizes: "180x180" },
    ],
  },
    generator: 'v0.app'
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0066FF",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className={`${inter.className} antialiased`}>
        {/* Animated background for entire site */}
        <AnimatedBackground />
        {/* Initialize scroll animations */}
        <AOSProvider />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
