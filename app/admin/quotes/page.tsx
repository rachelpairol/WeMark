"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import {
  ArrowLeft, Check, Copy, Loader2, MessageCircle, RefreshCw, X, Banknote, Link2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  formatDeliveryDate,
  money,
  partLabel,
  quoteMessage,
  whatsappNumber,
  type Quote,
  type QuoteLang,
  type QuoteLink,
  type QuoteStatus,
} from "@/lib/quote-message"

const STATUS: Record<QuoteStatus, { label: string; className: string }> = {
  awaiting: { label: "Esperando pago", className: "bg-amber-100 text-amber-800" },
  "deposit-paid": { label: "Anticipo pagado", className: "bg-blue-100 text-blue-800" },
  paid: { label: "Pagada", className: "bg-green-100 text-green-800" },
  cancelled: { label: "Cancelada", className: "bg-zinc-200 text-zinc-600" },
}

const MANUAL: Record<string, string> = { cash: "efectivo", zelle: "Zelle", other: "otro medio" }

const EMPTY_FORM = {
  customerName: "",
  phone: "",
  description: "",
  total: "",
  depositPercent: "50",
  deliveryDate: "",
  lang: "es" as QuoteLang,
}

const selectClass =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

function whatsappUrl(quote: Quote, link: QuoteLink) {
  return `https://wa.me/${whatsappNumber(quote.phone)}?text=${encodeURIComponent(quoteMessage(quote, link))}`
}

function ShareButtons({ quote, link }: { quote: Quote; link: QuoteLink }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(link.url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="flex flex-wrap gap-2">
      <Button asChild size="sm" className="gap-2 bg-[#25D366] text-white hover:bg-[#1ebe5b]">
        <a href={whatsappUrl(quote, link)} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="h-4 w-4" /> Enviar por WhatsApp
        </a>
      </Button>
      <Button size="sm" variant="outline" className="gap-2" onClick={copy}>
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        {copied ? "Copiado" : "Copiar link"}
      </Button>
    </div>
  )
}

function QuoteCard({
  quote,
  busy,
  onAction,
}: {
  quote: Quote
  busy: boolean
  onAction: (id: string, body: Record<string, string>, confirmText?: string) => void
}) {
  const status = STATUS[quote.status]
  const openLink = quote.links.find((l) => l.active && !l.paid)
  const canBalance = quote.status === "deposit-paid" && !openLink
  const canClose = quote.status === "awaiting" || quote.status === "deposit-paid"
  const delivery = formatDeliveryDate(quote.deliveryDate, "es")

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-muted-foreground">{quote.id}</span>
            <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${status.className}`}>
              {status.label}
            </span>
          </div>
          <h3 className="mt-1 font-serif text-lg font-semibold">{quote.customerName}</h3>
          <p className="text-sm text-muted-foreground">
            {quote.phone}
            {delivery && ` · Entrega: ${delivery}`}
          </p>
        </div>
        <div className="text-right text-sm">
          <div className="text-lg font-bold">{money(quote.total)}</div>
          <div className="text-muted-foreground">Pagado: {money(quote.paidAmount)}</div>
          {quote.balanceDue > 0 && quote.status !== "cancelled" && (
            <div className="font-semibold text-primary">Falta: {money(quote.balanceDue)}</div>
          )}
        </div>
      </div>

      <p className="mt-3 whitespace-pre-line text-sm text-foreground/80">{quote.description}</p>

      <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
        {quote.links.map((l) => (
          <li key={l.id} className="flex items-center gap-2">
            <Link2 className="h-3 w-3" />
            {partLabel(l.part, "es", l.part === "deposit" ? quote.depositPercent : undefined)}{" "}
            {money(l.amount)} —{" "}
            {l.paid ? (
              <span className="font-semibold text-green-700">pagado</span>
            ) : l.active ? (
              <a href={l.url} target="_blank" rel="noopener noreferrer" className="underline">
                pendiente
              </a>
            ) : (
              <span>desactivado</span>
            )}
          </li>
        ))}
        {quote.manualPayment && (
          <li className="flex items-center gap-2">
            <Banknote className="h-3 w-3" /> Resto pagado en {MANUAL[quote.manualPayment] ?? quote.manualPayment}
          </li>
        )}
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
        {openLink && <ShareButtons quote={quote} link={openLink} />}
        {canBalance && (
          <Button size="sm" disabled={busy} onClick={() => onAction(quote.id, { action: "balance" })}>
            Generar link del saldo ({money(quote.balanceDue)})
          </Button>
        )}
        {canClose && (
          <select
            className="h-9 rounded-md border border-input bg-background px-2 text-sm"
            value=""
            disabled={busy}
            onChange={(e) =>
              e.target.value &&
              onAction(
                quote.id,
                { action: "mark-paid", method: e.target.value },
                `¿Marcar ${quote.id} como pagada por completo en ${MANUAL[e.target.value]}? Los links pendientes se desactivarán.`
              )
            }
          >
            <option value="">Marcar pagada en…</option>
            <option value="cash">Efectivo</option>
            <option value="zelle">Zelle</option>
            <option value="other">Otro medio</option>
          </select>
        )}
        {quote.status === "awaiting" && (
          <Button
            size="sm"
            variant="ghost"
            disabled={busy}
            className="gap-1 text-muted-foreground hover:text-destructive"
            onClick={() =>
              onAction(quote.id, { action: "cancel" }, `¿Cancelar ${quote.id}? El link de pago dejará de funcionar.`)
            }
          >
            <X className="h-4 w-4" /> Cancelar
          </Button>
        )}
        {busy && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
      </div>
    </div>
  )
}

export default function QuotesPage() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [quotes, setQuotes] = useState<Quote[] | null>(null)
  const [created, setCreated] = useState<Quote | null>(null)
  const [saving, setSaving] = useState(false)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState("")

  const load = useCallback(async () => {
    setError("")
    const res = await fetch("/api/admin/quotes")
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      setError(data.error ?? "No se pudieron cargar las cotizaciones.")
      setQuotes([])
      return
    }
    setQuotes(data.quotes)
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const set = (key: keyof typeof EMPTY_FORM) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const total = Number(form.total) || 0
  const percent = Number(form.depositPercent)
  const firstPayment = percent >= 100 ? total : Math.round(total * percent) / 100

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError("")
    setCreated(null)
    const res = await fetch("/api/admin/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, total, depositPercent: percent }),
    })
    const data = await res.json().catch(() => ({}))
    setSaving(false)
    if (!res.ok || !data.quote) {
      setError(data.error ?? "No se pudo crear la cotización.")
      return
    }
    setCreated(data.quote)
    setForm(EMPTY_FORM)
    setQuotes((q) => [data.quote, ...(q ?? [])])
  }

  const onAction = async (id: string, body: Record<string, string>, confirmText?: string) => {
    if (confirmText && !window.confirm(confirmText)) return
    setBusyId(id)
    setError("")
    const res = await fetch(`/api/admin/quotes/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
    const data = await res.json().catch(() => ({}))
    setBusyId(null)
    if (!res.ok || !data.quote) {
      setError(data.error ?? "No se pudo completar la acción.")
      return
    }
    setQuotes((q) => (q ?? []).map((x) => (x.id === id ? data.quote : x)))
  }

  const createdLink = created?.links.find((l) => l.active && !l.paid)

  return (
    <div className="min-h-screen bg-secondary/20">
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <Link href="/admin" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Volver al panel
        </Link>
        <h1 className="mt-4 font-serif text-4xl font-bold">Cotizaciones</h1>
        <p className="mt-2 text-muted-foreground">
          Crea una cotización para un pedido acordado por WhatsApp y envíale al cliente un link de pago seguro de Stripe.
        </p>

        {error && (
          <div className="mt-6 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        <form onSubmit={submit} className="mt-8 grid gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="customerName">Nombre del cliente</Label>
            <Input id="customerName" required maxLength={100} value={form.customerName} onChange={set("customerName")} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="phone">WhatsApp del cliente</Label>
            <Input id="phone" required placeholder="754 332 8861" value={form.phone} onChange={set("phone")} />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="description">Descripción del pedido</Label>
            <Textarea
              id="description"
              required
              maxLength={480}
              rows={3}
              placeholder="Cuadro shadow box con luces + desayuno sorpresa para 2"
              value={form.description}
              onChange={set("description")}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="total">Precio total (USD)</Label>
            <Input id="total" required type="number" min="1" step="0.01" value={form.total} onChange={set("total")} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="depositPercent">Forma de pago</Label>
            <select id="depositPercent" className={selectClass} value={form.depositPercent} onChange={set("depositPercent")}>
              <option value="50">50% de anticipo, resto en la entrega</option>
              <option value="30">30% de anticipo, resto en la entrega</option>
              <option value="100">Pago completo por adelantado</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="deliveryDate">Fecha de entrega (opcional)</Label>
            <Input id="deliveryDate" type="date" value={form.deliveryDate} onChange={set("deliveryDate")} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lang">Idioma del cliente</Label>
            <select id="lang" className={selectClass} value={form.lang} onChange={set("lang")}>
              <option value="es">Español</option>
              <option value="en">English</option>
            </select>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
            <p className="text-sm text-muted-foreground">
              {total > 0 &&
                (percent >= 100
                  ? `El cliente pagará ${money(Math.round(total * 100))} ahora.`
                  : `El cliente pagará ${money(Math.round(firstPayment * 100))} ahora y ${money(
                      Math.round(total * 100) - Math.round(firstPayment * 100)
                    )} en la entrega.`)}
            </p>
            <Button type="submit" disabled={saving} className="gap-2">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Crear link de pago
            </Button>
          </div>
        </form>

        {created && createdLink && (
          <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-5">
            <p className="font-semibold text-green-800">
              ✅ Cotización {created.id} creada. Envíale el link a {created.customerName}:
            </p>
            <p className="mt-1 break-all text-sm text-green-900/80">{createdLink.url}</p>
            <div className="mt-3">
              <ShareButtons quote={created} link={createdLink} />
            </div>
          </div>
        )}

        <div className="mt-12 flex items-center justify-between">
          <h2 className="font-serif text-2xl font-semibold">Todas las cotizaciones</h2>
          <Button variant="ghost" size="sm" className="gap-2" onClick={() => { setQuotes(null); load() }}>
            <RefreshCw className="h-4 w-4" /> Actualizar
          </Button>
        </div>

        <div className="mt-4 space-y-4">
          {quotes === null ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Cargando…
            </div>
          ) : quotes.length === 0 ? (
            <p className="text-sm text-muted-foreground">Todavía no hay cotizaciones.</p>
          ) : (
            quotes.map((q) => (
              <QuoteCard key={q.id} quote={q} busy={busyId === q.id} onAction={onAction} />
            ))
          )}
        </div>
      </main>
    </div>
  )
}
