import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-primary/10 to-accent py-12 sm:py-16 md:py-20 checkerboard">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
            <h1 className='text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-bold text-primary mb-4 sm:mb-6 retro-text font-limelight whitespace-nowrap'>
              BROOKDALE DINER
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-secondary font-limelight">
            A Slice of Americana
          </p>
          <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
          Step back into the 1950's and experience authentic diner cuisine in
          our vintage red, white, and black interior. Where every meal is made
          with love and served with a smile.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
            <Button 
              variant='default'
              size='lg'
              className='bg-primary text-white border-2 border-primary hover:bg-primary/90 transition-colors shadow-lg font-semibold text-base sm:text-lg px-6 sm:px-8 py-3'
              disabled
            >
              Reservations Coming Soon
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
