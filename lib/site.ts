// Public facts about the business, shared by metadata, sitemap and structured data.

/** Canonical site origin, without a trailing slash. Set NEXT_PUBLIC_BASE_URL in production. */
export const SITE_URL = (process.env.NEXT_PUBLIC_BASE_URL || "https://we-mark.vercel.app").replace(/\/$/, "")

export const SITE_NAME = "WeMark"

export const SITE_DESCRIPTION =
  "Handmade personalized gifts in Miami: paper-rose shadow box frames, surprise breakfasts, cards and invitations, event favors, custom boxes and envelopes."

export const BUSINESS = {
  email: "we.mark026@gmail.com",
  phones: ["+1-754-332-8861", "+1-786-599-6309"],
  city: "Miami",
  region: "FL",
  country: "US",
  sameAs: ["https://www.instagram.com/we_mark26", "https://www.tiktok.com/@wemark37"],
}
