import { Shield, TrendingUp, Users, Award, Clock, HeartHandshake } from 'lucide-react'

const FEATURES = [
  { icon: Shield, title: 'RERA Compliant', desc: 'Every property is RERA registered. Full legal due diligence before any recommendation.' },
  { icon: TrendingUp, title: 'Investment-Grade Picks', desc: 'Data-driven selection. Our clients average 25–40% ROI over 3 years.' },
  { icon: Users, title: 'Exclusive Access', desc: 'Pre-launch pricing and developer-direct deals unavailable through other channels.' },
  { icon: Award, title: 'Industry Expertise', desc: '10–22 years of experience per advisor, across California and Delhi NCR markets.' },
  { icon: Clock, title: 'End-to-End Service', desc: 'From search to possession — legal documentation, home loans, all managed for you.' },
  { icon: HeartHandshake, title: 'Zero Extra Cost', desc: 'Our fee is paid by developers. You get premium advisory at no extra charge.' },
]

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-[#0D0D0D]">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            <p className="text-xs text-[#C9A84C] uppercase tracking-widest mb-2 font-medium">Why VRAM Estates</p>
            <h2 className="font-serif text-3xl font-bold text-white mb-2">
              The Smart Choice for Luxury Real Estate
            </h2>
            <div className="w-9 h-0.5 bg-[#C9A84C] mt-3 mb-6" />
            <p className="text-[#666] text-sm leading-relaxed mb-8">
              Founded in Silicon Valley and rooted in India's most dynamic market, VRAM Estates combines global intelligence with on-the-ground NCR expertise to deliver exceptional outcomes for clients.
            </p>

            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { num: '₹2,000 Cr+', label: 'In Sales' },
                { num: '98%', label: 'Satisfaction' },
                { num: '0', label: 'Legal Disputes' },
              ].map((m, i) => (
                <div key={i} className="text-center p-4 bg-[#141414] border border-[#1C1C1C]">
                  <div className="text-xl font-bold text-white mb-1">{m.num}</div>
                  <div className="text-xs text-[#555] uppercase tracking-wider">{m.label}</div>
                </div>
              ))}
            </div>

            <blockquote className="border-l-2 border-[#C9A84C] pl-5 text-[#666] text-sm leading-relaxed">
              "We don't just sell properties. We engineer wealth creation through strategic real estate investments for families who deserve the best."
              <footer className="mt-2 text-xs text-[#C9A84C] font-medium not-italic">
                — Founder & CEO, VRAM Estates
              </footer>
            </blockquote>
          </div>

          {/* Right */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FEATURES.map((f, i) => (
              <div key={i} className="p-5 bg-[#141414] border border-[#1C1C1C] hover:border-[#2a2a2a] transition-all group">
                <div className="w-9 h-9 bg-[#1C1C1C] flex items-center justify-center mb-4">
                  <f.icon className="w-4 h-4 text-[#C9A84C]" />
                </div>
                <h4 className="text-white font-semibold text-sm mb-1.5">{f.title}</h4>
                <p className="text-[#555] text-xs leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
