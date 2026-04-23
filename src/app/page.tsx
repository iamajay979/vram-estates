import Hero from '@/components/home/Hero'
import FeaturedProperties from '@/components/home/FeaturedProperties'
import DeveloperPartners from '@/components/home/DeveloperPartners'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import JourneyTimeline from '@/components/home/JourneyTimeline'
import Testimonials from '@/components/home/Testimonials'
import ContactCTA from '@/components/home/ContactCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <DeveloperPartners />
      <WhyChooseUs />
      <JourneyTimeline />
      <Testimonials />
      <ContactCTA />
    </>
  )
}
