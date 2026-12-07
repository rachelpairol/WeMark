import { NextResponse } from "next/server"
import { z } from "zod"
import { isAdmin } from "@/lib/admin-auth"
import { createQuoteLink, getStripe, listQuotes, newQuoteId, getQuote } from "@/lib/quotes"

const QuoteSchema = z.object({
  customerName: z.string().trim().min(1).max(100),
  phone: z.string().trim().min(7).max(30),
  description: z.string().trim().min(1).max(480),
  total: z.number().positive().max(10000),
  depositPercent: z.number().int().min(10).max(100),
  deliveryDate: z
    .string()
    .regex(/^(\d{4}-\d{2}-\d{2})?$/)
    .default(""),
  lang: z.enum(["es", "en"]),
})

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    return NextResponse.json({ quotes: await listQuotes(getStripe()) })
  } catch (err) {
    console.error("List quotes error:", err)
    return NextResponse.json({ error: "No se pudieron cargar las cotizaciones." }, { status: 500 })
  }
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const parsed = QuoteSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: "Revisa los datos de la cotización." }, { status: 400 })
  }

  const input = { ...parsed.data, total: Math.round(parsed.data.total * 100) }
  const part = input.depositPercent >= 100 ? "full" : "deposit"
  const amount = part === "full" ? input.total : Math.round((input.total * input.depositPercent) / 100)
  if (amount < 50) {
    return NextResponse.json({ error: "El monto a cobrar debe ser de al menos $0.50." }, { status: 400 })
  }

  try {
    const stripe = getStripe()
    const quoteId = newQuoteId()
    await createQuoteLink(stripe, quoteId, input, part, amount, Date.now())
    const result = await getQuote(stripe, quoteId)
    return NextResponse.json({ quote: result?.quote ?? null })
  } catch (err) {
    console.error("Create quote error:", err)
    return NextResponse.json({ error: "Stripe no pudo crear el link de pago." }, { status: 500 })
  }
}
