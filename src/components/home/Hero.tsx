import Link from 'next/link'
import { ChevronDown, ArrowRight } from 'lucide-react'

const HERO = {
  image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=90',
  title: 'Invest Smart.',
  subtitle: 'Live Extraordinary.',
  tag: 'DLF Privana West · Sector 76',
}

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col overflow-hidden bg-[#0D0D0D]">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO.image})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 container-custom flex flex-col min-h-screen pt-16 pb-0">
        <div className="max-w-2xl flex-1 flex flex-col justify-center gap-0">

          {/* Headline */}
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white leading-tight drop-shadow-lg">
            {HERO.title}
          </h1>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#C9A84C] leading-tight drop-shadow-lg mb-5">
            {HERO.subtitle}
          </h2>

          {/* Divider */}
          <div className="w-10 h-0.5 bg-[#C9A84C] mb-5" />

          {/* Description */}
          <p className="text-white/75 text-sm leading-relaxed mb-8 max-w-md drop-shadow">
            India's most trusted luxury real estate advisory. Exclusive access to DLF, Adani, M3M, Godrej and Max Estates projects in Delhi NCR.
          </p>

          {/* Quick links */}
          <div className="flex flex-wrap gap-2">
            {['DLF Privana', 'M3M Golf Estate', 'Max Estates 361', 'Adani Samsara'].map((label) => (
              <Link
                key={label}
                href={`/properties?q=${encodeURIComponent(label)}`}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-white/20 bg-black/25 text-xs text-white/70 hover:text-[#C9A84C] hover:border-[#C9A84C]/50 transition-all backdrop-blur-sm"
              >
                <ArrowRight className="w-3 h-3" />
                {label}
              </Link>
            ))}
            <Link
              href="/properties"
              className="flex items-center gap-1.5 px-3 py-1.5 border border-white/20 bg-black/25 text-xs text-white/70 hover:text-[#C9A84C] hover:border-[#C9A84C]/50 transition-all backdrop-blur-sm"
            >
              <ArrowRight className="w-3 h-3" />
              More
            </Link>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="flex justify-center py-8">
          <ChevronDown className="w-5 h-5 text-white/30 animate-bounce" />
        </div>
      </div>

    </section>
  )
}
