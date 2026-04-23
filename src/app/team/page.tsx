import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Linkedin, ArrowRight } from 'lucide-react'
import { TEAM_MEMBERS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Our Team',
  description: 'Meet the expert team behind VRAM Estates. 10–22 years of luxury real estate experience across Silicon Valley and Delhi NCR.',
}

export default function TeamPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-28 bg-[#0D0D0D]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-8"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=80)' }}
        />
        <div className="absolute top-0 inset-x-0 h-px bg-[#C9A84C]/30" />
        <div className="relative z-10 container-custom text-center">
          <p className="eyebrow mb-4">The Experts</p>
          <h1 className="font-serif text-5xl lg:text-6xl font-bold text-[#F5F5F5] mb-6 leading-tight">
            Meet Our <span className="text-[#C9A84C]">Team</span>
          </h1>
          <p className="text-[#555] text-base max-w-2xl mx-auto leading-relaxed">
            Industry veterans with decades of combined experience across Silicon Valley finance, global consulting, and India&apos;s luxury real estate market.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="section-padding bg-[#141414]">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="group bg-[#0D0D0D] border border-[#1C1C1C] overflow-hidden hover:border-[#C9A84C]/25 transition-all duration-300"
              >
                {/* Photo */}
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 img-fade" />

                  {/* LinkedIn */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-9 h-9 bg-[#0D0D0D]/80 border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C]/15 transition-colors cursor-pointer">
                      <Linkedin className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Experience badge */}
                  <div className="absolute bottom-4 right-4">
                    <span className="bg-[#C9A84C] text-[#0D0D0D] text-[0.6875rem] font-bold uppercase tracking-wider px-2.5 py-1">
                      {member.experience}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-serif text-lg font-bold text-[#F5F5F5] mb-0.5 group-hover:text-[#C9A84C] transition-colors">
                    {member.name}
                  </h3>
                  <div className="text-[#C9A84C] text-[0.6875rem] font-semibold uppercase tracking-wider mb-4">
                    {member.designation}
                  </div>
                  <p className="text-[#444] text-xs leading-relaxed mb-4 line-clamp-3">
                    {member.bio}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {member.specialization.map((s) => (
                      <span key={s} className="px-2 py-0.5 bg-[#141414] border border-[#1C1C1C] text-[#444] text-[0.6875rem]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="eyebrow mb-3">Our Culture</p>
              <h2 className="font-serif text-4xl font-bold text-[#F5F5F5] mb-2">
                Why Our Team is <span className="text-[#C9A84C]">Different</span>
              </h2>
              <div className="gold-line mt-3 mb-8" />
              <div className="space-y-6">
                {[
                  { title: 'Global Mindset', desc: 'Our team has worked across the US, Europe, and Asia — bringing a truly global perspective to Indian real estate.' },
                  { title: 'No Pressure, Ever', desc: 'Advisors are incentivized on client satisfaction, not just sales. Genuine guidance, always.' },
                  { title: 'Continuous Learning', desc: 'Every advisor completes 100+ hours of annual training in market analysis, legal updates, and lifestyle trends.' },
                  { title: 'Long-Term Relationships', desc: '60% of clients come through referrals — a testament to the lasting relationships our team builds.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-7 h-7 bg-[#C9A84C] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-[#0D0D0D] font-bold text-xs">{i + 1}</span>
                    </div>
                    <div>
                      <h4 className="text-[#F5F5F5] font-semibold text-sm mb-1">{item.title}</h4>
                      <p className="text-[#444] text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80',
                'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&q=80',
                'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80',
                'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=400&q=80',
              ].map((src, i) => (
                <div key={i} className={`relative overflow-hidden border border-[#1C1C1C] ${i === 0 ? 'row-span-2 min-h-[250px]' : 'aspect-square'}`}>
                  <Image src={src} alt="Team culture" fill className="object-cover" />
                  <div className="absolute inset-0 bg-[#0D0D0D]/30" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Join Us */}
      <section className="py-16 bg-[#141414] border-y border-[#1C1C1C]">
        <div className="container-custom text-center">
          <h3 className="font-serif text-3xl font-bold text-[#F5F5F5] mb-4">
            Join the <span className="text-[#C9A84C]">VRAM Family</span>
          </h3>
          <p className="text-[#444] mb-8 text-sm max-w-xl mx-auto">
            We&apos;re always looking for passionate real estate professionals who share our commitment to excellence and integrity.
          </p>
          <Link href="/contact" className="btn-gold inline-flex items-center gap-2">
            Explore Careers <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
