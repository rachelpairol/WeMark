import { NextResponse } from "next/server"
import { z } from "zod"
import { isAdmin } from "@/lib/admin-auth"
import { setAdminPassword } from "@/lib/admin-settings"

const Schema = z.object({ password: z.string().min(8).max(200) })

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const parsed = Schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: "La contraseña debe tener al menos 8 caracteres." }, { status: 400 })
  }

  try {
    await setAdminPassword(parsed.data.password)
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("Change password error:", err)
    return NextResponse.json({ error: "No se pudo guardar la contraseña." }, { status: 500 })
  }
}
