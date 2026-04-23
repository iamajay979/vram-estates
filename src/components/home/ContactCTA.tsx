import Link from 'next/link'
import { Calendar } from 'lucide-react'

export default function ContactCTA() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#0D0D0D]">
      {/* BG image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/f2.jpg)' }}
      />
      <div className="absolute inset-0 bg-[#0D0D0D]/55" />
      {/* Gold accent lines */}
      <div className="absolute top-0 inset-x-0 h-px bg-[#C9A84C]/30" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-[#C9A84C]/30" />

      <div className="relative z-10 container-custom text-center">
        <p className="text-xs text-[#C9A84C] uppercase tracking-widest mb-4 font-medium">Free Consultation</p>
        <h2 className="text-4xl font-bold text-white mb-4">
          Your Dream Property Awaits You
        </h2>
        <p className="text-[#aaa] text-sm mb-10 max-w-xl mx-auto leading-relaxed">
          Connect with our expert advisors today. Whether buying your first luxury home or expanding your investment portfolio — we&apos;re here every step of the way.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          <Link href="/contact" className="btn-gold px-10 py-3.5 text-sm flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Schedule a Visit
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 text-xs text-[#777]">
          <span>Mon–Sat: 9:00 AM – 7:00 PM</span>
          <span className="hidden sm:block">|</span>
          <span>DLF Cyber City, Gurgaon</span>
          <span className="hidden sm:block">|</span>
          <span>reach@vramestates.com</span>
        </div>
      </div>
    </section>
  )
}
