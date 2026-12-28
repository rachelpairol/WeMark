/** Public site address. Set NEXT_PUBLIC_BASE_URL when the own domain is live. */
export const SITE_URL = (process.env.NEXT_PUBLIC_BASE_URL || "https://we-mark.vercel.app").replace(/\/$/, "")
