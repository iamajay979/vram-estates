'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { Menu, X, ChevronDown, User, LogOut, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  {
    label: 'Properties',
    href: '/properties',
    children: [
      { label: 'All Projects', href: '/properties', desc: 'Browse full portfolio' },
      { label: 'DLF Projects', href: '/properties?developer=DLF', desc: 'Privana, Camellias & more' },
      { label: 'M3M Projects', href: '/properties?developer=M3M', desc: 'Golf Estate, Antalya Hills' },
      { label: 'Adani Projects', href: '/properties?developer=Adani', desc: 'Samsara Vilasa & more' },
      { label: 'Luxury Villas', href: '/properties?type=Villa', desc: 'Private villa collections' },
      { label: 'Penthouses', href: '/properties?type=Penthouse', desc: 'Sky-high exclusives' },
    ],
  },
  { label: 'Developers', href: '/developers' },
  { label: 'Journey', href: '/journey' },
  { label: 'About', href: '/about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [userMenu, setUserMenu] = useState(false)
  const dropdownTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pathname = usePathname()
  const router = useRouter()
  const { user, isAuthenticated, logout } = useAuth()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false); setActiveDropdown(null) }, [pathname])

  const openDropdown = (label: string) => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current)
    setActiveDropdown(label)
  }
  const closeDropdown = () => {
    dropdownTimer.current = setTimeout(() => setActiveDropdown(null), 140)
  }

  const handleLogout = () => { logout(); setUserMenu(false); router.push('/') }

  return (
    <>
      {/* ── Main Navbar ── always opaque, solid background ── */}
      <nav
        aria-label="Main navigation"
        className={cn(
          'fixed inset-x-0 z-50 transition-all duration-300',
          'top-0',
          scrolled
            ? 'bg-[#0D0D0D] border-b border-[#222] shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
            : 'bg-[#0D0D0D]/95 border-b border-[#1a1a1a]'
        )}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-[68px]">

            {/* ── Logo ── */}
            <Link href="/" className="flex items-center gap-3.5 group shrink-0">
              {/* SVG Emblem */}
              <div className="w-11 h-11 shrink-0">
                <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M22 1L43 22L22 43L1 22Z" stroke="#C9A84C" strokeWidth="1"/>
                  <path d="M22 8L36 22L22 36L8 22Z" stroke="#C9A84C" strokeWidth="0.7" strokeOpacity="0.6"/>
                  <circle cx="22" cy="1.5" r="1.4" fill="#C9A84C"/>
                  <circle cx="42.5" cy="22" r="1.4" fill="#C9A84C"/>
                  <circle cx="22" cy="42.5" r="1.4" fill="#C9A84C"/>
                  <circle cx="1.5" cy="22" r="1.4" fill="#C9A84C"/>
                  <text x="22" y="28" textAnchor="middle" fill="#C9A84C" fontFamily="Georgia, serif" fontSize="15" fontWeight="700">V</text>
                </svg>
              </div>

              {/* Wordmark */}
              <div className="flex flex-col leading-none">
                <span className="font-serif text-xl font-bold tracking-[0.1em] text-[#F5F5F5] group-hover:text-white transition-colors duration-300">
                  VRAM
                </span>
                <span className="text-[0.6rem] text-[#C9A84C] tracking-[0.4em] uppercase font-medium mt-0.5">
                  ESTATES
                </span>
              </div>
            </Link>

            {/* ── Desktop Nav Links ── */}
            <div className="hidden lg:flex items-center gap-0.5">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => item.children && openDropdown(item.label)}
                  onMouseLeave={() => item.children && closeDropdown()}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-1 px-3.5 py-2 text-[0.78rem] font-medium uppercase tracking-[0.07em] rounded-sm transition-all duration-200',
                      pathname === item.href
                        ? 'text-[#C9A84C]'
                        : 'text-[#888] hover:text-[#F5F5F5]'
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown className={cn('w-3 h-3 transition-transform duration-200', activeDropdown === item.label && 'rotate-180')} />
                    )}
                  </Link>

                  {/* Active underline */}
                  {pathname === item.href && (
                    <div className="absolute bottom-0 left-3.5 right-3.5 h-[1.5px] bg-[#C9A84C]" />
                  )}

                  {/* Dropdown */}
                  {item.children && activeDropdown === item.label && (
                    <div
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-60 bg-[#111] border border-[#222] shadow-[0_20px_60px_rgba(0,0,0,0.9)] py-1.5 z-50"
                      onMouseEnter={() => openDropdown(item.label)}
                      onMouseLeave={closeDropdown}
                    >
                      {/* caret */}
                      <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#111] border-l border-t border-[#222] rotate-45" />
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="group/item flex items-start justify-between px-4 py-2.5 hover:bg-[#1a1a1a] transition-colors"
                        >
                          <div>
                            <div className="text-[0.8rem] font-medium text-[#CCCCCC] group-hover/item:text-[#F5F5F5] transition-colors">
                              {child.label}
                            </div>
                            {child.desc && (
                              <div className="text-[0.68rem] text-[#444] mt-0.5">{child.desc}</div>
                            )}
                          </div>
                          <ArrowUpRight className="w-3 h-3 text-[#333] group-hover/item:text-[#C9A84C] transition-colors mt-0.5 shrink-0" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* ── Right actions ── */}
            <div className="flex items-center gap-2.5">
              {/* Auth */}
              {isAuthenticated ? (
                <div className="relative hidden sm:block">
                  <button
                    onClick={() => setUserMenu(!userMenu)}
                    className="flex items-center gap-1.5 h-8 px-3 border border-[#2a2a2a] text-[0.78rem] text-[#888] hover:text-[#C9A84C] hover:border-[#C9A84C]/30 transition-all rounded-sm whitespace-nowrap"
                  >
                    <User className="w-3.5 h-3.5" />
                    {user?.name.split(' ')[0]}
                    <ChevronDown className={cn('w-3 h-3 transition-transform', userMenu && 'rotate-180')} />
                  </button>
                  {userMenu && (
                    <div className="absolute right-0 top-full mt-2 w-44 bg-[#111] border border-[#222] shadow-2xl py-1.5 z-50">
                      <div className="px-4 py-2.5 border-b border-[#1a1a1a]">
                        <div className="text-[0.8rem] font-medium text-[#F5F5F5]">{user?.name}</div>
                        <div className="text-[0.68rem] text-[#444] capitalize">{user?.role}</div>
                      </div>
                      {user?.role === 'admin' && (
                        <Link href="/dashboard" className="block px-4 py-2.5 text-[0.8rem] text-[#888] hover:text-[#F5F5F5] hover:bg-[#1a1a1a] transition-all">
                          Dashboard
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-[0.8rem] text-[#F87171] hover:bg-[#1a1a1a] transition-all"
                      >
                        <LogOut className="w-3.5 h-3.5" /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className="hidden sm:flex items-center gap-1.5 h-8 px-3 border border-[#2a2a2a] text-[0.78rem] text-[#888] hover:text-[#F5F5F5] hover:border-[#444] transition-all rounded-sm whitespace-nowrap"
                >
                  <User className="w-3.5 h-3.5" /> Sign In
                </Link>
              )}

              {/* Mobile toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden w-9 h-9 flex items-center justify-center text-[#888] hover:text-[#F5F5F5] transition-colors"
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile menu ── */}
        <div className={cn(
          'lg:hidden overflow-hidden transition-all duration-300 border-t border-[#1a1a1a] bg-[#0D0D0D]',
          mobileOpen ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
        )}>
          <div className="container-custom py-4 space-y-0.5">
            {NAV_ITEMS.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'block px-3 py-3 text-[0.8rem] font-medium uppercase tracking-wider transition-all',
                    pathname === item.href ? 'text-[#C9A84C]' : 'text-[#888] hover:text-[#F5F5F5]'
                  )}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ml-4 space-y-0.5">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-3 py-2 text-[0.73rem] text-[#444] hover:text-[#C9A84C] transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 pb-2 flex flex-col gap-2 border-t border-[#1a1a1a] mt-2">
              {!isAuthenticated ? (
                <Link href="/login" className="btn-ghost w-full justify-center">Sign In</Link>
              ) : (
                <button onClick={handleLogout} className="w-full py-3 text-center text-[#F87171] text-sm border border-[#F87171]/20">
                  Sign Out
                </button>
              )}
              <Link href="/contact" className="btn-gold w-full justify-center">Free Consultation</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* ── Spacer to push content below fixed nav ── */}
      <div style={{ height: '68px' }} aria-hidden />
    </>
  )
}
