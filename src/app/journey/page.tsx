import type { Metadata } from 'next'
import Image from 'next/image'
import { MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Our Journey',
  description: 'The story of VRAM Estates from California to Delhi NCR, Gurgaon',
}

const TIMELINE = [
  {
    year: '2012',
    period: 'The Genesis',
    location: 'California, USA',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80',
    story: [
      'VRAM Estates was started in California with a simple mission help professionals worldwide invest in India\'s finest real estate with trust and transparency.',
      'The idea was straightforward: charge developers, not clients. Provide honest, research-based advice at zero cost to buyers.',
      'Word spread fast across California\'s Indian community and VRAM Estates quickly became the go-to advisory for NRI investors.',
    ],
  },
  {
    year: '2018',
    period: 'Coming Home to India',
    location: 'Connaught Place, New Delhi',
    image: '/ig_check.jpg',
    story: [
      'VRAM Estates relocated its headquarters to New Delhi to serve India\'s growing luxury market.',
      'VRAM stood out by offering honest, research-based advisory at zero cost to buyers.',
      'Early partnerships with DLF and Godrej gave clients access to the best projects in NCR.',
    ],
  },
  {
    year: '2020',
    period: 'Gurgaon: India\'s Luxury Capital',
    location: 'DLF Cyber City, Gurgaon',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    story: [
      'VRAM Estates opened its flagship office in DLF Cyber City, Gurgaon.',
      'Exclusive channel partner agreements signed with DLF, M3M, Adani Realty, Max Estates, and Godrej Properties.',
      'Clients received priority access to pre-launch pricing across Gurgaon\'s top projects.',
    ],
  },
  {
    year: '2024',
    period: 'Today & Beyond',
    location: 'Pan-India & Global',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    story: [
      '50+ premium projects across Gurgaon, Delhi, and Noida.',
      'Serving 1,200+ families across 15 countries.',
      'Growing every day with trust at the core.',
    ],
  },
]

export default function JourneyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-28 overflow-hidden bg-[#0D0D0D]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1920&q=80)' }}
        />
        <div className="absolute inset-0 bg-[#0D0D0D]/75" />
        <div className="absolute top-0 inset-x-0 h-px bg-[#C9A84C]/30" />

        <div className="relative z-10 container-custom text-center">
          <p className="text-xs text-[#C9A84C] uppercase tracking-widest mb-4 font-medium">Our Story</p>
          <h1 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-4">
            From California to Gurgaon
          </h1>
          <p className="text-[#888] text-sm max-w-2xl mx-auto">
            From California to Delhi NCR, with Gurgaon at its heart, our journey reflects trust, growth, and a legacy of serving thousands of families.          </p>

        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-custom">
          <div className="space-y-24">
            {TIMELINE.map((chapter, i) => (
              <div key={i} className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                {/* Image */}
                <div className="relative">
                  <div className="aspect-[4/3] relative overflow-hidden border border-[#1C1C1C]">
                    <Image
                      src={chapter.image}
                      alt={chapter.period}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/70 to-transparent" />
                  </div>
                  <div className="absolute bottom-5 left-5 flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#C9A84C]" />
                    <span className="text-sm text-[#F5F5F5] font-medium">{chapter.location}</span>
                  </div>
                </div>

                {/* Content */}
                <div>
                  <p className="text-xs text-[#C9A84C] uppercase tracking-widest mb-2 font-medium">{chapter.period}</p>
                  <div className="w-8 h-px bg-[#C9A84C] mb-5" />
                  <div className="space-y-3">
                    {chapter.story.map((para, j) => (
                      <p key={j} className="text-[#666] text-sm leading-relaxed">{para}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy Quote */}
      <section className="py-16 bg-[#141414] border-y border-[#1C1C1C]">
        <div className="container-custom max-w-2xl text-center">
          <blockquote className="text-base text-[#888] leading-relaxed mb-6">
            "Every family deserves world-class advisory when making the most important financial decision of their lives. That belief started in California in 2012 and still drives everything we do today."
          </blockquote>
          <div className="text-sm text-white font-semibold">Founder &amp; CEO, VRAM Estates</div>
        </div>
      </section>
    </>
  )
}
