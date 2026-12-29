import type { Product } from "@/components/cart-context"
import { BUSINESS, SITE_URL } from "@/lib/site"

/** Renders schema.org structured data. `<` is escaped so the JSON can't close the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}

const abs = (path: string) => `${SITE_URL}${encodeURI(path)}`

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: BUSINESS.name,
  description: BUSINESS.description,
  url: SITE_URL,
  logo: abs("/icon.png"),
  image: abs("/opengraph-image.jpg"),
  email: BUSINESS.email,
  telephone: BUSINESS.phones[0],
  priceRange: "$$",
  address: { "@type": "PostalAddress", addressRegion: BUSINESS.region, addressCountry: BUSINESS.country },
  areaServed: { "@type": "Place", name: BUSINESS.areaServed },
  sameAs: BUSINESS.sameAs,
}

export function productJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: abs(product.image),
    category: product.category,
    brand: { "@type": "Brand", name: BUSINESS.name },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/product/${product.id}`,
      price: product.price.toFixed(2),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      seller: { "@id": `${SITE_URL}/#business` },
    },
  }
}
