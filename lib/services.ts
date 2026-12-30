export interface Service {
  id: string
  name: string
  nameEs: string
  description: string
  descriptionEs: string
  /** Omit until there is a real photo: the shop shows a decorated placeholder. */
  image?: string
  /** The image is a drawing, not a photo of our work: shown with an "illustrative" label. */
  illustrative?: boolean
  /** More photos of real work, shown as thumbnails next to the main image. */
  gallery?: string[]
  details: string[]
  detailsEs: string[]
  formFields: {
    key: string
    label: string
    labelEs: string
    type: "text" | "textarea" | "select" | "number"
    options?: string[]
    required?: boolean
  }[]
}

export const services: Service[] = [
  // ── Personalized gifts ────────────────────────────────────────────────────
  {
    id: "surprise-gifts",
    name: "Surprise Breakfasts & Gifts",
    nameEs: "Desayunos y Regalos Sorpresa",
    description: "Surprise breakfast trays and gift sets with balloon décor, plush toys and personalized details. For birthdays, anniversaries and special dates — for him, for her, for anyone.",
    descriptionEs: "Desayunos sorpresa y sets de regalo con globos, peluches y detalles personalizados. Para cumpleaños, aniversarios y fechas especiales — para él, para ella, para quien quieras sorprender.",
    image: "/Images/regalo-sorpresa-aniversario.webp",
    gallery: ["/Images/regalo-te-amo-mama.webp", "/Images/regalo-rosas-globo.webp", "/Images/regalo-cumpleanos-perfume.webp", "/Images/regalo-globo-elefante.webp", "/Images/regalo-globo-fotos.webp", "/Images/regalo-globo-azul-osito.webp", "/Images/regalo-globo-azul-amore.webp", "/Images/regalo-elefante-rosa.webp"],
    details: [
      "Surprise breakfast trays",
      "Personalized balloons & bubble balloons",
      "Custom-named plush toys",
      "Pickup or delivery available",
    ],
    detailsEs: [
      "Bandejas de desayuno sorpresa",
      "Globos y globo burbuja personalizados",
      "Peluches personalizados con nombre",
      "Pickup o delivery disponible",
    ],
    formFields: [
      { key: "occasion", label: "Occasion", labelEs: "Ocasión", type: "select", options: ["Birthday / Cumpleaños", "Anniversary / Aniversario", "For Him / Para Él", "Special Date / Fecha Especial", "Other / Otro"], required: true },
      { key: "type", label: "What would you like included?", labelEs: "¿Qué te gustaría incluir?", type: "select", options: ["Breakfast tray / Bandeja de desayuno", "Balloon décor / Globos", "Plush toy / Peluche personalizado", "A mix of everything / Combinación"], required: true },
      { key: "personalization", label: "Name(s) or message to personalize", labelEs: "Nombre(s) o mensaje para personalizar", type: "text", required: true },
      { key: "fulfillment", label: "Pickup or delivery?", labelEs: "¿Pickup o delivery?", type: "select", options: ["Pickup", "Delivery"], required: true },
      { key: "details", label: "Tell us more — date, colors, theme, budget", labelEs: "Cuéntanos más — fecha, colores, tema, presupuesto", type: "textarea" },
    ],
  },
  {
    id: "cards-invitations",
    name: "Cards & Invitations",
    nameEs: "Tarjetas e Invitaciones",
    description: "Handmade greeting cards, pop-up cards, invitations and thank-you cards with custom phrases, names and matching envelopes.",
    descriptionEs: "Tarjetas hechas a mano, tarjetas pop-up, invitaciones y tarjetas de agradecimiento con frases y nombres a tu gusto, y sobres a juego.",
    image: "/Images/papeleria.jpg.jpeg",
    gallery: ["/Images/tarjeta-feliz-cumpleanos.webp"],
    details: [
      "Birthday, love & special-date cards",
      "Invitations for any event",
      "Thank-you cards & matching envelopes",
      "Single pieces or bulk orders",
    ],
    detailsEs: [
      "Tarjetas de cumpleaños, amor y fechas especiales",
      "Invitaciones para cualquier evento",
      "Tarjetas de agradecimiento y sobres a juego",
      "Por pieza o en cantidad",
    ],
    formFields: [
      { key: "type", label: "What do you need?", labelEs: "¿Qué necesitas?", type: "select", options: ["Greeting card / Tarjeta de regalo", "Pop-up / 3D card / Tarjeta pop-up", "Invitations / Invitaciones", "Thank-you cards / Tarjetas de agradecimiento", "Custom envelopes / Sobres personalizados", "Other / Otro"], required: true },
      { key: "quantity", label: "Quantity", labelEs: "Cantidad", type: "number", required: true },
      { key: "occasion", label: "Event or occasion", labelEs: "Evento u ocasión", type: "text", required: true },
      { key: "details", label: "Text, names, colors and date needed", labelEs: "Texto, nombres, colores y para qué fecha la necesitas", type: "textarea", required: true },
    ],
  },
  {
    id: "event-favors",
    name: "Event Favors",
    nameEs: "Recuerditos para Eventos",
    description: "Personalized favors for baby showers, baptisms, birthdays, weddings and quinceañeras: little boxes, bags, tags, toppers and thank-you cards that match your theme.",
    descriptionEs: "Recuerditos personalizados para baby shower, bautizos, cumpleaños, bodas y quinceañeras: cajitas, bolsitas, etiquetas, toppers y tarjetitas de agradecimiento con el tema de tu evento.",
    image: "/Images/recuerditos-baby-shower.webp",
    illustrative: true,
    details: [
      "Designed around your theme & colors",
      "Boxes, bags, tags & toppers",
      "Priced per unit — from 12 pieces",
      "Ready before your event",
    ],
    detailsEs: [
      "Diseñados con el tema y colores de tu evento",
      "Cajitas, bolsitas, etiquetas y toppers",
      "Precio por unidad — desde 12 piezas",
      "Listos antes de tu evento",
    ],
    formFields: [
      { key: "event", label: "Event", labelEs: "Evento", type: "select", options: ["Baby Shower", "Baptism / Bautizo", "Birthday / Cumpleaños", "Wedding / Boda", "Quinceañera", "Graduation / Graduación", "Other / Otro"], required: true },
      { key: "type", label: "What kind of favor?", labelEs: "¿Qué tipo de recuerdito?", type: "select", options: ["Little boxes / Cajitas", "Bags / Bolsitas", "Tags & toppers / Etiquetas y toppers", "Thank-you cards / Tarjetitas", "Not sure, recommend me / No sé, recomiéndame"], required: true },
      { key: "quantity", label: "How many guests / pieces? (min. 12)", labelEs: "¿Cuántos invitados / piezas? (mín. 12)", type: "number", required: true },
      { key: "date", label: "Event date", labelEs: "Fecha del evento", type: "text", required: true },
      { key: "details", label: "Theme, colors, names and ideas", labelEs: "Tema, colores, nombres e ideas", type: "textarea" },
    ],
  },
  {
    id: "gift-boxes",
    name: "Gift Boxes & Envelopes",
    nameEs: "Cajas y Sobres Personalizados",
    description: "Gift boxes, envelopes and bags personalized with phrases, names and decoration — ready to fill and give.",
    descriptionEs: "Cajas de regalo, sobres y bolsas personalizadas con frases, nombres y decoración — listas para llenar y regalar.",
    image: "/Images/cajas.jpg.jpeg",
    gallery: ["/Images/caja-lazo-rojo.webp", "/Images/caja-grande-lazo.webp", "/Images/caja-feliz-cumple.webp", "/Images/caja-dorada-dia-padre.webp"],
    details: [
      "Personalized phrases & names",
      "Boxes, envelopes & gift bags",
      "We provide the box or use yours",
      "Wrapped & ready to gift",
    ],
    detailsEs: [
      "Frases y nombres personalizados",
      "Cajas, sobres y bolsas de regalo",
      "Proveemos la caja o usamos la tuya",
      "Lista para regalar con presentación elegante",
    ],
    formFields: [
      { key: "product", label: "What do you need?", labelEs: "¿Qué necesitas?", type: "select", options: ["Gift box / Caja de regalo", "Envelope / Sobre decorado", "Gift bag / Bolsa de regalo", "Box with gifts inside / Caja con regalos adentro"], required: true },
      { key: "occasion", label: "Occasion", labelEs: "Ocasión", type: "select", options: ["Birthday / Cumpleaños", "Anniversary / Aniversario", "Baby Shower", "Graduation / Graduación", "Other / Otro"], required: true },
      { key: "hasBox", label: "Do you have the box or need us to provide it?", labelEs: "¿Tienes la caja o la proveemos nosotros?", type: "select", options: ["I have my own / Tengo la mía", "Please provide it / Proveerla ustedes"], required: true },
      { key: "phrase", label: "Phrase or message to personalize", labelEs: "Frase o mensaje para personalizar", type: "textarea", required: true },
      { key: "details", label: "Colors, theme or additional ideas", labelEs: "Colores, tema o ideas adicionales", type: "textarea" },
    ],
  },

  // ── For businesses ────────────────────────────────────────────────────────
  {
    id: "business-cards",
    name: "Business Cards",
    nameEs: "Tarjetas de Presentación",
    description: "Professional business cards designed and printed for your brand.",
    descriptionEs: "Tarjetas de presentación profesionales, diseñadas e impresas para tu marca.",
    image: "/Images/tarjetas.jpg.jpeg",
    details: [
      "5 card styles available",
      "Upload your design or let us create it",
      "Digital proof before printing",
      "Multiple quantities available",
    ],
    detailsEs: [
      "5 estilos de tarjeta disponibles",
      "Sube tu diseño o deja que lo creemos nosotros",
      "Prueba digital antes de imprimir",
      "Varias cantidades disponibles",
    ],
    formFields: [
      { key: "quantity", label: "Quantity", labelEs: "Cantidad", type: "select", options: ["25", "50", "100", "250", "500", "Other"], required: true },
      { key: "hasDesign", label: "Do you have a design ready?", labelEs: "¿Tienes diseño listo?", type: "select", options: ["Yes, I'll send it", "No, I need a design"], required: true },
      { key: "finish", label: "Finish", labelEs: "Acabado", type: "select", options: ["Matte / Mate", "Glossy / Brillante"] },
      { key: "details", label: "Additional details or ideas", labelEs: "Detalles adicionales o ideas", type: "textarea" },
    ],
  },
  {
    id: "logo-printing",
    name: "Stickers, Logos & Labels",
    nameEs: "Stickers, Logos y Etiquetas",
    description: "Your logo or design cut on vinyl or sticker paper: brand stickers to seal boxes and envelopes, thank-you labels and product tags.",
    descriptionEs: "Tu logo o diseño cortado en vinyl o papel sticker: stickers de marca para cerrar cajas y sobres, etiquetas de agradecimiento y de producto.",
    image: "/Images/logos.jpg",
    details: [
      "Brand stickers for boxes & envelopes",
      "Thank-you & product labels",
      "Regular & textile vinyl",
      "Custom sizes, colors & quantities",
    ],
    detailsEs: [
      "Stickers de marca para cajas y sobres",
      "Etiquetas de agradecimiento y de producto",
      "Vinyl regular y textil",
      "Tamaños, colores y cantidades a tu medida",
    ],
    formFields: [
      { key: "type", label: "What do you need?", labelEs: "¿Qué necesitas?", type: "select", options: ["Logo on vinyl", "Brand stickers / Thank-you stickers", "Product labels / Etiquetas", "Textile vinyl (for clothing)", "Other"], required: true },
      { key: "quantity", label: "Quantity", labelEs: "Cantidad", type: "number", required: true },
      { key: "size", label: "Approximate size (e.g. 2×2 inches)", labelEs: "Tamaño aproximado (ej. 2×2 pulgadas)", type: "text" },
      { key: "design", label: "Describe your design or logo — or share a link to your file", labelEs: "Describe tu diseño o logo — o comparte un link a tu archivo", type: "textarea", required: true },
    ],
  },
  {
    id: "custom-tshirts",
    name: "Custom T-Shirts",
    nameEs: "Camisetas Personalizadas",
    description: "T-shirts personalized with textile vinyl. Names, phrases, logos and custom designs — by unit or in bulk.",
    descriptionEs: "Camisetas personalizadas con vinyl textil. Nombres, frases, logos y diseños a tu gusto — por unidad o en cantidad.",
    image: "/Images/camisetas.jpg",
    gallery: ["/Images/camiseta-papa-del-rey.webp", "/Images/camiseta-capitulo-12.webp"],
    details: [
      "High-durability textile vinyl",
      "All colors & sizes available",
      "Single units or bulk orders",
      "Washes well — long lasting",
    ],
    detailsEs: [
      "Vinyl textil de alta duración",
      "Todos los colores y tallas disponibles",
      "Por unidad o pedidos en cantidad",
      "Resiste el lavado — resultado duradero",
    ],
    formFields: [
      { key: "quantity", label: "How many t-shirts?", labelEs: "¿Cuántas camisetas?", type: "number", required: true },
      { key: "sizes", label: "Sizes needed (e.g. S×2, M×1, L×3)", labelEs: "Tallas necesarias (ej. S×2, M×1, L×3)", type: "text", required: true },
      { key: "shirtColor", label: "T-shirt color(s)", labelEs: "Color(es) de camiseta", type: "text", required: true },
      { key: "design", label: "Describe your design, phrase or logo", labelEs: "Describe tu diseño, frase o logo", type: "textarea", required: true },
    ],
  },
]
