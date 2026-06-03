import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { HomeHero } from '@/components/pages/home/hero-section'
import { FeaturedDestinations } from '@/components/pages/home/featured-destinations'
import { PopularPackages } from '@/components/pages/home/popular-packages'
import { StatisticsSection } from '@/components/pages/home/statistics-section'
import { CustomerTestimonials } from '@/components/pages/home/customer-testimonials'
import { NewsletterSection } from '@/components/pages/home/newsletter-section'

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <HomeHero />
        <FeaturedDestinations />
        <PopularPackages />
        <StatisticsSection />
        <CustomerTestimonials />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  )
}
