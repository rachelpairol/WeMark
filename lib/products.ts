import type { Product } from "@/components/cart-context"

export const products: Product[] = [
  {
    id: "mom-shadow-box",
    name: "MOM I Love You Shadow Box",
    nameEs: "Cuadro MOM I Love You",
    price: 65,
    image: "/Images/mom-shadow-box-roses.jpeg",
    category: "Mother's Day",
    description:
      "Beautiful handcrafted shadow box featuring 'MOM I Love You' with pink, coral, and brown paper roses arranged in a heart shape, adorned with white lily flowers. Comes in elegant gift box with red satin ribbon.",
    descriptionEs:
      "Cuadro hecho a mano con \"MOM I Love You\" y rosas de papel rosadas, coral y marrón en forma de corazón, decorado con lirios blancos. Viene en una elegante caja de regalo con lazo de satén rojo.",
  },
  {
    id: "mom-shadow-box-lighted",
    name: "MOM Shadow Box with LED Lights",
    nameEs: "Cuadro MOM con luces LED",
    price: 85,
    image: "/Images/1-mom-shadow-box-roses.jpg",
    category: "Mother's Day",
    description:
      "Premium MOM shadow box with built-in LED lights that illuminate the paper roses beautifully. Features the same stunning design with an added magical glow. Includes gift box packaging.",
    descriptionEs:
      "Cuadro MOM con luces LED que iluminan las rosas de papel. El mismo diseño con un brillo especial. Incluye caja de regalo.",
  },
  {
    id: "valentines-couples-box",
    name: "Valentine's Day Couples Photo Box",
    nameEs: "Cuadro de San Valentín con fotos",
    price: 95,
    image: "/Images/IMG_2875.jpg",
    category: "Valentine's Day",
    description:
      "Personalized Valentine's Day shadow box featuring your photos arranged in a heart of red paper roses. Includes custom text, couple names, and decorative golden butterfly. Perfect for celebrating your love story.",
    descriptionEs:
      "Cuadro personalizado con tus fotos dentro de un corazón de rosas de papel rojas. Incluye texto a tu gusto, los nombres de la pareja y una mariposa dorada. Perfecto para celebrar su historia de amor.",
  },
  {
    id: "custom-anniversary-box",
    name: "Custom Anniversary Shadow Box",
    nameEs: "Cuadro de aniversario personalizado",
    price: 89,
    image: "/Images/2-Frase.jpg",
    category: "Anniversary",
    description:
      "Celebrate your special milestone with this customizable anniversary shadow box. Features paper roses in your choice of colors, personalized text, and elegant white lily accents.",
    descriptionEs:
      "Celebra su aniversario con un cuadro a tu medida: rosas de papel en los colores que elijas, texto personalizado y lirios blancos.",
  },
  {
    id: "birthday-celebration-box",
    name: "Birthday Celebration Shadow Box",
    nameEs: "Cuadro de cumpleaños",
    price: 75,
    image: "/Images/3-IMG_2883 (1).jpg",
    category: "Birthday",
    description:
      "Make birthdays extra special with this handcrafted shadow box. Features colorful paper roses, custom birthday message, and comes beautifully packaged in a gift box with ribbon.",
    descriptionEs:
      "Haz su cumpleaños inolvidable con este cuadro hecho a mano: rosas de papel de colores, mensaje de cumpleaños personalizado y caja de regalo con lazo.",
  },
  {
    id: "graduation-achievement-box",
    name: "Graduation Achievement Box",
    nameEs: "Cuadro de graduación",
    price: 79,
    image: "/Images/4-IMG_2883.jpg",
    category: "Graduation",
    description:
      "Honor their achievement with this elegant graduation shadow box. Customizable with graduate's name, school colors, and inspirational message.",
    descriptionEs:
      "Celebra su logro con este elegante cuadro de graduación, con el nombre del graduado, los colores de su escuela y un mensaje especial.",
  },
  {
    id: "birthday-balloon-box",
    name: "Birthday Shadow Box with Roses",
    nameEs: "Cuadro de cumpleaños con rosas",
    price: 75,
    image: "/Images/5-IMG_2883.jpg",
    category: "Birthday",
    description:
      "Celebrate their special day with a stunning birthday shadow box. Handcrafted paper roses in festive colors with a personalized birthday message. The perfect gift they'll keep forever.",
    descriptionEs:
      "Celebra su día con un cuadro de cumpleaños: rosas de papel hechas a mano en colores festivos y un mensaje personalizado. Un regalo para toda la vida.",
  },
  {
    id: "baby-shower-box",
    name: "Baby Shower Shadow Box",
    nameEs: "Cuadro de baby shower",
    price: 80,
    image: "/Images/6-IMG_2883.jpg",
    category: "Baby Shower",
    description:
      "Welcome the new arrival with this beautiful baby shower shadow box. Soft pastel paper roses with personalized baby name, date and a heartfelt message. A keepsake gift for new parents.",
    descriptionEs:
      "Dale la bienvenida al bebé con este cuadro: rosas de papel en tonos pastel con el nombre del bebé, la fecha y un mensaje especial. Un recuerdo para los nuevos papás.",
  },
]

export const categories = ["All", "Mother's Day", "Valentine's Day", "Anniversary", "Birthday", "Baby Shower", "Graduation"]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "All") return products
  return products.filter((p) => p.category === category)
}
