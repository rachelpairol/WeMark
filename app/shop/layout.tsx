import type { Metadata } from "next"

// The shop page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  // An object title keeps the "| WeMark" suffix on nested pages like /shop/shadow-boxes.
  title: { absolute: "Shop Personalized Gifts | WeMark", template: "%s | WeMark" },
  description:
    "Shop handmade personalized gifts in Miami: paper-rose shadow boxes, surprise breakfasts, cards and invitations, event favors, gift boxes, business cards and custom t-shirts.",
  alternates: { canonical: "/shop" },
}

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children
}
