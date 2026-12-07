import { NextResponse } from "next/server"
import { verifyAdminPassword } from "@/lib/admin-settings"
import { setAdminCookie } from "@/lib/admin-auth"

export async function POST(request: Request) {
  const { password } = await request.json().catch(() => ({ password: "" }))

  if (!process.env.ADMIN_TOKEN) {
    return NextResponse.json({ error: "Server misconfigured" }, { status: 500 })
  }

  let ok = false
  try {
    ok = await verifyAdminPassword(typeof password === "string" ? password : "")
  } catch (err) {
    console.error("Admin login error:", err)
    return NextResponse.json({ error: "Could not verify password" }, { status: 500 })
  }
  if (!ok) {
    return NextResponse.json({ error: "Incorrect password" }, { status: 401 })
  }

  return setAdminCookie(NextResponse.json({ success: true }))
}
