'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, BedDouble, Maximize2, Shield, ArrowRight, SlidersHorizontal, Star } from 'lucide-react'
import { PROPERTIES } from '@/lib/data'
import { cn } from '@/lib/utils'

const DEVELOPERS = ['All', 'DLF', 'Adani', 'Max Estates', 'M3M', 'Godrej', 'Sobha']
const TYPES = ['All', 'Apartment', 'Villa', 'Penthouse', 'Commercial']
const STATUSES = ['All', 'Ready to Move', 'Under Construction', 'Upcoming']

export default function PropertiesPage() {
  const [devFilter, setDevFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    return PROPERTIES.filter((p) => {
      if (devFilter !== 'All' && !p.developer.toLowerCase().includes(devFilter.toLowerCase())) return false
      if (typeFilter !== 'All' && p.type !== typeFilter) return false
      if (statusFilter !== 'All' && p.status !== statusFilter) return false
      return true
    })
  }, [devFilter, typeFilter, statusFilter])

  const clearFilters = () => { setDevFilter('All'); setTypeFilter('All'); setStatusFilter('All') }

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-[#0D0D0D]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80)' }}
        />
        <div className="absolute top-0 inset-x-0 h-px bg-[#C9A84C]/30" />
        <div className="relative z-10 container-custom text-center">
          <p className="text-xs text-[#C9A84C] uppercase tracking-widest mb-4 font-medium">Premium Portfolio</p>
          <h1 className="text-4xl font-bold text-white mb-3">All Properties</h1>
          <p className="text-[#444] text-sm">
            {PROPERTIES.length} Premium Projects &nbsp;·&nbsp; Gurgaon, Delhi NCR &nbsp;·&nbsp; Handpicked by Experts
          </p>
        </div>
      </section>

      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-custom">
          {/* Filter bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-[#444]">
                Showing <span className="text-[#C9A84C] font-semibold">{filtered.length}</span> properties
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 border border-[#262626] text-[#555] text-xs hover:border-[#C9A84C]/40 hover:text-[#C9A84C] transition-all"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                {showFilters ? 'Hide Filters' : 'Filter'}
              </button>
            </div>

            {showFilters && (
              <div className="bg-[#141414] border border-[#1C1C1C] p-6 space-y-5">
                {[
                  { label: 'Developer', options: DEVELOPERS, value: devFilter, setter: setDevFilter },
                  { label: 'Property Type', options: TYPES, value: typeFilter, setter: setTypeFilter },
                  { label: 'Status', options: STATUSES, value: statusFilter, setter: setStatusFilter },
                ].map(({ label, options, value, setter }) => (
                  <div key={label}>
                    <label className="text-[0.6875rem] text-[#444] uppercase tracking-wider mb-3 block">{label}</label>
                    <div className="flex flex-wrap gap-2">
                      {options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setter(opt)}
                          className={cn(
                            'px-3 py-1.5 text-[0.7rem] border transition-all',
                            value === opt
                              ? 'bg-[#C9A84C] text-[#0D0D0D] border-[#C9A84C]'
                              : 'border-[#262626] text-[#555] hover:border-[#C9A84C]/40 hover:text-[#C9A84C]'
                          )}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-[#333] text-lg mb-4">No properties match your filters</div>
              <button onClick={clearFilters} className="text-[#C9A84C] text-sm hover:underline">
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((property) => (
                <Link key={property.id} href={`/properties/${property.slug}`} className="group block">
                  <article className="card card-lift bg-[#141414] overflow-hidden">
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
                        <span className={cn(
                          'badge',
                          property.status === 'Ready to Move'
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                            : 'bg-[#C9A84C]/12 text-[#C9A84C] border border-[#C9A84C]/20'
                        )}>
                          {property.status}
                        </span>
                        {property.isLuxury && (
                          <span className="badge bg-[#141414]/80 text-[#C9A84C] border border-[#C9A84C]/20">
                            <Star className="w-2.5 h-2.5 fill-current" /> Luxury
                          </span>
                        )}
                      </div>
                      <div className="absolute bottom-3 left-3 text-[0.7rem] text-[#C9A84C] font-semibold uppercase tracking-wider">
                        {property.developer}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-bold text-white mb-2 group-hover:text-[#C9A84C] transition-colors leading-snug">
                        {property.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-[#555] mb-4">
                        <MapPin className="w-3 h-3 text-[#C9A84C]/50" />
                        {property.location}
                      </div>
                      <div className="flex items-center gap-4 pb-4 border-b border-[#1C1C1C] mb-4">
                        {property.bedrooms && (
                          <div className="flex items-center gap-1.5 text-xs text-[#444]">
                            <BedDouble className="w-3.5 h-3.5 text-[#333]" /> {property.bedrooms} BHK
                          </div>
                        )}
                        <div className="flex items-center gap-1.5 text-xs text-[#444]">
                          <Maximize2 className="w-3.5 h-3.5 text-[#333]" /> {property.area}
                        </div>
                        {property.rera && (
                          <div className="flex items-center gap-1 text-xs text-emerald-500/80">
                            <Shield className="w-3 h-3" /> RERA
                          </div>
                        )}
                      </div>
                      <div className="flex items-end justify-between">
                        <div>
                          <div className="text-lg font-bold text-[#C9A84C]">{property.price}</div>
                          {property.pricePerSqft && (
                            <div className="text-[0.7rem] text-[#333]">{property.pricePerSqft}</div>
                          )}
                        </div>
                        <span className="flex items-center gap-1 text-xs text-[#C9A84C] font-medium group-hover:gap-2 transition-all">
                          View <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
