import { Clock, MapPin, Phone } from "lucide-react"

export default function About() {
  return (
    <section id="about" className="py-12 sm:py-16 bg-card">
      <div className='w-3/4 mx-auto h-1 bg-black mb-6 sm:mb-8'></div>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6 text-primary retro-text">A SLICE OF AMERICANA</h2>
            <p className="text-base sm:text-lg mb-4 sm:mb-6 leading-relaxed">
            Step back in time at The Brookdale Diner, a brand-new retro
            1950s-style diner located at the historic Brookdale Lodge. Nestled
            among the towering redwoods, this nostalgic eatery brings classic
            Americana to life with vintage décor, chrome accents, checkered
            floors, and a jukebox spinning timeless rock 'n' roll hits.
            </p>
            <p className="text-base sm:text-lg mb-4 sm:mb-6 leading-relaxed">
            Guests can enjoy all-day breakfast, juicy burgers, hand-spun
            milkshakes, and other diner favorites—all served with a side of
            old-school charm. Whether you're a local or just passing through,
            The Brookdale Diner offers a fun, family-friendly experience that
            pays homage to the golden age of diners, right in the heart of one
            of California's most famous (and haunted)landmarks.
            </p>
          </div>
          <div className="bg-gradient-to-br from-primary/20 to-accent rounded-lg p-6 sm:p-8 checkerboard">
            <div className="bg-card rounded-lg p-4 sm:p-6 text-center">
              <h3 className="text-xl sm:text-2xl font-bold text-primary mb-4">Visit Us for Breakfast and Dinner!
              </h3>
              <div className="space-y-3 text-left">
                <div className="flex items-start sm:items-center space-x-3 sm:space-x-4">
                  <Clock className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-sm sm:text-base">Breakfast: 7am-2pm. Dinner: 2pm-10pm</span>
                </div>
                <div className="flex items-start sm:items-center space-x-3 sm:space-x-4">
                  <MapPin className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-sm sm:text-base">11570 Highway 9 Brookdale, CA 95007</span>
                </div>
                <div className="flex items-start sm:items-center space-x-3 sm:space-x-4">
                  <Phone className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-sm sm:text-base">831.609.6126</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
