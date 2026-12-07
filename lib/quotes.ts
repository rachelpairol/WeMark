import Stripe from "stripe"
import {
  partLabel,
  type Quote,
  type QuoteLang,
  type QuoteLink,
  type QuotePart,
  type QuoteStatus,
} from "@/lib/quote-message"

// Quotes are stored in Stripe itself, with no database: each quote is one or more
// Payment Links (deposit, balance or full) that share `metadata.quote_id`.
// A link can be paid only once; Stripe counts completed sessions per link.

export const QUOTE_TYPE = "quote"

export function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY!)
}

export type QuoteInput = {
  customerName: string
  phone: string
  description: string
  total: number
  depositPercent: number
  deliveryDate: string
  lang: QuoteLang
}

export function newQuoteId(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
  let id = ""
  for (let i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)]
  return `Q-${id}`
}

export async function createQuoteLink(
  stripe: Stripe,
  quoteId: string,
  input: QuoteInput,
  part: QuotePart,
  amount: number,
  createdAt: number
): Promise<Stripe.PaymentLink> {
  const es = input.lang === "es"
  const label = partLabel(part, input.lang, part === "deposit" ? input.depositPercent : undefined)
  const metadata: Record<string, string> = {
    wemark_type: QUOTE_TYPE,
    quote_id: quoteId,
    part,
    amount: String(amount),
    total: String(input.total),
    deposit_percent: String(input.depositPercent),
    customer_name: input.customerName,
    phone: input.phone,
    description: input.description,
    delivery_date: input.deliveryDate,
    lang: input.lang,
    created_at: String(createdAt),
    link_created_at: String(Date.now()),
  }

  return stripe.paymentLinks.create({
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: amount,
          product_data: {
            name: `WeMark ${quoteId} — ${label}`,
            description: input.description,
          },
        },
      },
    ],
    metadata,
    payment_intent_data: { description: `WeMark ${quoteId} — ${label}`, metadata },
    restrictions: { completed_sessions: { limit: 1 } },
    phone_number_collection: { enabled: true },
    inactive_message: es
      ? "Este link de pago ya no está disponible. Escríbenos por WhatsApp al +1 (754) 332-8861."
      : "This payment link is no longer available. Message us on WhatsApp at +1 (754) 332-8861.",
    after_completion: {
      type: "hosted_confirmation",
      hosted_confirmation: {
        custom_message: es
          ? "¡Gracias! Recibimos tu pago y te enviamos la confirmación por email. Te escribiremos por WhatsApp con las novedades de tu pedido. 💕"
          : "Thank you! We received your payment and emailed you a confirmation. We'll keep you posted on WhatsApp. 💕",
      },
    },
  })
}

function isPaid(link: Stripe.PaymentLink): boolean {
  return Boolean(link.metadata.paid_at) || (link.restrictions?.completed_sessions.count ?? 0) >= 1
}

function toQuoteLink(link: Stripe.PaymentLink): QuoteLink {
  return {
    id: link.id,
    url: link.url,
    part: (link.metadata.part as QuotePart) || "full",
    amount: Number(link.metadata.amount) || 0,
    active: link.active,
    paid: isPaid(link),
    createdAt: Number(link.metadata.link_created_at || link.metadata.created_at) || 0,
  }
}

function buildQuote(links: Stripe.PaymentLink[]): Quote {
  // The first link (deposit or full) carries the quote's own data and any manual payment.
  const sorted = [...links].sort(
    (a, b) => Number(a.metadata.link_created_at || 0) - Number(b.metadata.link_created_at || 0)
  )
  const base = sorted.find((l) => l.metadata.part !== "balance") ?? sorted[0]
  const m = base.metadata
  const quoteLinks = sorted.map(toQuoteLink)
  const total = Number(m.total) || 0
  const manualPayment = m.manual_payment || ""
  const paidOnline = quoteLinks.filter((l) => l.paid).reduce((sum, l) => sum + l.amount, 0)
  const paidAmount = manualPayment ? total : Math.min(paidOnline, total)
  const balanceDue = Math.max(total - paidAmount, 0)

  let status: QuoteStatus
  if (balanceDue === 0) status = "paid"
  else if (paidAmount > 0) status = "deposit-paid"
  else if (quoteLinks.some((l) => l.active && !l.paid)) status = "awaiting"
  else status = "cancelled"

  return {
    id: m.quote_id,
    customerName: m.customer_name || "",
    phone: m.phone || "",
    description: m.description || "",
    total,
    depositPercent: Number(m.deposit_percent) || 100,
    deliveryDate: m.delivery_date || "",
    lang: m.lang === "en" ? "en" : "es",
    createdAt: Number(m.created_at) || 0,
    manualPayment,
    links: quoteLinks,
    paidAmount,
    balanceDue,
    status,
  }
}

async function listQuoteLinks(stripe: Stripe): Promise<Stripe.PaymentLink[]> {
  const all = await stripe.paymentLinks.list({ limit: 100 }).autoPagingToArray({ limit: 1000 })
  return all.filter((l) => l.metadata.wemark_type === QUOTE_TYPE && l.metadata.quote_id)
}

export async function listQuotes(stripe: Stripe): Promise<Quote[]> {
  const groups = new Map<string, Stripe.PaymentLink[]>()
  for (const link of await listQuoteLinks(stripe)) {
    const id = link.metadata.quote_id
    groups.set(id, [...(groups.get(id) ?? []), link])
  }
  return [...groups.values()].map(buildQuote).sort((a, b) => b.createdAt - a.createdAt)
}

export async function getQuote(
  stripe: Stripe,
  quoteId: string
): Promise<{ quote: Quote; links: Stripe.PaymentLink[] } | null> {
  const links = (await listQuoteLinks(stripe)).filter((l) => l.metadata.quote_id === quoteId)
  if (links.length === 0) return null
  return { quote: buildQuote(links), links }
}

export function quoteInputFrom(quote: Quote): QuoteInput {
  return {
    customerName: quote.customerName,
    phone: quote.phone,
    description: quote.description,
    total: quote.total,
    depositPercent: quote.depositPercent,
    deliveryDate: quote.deliveryDate,
    lang: quote.lang,
  }
}
