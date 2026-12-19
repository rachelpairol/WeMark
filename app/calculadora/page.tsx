import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CostCalculator } from "@/components/cost-calculator"
import { CalculatorIntro, CalculatorOutro } from "./intro"

export const metadata = {
  title: "Calculadora de precios para manualidades",
  alternates: { canonical: "/calculadora" },
  description:
    "Calcula cuánto cobrar por tus cuadros, tarjetas, cajas y recuerditos: materiales, tiempo, gastos fijos y ganancia. Gratis y sin registrarte.",
}

export default function PublicCalculatorPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <CalculatorIntro />
        <CostCalculator storageKey="wemark-calculator" />
        <CalculatorOutro />
      </main>
      <Footer />
    </div>
  )
}
