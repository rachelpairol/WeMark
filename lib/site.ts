/** Public site address. Set NEXT_PUBLIC_BASE_URL when the own domain is live. */
export const SITE_URL = (process.env.NEXT_PUBLIC_BASE_URL || "https://we-mark.vercel.app").replace(/\/$/, "")

/** Public business details, shared by the contact page data and structured data for Google. */
export const BUSINESS = {
  name: "WeMark",
  description: "Personalized gifts and creative stationery handmade in South Florida: paper-rose shadow boxes, surprise gifts, cards and event favors.",
  email: "we.mark026@gmail.com",
  phones: ["+1-754-332-8861", "+1-786-599-6309"],
  region: "FL",
  country: "US",
  areaServed: "South Florida",
  sameAs: [
    "https://www.instagram.com/we_mark26",
    "https://www.tiktok.com/@wemark37",
    "https://www.etsy.com/listing/4459002418",
  ],
} as const
