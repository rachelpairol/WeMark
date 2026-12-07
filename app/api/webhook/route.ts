import { NextResponse } from "next/server"
import Stripe from "stripe"
import nodemailer from "nodemailer"
import { escapeHtml } from "@/lib/escape-html"
import { QUOTE_TYPE } from "@/lib/quotes"
import {
  formatDeliveryDate,
  money,
  partLabel,
  type QuoteLang,
  type QuotePart,
} from "@/lib/quote-message"

// Customization details (shape, color, phrase, sizes…) travel as the Stripe
// product description, so they need the expanded product to be readable here.
function itemDetails(item: Stripe.LineItem): string {
  const product = item.price?.product
  if (!product || typeof product === "string" || !("description" in product)) return ""
  return product.description ?? ""
}

function itemDetailsHtml(item: Stripe.LineItem): string {
  const details = itemDetails(item)
  return details
    ? `<div style="font-size:12px;color:#888;margin-top:4px;line-height:1.5">${escapeHtml(details)}</div>`
    : ""
}

function createTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "we.mark026@gmail.com",
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  })
}

async function handleQuotePayment(session: Stripe.Checkout.Session) {
  const m = session.metadata ?? {}
  const lang: QuoteLang = m.lang === "en" ? "en" : "es"
  const part = (m.part as QuotePart) || "full"
  const paid = session.amount_total ?? 0
  const total = Number(m.total) || paid
  const remaining = part === "deposit" ? Math.max(total - (Number(m.amount) || paid), 0) : 0
  const label = partLabel(part, lang, part === "deposit" ? Number(m.deposit_percent) : undefined)
  const email = session.customer_details?.email ?? session.customer_email ?? ""
  const name = m.customer_name || session.customer_details?.name || ""
  const delivery = formatDeliveryDate(m.delivery_date ?? "", lang)

  // Record the payment on the link so the admin list shows it even before Stripe's counter updates.
  if (typeof session.payment_link === "string") {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
    await stripe.paymentLinks
      .update(session.payment_link, { metadata: { paid_at: String(Date.now()), paid_session: session.id } })
      .catch((err) => console.error("Could not tag payment link:", err))
  }

  const transporter = createTransporter()
  const e = escapeHtml
  const row = (k: string, v: string) =>
    `<tr><td style="padding:4px 0;color:#888;width:150px">${k}</td><td>${v}</td></tr>`

  const ownerEmoji = part === "balance" || part === "full" ? "✅" : "💰"
  const ownerTitle =
    part === "deposit" ? "Anticipo recibido" : part === "balance" ? "Saldo recibido" : "Pago completo recibido"

  await transporter.sendMail({
    from: '"WeMark Orders" <we.mark026@gmail.com>',
    to: "we.mark026@gmail.com",
    subject: `${ownerEmoji} ${ownerTitle} — ${m.quote_id} — ${money(paid)} de ${money(total)} — ${name}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#333">
        <div style="background:#D49B9B;padding:24px;border-radius:8px 8px 0 0;text-align:center">
          <h1 style="color:white;margin:0;font-size:22px">${ownerEmoji} ${ownerTitle}</h1>
        </div>
        <div style="background:#fff;padding:32px;border:1px solid #f0e8e8;border-top:none;border-radius:0 0 8px 8px">
          <table style="width:100%;border-collapse:collapse">
            ${row("Cotización", e(m.quote_id ?? ""))}
            ${row("Cliente", e(name))}
            ${row("WhatsApp", e(m.phone ?? "—"))}
            ${row("Email", e(email || "—"))}
            ${row("Pedido", e(m.description ?? ""))}
            ${delivery ? row("Entrega", e(delivery)) : ""}
            ${row("Pagó ahora", `<strong>${money(paid)}</strong> (${e(label)})`)}
            ${row("Total", money(total))}
            ${row("Falta por cobrar", remaining > 0 ? `<strong style="color:#D49B9B">${money(remaining)}</strong>` : "Nada, está pagado ✅")}
          </table>
          ${remaining > 0 ? `<p style="margin-top:20px;color:#555">El día de la entrega, genera el link del saldo desde <strong>Admin → Cotizaciones</strong> o márcalo como pagado en efectivo/Zelle.</p>` : ""}
          <div style="margin-top:24px;padding:16px;background:#fdf8f8;border-radius:8px;font-size:12px;color:#aaa">Stripe session: ${session.id}</div>
        </div>
      </div>`,
    text: `${ownerTitle} — ${m.quote_id}\n\nCliente: ${name}\nWhatsApp: ${m.phone ?? "—"}\nEmail: ${email || "—"}\nPedido: ${m.description ?? ""}${delivery ? `\nEntrega: ${delivery}` : ""}\n\nPagó ahora: ${money(paid)} (${label})\nTotal: ${money(total)}\nFalta por cobrar: ${money(remaining)}`,
  })

  if (!email) return
  const es = lang === "es"
  const first = e(name.split(" ")[0] ?? "")
  const intro = es
    ? part === "balance"
      ? "Recibimos el pago del saldo de tu pedido. ¡Ya está todo pagado!"
      : part === "deposit"
        ? "Recibimos tu anticipo y ya comenzamos a preparar tu pedido con mucho cariño."
        : "Recibimos tu pago y ya comenzamos a preparar tu pedido con mucho cariño."
    : part === "balance"
      ? "We received your remaining balance. Your order is fully paid!"
      : part === "deposit"
        ? "We received your deposit and have started preparing your order with lots of love."
        : "We received your payment and have started preparing your order with lots of love."

  await transporter.sendMail({
    from: '"WeMark" <we.mark026@gmail.com>',
    to: email,
    subject: es ? `¡Pago recibido! — WeMark ${m.quote_id}` : `Payment received! — WeMark ${m.quote_id}`,
    html: `
      <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#333;background:#fff">
        <div style="background:#D49B9B;padding:32px;text-align:center">
          <h1 style="color:white;margin:0;font-size:28px;letter-spacing:2px">WeMark</h1>
          <p style="color:rgba(255,255,255,0.85);margin:8px 0 0;font-size:13px;letter-spacing:1px">HANDCRAFTED PERSONALIZED GIFTS</p>
        </div>
        <div style="padding:40px 32px">
          <h2 style="color:#D49B9B;margin-top:0;font-size:22px">${es ? `¡Gracias, ${first}!` : `Thank you, ${first}!`} 🌸</h2>
          <p style="line-height:1.7;color:#555">${intro}</p>
          <div style="background:#fdf8f8;border-radius:8px;padding:24px;margin:24px 0">
            <table style="width:100%;border-collapse:collapse;color:#555">
              ${row(es ? "Pedido" : "Order", `${e(m.quote_id ?? "")}<br><span style="font-size:13px">${e(m.description ?? "")}</span>`)}
              ${delivery ? row(es ? "Entrega" : "Delivery", e(delivery)) : ""}
              ${row(es ? "Pagaste" : "You paid", `<strong>${money(paid)}</strong> (${e(label)})`)}
              ${row("Total", money(total))}
              ${remaining > 0 ? row(es ? "Pendiente en la entrega" : "Due on delivery", `<strong style="color:#D49B9B">${money(remaining)}</strong>`) : ""}
            </table>
          </div>
          <p style="line-height:1.7;color:#555">${es ? "Te escribiremos por WhatsApp con las novedades de tu pedido." : "We'll keep you posted on WhatsApp."}</p>
          <div style="border-top:1px solid #f0e8e8;padding-top:24px;margin-top:32px;text-align:center">
            <p style="margin:4px 0"><a href="mailto:we.mark026@gmail.com" style="color:#D49B9B;text-decoration:none">we.mark026@gmail.com</a></p>
            <p style="margin:4px 0">📞 +1 (754) 332-8861</p>
            <p style="margin:4px 0"><a href="https://www.instagram.com/we_mark26" style="color:#D49B9B;text-decoration:none">@we_mark26</a></p>
          </div>
        </div>
        <div style="background:#f9f3f3;padding:16px;text-align:center">
          <p style="color:#aaa;font-size:12px;margin:0">© ${new Date().getFullYear()} WeMark · Handcrafted with love 🌸</p>
        </div>
      </div>`,
    text: `${es ? `¡Gracias, ${name.split(" ")[0]}!` : `Thank you, ${name.split(" ")[0]}!`}\n\n${intro}\n\n${m.quote_id} — ${m.description ?? ""}\n${es ? "Pagaste" : "You paid"}: ${money(paid)} (${label})\nTotal: ${money(total)}${remaining > 0 ? `\n${es ? "Pendiente en la entrega" : "Due on delivery"}: ${money(remaining)}` : ""}\n\nWeMark · +1 (754) 332-8861`,
  })
}

export async function POST(request: Request) {
  const body = await request.text()
  const signature = request.headers.get("stripe-signature")

  if (!signature) {
    return NextResponse.json({ error: "No signature" }, { status: 400 })
  }

  let event: Stripe.Event

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : "Webhook error"
    return NextResponse.json({ error: message }, { status: 400 })
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session

    // Payment Links created from the admin quotes page.
    if (session.metadata?.wemark_type === QUOTE_TYPE) {
      try {
        await handleQuotePayment(session)
      } catch (err) {
        console.error("Error processing quote payment:", err)
      }
      return NextResponse.json({ received: true })
    }

    try {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
      const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
        limit: 100,
        expand: ["data.price.product"],
      })
      // raw = as typed by the customer (plain-text parts); meta = escaped for HTML.
      const raw = session.metadata || {}
      const meta: Record<string, string> = Object.fromEntries(
        Object.entries(raw).map(([key, value]) => [key, escapeHtml(value)])
      )
      const itemsText = lineItems.data
        .map((item) => {
          const details = itemDetails(item)
          return `- ${item.description} x${item.quantity}${details ? `\n  ${details}` : ""}`
        })
        .join("\n")
      const totalPaid = (session.amount_total ?? 0) / 100

      const itemsRowsHtml = lineItems.data
        .map(
          (item) =>
            `<tr>
              <td style="padding:8px 0;border-bottom:1px solid #f0e8e8;color:#555">${escapeHtml(item.description)}${itemDetailsHtml(item)}</td>
              <td style="padding:8px 0;border-bottom:1px solid #f0e8e8;text-align:center;color:#888">x${item.quantity}</td>
              <td style="padding:8px 0;border-bottom:1px solid #f0e8e8;text-align:right;font-weight:bold">${((item.amount_total ?? 0) / 100).toFixed(2)} USD</td>
            </tr>`
        )
        .join("")

      const transporter = createTransporter()

      // ── Email to store owner ──────────────────────────────────────────────
      const ownerHtml = `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#333">
          <div style="background:#D49B9B;padding:24px;border-radius:8px 8px 0 0;text-align:center">
            <h1 style="color:white;margin:0;font-size:24px">🎉 Nueva Venta en WeMark</h1>
          </div>
          <div style="background:#fff;padding:32px;border:1px solid #f0e8e8;border-top:none;border-radius:0 0 8px 8px">
            <h2 style="color:#D49B9B;margin-top:0">Datos del Cliente</h2>
            <table style="width:100%;border-collapse:collapse">
              <tr><td style="padding:4px 0;color:#888;width:140px">Nombre</td><td>${meta.firstName} ${meta.lastName}</td></tr>
              <tr><td style="padding:4px 0;color:#888">Email</td><td>${escapeHtml(session.customer_email ?? "—")}</td></tr>
              <tr><td style="padding:4px 0;color:#888">Teléfono</td><td>${meta.phone || "—"}</td></tr>
            </table>
            <h2 style="color:#D49B9B;margin-top:24px">Dirección de Envío</h2>
            <p style="margin:0;line-height:1.6">
              ${meta.address}${meta.address2 ? `, ${meta.address2}` : ""}<br>
              ${meta.city}, ${meta.state} ${meta.zip}<br>
              ${meta.country}
            </p>
            <h2 style="color:#D49B9B;margin-top:24px">Productos</h2>
            <table style="width:100%;border-collapse:collapse">
              <thead>
                <tr style="color:#888;font-size:12px;text-transform:uppercase">
                  <th style="text-align:left;padding-bottom:8px">Producto</th>
                  <th style="text-align:center;padding-bottom:8px">Cant.</th>
                  <th style="text-align:right;padding-bottom:8px">Total</th>
                </tr>
              </thead>
              <tbody>${itemsRowsHtml}</tbody>
            </table>
            <div style="margin-top:16px;text-align:right">
              <span style="font-size:20px;font-weight:bold;color:#D49B9B">Total: $${totalPaid.toFixed(2)} USD</span>
            </div>
            ${meta.drive_folder ? `
              <h2 style="color:#D49B9B;margin-top:24px">📷 Fotos del cliente</h2>
              <a href="${meta.drive_folder}" target="_blank" style="display:inline-block;padding:10px 20px;background:#D49B9B;color:white;border-radius:8px;text-decoration:none;font-weight:bold;font-size:14px">
                📷 Ver fotos en Cloudinary
              </a>
            ` : ""}
            <div style="margin-top:24px;padding:16px;background:#fdf8f8;border-radius:8px;font-size:12px;color:#aaa">
              Stripe session: ${session.id}
            </div>
          </div>
        </div>`

      await transporter.sendMail({
        from: '"WeMark Orders" <we.mark026@gmail.com>',
        to: "we.mark026@gmail.com",
        subject: `🛍️ Nueva orden — $${totalPaid.toFixed(2)} USD — ${raw.firstName} ${raw.lastName}`,
        html: ownerHtml,
        text: `Nueva orden WeMark\n\nCliente: ${raw.firstName} ${raw.lastName}\nEmail: ${session.customer_email}\nTeléfono: ${raw.phone || "—"}\n\nProductos:\n${itemsText}\n\nEnvío:\n${raw.address}${raw.address2 ? `, ${raw.address2}` : ""}, ${raw.city}, ${raw.state} ${raw.zip}, ${raw.country}\n\nTotal: $${totalPaid.toFixed(2)} USD${raw.drive_folder ? `\n\nFotos: ${raw.drive_folder}` : ""}`,
      })

      // ── Confirmation email to customer ────────────────────────────────────
      if (session.customer_email) {
        const customerHtml = `
          <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#333;background:#fff">
            <div style="background:#D49B9B;padding:32px;text-align:center">
              <h1 style="color:white;margin:0;font-size:28px;letter-spacing:2px">WeMark</h1>
              <p style="color:rgba(255,255,255,0.85);margin:8px 0 0;font-size:13px;letter-spacing:1px">HANDCRAFTED PERSONALIZED GIFTS</p>
            </div>
            <div style="padding:40px 32px">
              <h2 style="color:#D49B9B;margin-top:0;font-size:22px">¡Gracias por tu pedido, ${meta.firstName}! 🌸</h2>
              <p style="line-height:1.7;color:#555">
                Hemos recibido tu orden y ya estamos comenzando a preparar tu pedido personalizado con todo el cariño del mundo.
                Nos comunicaremos contigo en las próximas 24 horas para confirmar los detalles de personalización.
              </p>
              <div style="background:#fdf8f8;border-radius:8px;padding:24px;margin:24px 0">
                <h3 style="margin-top:0;color:#D49B9B;font-size:15px;text-transform:uppercase;letter-spacing:1px">Tu pedido</h3>
                <table style="width:100%;border-collapse:collapse">
                  ${lineItems.data.map((item) => `
                    <tr>
                      <td style="padding:8px 0;border-bottom:1px solid #f0e8e8;color:#555">${escapeHtml(item.description)}${itemDetailsHtml(item)}</td>
                      <td style="padding:8px 0;border-bottom:1px solid #f0e8e8;text-align:center;color:#888">x${item.quantity}</td>
                      <td style="padding:8px 0;border-bottom:1px solid #f0e8e8;text-align:right;font-weight:bold;color:#333">$${((item.amount_total ?? 0) / 100).toFixed(2)}</td>
                    </tr>
                  `).join("")}
                  <tr>
                    <td colspan="2" style="padding:12px 0 0;font-weight:bold;color:#333">Total pagado</td>
                    <td style="padding:12px 0 0;text-align:right;font-size:18px;font-weight:bold;color:#D49B9B">$${totalPaid.toFixed(2)} USD</td>
                  </tr>
                </table>
              </div>
              <div style="background:#fdf8f8;border-radius:8px;padding:24px;margin:24px 0">
                <h3 style="margin-top:0;color:#D49B9B;font-size:15px;text-transform:uppercase;letter-spacing:1px">Dirección de envío</h3>
                <p style="margin:0;color:#555;line-height:1.7">
                  ${meta.address}${meta.address2 ? `, ${meta.address2}` : ""}<br>
                  ${meta.city}, ${meta.state} ${meta.zip}<br>
                  ${meta.country}
                </p>
              </div>
              <p style="line-height:1.7;color:#555">
                Tu pedido será enviado en <strong>3–5 días hábiles</strong> una vez confirmados los detalles. ¡Estamos emocionados de crear algo especial para ti!
              </p>
              <div style="border-top:1px solid #f0e8e8;padding-top:24px;margin-top:32px;text-align:center">
                <p style="color:#888;font-size:13px;margin:0 0 8px">¿Tienes preguntas? Con gusto te ayudamos:</p>
                <p style="margin:4px 0"><a href="mailto:we.mark026@gmail.com" style="color:#D49B9B;text-decoration:none">we.mark026@gmail.com</a></p>
                <p style="margin:4px 0">📞 +1 (754) 332-8861</p>
                <p style="margin:4px 0"><a href="https://www.instagram.com/we_mark26" style="color:#D49B9B;text-decoration:none">@we_mark26</a></p>
              </div>
            </div>
            <div style="background:#f9f3f3;padding:16px;text-align:center">
              <p style="color:#aaa;font-size:12px;margin:0">© ${new Date().getFullYear()} WeMark · Handcrafted with love 🌸</p>
            </div>
          </div>`

        await transporter.sendMail({
          from: '"WeMark" <we.mark026@gmail.com>',
          to: session.customer_email,
          subject: `¡Tu pedido de WeMark está confirmado! — #${session.id.slice(-8).toUpperCase()}`,
          html: customerHtml,
          text: `¡Gracias por tu pedido, ${raw.firstName}!\n\nHemos recibido tu orden y ya estamos preparando tu pedido personalizado.\n\nNos comunicaremos contigo en las próximas 24 horas.\n\nTu pedido:\n${itemsText}\n\nTotal pagado: $${totalPaid.toFixed(2)} USD\n\n¿Preguntas? Escríbenos a we.mark026@gmail.com o llámanos al +1 (754) 332-8861.\n\nCon cariño,\nEl equipo de WeMark`,
        })
      }
    } catch (err) {
      console.error("Error processing order:", err)
    }
  }

  return NextResponse.json({ received: true })
}
