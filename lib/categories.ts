import { products } from "@/lib/products"
import { SHADOW_BOX_BASE_PRICE } from "@/lib/pricing"

export type CategoryKind = "catalog" | "configurator" | "quote"
export type CategoryGroup = "gifts" | "business"

export interface CategoryEntry {
  id: string
  kind: CategoryKind
  group: CategoryGroup
  serviceId?: string
}

export const categoryGroups: { id: CategoryGroup; title: string; titleEs: string; subtitle: string; subtitleEs: string }[] = [
  {
    id: "gifts",
    title: "Personalized Gifts",
    titleEs: "Regalos Personalizados",
    subtitle: "Frames, surprise breakfasts, cards, favors and boxes — handmade with creative stationery.",
    subtitleEs: "Cuadros, desayunos sorpresa, tarjetas, recuerditos y cajas — hechos a mano con papelería creativa.",
  },
  {
    id: "business",
    title: "For Your Business",
    titleEs: "Para Tu Negocio",
    subtitle: "Business cards, stickers, labels and custom apparel for your brand.",
    subtitleEs: "Tarjetas de presentación, stickers, etiquetas y ropa personalizada para tu marca.",
  },
]

export const categoryOrder: CategoryEntry[] = [
  { id: "shadow-boxes", kind: "catalog", group: "gifts" },
  { id: "surprise-gifts", kind: "configurator", group: "gifts", serviceId: "surprise-gifts" },
  { id: "cards-invitations", kind: "quote", group: "gifts", serviceId: "cards-invitations" },
  { id: "event-favors", kind: "quote", group: "gifts", serviceId: "event-favors" },
  { id: "gift-boxes", kind: "quote", group: "gifts", serviceId: "gift-boxes" },
  { id: "business-cards", kind: "configurator", group: "business", serviceId: "business-cards" },
  { id: "logo-printing", kind: "quote", group: "business", serviceId: "logo-printing" },
  { id: "custom-tshirts", kind: "configurator", group: "business", serviceId: "custom-tshirts" },
]

export const shadowBoxCategory = {
  name: "Shadow Box Frames",
  nameEs: "Cuadros Shadow Box",
  image: "/Images/cuadro-elefante-bebe.webp",
  gallery: ["/Images/cuadro-san-valentin-fotos.webp", "/Images/cuadro-corazon-collage.webp", "/Images/cuadro-corazon-playa.webp", "/Images/cuadro-cumpleanos-princesa.webp", "/Images/cuadro-cumpleanos-azul.webp", "/Images/cuadro-dia-madres-morado.webp", "/Images/cuadro-vaquerita.webp", "/Images/cuadro-perrito-azul.webp", "/Images/hero-mariposa.webp", "/Images/3-IMG_2883 (1).jpg"],
  description:
    "Personalized frames with paper roses for Mother's Day, Valentine's Day, birthdays, Baby Showers, anniversaries, graduations and more.",
  descriptionEs:
    "Cuadros personalizados con rosas de papel para el Día de la Madre, San Valentín, cumpleaños, Baby Shower, aniversarios, graduaciones y más.",
  // Lowest price a customer can actually pay: the configurator base or the cheapest catalog box.
  priceFrom: Math.min(SHADOW_BOX_BASE_PRICE, ...products.map((p) => p.price)),
}
