import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import {
  OWNER_EMAIL,
  RESET_LINK_MINUTES,
  claimResetEmailSlot,
  createResetToken,
} from "@/lib/admin-settings"

// Sends a one-click sign-in link to the owner's Gmail. The address is fixed, so
// nobody else can receive it; the response is the same whether or not it was sent.
export async function POST(request: Request) {
  const ok = NextResponse.json({ sent: true })

  try {
    if (!(await claimResetEmailSlot())) return ok

    // Never build the link from the request's Host header (it can be spoofed).
    const base =
      process.env.NODE_ENV === "production"
        ? process.env.NEXT_PUBLIC_BASE_URL || "https://we-mark.vercel.app"
        : new URL(request.url).origin
    const link = `${base.replace(/\/$/, "")}/api/admin/magic?t=${encodeURIComponent(await createResetToken())}`

    if (process.env.NODE_ENV !== "production") {
      console.log(`[admin] Recovery link (dev only): ${link}`)
    }
    if (!process.env.GMAIL_APP_PASSWORD) {
      console.error("GMAIL_APP_PASSWORD is not set; recovery email not sent")
      return ok
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: OWNER_EMAIL, pass: process.env.GMAIL_APP_PASSWORD },
    })
    await transporter.sendMail({
      from: `"WeMark Admin" <${OWNER_EMAIL}>`,
      to: OWNER_EMAIL,
      subject: "🔑 Link para entrar al panel de WeMark",
      html: `
        <div style="font-family:sans-serif;max-width:520px;margin:0 auto;color:#333">
          <h2 style="color:#D49B9B">Recuperar acceso al panel</h2>
          <p>Alguien (seguramente tú) pidió entrar al panel de administración sin contraseña.</p>
          <p style="margin:28px 0">
            <a href="${link}" style="background:#D49B9B;color:#fff;padding:12px 22px;border-radius:8px;text-decoration:none;font-weight:bold">Entrar y cambiar la contraseña</a>
          </p>
          <p style="color:#888;font-size:13px">El link vence en ${RESET_LINK_MINUTES} minutos y deja de funcionar cuando cambias la contraseña. Si no fuiste tú, ignora este correo: tu contraseña sigue igual.</p>
        </div>`,
      text: `Recuperar acceso al panel de WeMark\n\nEntra con este link (vence en ${RESET_LINK_MINUTES} minutos):\n${link}\n\nSi no fuiste tú, ignora este correo.`,
    })
  } catch (err) {
    console.error("Recovery email error:", err)
  }

  return ok
}
