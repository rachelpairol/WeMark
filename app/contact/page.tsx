import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactContent } from "./content"

export const metadata = {
  title: "Contacto | WeMark",
  description:
    "Escríbenos por WhatsApp, teléfono o correo para tu regalo personalizado. Cuadros de rosas de papel, desayunos sorpresa y papelería creativa en el sur de Florida.",
}

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ContactContent />
      </main>
      <Footer />
    </div>
  )
}
