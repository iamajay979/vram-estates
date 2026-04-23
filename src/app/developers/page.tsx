import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { DEVELOPERS, PROPERTIES } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Developers',
  description: "VRAM Estates is an official channel partner of India's leading developers — DLF, Adani, M3M, Godrej, Max Estates and more.",
}

export default function DevelopersPage() {
  return (
    <>
      <section className="relative py-24 bg-[#0D0D0D]">
        <div className="absolute top-0 inset-x-0 h-px bg-[#C9A84C]/30" />
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold text-[#F5F5F5] mb-3">Our Developer Partners</h1>
          <div className="w-9 h-0.5 bg-[#C9A84C] mx-auto mb-5" />
          <p className="text-[#444] text-sm max-w-xl mx-auto">
            Official channel partners of India's most trusted real estate brands. Exclusive pre-launch access and best-in-market pricing guaranteed.
          </p>
        </div>
      </section>

      <section className="section-padding bg-[#141414]">
        <div className="container-custom space-y-16">
          {DEVELOPERS.map((dev, i) => {
            const devProps = PROPERTIES.filter((p) =>
              p.developer.toLowerCase().includes(dev.name.split(' ')[0].toLowerCase())
            )
            return (
              <div
                key={dev.id}
                id={dev.name.toLowerCase().replace(/\s+/g, '-')}
                className={`grid lg:grid-cols-3 gap-10 pb-16 ${i < DEVELOPERS.length - 1 ? 'border-b border-[#1C1C1C]' : ''}`}
              >
                {/* Developer card */}
                <div>
                  <div className="bg-[#0D0D0D] border border-[#1C1C1C] p-7">
                    <div className="h-12 px-5 bg-[#141414] border border-[#262626] inline-flex items-center justify-center mb-5">
                      <span className="font-serif text-lg font-black text-[#C9A84C]">{dev.name.split(' ')[0]}</span>
                    </div>
                    <h2 className="font-serif text-2xl font-bold text-[#F5F5F5] mb-0.5">{dev.name}</h2>
                    <p className="text-[#444] text-xs mb-4">Est. {dev.established}</p>
                    <p className="text-[#555] text-sm leading-relaxed mb-5">{dev.description}</p>
                    <div className="flex items-center justify-between text-xs border-t border-[#1C1C1C] pt-4">
                      <span className="text-[#444]">Available Projects</span>
                      <span className="text-[#C9A84C] font-semibold">{dev.projectCount}+</span>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span className="text-emerald-500 text-xs">Official Channel Partner</span>
                    </div>
                  </div>
                </div>

                {/* Projects */}
                <div className="lg:col-span-2">
                  <h3 className="text-[#F5F5F5] font-semibold mb-5 text-sm">Available Projects</h3>
                  {devProps.length > 0 ? (
                    <div className="grid sm:grid-cols-2 gap-3">
                      {devProps.map((prop) => (
                        <Link
                          key={prop.id}
                          href={`/properties/${prop.slug}`}
                          className="group block bg-[#0D0D0D] border border-[#1C1C1C] p-5 hover:border-[#C9A84C]/25 transition-all"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="text-[#CCCCCC] font-semibold text-sm group-hover:text-[#F5F5F5] transition-colors leading-snug">
                              {prop.title}
                            </h4>
                            <ArrowRight className="w-4 h-4 text-[#333] group-hover:text-[#C9A84C] shrink-0 transition-colors" />
                          </div>
                          <div className="text-[#444] text-xs mb-2">{prop.location}</div>
                          <div className="text-[#C9A84C] text-sm mb-2">{prop.price}</div>
                          <div className="flex items-center gap-2 text-xs text-[#333]">
                            <span>{prop.type}</span>
                            <span>·</span>
                            <span>{prop.area}</span>
                            <span>·</span>
                            <span className={prop.status === 'Ready to Move' ? 'text-emerald-500/70' : 'text-[#C9A84C]/60'}>
                              {prop.status}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="text-[#333] text-sm p-6 border border-[#1C1C1C] text-center">
                      New projects coming soon.{' '}
                      <Link href="/contact" className="text-[#C9A84C] hover:underline">Get notified</Link>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
