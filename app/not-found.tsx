import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NotFoundContent } from "@/components/not-found-content"

export const metadata = {
  title: "Page not found | WeMark",
}

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <NotFoundContent />
      </main>
      <Footer />
    </div>
  )
}
