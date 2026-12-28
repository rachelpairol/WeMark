"use client"

import React from "react"

import { useState } from "react"
import { Check, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useI18n } from "@/lib/i18n"

export function ContactFormClient() {
  const { t, locale } = useI18n()
  const es = locale === "es"
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const payload = {
      name: formData.get("name") as string,
      email: formData.get("contactEmail") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error("Failed")
      setSubmitted(true)
    } catch {
      setError(es ? "Algo salió mal. Inténtalo de nuevo o escríbenos por WhatsApp." : "Something went wrong. Please try again or message us on WhatsApp.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-border bg-card p-8 text-center flex flex-col items-center justify-center min-h-[400px]">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
          <Check className="h-8 w-8 text-primary" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-foreground">
          {t("contact.sent")}
        </h3>
        <p className="mt-2 text-muted-foreground">
          {t("contact.sentDesc")}
        </p>
        <Button
          variant="outline"
          className="mt-6 bg-transparent"
          onClick={() => setSubmitted(false)}
        >
          {t("contact.sendAnother")}
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-border bg-card p-6">
      <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
        {t("contact.formTitle")}
      </h2>
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">{t("contact.name")}</Label>
            <Input id="name" name="name" required placeholder={t("contact.namePlaceholder")} className="mt-1" />
          </div>
          <div>
            <Label htmlFor="contactEmail">{t("contact.email")}</Label>
            <Input id="contactEmail" name="contactEmail" type="email" required placeholder={t("contact.emailPlaceholder")} className="mt-1" />
          </div>
        </div>
        <div>
          <Label htmlFor="subject">{t("contact.subject")}</Label>
          <Input id="subject" name="subject" required placeholder={t("contact.subjectPlaceholder")} className="mt-1" />
        </div>
        <div>
          <Label htmlFor="message">{t("contact.message")}</Label>
          <Textarea
            id="message"
            name="message"
            required
            placeholder={t("contact.messagePlaceholder")}
            rows={6}
            className="mt-1"
          />
        </div>
        {error && (
          <p className="text-sm text-destructive bg-destructive/10 rounded-lg px-4 py-3">{error}</p>
        )}
        <Button type="submit" className="w-full gap-2" size="lg" disabled={isSubmitting}>
          {isSubmitting ? t("contact.sending") : t("contact.send")}
          {!isSubmitting && <Send className="h-4 w-4" />}
        </Button>
      </div>
    </form>
  )
}
