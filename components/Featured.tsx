export default function Featured() {
  return (
    <section className='py-8 sm:py-12 md:py-16 bg-muted/30'>
      <div className='container mx-auto px-4'>
        <div className='flex justify-center'>
          <img src='/diner_bar.JPG'
            alt='Diner Bar'
            className='w-full max-w-6xl h-auto rounded-lg shadow-lg border-2 sm:border-4 border-primary'
          />
        </div>
      </div>
    </section>
  )
}
