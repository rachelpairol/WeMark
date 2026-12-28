import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AboutContent } from "./content"

export const metadata = {
  title: "Nosotros | WeMark",
  description: "WeMark: regalos personalizados y papelería creativa hechos a mano en el sur de Florida. Cuadros de rosas de papel, desayunos sorpresa y más.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <AboutContent />
      </main>
      <Footer />
    </div>
  )
}
