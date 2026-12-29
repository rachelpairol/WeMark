import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductDetail } from "@/components/product-detail"
import { products, getProductById } from "@/lib/products"
import { JsonLd, productJsonLd } from "@/components/json-ld"

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = getProductById(id)
  if (!product) return { title: "Product Not Found" }
  return {
    title: `${product.name} | WeMark`,
    description: product.description,
    alternates: { canonical: `/product/${product.id}` },
    openGraph: {
      type: "website",
      siteName: "WeMark",
      title: product.name,
      description: product.description,
      url: `/product/${product.id}`,
      images: [{ url: encodeURI(product.image), alt: product.name }],
    },
  }
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = getProductById(id)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ProductDetail product={product} />
      </main>
      <Footer />
      <JsonLd data={productJsonLd(product)} />
    </div>
  )
}
