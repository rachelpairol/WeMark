// Shared by the admin UI (WhatsApp text) and the server (Stripe labels, emails).
// Amounts are in cents.

export type QuoteLang = "es" | "en"
export type QuotePart = "deposit" | "balance" | "full"
export type QuoteStatus = "awaiting" | "deposit-paid" | "paid" | "cancelled"

export type QuoteLink = {
  id: string
  url: string
  part: QuotePart
  amount: number
  active: boolean
  paid: boolean
  createdAt: number
}

export type Quote = {
  id: string
  customerName: string
  phone: string
  description: string
  total: number
  depositPercent: number
  deliveryDate: string
  lang: QuoteLang
  createdAt: number
  manualPayment: string
  links: QuoteLink[]
  paidAmount: number
  balanceDue: number
  status: QuoteStatus
}

export const money = (cents: number) => `$${(cents / 100).toFixed(2)}`

export function formatDeliveryDate(date: string, lang: QuoteLang): string {
  if (!date) return ""
  const d = new Date(`${date}T12:00:00`)
  if (Number.isNaN(d.getTime())) return date
  return d.toLocaleDateString(lang === "es" ? "es-US" : "en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
  })
}

export function partLabel(part: QuotePart, lang: QuoteLang, percent?: number): string {
  if (lang === "es") {
    if (part === "deposit") return `Anticipo${percent ? ` (${percent}%)` : ""}`
    if (part === "balance") return "Saldo pendiente"
    return "Pago completo"
  }
  if (part === "deposit") return `Deposit${percent ? ` (${percent}%)` : ""}`
  if (part === "balance") return "Remaining balance"
  return "Full payment"
}

/** wa.me wants digits only, with country code; 10-digit numbers are assumed US. */
export function whatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "")
  return digits.length === 10 ? `1${digits}` : digits
}

export function quoteMessage(quote: Quote, link: QuoteLink): string {
  const es = quote.lang === "es"
  const first = quote.customerName.split(" ")[0]
  const delivery = formatDeliveryDate(quote.deliveryDate, quote.lang)

  if (link.part === "balance") {
    return es
      ? `¡Hola ${first}! 🎁 Tu pedido de WeMark (${quote.id}) está listo.\n\nSaldo pendiente: ${money(link.amount)}\nPuedes pagarlo de forma segura aquí:\n${link.url}\n\n¡Gracias por confiar en nosotros! 💕`
      : `Hi ${first}! 🎁 Your WeMark order (${quote.id}) is ready.\n\nRemaining balance: ${money(link.amount)}\nYou can pay it securely here:\n${link.url}\n\nThank you for trusting us! 💕`
  }

  const lines: string[] = []
  if (es) {
    lines.push(`¡Hola ${first}! 🌸 Aquí está tu cotización de WeMark (${quote.id}):`, "", quote.description, "")
    lines.push(`Total: ${money(quote.total)}`)
    if (link.part === "deposit") {
      lines.push(`Anticipo (${quote.depositPercent}%) para empezar: ${money(link.amount)}`)
      lines.push(`Resto (${money(quote.total - link.amount)}) el día de la entrega.`)
    }
    if (delivery) lines.push(`Entrega: ${delivery}`)
    lines.push("", link.part === "deposit" ? "Puedes pagar el anticipo de forma segura aquí:" : "Puedes pagar de forma segura aquí:", link.url)
    if (link.part === "deposit") {
      lines.push("", "El anticipo no es reembolsable una vez empezado el trabajo, porque compramos los materiales para tu pedido.")
    }
    lines.push("", "¡Gracias! 💕")
  } else {
    lines.push(`Hi ${first}! 🌸 Here is your WeMark quote (${quote.id}):`, "", quote.description, "")
    lines.push(`Total: ${money(quote.total)}`)
    if (link.part === "deposit") {
      lines.push(`Deposit (${quote.depositPercent}%) to get started: ${money(link.amount)}`)
      lines.push(`The rest (${money(quote.total - link.amount)}) is due on delivery day.`)
    }
    if (delivery) lines.push(`Delivery: ${delivery}`)
    lines.push("", link.part === "deposit" ? "You can pay the deposit securely here:" : "You can pay securely here:", link.url)
    if (link.part === "deposit") {
      lines.push("", "The deposit is non-refundable once work has started, since we buy the materials for your order.")
    }
    lines.push("", "Thank you! 💕")
  }
  return lines.join("\n")
}
