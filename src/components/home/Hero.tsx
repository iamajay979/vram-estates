'use client'

import Link from 'next/link'
import { ChevronDown, ArrowRight } from 'lucide-react'
import { useState, useEffect } from 'react'

const SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=90',
    tag: 'DLF Privana West · Sector 76',
  },
  {
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=90',
    tag: 'M3M Golf Estate · Sector 65',
  },
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=90',
    tag: 'Max Estates 361 · Sector 36A',
  },
  {
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=90',
    tag: 'Adani Samsara · Sector 60',
  },
  {
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1920&q=90',
    tag: 'Godrej Meridien · Sector 106',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative w-full min-h-screen flex flex-col overflow-hidden bg-[#0D0D0D]">

      {/* Slides */}
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{
            backgroundImage: `url(${slide.image})`,
            opacity: i === current ? 1 : 0,
          }}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      {/* Content */}
      <div className="relative z-10 container-custom flex flex-col min-h-screen pt-16 pb-0">
        <div className="max-w-2xl flex-1 flex flex-col justify-center gap-0">

          {/* Property tag */}
          <span className="text-[#C9A84C] text-xs tracking-widest uppercase mb-4 transition-all duration-700">
            {SLIDES[current].tag}
          </span>

          {/* Headline */}
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-white leading-tight drop-shadow-lg">
            Invest Smart.
          </h1>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#C9A84C] leading-tight drop-shadow-lg mb-5">
            Live Extraordinary.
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

        {/* Slide dots */}
        <div className="flex justify-center gap-2 pb-4">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? 'w-6 h-1.5 bg-[#C9A84C]'
                  : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        {/* Scroll cue */}
        <div className="flex justify-center py-4">
          <ChevronDown className="w-5 h-5 text-white/30 animate-bounce" />
        </div>
      </div>

    </section>
  )
}
