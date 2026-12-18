/**
 * "Mis materiales" — the tools and supplies WeMark uses, for other makers.
 *
 * Links are Amazon searches for now. Once the Amazon Associates account exists,
 * set NEXT_PUBLIC_AMAZON_TAG (e.g. "wemark-20") and every link carries the tag;
 * the page then also shows the affiliate disclosure. To point an item at one
 * exact product, give it an `asin`.
 */

export interface MaterialItem {
  name: string
  nameEs: string
  note: string
  noteEs: string
  /** Amazon search terms, used when there is no asin. */
  search: string
  asin?: string
}

export interface MaterialGroup {
  id: string
  title: string
  titleEs: string
  intro: string
  introEs: string
  image: string
  items: MaterialItem[]
}

export const AMAZON_TAG = process.env.NEXT_PUBLIC_AMAZON_TAG?.trim() || ""

export function amazonUrl(item: MaterialItem): string {
  const url = item.asin
    ? new URL(`https://www.amazon.com/dp/${encodeURIComponent(item.asin)}`)
    : new URL(`https://www.amazon.com/s?k=${encodeURIComponent(item.search)}`)
  if (AMAZON_TAG) url.searchParams.set("tag", AMAZON_TAG)
  return url.toString()
}

export const materialGroups: MaterialGroup[] = [
  {
    id: "corte",
    title: "Cutting machine & mats",
    titleEs: "Máquina de corte y tapetes",
    intro: "Almost everything we make starts here: roses, letters, vinyl and card details.",
    introEs: "Casi todo lo que hacemos empieza aquí: rosas, letras, vinilo y detalles de las tarjetas.",
    image: "/Images/mat-maquina-corte.webp",
    items: [
      {
        name: "Cricut cutting machine",
        nameEs: "Máquina de corte Cricut",
        note: "Cuts cardstock, vinyl and iron-on with precision.",
        noteEs: "Corta cartulina, vinilo y vinilo textil con precisión.",
        search: "Cricut cutting machine",
      },
      {
        name: "Cutting mats (StandardGrip, LightGrip, StrongGrip)",
        nameEs: "Tapetes de corte (verde, azul y morado)",
        note: "Green for cardstock, blue for thin paper, purple for thick materials.",
        noteEs: "Verde para cartulina, azul para papel delgado, morado para materiales gruesos.",
        search: "Cricut cutting mat variety pack 12x12",
      },
      {
        name: "Weeding tool set",
        nameEs: "Kit de herramientas para depilar vinilo",
        note: "Hook, scraper and tweezers to lift small pieces without tearing them.",
        noteEs: "Gancho, espátula y pinzas para levantar piezas pequeñas sin romperlas.",
        search: "Cricut basic tool set weeding",
      },
    ],
  },
  {
    id: "papel",
    title: "Paper & cardstock",
    titleEs: "Papel y cartulina",
    intro: "Good cardstock makes the difference in roses, cards and boxes.",
    introEs: "Una buena cartulina hace la diferencia en las rosas, las tarjetas y las cajas.",
    image: "/Images/mat-cartulina.webp",
    items: [
      {
        name: "Cardstock 65 lb, 12×12",
        nameEs: "Cartulina de 65 lb, 12×12",
        note: "The weight we use for paper roses: it curls well and holds its shape.",
        noteEs: "El grosor que usamos para las rosas: se enrolla bien y no se deforma.",
        search: "cardstock 65 lb 12x12 assorted colors",
      },
      {
        name: "Mirror / metallic cardstock",
        nameEs: "Cartulina metalizada o espejo",
        note: "For gold and silver letters, box lids and details.",
        noteEs: "Para letras doradas y plateadas, tapas de cajas y detalles.",
        search: "mirror metallic cardstock gold silver 12x12",
      },
      {
        name: "Photo paper",
        nameEs: "Papel fotográfico",
        note: "For the photos inside shadow boxes and cards.",
        noteEs: "Para las fotos que van dentro de los cuadros y las tarjetas.",
        search: "glossy photo paper 4x6",
      },
    ],
  },
  {
    id: "rosas",
    title: "Paper roses",
    titleEs: "Rosas de papel",
    intro: "Our trick: a small drill to roll the roses fast and even.",
    introEs: "Nuestro truco: un taladro pequeño para enrollar las rosas rápido y parejas.",
    image: "/Images/mat-taladro.webp",
    items: [
      {
        name: "Cordless mini drill",
        nameEs: "Taladro inalámbrico pequeño",
        note: "With a slotted quilling tip, it rolls each rose in seconds.",
        noteEs: "Con una punta de quilling ranurada, enrolla cada rosa en segundos.",
        search: "cordless drill small lightweight pink",
      },
      {
        name: "Slotted quilling tool",
        nameEs: "Herramienta de quilling ranurada",
        note: "Fits the drill, or use it by hand.",
        noteEs: "Se pone en el taladro, o úsala a mano.",
        search: "slotted quilling tool paper flowers",
      },
      {
        name: "Hot glue gun & sticks",
        nameEs: "Pistola de silicona caliente y barras",
        note: "To close each rose and glue it to the board.",
        noteEs: "Para cerrar cada rosa y pegarla a la base.",
        search: "mini hot glue gun with glue sticks",
      },
    ],
  },
  {
    id: "cuadros",
    title: "Shadow boxes",
    titleEs: "Cuadros",
    intro: "Deep frames so the roses have room and the glass doesn't crush them.",
    introEs: "Marcos profundos para que las rosas tengan espacio y el vidrio no las aplaste.",
    image: "/Images/mat-rosas.webp",
    items: [
      {
        name: "Shadow box frame 12×12",
        nameEs: "Marco shadow box de 12×12",
        note: "White or black, at least 1.5 in deep.",
        noteEs: "Blanco o negro, de al menos 1.5 pulgadas de fondo.",
        search: "shadow box frame 12x12 deep",
      },
      {
        name: "Permanent adhesive vinyl",
        nameEs: "Vinilo adhesivo permanente",
        note: "For names, dates and phrases on the glass.",
        noteEs: "Para nombres, fechas y frases sobre el vidrio.",
        search: "permanent adhesive vinyl white gold",
      },
      {
        name: "Transfer tape",
        nameEs: "Cinta de transferencia",
        note: "Moves the vinyl letters onto the glass in one piece.",
        noteEs: "Pasa las letras de vinilo al vidrio en una sola pieza.",
        search: "transfer tape for vinyl clear",
      },
    ],
  },
  {
    id: "textil",
    title: "T-shirts & iron-on",
    titleEs: "Camisetas y vinilo textil",
    intro: "For custom shirts that survive the washing machine.",
    introEs: "Para camisetas personalizadas que aguantan la lavadora.",
    image: "/Images/mat-plancha.webp",
    items: [
      {
        name: "Heat press (EasyPress type)",
        nameEs: "Plancha de calor (tipo EasyPress)",
        note: "Even heat and pressure; a home iron doesn't last as long.",
        noteEs: "Calor y presión parejos; con la plancha de casa no dura igual.",
        search: "Cricut EasyPress heat press",
      },
      {
        name: "Heat transfer vinyl (HTV)",
        nameEs: "Vinilo textil (HTV)",
        note: "Glossy, metallic or glitter, cut mirrored.",
        noteEs: "Brillante, metalizado o glitter; se corta en espejo.",
        search: "heat transfer vinyl HTV bundle",
      },
      {
        name: "T-shirt alignment ruler",
        nameEs: "Regla para centrar diseños en camisetas",
        note: "So the design is always straight and centered.",
        noteEs: "Para que el diseño quede siempre derecho y centrado.",
        search: "t-shirt alignment ruler guide",
      },
    ],
  },
  {
    id: "globos",
    title: "Balloons & surprise boxes",
    titleEs: "Globos y regalos sorpresa",
    intro: "Garlands, bubble balloons and wooden trays for surprise gifts.",
    introEs: "Arcos de globos, globos burbuja y bandejas de madera para los regalos sorpresa.",
    image: "/Images/mat-globos.webp",
    items: [
      {
        name: "5 in chrome & pastel balloons",
        nameEs: "Globos de 5 pulgadas cromados y pastel",
        note: "The small ones that make up the arch.",
        noteEs: "Los pequeños con los que se arma el arco.",
        search: "5 inch balloons chrome metallic",
      },
      {
        name: "Clear bubble balloons",
        nameEs: "Globos burbuja transparentes",
        note: "For the big balloon with the name in vinyl.",
        noteEs: "Para el globo grande con el nombre en vinilo.",
        search: "clear bubble balloons 18 inch",
      },
      {
        name: "Balloon pump",
        nameEs: "Inflador de globos",
        note: "Saves time and breath.",
        noteEs: "Ahorra tiempo (y aire).",
        search: "electric balloon pump",
      },
      {
        name: "Satin ribbon & crinkle paper",
        nameEs: "Cinta de satén y papel picado",
        note: "To finish the box and fill the tray.",
        noteEs: "Para terminar la caja y rellenar la bandeja.",
        search: "crinkle cut paper shred filler",
      },
    ],
  },
]
