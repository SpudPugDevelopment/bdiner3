import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">
              BROOKDALE DINER
            </h3>
            <p className="mb-4">
            Serving authentic American diner food with a smile. Come hungry,
            leave happy!
            </p>    
            <p className='text-sm mb-2'>
              <a 
                href='https://maps.google.com/?q=11570+Highway+9+Brookdale+CA+90210'
                target='_blank'
                rel='noopener noreferrer'
                className='text-primary hover:text-primary/80 transition-colors underline'
              >
                Find us on the map!
              </a>
            </p>          
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#about"
                  className='hover:text-primary transition-colors text-left'
                  >
                    About Us
                  </a>
              </li>
              <li>
                <Link 
                  href='/contact'
                  className='hover:text-primary transition-colors'
                >
                  Contact/Catering Inquiries
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary">Connect With Us</h4>
            <div className="flex space-x-4 mb-4">
              <Button
                variant="outline"
                size="sm"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                Facebook
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                Instagram
              </Button>
            </div>
            <p className="text-sm">Follow us for daily specials and diner news!</p>
          </div>
        </div>
        <div className="border-t border-primary/30 mt-8 pt-8 text-center">
          <p>&copy; 2025 Brookdale Diner. All rights reserved.</p>
          {/* <p>❤️ and ☕️ by SpudPug Development.</p>
          <p className='text-xs'>
            Created by{' '}
            <a
              href='https://spudpug.dev'
              target='_blank'
              rel='noopener noreferrer'
              className='text-xs underline'
            >
            SpudPug Development
            </a>
          </p> */}
        </div>
      </div>
    </footer>
  )
}
