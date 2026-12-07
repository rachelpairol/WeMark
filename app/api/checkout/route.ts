import { NextResponse } from "next/server"
import Stripe from "stripe"
import { MAX_LINE_QUANTITY, priceCartItem } from "@/lib/pricing"

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  customization?: string
  config?: unknown
  photos?: string[]
}

const FREE_SHIPPING_THRESHOLD = 100
const SHIPPING_PRICE = 12

export async function POST(request: Request) {
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
    const { items, customerInfo, driveFolderUrl } = await request.json()

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 })
    }

    // Recompute every price on the server; the browser's price is ignored.
    const pricedItems: CartItem[] = []
    for (const item of items as CartItem[]) {
      const unitPrice = priceCartItem(item)
      const quantity = Number(item?.quantity)
      if (unitPrice == null || unitPrice <= 0) {
        return NextResponse.json(
          {
            error:
              "Uno de los productos de tu carrito ya no es válido. Quítalo y vuelve a agregarlo. / One of the items in your cart is no longer valid. Please remove it and add it again.",
          },
          { status: 400 }
        )
      }
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_LINE_QUANTITY) {
        return NextResponse.json({ error: "Invalid quantity" }, { status: 400 })
      }
      if (unitPrice !== item.price) {
        console.warn(`Checkout price mismatch for ${item.id}: client ${item.price}, server ${unitPrice}`)
      }
      pricedItems.push({ ...item, name: String(item.name ?? "").slice(0, 200), price: unitPrice, quantity })
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")

    const photoMetadata: Record<string, string> = {}
    let photoIndex = 1
    for (const item of pricedItems) {
      if (Array.isArray(item.photos) && item.photos.length) {
        for (const url of item.photos) {
          photoMetadata[`photo_${String(photoIndex).padStart(2, "0")}`] = url
          photoIndex++
          if (photoIndex > 30) break
        }
      }
    }

    const lineItems = pricedItems.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
          ...(item.customization && { description: String(item.customization).slice(0, 1000) }),
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }))

    const subtotal = pricedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

    if (subtotal < FREE_SHIPPING_THRESHOLD) {
      lineItems.push({
        price_data: {
          currency: "usd",
          product_data: { name: "Standard Shipping" },
          unit_amount: SHIPPING_PRICE * 100,
        },
        quantity: 1,
      })
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      customer_email: customerInfo.email,
      metadata: {
        firstName: customerInfo.firstName,
        lastName: customerInfo.lastName,
        phone: customerInfo.phone || "",
        address: customerInfo.address,
        address2: customerInfo.address2 || "",
        city: customerInfo.city,
        state: customerInfo.state,
        zip: customerInfo.zip,
        country: customerInfo.country,
        drive_folder: driveFolderUrl || "",
        ...photoMetadata,
      },
      success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/checkout`,
    })

    return NextResponse.json({ url: session.url })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error"
    console.error("Stripe checkout error:", message)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
