import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const MILESTONES = [
  { year: '2012', location: 'California, USA', title: 'Started in California', desc: 'VRAM Estates was founded in California — helping global investors access India\'s finest real estate with confidence.' },
  { year: '2015', location: 'San Francisco, California', title: 'Brand Scaled Across Bay Area', desc: 'Rapid growth across the Bay Area Indian community. Over ₹150 Cr in transactions facilitated for NRI clients.' },
  { year: '2018', location: 'New Delhi, India', title: 'India Headquarters Established', desc: 'Relocated to Delhi. Early partnerships forged with DLF and Godrej to serve the booming NCR luxury market.' },
  { year: '2020', location: 'Gurgaon, Haryana', title: 'Flagship Gurgaon Office', desc: 'Opened in DLF Cyber City. Exclusive agreements signed with Adani Realty, M3M, and Max Estates.' },
  { year: '2022', location: 'Delhi NCR', title: '₹1,000 Cr Milestone', desc: 'Crossed ₹1,000 crore in transactions. Named Top Luxury Real Estate Advisory at Economic Times Awards.' },
  { year: '2024', location: 'Pan-India', title: '₹2,000 Cr+ and Growing', desc: 'Serving 1,200+ families across 15 countries. Expanding into Mumbai and Bangalore markets.' },
]

export default function JourneyTimeline() {
  return (
    <section className="section-padding bg-[#0D0D0D]">
      <div className="container-custom">

        <div className="text-center mb-12">
          <p className="text-xs text-[#C9A84C] uppercase tracking-widest mb-2 font-medium">Our Story</p>
          <h2 className="font-serif text-3xl font-bold text-white mb-2">A Journey That Started in California</h2>
          <div className="w-9 h-0.5 bg-[#C9A84C] mt-3 mb-4 mx-auto" />
          <p className="text-[#666] text-sm max-w-md mx-auto">
              From its beginnings in California to becoming a globally recognized luxury real estate advisory, we proudly serve elite clients worldwide from Gurgaon.          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-[#1C1C1C]" />

          <div className="space-y-8">
            {MILESTONES.map((m, i) => (
              <div key={i} className={`relative flex gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className="absolute left-5 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#C9A84C] border-2 border-[#0D0D0D] z-10" />
                <div className="hidden md:block md:w-1/2" />
                <div className={`ml-10 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pl-10' : 'md:pr-10'}`}>
                  <div className="bg-[#141414] border border-[#1C1C1C] p-5 hover:border-[#2a2a2a] transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-[#444]">{m.location}</span>
                    </div>
                    <h4 className="text-white font-semibold text-sm mb-2">{m.title}</h4>
                    <p className="text-[#555] text-xs leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-10">
          <Link href="/journey" className="inline-flex items-center gap-2 text-[#C9A84C] text-sm font-medium hover:underline">
            Read Our Full Story <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
