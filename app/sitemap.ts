import type { MetadataRoute } from "next"
import { products } from "@/lib/products"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/customize/shadow-boxes", "/about", "/contact", "/materiales", "/calculadora"]
  return [
    ...pages.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : path === "/shop" ? 0.9 : 0.6,
    })),
    ...products.map((p) => ({ url: `${SITE_URL}/product/${p.id}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ]
}
