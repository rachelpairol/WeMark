"use client"

import { usePathname } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { whatsappLink } from "@/lib/whatsapp"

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
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.38 9.38 0 0 1-1.44-5.02c0-5.19 4.23-9.42 9.43-9.42a9.4 9.4 0 0 1 9.42 9.43c0 5.2-4.23 9.43-9.42 9.43m8.02-17.45A11.27 11.27 0 0 0 12.05.75C5.8.75.7 5.84.7 12.1c0 2 .52 3.95 1.52 5.67L.6 23.67l6.04-1.58a11.3 11.3 0 0 0 5.41 1.38h.01c6.25 0 11.34-5.09 11.35-11.35 0-3.03-1.18-5.88-3.33-8.03" />
      </svg>
    </a>
  )
}
