import React from "react"
import type { Metadata } from "next"
import { Cormorant_Garamond, Nunito } from "next/font/google"

import "./globals.css"
import { CartProvider } from "@/components/cart-context"
import { I18nProvider } from "@/lib/i18n"
import { PhotosProvider } from "@/lib/photos-context"
import { WhatsAppButton } from "@/components/whatsapp-button"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
})

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "WeMark | Personalized Gifts & Creative Stationery",
  description:
    "Handmade personalized gifts: shadow box frames with paper roses, surprise breakfasts, cards and invitations, event favors, custom boxes and envelopes.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Lets CSS hide reveal-on-scroll content only when JS can show it again. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className={`${cormorant.variable} ${nunito.variable} font-sans antialiased`}>
        <I18nProvider>
          <CartProvider>
            <PhotosProvider>
              {children}
              <WhatsAppButton />
            </PhotosProvider>
          </CartProvider>
        </I18nProvider>
      </body>
    </html>
  )
}
