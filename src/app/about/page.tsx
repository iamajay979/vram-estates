import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about VRAM Estates part of Match Best Group. Our story, mission, and commitment to luxury real estate excellence in Delhi NCR.',
}

const VALUES = [
  { title: 'Integrity', desc: 'Complete transparency in every transaction. No hidden charges, no misleading information — ever.' },
  { title: 'Excellence', desc: 'We hold ourselves to the highest standards of service, advice, and market expertise.' },
  { title: 'Innovation', desc: 'Pioneering data-driven advisory combining global market intelligence with local expertise.' },
  { title: 'Client-First', desc: 'Every decision is made with the client\'s long-term financial wellbeing as the north star.' },
]

const STATS = [
  { value: '15+', label: 'Industry Awards' },
  { value: '3', label: 'Countries Served' },
  { value: '1,200+', label: 'Happy Clients' },
  { value: '₹2,000 Cr+', label: 'Transaction Value' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-[#0D0D0D] border-b border-[#1C1C1C]">
        <div className="absolute top-0 inset-x-0 h-px bg-[#C9A84C]/20" />
        <div className="container-custom text-center">
          <p className="text-xs text-[#C9A84C] uppercase tracking-widest mb-4 font-medium">About VRAM Estates</p>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Built on Trust. Driven by Excellence.
          </h1>
          <p className="text-[#666] text-sm max-w-2xl mx-auto">
            VRAM Estates is a part of Match Best Group India's most trusted luxury real estate advisory, connecting discerning clients with the finest properties in Delhi NCR and Gurgaon.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#0D0D0D] border-b border-[#1C1C1C]">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            <div className="bg-[#141414] border border-[#1C1C1C] p-8">
              <h3 className="text-lg font-bold text-white mb-3">Our Mission</h3>
              <p className="text-[#555] text-sm leading-relaxed">
                To democratize access to India's finest luxury real estate by combining global market intelligence, deep developer relationships, and unwavering ethical standards ensuring every client achieves their goals with confidence.
              </p>
            </div>
            <div className="bg-[#141414] border border-[#1C1C1C] p-8">
              <h3 className="text-lg font-bold text-white mb-3">Our Vision</h3>
              <p className="text-[#555] text-sm leading-relaxed">
                To become South Asia's most respected luxury real estate advisory, known for creating generational wealth for our clients through strategic property investments and unparalleled market expertise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-[#141414] border-b border-[#1C1C1C]">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold text-white mb-1">{s.value}</div>
                <div className="text-xs text-[#555] uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-[#0D0D0D] border-b border-[#1C1C1C]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="text-xs text-[#C9A84C] uppercase tracking-widest mb-3 font-medium">What We Stand For</p>
            <h2 className="text-3xl font-bold text-white">Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VALUES.map((v, i) => (
              <div key={i} className="p-6 bg-[#141414] border border-[#1C1C1C] hover:border-[#C9A84C]/20 transition-all">
                <div className="w-8 h-8 bg-[#C9A84C] flex items-center justify-center mb-4 text-[#0D0D0D] font-bold text-sm">
                  {String.fromCharCode(65 + i)}
                </div>
                <h4 className="text-white font-semibold mb-2">{v.title}</h4>
                <p className="text-[#555] text-xs leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#141414]">
        <div className="container-custom text-center">
          <h3 className="text-2xl font-bold text-white mb-3">Ready to Start Your Journey?</h3>
          <p className="text-[#555] mb-8 text-sm">Connect with our expert advisors and start your luxury real estate journey today.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-gold">Schedule Consultation</Link>
          </div>
        </div>
      </section>
    </>
  )
}
