import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Featured from "@/components/Featured"
import About from "@/components/About"
import Footer from "@/components/Footer"

export default function DinerHomepage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Featured />
      <About />
      <Footer />
    </div>
  )
}
