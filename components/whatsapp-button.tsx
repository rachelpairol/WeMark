"use client"

import { usePathname } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { whatsappLink } from "@/lib/whatsapp"
import { WhatsAppIcon } from "@/components/whatsapp-icon"

// Floating click-to-chat button on every public page (free: plain wa.me link).
export function WhatsAppButton() {
  const pathname = usePathname()
  const { locale } = useI18n()
  const es = locale === "es"

  if (pathname?.startsWith("/admin") || pathname?.startsWith("/pricing-calculator")) return null

  return (
    <a
      href={whatsappLink(es ? "¡Hola WeMark! Quiero información sobre un regalo personalizado." : "Hi WeMark! I'd like info about a personalized gift.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={es ? "Escríbenos por WhatsApp" : "Message us on WhatsApp"}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:shadow-xl"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  )
}
