"use client"

import type { ReactNode } from "react"
import { Instagram, Mail, MapPin, Phone, ShoppingBag } from "lucide-react"
import { ContactFormClient } from "@/components/contact-form-client"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"
import { whatsappLink } from "@/lib/whatsapp"

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.59-2.6 2.6 2.6 0 0 1 3.38-2.48V9.66a5.73 5.73 0 0 0-.79-.05 5.69 5.69 0 0 0-5.69 5.69A5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.69-5.69V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.25-1.48Z" />
    </svg>
  )
}

function InfoRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        {icon}
      </div>
      <div>
        <p className="font-medium text-foreground">{label}</p>
        <div className="text-muted-foreground">{children}</div>
      </div>
    </div>
  )
}

const linkClass = "hover:text-primary transition-colors"

export function ContactContent() {
  const { t, locale } = useI18n()
  const es = locale === "es"

  const social = [
    { href: "https://www.instagram.com/we_mark26", label: "Instagram", icon: <Instagram className="h-5 w-5" /> },
    { href: "https://www.tiktok.com/@wemark37", label: "TikTok", icon: <TikTokIcon className="h-5 w-5" /> },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="text-center mb-10">
        <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl text-balance">
          {t("contact.title")}
        </h1>
        <p className="mt-4 max-w-xl mx-auto text-muted-foreground leading-relaxed">
          {t("contact.subtitle")}
        </p>
        <Button asChild size="lg" className="mt-8 gap-2 text-base font-semibold">
          <a href={whatsappLink(es ? "¡Hola WeMark! Quiero hacer un pedido personalizado." : "Hi WeMark! I'd like a custom order.")} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="h-5 w-5" />
            {es ? "Escríbenos por WhatsApp" : "Message us on WhatsApp"}
          </a>
        </Button>
        <p className="mt-3 text-sm text-muted-foreground">
          {es ? "Respondemos en minutos." : "We reply within minutes."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <ContactFormClient />

        <div className="space-y-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">{t("contact.infoTitle")}</h2>
            <div className="space-y-5">
              <InfoRow icon={<Phone className="h-5 w-5" />} label={es ? "Teléfono y WhatsApp" : "Phone & WhatsApp"}>
                <a href="tel:+17543328861" className={`block ${linkClass}`}>+1 (754) 332-8861</a>
                <a href="tel:+17865996309" className={`block ${linkClass}`}>+1 (786) 599-6309</a>
              </InfoRow>
              <InfoRow icon={<Mail className="h-5 w-5" />} label={es ? "Correo" : "Email"}>
                <a href="mailto:we.mark026@gmail.com" className={linkClass}>we.mark026@gmail.com</a>
              </InfoRow>
              <InfoRow icon={<MapPin className="h-5 w-5" />} label={t("contact.location")}>
                {es ? "Sur de Florida" : "South Florida"}
              </InfoRow>
              <InfoRow icon={<ShoppingBag className="h-5 w-5" />} label={es ? "También nos encuentras en" : "Also find us on"}>
                <a href="https://www.etsy.com/listing/4459002418" target="_blank" rel="noopener noreferrer" className={`block ${linkClass}`}>
                  {es ? "Etsy: cuadros personalizados" : "Etsy: custom shadow boxes"}
                </a>
                <a href="https://amzn.to/4fb8vW2" target="_blank" rel="nofollow sponsored noopener noreferrer" className={`block ${linkClass}`}>
                  {es ? "Amazon: kits para hacerlo tú" : "Amazon: DIY kits"}
                </a>
              </InfoRow>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-4">{t("contact.followUs")}</h3>
            <div className="flex gap-3">
              {social.map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="font-serif text-lg font-semibold text-foreground">{t("contact.customOrders")}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t("contact.customOrdersDesc")}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
