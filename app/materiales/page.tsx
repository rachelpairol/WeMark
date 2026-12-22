import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MaterialsContent } from "./content"

export const metadata = {
  title: "Mis materiales para manualidades",
  alternates: { canonical: "/materiales" },
  description:
    "Las herramientas y materiales que usamos para hacer cuadros con rosas de papel, tarjetas, camisetas y regalos sorpresa: máquina de corte, cartulina, vinilo, globos y más.",
}

export default function MaterialsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <MaterialsContent />
      </main>
      <Footer />
    </div>
  )
}
