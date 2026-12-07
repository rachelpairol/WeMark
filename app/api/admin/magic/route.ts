import { NextResponse } from "next/server"
import { setAdminCookie } from "@/lib/admin-auth"
import { verifyResetToken } from "@/lib/admin-settings"

export async function GET(request: Request) {
  const url = new URL(request.url)
  const token = url.searchParams.get("t") ?? ""

  let valid = false
  try {
    valid = Boolean(process.env.ADMIN_TOKEN) && (await verifyResetToken(token))
  } catch (err) {
    console.error("Recovery link error:", err)
  }

  if (!valid) {
    return NextResponse.redirect(new URL("/admin/login?link=expired", url.origin))
  }
  return setAdminCookie(NextResponse.redirect(new URL("/admin/account?reset=1", url.origin)))
}
