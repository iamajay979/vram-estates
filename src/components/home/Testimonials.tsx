'use client'

import { useState } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { TESTIMONIALS } from '@/lib/data'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length)
  const t = TESTIMONIALS[current]

  return (
    <section className="section-padding bg-[#141414] border-y border-[#1C1C1C]">
      <div className="container-custom">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="eyebrow mb-3">Client Stories</p>
          <h2 className="font-serif text-4xl font-bold text-[#F5F5F5] mb-2">
            What Our Clients <span className="text-[#C9A84C]">Say</span>
          </h2>
          <div className="gold-line mx-auto mt-3" />
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Main testimonial */}
          <div className="bg-[#0D0D0D] border border-[#1C1C1C] p-10 text-center relative">
            {/* Large quote mark */}
            <div className="absolute top-6 left-8 font-serif text-7xl text-[#1C1C1C] leading-none select-none">&ldquo;</div>

            <div className="flex justify-center gap-0.5 mb-6 relative z-10">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 text-[#C9A84C] fill-[#C9A84C]" />
              ))}
            </div>

            <blockquote className="font-serif text-xl text-[#CCCCCC] leading-relaxed mb-8 italic relative z-10">
              &ldquo;{t.review}&rdquo;
            </blockquote>

            <div className="mb-6">
              <div className="text-[#F5F5F5] font-semibold text-sm">{t.name}</div>
              <div className="text-[#555] text-xs mt-0.5">
                {t.designation}{t.company ? ` · ${t.company}` : ''}
              </div>
              <div className="text-[#C9A84C] text-[0.6875rem] uppercase tracking-wider mt-1">{t.project}</div>
            </div>

            {/* Nav */}
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={prev}
                className="w-9 h-9 border border-[#262626] flex items-center justify-center text-[#555] hover:text-[#C9A84C] hover:border-[#C9A84C]/40 transition-all"
                aria-label="Previous"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-1.5">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`rounded-full transition-all ${
                      i === current ? 'w-5 h-2 bg-[#C9A84C]' : 'w-2 h-2 bg-[#262626]'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-9 h-9 border border-[#262626] flex items-center justify-center text-[#555] hover:text-[#C9A84C] hover:border-[#C9A84C]/40 transition-all"
                aria-label="Next"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mini cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mt-3">
            {TESTIMONIALS.map((test, i) => (
              <button
                key={test.id}
                onClick={() => setCurrent(i)}
                className={`p-3 border text-left transition-all ${
                  i === current
                    ? 'border-[#C9A84C]/40 bg-[#C9A84C]/5'
                    : 'border-[#1C1C1C] bg-[#0D0D0D] hover:border-[#262626]'
                }`}
              >
                <div className="flex gap-0.5 mb-1.5">
                  {Array.from({ length: test.rating }).map((_, j) => (
                    <Star key={j} className="w-2.5 h-2.5 text-[#C9A84C] fill-[#C9A84C]" />
                  ))}
                </div>
                <div className="text-xs text-[#999] font-medium truncate">{test.name}</div>
                <div className="text-[0.6875rem] text-[#444] truncate">{test.project}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
