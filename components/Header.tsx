"use client";

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="border-b-4 border-primary bg-card shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-primary text-primary-foreground px-2 sm:px-4 py-2 rounded-lg font-bold text-lg sm:text-xl retro-text">
              BROOKDALE DINER
            </div>
          </div>
          
          {/* Desktop Navigation */}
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

          <div className="flex items-center space-x-2">
            <Button className="neon-glow hidden sm:inline-flex text-sm" disabled>
              Online ordering coming soon!
            </Button>
            
            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 text-primary hover:text-primary/80 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-primary/20">
            <nav className="flex flex-col space-y-4 pt-4">
              <Link 
                href="/" 
                className="font-limelight text-red-600 hover:text-red-700 transition-colors text-xl py-2"
                style={{textShadow: '2px 2px 0px rgba(0, 0, 0, 1)'}}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <a 
                href="#about" 
                className="font-limelight text-red-600 hover:text-red-700 transition-colors text-xl py-2"
                style={{textShadow: '2px 2px 0px rgba(0, 0, 0, 1)'}}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </a>
              <Link 
                href="/contact" 
                className="font-limelight text-red-600 hover:text-red-700 transition-colors text-xl py-2"
                style={{textShadow: '2px 2px 0px rgba(0, 0, 0, 1)'}}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Button className="neon-glow w-full mt-4" disabled>
                Online ordering coming soon!
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}