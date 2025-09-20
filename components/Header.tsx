import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Header() {
  return (
    <header className="border-b-4 border-primary bg-card shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold text-xl retro-text">
              BROOKDALE DINER
            </div>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="font-limelight text-red-600 hover:text-red-700 transition-colors text-2xl" style={{textShadow: '2px 2px 0px rgba(0, 0, 0, 1)'}}>
              Home
            </Link>
            <a href="#about" className="font-limelight text-red-600 hover:text-red-700 transition-colors text-2xl" style={{textShadow: '2px 2px 0px rgba(0, 0, 0, 1)'}}>
              About
            </a>
            <Link href="/contact" className="font-limelight text-red-600 hover:text-red-700 transition-colors text-2xl" style={{textShadow: '2px 2px 0px rgba(0, 0, 0, 1)'}}>
              Contact
            </Link>
          </nav>
          <Button className="neon-glow" disabled>Online ordering coming soon!</Button>
        </div>
      </div>
    </header>
  )
}
