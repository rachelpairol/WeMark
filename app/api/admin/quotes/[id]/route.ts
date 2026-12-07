import { NextResponse } from "next/server"
import { z } from "zod"
import { isAdmin } from "@/lib/admin-auth"
import { createQuoteLink, getQuote, getStripe, quoteInputFrom } from "@/lib/quotes"

const ActionSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("balance") }),
  z.object({ action: z.literal("mark-paid"), method: z.enum(["cash", "zelle", "other"]) }),
  z.object({ action: z.literal("cancel") }),
])

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { id } = await params
  const parsed = ActionSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: "Acción no válida." }, { status: 400 })
  const body = parsed.data

  try {
    const stripe = getStripe()
    const found = await getQuote(stripe, id)
    if (!found) return NextResponse.json({ error: "Cotización no encontrada." }, { status: 404 })
    const { quote, links } = found
    const openLinks = links.filter(
      (l) => l.active && !l.metadata.paid_at && (l.restrictions?.completed_sessions.count ?? 0) === 0
    )

    if (body.action === "balance") {
      if (quote.paidAmount === 0 || quote.balanceDue === 0) {
        return NextResponse.json(
          { error: "Solo se genera el saldo cuando el anticipo ya está pagado y falta dinero." },
          { status: 400 }
        )
      }
      // Reuse an unpaid balance link instead of creating a second one.
      if (!quote.links.some((l) => l.part === "balance" && l.active && !l.paid)) {
        await createQuoteLink(stripe, quote.id, quoteInputFrom(quote), "balance", quote.balanceDue, quote.createdAt)
      }
    }

    if (body.action === "mark-paid" || body.action === "cancel") {
      for (const link of openLinks) {
        await stripe.paymentLinks.update(link.id, { active: false })
      }
    }

    if (body.action === "mark-paid") {
      const base = links.find((l) => l.metadata.part !== "balance") ?? links[0]
      await stripe.paymentLinks.update(base.id, {
        metadata: { manual_payment: body.method, manual_paid_at: String(Date.now()) },
      })
    }

    const updated = await getQuote(stripe, id)
    return NextResponse.json({ quote: updated?.quote ?? null })
  } catch (err) {
    console.error("Quote action error:", err)
    return NextResponse.json({ error: "Stripe no pudo completar la acción." }, { status: 500 })
  }
}
