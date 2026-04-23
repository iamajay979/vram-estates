import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, BedDouble, Maximize2, Shield, CheckCircle2, Calendar, Building } from 'lucide-react'
import { PROPERTIES } from '@/lib/data'

interface Props { params: { slug: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const property = PROPERTIES.find((p) => p.slug === params.slug)
  if (!property) return { title: 'Property Not Found' }
  return { title: property.title, description: property.description }
}

export async function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }))
}

export default function PropertyDetailPage({ params }: Props) {
  const property = PROPERTIES.find((p) => p.slug === params.slug)
  if (!property) notFound()

  const related = PROPERTIES.filter((p) => p.developer === property.developer && p.id !== property.id).slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[420px]">
        <Image src={property.image} alt={property.title} fill className="object-cover" priority />
        <div className="absolute inset-0 overlay-dark" />
        <div className="absolute top-0 inset-x-0 h-px bg-[#C9A84C]/30" />

        <div className="absolute bottom-10 inset-x-0">
          <div className="container-custom flex items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className={`badge ${
                  property.status === 'Ready to Move'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                    : 'bg-[#C9A84C]/12 text-[#C9A84C] border border-[#C9A84C]/25'
                }`}>
                  {property.status}
                </span>
                <span className="badge border border-[#C9A84C]/30 text-[#C9A84C] bg-transparent">
                  {property.developer}
                </span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-2 leading-tight">
                {property.title}
              </h1>
              <div className="flex items-center gap-2 text-[#999] text-sm">
                <MapPin className="w-4 h-4 text-[#C9A84C]" />
                {property.location}
              </div>
            </div>
            <div className="hidden md:block text-right shrink-0">
              <div className="text-3xl font-bold text-[#C9A84C]">{property.price}</div>
              {property.pricePerSqft && (
                <div className="text-[#555] text-sm mt-0.5">{property.pricePerSqft}</div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main */}
      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Left */}
            <div className="lg:col-span-2 space-y-10">
              {/* Quick specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: BedDouble, label: 'Configuration', value: property.bedrooms ? `${property.bedrooms} BHK` : property.type },
                  { icon: Maximize2, label: 'Area', value: property.area },
                  { icon: Building, label: 'Type', value: property.type },
                  { icon: Calendar, label: 'Possession', value: property.possession || 'TBD' },
                ].map((spec, i) => (
                  <div key={i} className="bg-[#141414] border border-[#1C1C1C] p-4 text-center">
                    <spec.icon className="w-5 h-5 text-[#C9A84C] mx-auto mb-2" />
                    <div className="text-[#F5F5F5] font-semibold text-sm">{spec.value}</div>
                    <div className="text-[#444] text-[0.6875rem] uppercase tracking-wider mt-0.5">{spec.label}</div>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div>
                <h2 className="text-xl font-bold text-white mb-2">About This Property</h2>
                <div className="gold-line mb-5" />
                <p className="text-[#555] text-sm leading-relaxed">{property.description}</p>
              </div>

              {/* Highlights */}
              <div>
                <h2 className="text-xl font-bold text-white mb-2">Key Highlights</h2>
                <div className="gold-line mb-5" />
                <div className="grid sm:grid-cols-2 gap-3">
                  {property.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-3 p-3 bg-[#141414] border border-[#1C1C1C]">
                      <CheckCircle2 className="w-4 h-4 text-[#C9A84C] shrink-0" />
                      <span className="text-[#999] text-sm">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RERA */}
              {property.rera && (
                <div className="flex items-start gap-4 p-5 bg-[#141414] border border-emerald-500/15">
                  <Shield className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[#F5F5F5] font-semibold text-sm mb-1">RERA Registered Project</h4>
                    <p className="text-[#444] text-xs">
                      RERA No: <span className="text-emerald-400 font-mono">{property.rera}</span>
                    </p>
                    <p className="text-[#333] text-xs mt-1">
                      Registered under RERA — ensuring legal compliance and full buyer protection.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right — sticky contact */}
            <div>
              <div className="sticky top-24 space-y-4">
                {/* Price card */}
                <div className="bg-[#141414] border border-[#262626] p-6">
                  <div className="text-[#444] text-[0.6875rem] uppercase tracking-wider mb-1">Starting Price</div>
                  <div className="text-3xl font-bold text-[#C9A84C] mb-0.5">{property.price}</div>
                  {property.pricePerSqft && (
                    <div className="text-[#444] text-xs mb-5">{property.pricePerSqft}</div>
                  )}
                  <div className="space-y-2.5">
                    <Link href="/contact" className="btn-gold w-full justify-center">
                      Schedule Site Visit
                    </Link>
                  </div>
                  <p className="text-[#333] text-[0.6875rem] text-center mt-4">
                    Free consultation · No hidden charges · RERA compliant
                  </p>
                </div>

                {/* Developer card */}
                <div className="bg-[#141414] border border-[#1C1C1C] p-4">
                  <div className="text-[#444] text-[0.6875rem] uppercase tracking-wider mb-3">Developer</div>
                  <div className="flex items-center gap-3">
                    <div className="h-9 px-3 bg-[#1C1C1C] border border-[#262626] flex items-center justify-center">
                      <span className="text-[#C9A84C] font-bold text-xs">{property.developer.split(' ')[0]}</span>
                    </div>
                    <div>
                      <div className="text-[#F5F5F5] font-semibold text-sm">{property.developer}</div>
                      <div className="text-[#444] text-xs">Official Channel Partner</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-20">
              <h3 className="text-3xl font-bold text-white mb-2">
                More from <span className="text-[#C9A84C]">{property.developer}</span>
              </h3>
              <div className="gold-line mb-8" />
              <div className="grid md:grid-cols-3 gap-5">
                {related.map((p) => (
                  <Link key={p.id} href={`/properties/${p.slug}`} className="group block">
                    <div className="bg-[#141414] border border-[#1C1C1C] overflow-hidden hover:border-[#C9A84C]/25 transition-all">
                      <div className="relative h-44">
                        <Image src={p.image} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 img-fade" />
                      </div>
                      <div className="p-4">
                        <h4 className="text-[#F5F5F5] font-semibold text-sm mb-1 group-hover:text-[#C9A84C] transition-colors">{p.title}</h4>
                        <div className="text-[#444] text-xs mb-2 flex items-center gap-1">
                          <MapPin className="w-2.5 h-2.5 text-[#C9A84C]/50" /> {p.location}
                        </div>
                        <div className="text-[#C9A84C] font-bold">{p.price}</div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
