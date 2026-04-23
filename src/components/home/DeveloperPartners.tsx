'use client'

import Link from 'next/link'

const PARTNERS = [
  {
    name: 'DLF',
    project: 'Privana West & South',
    tag: 'Sector 76–77, Gurgaon',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80',
  },
  {
    name: 'Adani Realty',
    project: '102 Expressway Villas',
    tag: 'Sector 63A, Gurgaon',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80',
  },
  {
    name: 'Max Estates',
    project: 'Max Estates 361',
    tag: 'Sector 36A, Gurgaon',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80',
  },
  {
    name: 'M3M India',
    project: 'Golf Estate & Antalya Hills',
    tag: 'Sector 65–66, Gurgaon',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80',
  },
  {
    name: 'Elie Saab',
    project: 'Elie Saab Residences',
    tag: 'Golf Course Ext., Gurgaon',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
  },
  {
    name: 'Godrej Properties',
    project: 'Godrej Meridien',
    tag: 'Sector 106, Gurgaon',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80',
  },
  {
    name: 'Sora',
    project: 'Sora Residences',
    tag: 'Dwarka Expressway',
    image: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80',
  },
  {
    name: 'Sobha Realty',
    project: 'Sobha City',
    tag: 'Sector 108, Gurgaon',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80',
  },
  {
    name: 'Prestige Group',
    project: 'Prestige City',
    tag: 'Whitefield, Bangalore',
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600&q=80',
  },
  {
    name: 'Signature Global',
    project: 'De Luxe DXP',
    tag: 'Sector 37D, Gurgaon',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80',
  },
]

// Duplicate for seamless infinite loop
const ITEMS = [...PARTNERS, ...PARTNERS]

export default function DeveloperPartners() {
  return (
    <section className="bg-[#0D0D0D] py-16 border-y border-[#141414] overflow-hidden">
      <div className="container-custom mb-10">
        <div className="text-center">
          <p className="text-xs text-[#C9A84C] uppercase tracking-widest mb-3 font-medium">Official Channel Partner</p>
          <h2 className="text-3xl font-bold text-white mb-3">Our Developer Partners</h2>
          <div className="w-8 h-px bg-[#C9A84C] mx-auto mb-4" />
          <p className="text-[#555] text-sm max-w-lg mx-auto">
            Exclusive partnerships with India's most trusted luxury developers giving our clients priority access.
          </p>
        </div>
      </div>

      {/* Sliding carousel */}
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0D0D0D] to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0D0D0D] to-transparent z-10 pointer-events-none" />

        <div
          className="flex gap-5"
          style={{
            animation: 'marquee 90s linear infinite',
            width: 'max-content',
          }}
        >
          {ITEMS.map((p, i) => (
            <div
              key={i}
              className="w-80 shrink-0 bg-[#111] overflow-hidden"
            >
              {/* Image */}
              <div
                className="h-52 bg-cover bg-center relative overflow-hidden"
                style={{ backgroundImage: `url(${p.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-[#0D0D0D]/20 to-transparent group-hover:from-[#0D0D0D]/60 transition-all duration-300" />
                {/* Top badge */}
                <div className="absolute top-3 right-3">
                  <span className="text-[0.6rem] text-[#C9A84C] font-bold uppercase tracking-widest bg-[#0D0D0D]/85 border border-[#C9A84C]/20 px-2.5 py-1">
                    Channel Partner
                  </span>
                </div>
                {/* Bottom name */}
                <div className="absolute bottom-4 left-4">
                  <span className="text-lg font-bold text-white">{p.name}</span>
                </div>
              </div>
              {/* Info */}
              <div className="p-5 border-t border-[#1C1C1C]">
                <div className="text-white text-sm font-semibold mb-1.5">{p.project}</div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-[#C9A84C]" />
                  <span className="text-[#C9A84C]/70 text-[0.65rem] uppercase tracking-widest">{p.tag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom strip */}
      <div className="container-custom mt-10">
        <div className="border border-[#1C1C1C] bg-[#111] px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#444] text-xs text-center sm:text-left">
            <span className="text-[#C9A84C] font-medium">Official Channel Partner · </span>
            DLF · Adani · M3M · Godrej · Max Estates · Elie Saab · Sora · Sobha · Prestige · Signature Global
          </p>
          <Link
            href="/developers"
            className="shrink-0 text-xs text-[#C9A84C] border border-[#C9A84C]/30 px-5 py-2.5 hover:bg-[#C9A84C]/8 transition-all whitespace-nowrap"
          >
            View All →
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
      `}</style>
    </section>
  )
}
