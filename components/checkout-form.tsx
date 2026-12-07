"use client"

import React from "react"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCart } from "@/components/cart-context"
import { usePhotos } from "@/lib/photos-context"
import { useI18n } from "@/lib/i18n"
import { useRouter } from "next/navigation"

export function CheckoutForm() {
  const { items, totalPrice } = useCart()
  const { photos, clearPhotos } = usePhotos()
  const { t, locale } = useI18n()
  const es = locale === "es"
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const shipping = totalPrice >= 100 ? 0 : 12
  const total = totalPrice + shipping

  useEffect(() => {
    if (items.length === 0) router.push("/cart")
  }, [items.length, router])

  if (items.length === 0) {
    return null
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const customerInfo = {
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      address: formData.get("address") as string,
      address2: formData.get("address2") as string,
      city: formData.get("city") as string,
      state: formData.get("state") as string,
      zip: formData.get("zip") as string,
      country: formData.get("country") as string,
    }

    try {
      // Upload photos to Cloudinary if any
      let driveFolderUrl: string | null = null
      if (photos.length > 0) {
        const uploadFailed = es
          ? "No pudimos subir tus archivos. Intenta de nuevo o escríbenos a we.mark026@gmail.com."
          : "We couldn't upload your files. Please try again or email us at we.mark026@gmail.com."

        // One file per request: keeps each request under the hosting body-size
        // limit, and a failure never lets the order go through without its files.
        for (let i = 0; i < photos.length; i++) {
          setUploadStatus(
            es ? `Subiendo archivo ${i + 1} de ${photos.length}...` : `Uploading file ${i + 1} of ${photos.length}...`
          )
          const uploadData = new FormData()
          uploadData.append("customerName", `${customerInfo.firstName} ${customerInfo.lastName}`)
          uploadData.append("startIndex", String(i + 1))
          uploadData.append("files", photos[i])
          const uploadRes = await fetch("/api/upload", { method: "POST", body: uploadData })
          const uploadJson = await uploadRes.json().catch(() => null)
          if (!uploadRes.ok || !uploadJson?.folderUrl) throw new Error(uploadFailed)
          driveFolderUrl = uploadJson.folderUrl
        }
        setUploadStatus(null)
      }

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, customerInfo, driveFolderUrl }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error || "Something went wrong")

      clearPhotos()
      window.location.href = data.url
    } catch (err) {
      setUploadStatus(null)
      setError(err instanceof Error ? err.message : "An error occurred. Please try again.")
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/cart"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("checkout.backToCart")}
      </Link>

      <h1 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">{t("checkout.title")}</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Fields */}
        <div className="lg:col-span-2 space-y-8">
          {/* Contact Info */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
              {t("checkout.contactInfo")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">{t("checkout.firstName")}</Label>
                <Input id="firstName" name="firstName" required placeholder="Jane" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="lastName">{t("checkout.lastName")}</Label>
                <Input id="lastName" name="lastName" required placeholder="Doe" className="mt-1" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="email">{t("checkout.email")}</Label>
                <Input id="email" name="email" type="email" required placeholder="jane@example.com" className="mt-1" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="phone">{t("checkout.phone")}</Label>
                <Input id="phone" name="phone" type="tel" placeholder="(555) 123-4567" className="mt-1" />
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
              {t("checkout.shippingAddress")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Label htmlFor="address">{t("checkout.streetAddress")}</Label>
                <Input id="address" name="address" required placeholder="123 Main St" className="mt-1" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="address2">{t("checkout.apt")}</Label>
                <Input id="address2" name="address2" placeholder="Apt 4B" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="city">{t("checkout.city")}</Label>
                <Input id="city" name="city" required placeholder="Miami" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="state">{t("checkout.state")}</Label>
                <Input id="state" name="state" required placeholder="FL" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="zip">{t("checkout.zip")}</Label>
                <Input id="zip" name="zip" required placeholder="33101" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="country">{t("checkout.country")}</Label>
                <Input id="country" name="country" required defaultValue="United States" className="mt-1" />
              </div>
            </div>
          </div>

          {/* Payment — handled by Stripe */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="font-serif text-xl font-semibold text-foreground mb-2">
              {t("checkout.paymentInfo")}
            </h2>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="h-4 w-4 text-primary shrink-0" />
              {es
                ? "Ingresarás los datos de pago de forma segura en el siguiente paso, con Stripe."
                : "Your payment details are entered securely on the next step, powered by Stripe."}
            </p>
          </div>

          {error && (
            <p className="text-sm text-destructive bg-destructive/10 rounded-lg px-4 py-3">{error}</p>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-lg border border-border bg-card p-6">
            <h2 className="font-serif text-xl font-semibold text-foreground">
              {t("cart.orderSummary")}
            </h2>
            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.customization || ""}`}
                  className="flex items-center gap-3"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t("checkout.qty")} {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-2 border-t border-border pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t("cart.subtotal")}</span>
                <span className="text-foreground">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t("cart.shipping")}</span>
                <span className="text-foreground">{shipping === 0 ? t("cart.shippingFree") : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="border-t border-border pt-2">
                <div className="flex justify-between">
                  <span className="font-serif font-semibold text-foreground">{t("cart.total")}</span>
                  <span className="font-serif text-xl font-bold text-foreground">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
            <Button
              type="submit"
              className="w-full mt-6 gap-2"
              size="lg"
              disabled={isSubmitting}
            >
              <Lock className="h-4 w-4" />
              {uploadStatus ?? (isSubmitting
                ? (es ? "Redirigiendo al pago..." : "Redirecting to payment...")
                : (es ? "Continuar al Pago" : "Proceed to Payment"))}
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
