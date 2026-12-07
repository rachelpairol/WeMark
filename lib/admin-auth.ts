import { cookies } from "next/headers"
import type { NextResponse } from "next/server"

// proxy.ts guards the /admin pages; API routes under /api/admin check here.
export async function isAdmin(): Promise<boolean> {
  const token = (await cookies()).get("admin_token")?.value
  const expected = process.env.ADMIN_TOKEN
  return Boolean(token && expected && token === expected)
}

export function setAdminCookie(response: NextResponse): NextResponse {
  response.cookies.set("admin_token", process.env.ADMIN_TOKEN!, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  })
  return response
}
