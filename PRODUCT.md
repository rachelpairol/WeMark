# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: Latino families in South Florida who find WeMark through Instagram or WhatsApp. They want a personalized gift for a specific occasion (birthday, Mother's or Father's Day, baby shower, anniversary, Valentine's) and want to order it easily, often from a phone, in Spanish or English.

Secondary: small business owners who need business cards, stickers/labels or custom t-shirts.

Tertiary: other crafters, served by free tools (pricing calculator at `/calculadora`, materials page at `/materiales`). Kept apart from the customer-facing home page.

## Product Purpose

Turn Instagram and WhatsApp interest into orders for handmade personalized gifts and creative stationery. Success means a visitor understands what WeMark makes, trusts the quality from real photos, and orders or asks for a quote without friction.

## Positioning

- Handmade, one of a kind: each paper-rose shadow box is built by hand with the customer's photos, names and dates.
- Close, personal service in Spanish and English, mostly over WhatsApp, like a family workshop.
- Clear prices: shadow boxes have fixed prices; other products get a quick quote.
- Fast local delivery in South Florida, good for last-minute gifts.

## Operating Context

Visitors arrive mostly on mobile from Instagram and WhatsApp links. Orders happen through the shop and configurators (cart, Stripe checkout), quote requests, or a WhatsApp chat. The owner manages quotes and payment links from an admin area.

## Capabilities and Constraints

- Catalog groups: Gifts (Shadow Boxes, Surprise Gifts, Cards & Invitations, Event Favors, Gift Boxes & Envelopes) and For Your Business (Business Cards, Stickers/Logos/Labels, Custom T-Shirts).
- Shadow boxes: fixed-price catalog and configurator. Other products: configurator or quote form.
- Checkout with Stripe; 50% deposit option on quotes; owner email alerts.
- Bilingual EN/ES throughout.
- Only free services; the domain is the only acceptable cost.
- Stack: Next.js (App Router), React, TypeScript, Tailwind 3, shadcn/ui, hosted on Vercel.
- Open decisions: own domain and move off Vercel Hobby; delivery area limits; whether to show licensed characters or customers' faces (so far avoided unless the customer agrees).

## Brand Commitments

- Name: WeMark ("Made just for you"). Keep the existing logo.
- Keep the soft pink/coral identity.
- Always bilingual (Spanish and English).
- Voice: warm, close, handmade.

## Evidence on Hand

- Real order photos in `public/Images/` and originals in `fotos-originales/` (not in git): shadow boxes (baby elephant "Isabella", butterfly, pink heart), surprise gifts with balloons, cards, gift boxes, t-shirts, workshop process frames.
- Event Favors uses an illustrative image (marked as such) until real photos exist.
- No press, metrics or written testimonials beyond what the site already shows; do not invent any.

## Product Principles

1. Real work sells: lead with real photos of finished orders.
2. Ordering must feel as easy as a WhatsApp message.
3. Speak to the customer in their language, warmly.
4. Price clarity builds trust.
5. Crafter tools help the brand but never distract buyers.
