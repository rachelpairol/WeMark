import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WeCraftlyPromo } from "./intro"

export const metadata = {
  title: "WeCraftly: calculadora de precios para manualidades | WeMark",
  description:
    "Calcula cuánto cobrar por tus cuadros, tarjetas, cajas y recuerditos con WeCraftly: compras, inventario, costos y facturas. Gratis, en español y sin cuenta.",
}

export default function PublicCalculatorPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <WeCraftlyPromo />
      </main>
      <Footer />
    </div>
  )
}
