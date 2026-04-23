import Link from 'next/link'
import { Mail, MapPin, Linkedin, ArrowRight } from 'lucide-react'

const QUICK_LINKS = [
  { label: 'Our Journey', href: '/journey' },
  { label: 'About Us', href: '/about' },
  { label: 'All Properties', href: '/properties' },
  { label: 'Developers', href: '/developers' },
  { label: 'Contact Us', href: '/contact' },
]

const FEATURED_PROJECTS = [
  { label: 'DLF Privana West', href: '/properties/dlf-privana-west' },
  { label: 'Adani Samsara Vilasa', href: '/properties/adani-samsara-vilasa' },
  { label: 'Max Estates 361', href: '/properties/max-estates-361' },
  { label: 'M3M Golf Estate', href: '/properties/m3m-golf-estate' },
  { label: 'Godrej Aristocrat', href: '/properties/godrej-aristocrat' },
  { label: 'DLF The Camellias', href: '/properties/dlf-the-camellias' },
]

const SOCIALS = [
  {
    label: 'Instagram',
    href: '#',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    label: 'X / Twitter',
    href: '#',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    svg: <Linkedin className="w-3.5 h-3.5" />,
  },
  {
    label: 'YouTube',
    href: '#',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#0D0D0D] border-t border-[#1C1C1C]">

{/* Main footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div>
            {/* Logo */}
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5 group">
              <div className="w-9 h-9 bg-[#C9A84C] flex items-center justify-center shrink-0">
                <span className="font-serif font-black text-[#0D0D0D] text-lg">V</span>
              </div>
              <span className="font-serif text-[1.125rem] font-bold text-[#F5F5F5] group-hover:text-[#C9A84C] transition-colors">
                VRAM Estates
              </span>
            </Link>

            <p className="text-[#555] text-[0.8125rem] leading-relaxed mb-6 max-w-[220px]">
              Delhi NCR&apos;s premier luxury real estate advisory, connecting discerning clients with the finest properties since 2015.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-2">
              {SOCIALS.map(({ svg, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 border border-[#262626] flex items-center justify-center text-[#555] hover:text-[#C9A84C] hover:border-[#C9A84C]/40 transition-all rounded-sm"
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-[#F5F5F5] text-[0.75rem] font-semibold uppercase tracking-[0.14em] mb-5">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-[0.8125rem] text-[#555] hover:text-[#C9A84C] transition-colors group"
                  >
                    <ArrowRight className="w-3 h-3 text-[#333] group-hover:text-[#C9A84C] transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects */}
          <div>
            <h4 className="text-[#F5F5F5] text-[0.75rem] font-semibold uppercase tracking-[0.14em] mb-5">
              Featured Projects
            </h4>
            <ul className="space-y-2.5">
              {FEATURED_PROJECTS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-[0.8125rem] text-[#555] hover:text-[#C9A84C] transition-colors group"
                  >
                    <ArrowRight className="w-3 h-3 text-[#333] group-hover:text-[#C9A84C] transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#F5F5F5] text-[0.75rem] font-semibold uppercase tracking-[0.14em] mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:reach@vramestates.com" className="flex items-start gap-3 group">
                  <Mail className="w-3.5 h-3.5 text-[#C9A84C] mt-0.5 shrink-0" />
                  <span className="text-[0.8125rem] text-[#555] group-hover:text-[#999] transition-colors">
                    reach@vramestates.com
                  </span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <MapPin className="w-3.5 h-3.5 text-[#C9A84C] mt-0.5 shrink-0" />
                  <address className="not-italic text-[0.8125rem] text-[#555] leading-relaxed">
                    DLF Cyber City, Phase II<br />
                    Sector 24, Gurgaon 122002
                  </address>
                </div>
              </li>
            </ul>

            <div className="mt-6 px-4 py-3 bg-[#141414] border border-[#262626] rounded-sm">
              <div className="text-[0.6875rem] text-[#555] uppercase tracking-wider mb-1">RERA Registered</div>
              <div className="text-[0.75rem] text-[#C9A84C] font-mono">HRERA/REA/2019/1287</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#141414]">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#333] text-[0.75rem]">
            &copy; {new Date().getFullYear()} VRAM Estates. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-[0.75rem] text-[#333]">
            <Link href="/privacy" className="hover:text-[#C9A84C] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#C9A84C] transition-colors">Terms</Link>
            <Link href="/disclaimer" className="hover:text-[#C9A84C] transition-colors">Disclaimer</Link>
          </div>
        </div>
        <div className="container-custom pb-5">
          <p className="text-[#222] text-[0.6875rem] leading-relaxed">
            DISCLAIMER: Content is for informational purposes only and does not constitute an offer or contract. Prices are indicative and subject to change. Images are representative. VRAM Estates is a registered real estate advisory firm.
          </p>
        </div>
      </div>
    </footer>
  )
}
