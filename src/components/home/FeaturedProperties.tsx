'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { MapPin, BedDouble, Maximize2, ArrowRight, Shield } from 'lucide-react'
import { PROPERTIES } from '@/lib/data'
import { cn } from '@/lib/utils'

const FILTERS = ['All', 'Luxury', 'Ready to Move', 'Under Construction']

export default function FeaturedProperties() {
  const [active, setActive] = useState('All')

  const filtered = PROPERTIES.filter((p) => {
    if (active === 'All') return p.isFeatured
    if (active === 'Luxury') return p.isLuxury && p.isFeatured
    if (active === 'Ready to Move') return p.status === 'Ready to Move' && p.isFeatured
    if (active === 'Under Construction') return p.status === 'Under Construction' && p.isFeatured
    return true
  }).slice(0, 6)

  return (
    <section className="section-padding bg-[#0D0D0D]">
      <div className="container-custom">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h2 className="font-serif text-3xl font-bold text-white mb-1">Explore more properties</h2>
            <div className="w-9 h-0.5 bg-[#C9A84C] mt-3 mb-4" />
            <p className="text-[#666] text-sm max-w-sm">
              Prime Gurgaon developments by India’s most trusted developers, now reaching clients across global markets.            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={cn(
                  'px-4 py-2 text-xs font-medium uppercase tracking-wide border transition-all',
                  active === f
                    ? 'bg-[#C9A84C] text-[#0D0D0D] border-[#C9A84C]'
                    : 'border-[#222] text-[#555] hover:border-[#C9A84C]/40 hover:text-[#C9A84C]'
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((property) => (
            <Link key={property.id} href={`/properties/${property.slug}`} className="group block">
              <article className="card card-lift overflow-hidden">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 img-fade" />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className={cn('badge', property.status === 'Ready to Move' ? 'bg-emerald-900/80 text-emerald-400' : 'bg-[#C9A84C]/15 text-[#C9A84C]')}>
                      {property.status}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="text-xs text-[#C9A84C] font-semibold">{property.developer}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-bold text-white mb-2 group-hover:text-[#C9A84C] transition-colors">
                    {property.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-[#555] mb-4">
                    <MapPin className="w-3 h-3 text-[#C9A84C]/50" />
                    {property.location}
                  </div>
                  <div className="flex items-center gap-4 pb-4 border-b border-[#1C1C1C] mb-4">
                    {property.bedrooms && (
                      <div className="flex items-center gap-1.5 text-xs text-[#555]">
                        <BedDouble className="w-3.5 h-3.5 text-[#333]" /> {property.bedrooms} BHK
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 text-xs text-[#555]">
                      <Maximize2 className="w-3.5 h-3.5 text-[#333]" /> {property.area}
                    </div>
                    {property.rera && (
                      <div className="flex items-center gap-1 text-xs text-emerald-600">
                        <Shield className="w-3 h-3" /> RERA
                      </div>
                    )}
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-lg font-bold text-[#C9A84C]">{property.price}</div>
                      {property.pricePerSqft && (
                        <div className="text-xs text-[#444]">{property.pricePerSqft}</div>
                      )}
                    </div>
                    <span className="flex items-center gap-1 text-xs text-[#C9A84C] font-medium">
                      Details <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/properties" className="btn-ghost inline-flex items-center gap-2">
            Explore All Properties <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
