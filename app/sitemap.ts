import type { MetadataRoute } from "next"
import { products } from "@/lib/products"
import { SITE_URL } from "@/lib/site"

const CUSTOMIZE_CATEGORIES = ["shadow-boxes", "surprise-gifts", "business-cards", "custom-tshirts"]

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  })

  return [
    page("/", 1, "weekly"),
    page("/shop", 0.9, "weekly"),
    page("/shop/shadow-boxes", 0.9, "weekly"),
    ...CUSTOMIZE_CATEGORIES.map((c) => page(`/customize/${c}`, 0.8)),
    ...products.map((p) => page(`/product/${p.id}`, 0.7)),
    page("/about", 0.5),
    page("/contact", 0.5),
    page("/calculadora", 0.4),
    page("/materiales", 0.4),
  ]
}
