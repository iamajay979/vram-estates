'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { Building2, Users, TrendingUp, Phone, LogOut, BarChart3, ArrowRight } from 'lucide-react'
import { PROPERTIES } from '@/lib/data'

export default function DashboardPage() {
  const { user, isAuthenticated, isLoading, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) router.replace('/login')
  }, [isLoading, isAuthenticated, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#C9A84C]/20 border-t-[#C9A84C] rounded-full animate-spin" />
      </div>
    )
  }
  if (!user) return null

  const handleLogout = () => { logout(); router.push('/') }

  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <div className="absolute top-0 inset-x-0 h-px bg-[#C9A84C]/30" />

      {/* Header */}
      <div className="bg-[#141414] border-b border-[#1C1C1C] py-6">
        <div className="container-custom flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl font-bold text-[#F5F5F5]">
              Welcome, <span className="text-[#C9A84C]">{user.name.split(' ')[0]}</span>
            </h1>
            <p className="text-[#444] text-sm capitalize">{user.role} Dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-xs text-[#444] hover:text-[#C9A84C] transition-colors">
              ← Back to Website
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 border border-red-500/20 text-red-400 text-sm hover:bg-red-500/8 transition-all"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="container-custom py-10">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { icon: Building2, label: 'Active Listings', value: PROPERTIES.length, color: 'text-[#C9A84C]' },
            { icon: Users, label: 'Total Clients', value: '1,247', color: 'text-emerald-400' },
            { icon: TrendingUp, label: 'Transactions', value: '₹2,140 Cr', color: 'text-blue-400' },
            { icon: Phone, label: 'New Inquiries', value: '38', color: 'text-purple-400' },
          ].map((stat, i) => (
            <div key={i} className="bg-[#141414] border border-[#1C1C1C] p-5">
              <div className={`${stat.color} mb-3`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={`font-serif text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-[#444] text-xs uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Listings table */}
          <div className="lg:col-span-2">
            <div className="bg-[#141414] border border-[#1C1C1C]">
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#1C1C1C]">
                <h2 className="text-[#F5F5F5] font-semibold text-sm flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-[#C9A84C]" /> Active Listings
                </h2>
                <Link href="/properties" className="text-xs text-[#C9A84C] hover:underline flex items-center gap-1">
                  View All <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="divide-y divide-[#141414]">
                {PROPERTIES.slice(0, 6).map((prop) => (
                  <div key={prop.id} className="flex items-center justify-between px-6 py-4 hover:bg-[#1C1C1C]/50 transition-colors">
                    <div className="min-w-0">
                      <div className="text-[#CCCCCC] text-sm font-medium truncate">{prop.title}</div>
                      <div className="text-[#444] text-xs">{prop.location}</div>
                    </div>
                    <div className="text-right ml-4 shrink-0">
                      <div className="text-[#C9A84C] text-sm font-semibold">{prop.price}</div>
                      <div className={`text-[0.6875rem] uppercase ${
                        prop.status === 'Ready to Move' ? 'text-emerald-500/70' : 'text-[#C9A84C]/60'
                      }`}>
                        {prop.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="bg-[#141414] border border-[#1C1C1C] p-5">
              <h3 className="text-[#F5F5F5] font-semibold mb-4 text-xs uppercase tracking-wider">Quick Links</h3>
              <div className="space-y-2">
                {[
                  { label: 'All Properties', href: '/properties' },
                  { label: 'Developer Partners', href: '/developers' },
                  { label: 'Team Members', href: '/team' },
                  { label: 'Contact Inquiries', href: '/contact' },
                  { label: 'About Page', href: '/about' },
                ].map((action) => (
                  <Link
                    key={action.label}
                    href={action.href}
                    className="flex items-center justify-between p-3 border border-[#1C1C1C] hover:border-[#C9A84C]/25 hover:bg-[#1C1C1C]/50 transition-all group"
                  >
                    <span className="text-[#555] text-sm group-hover:text-[#CCCCCC] transition-colors">{action.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#333] group-hover:text-[#C9A84C] transition-colors" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-[#141414] border border-[#1C1C1C] p-5">
              <h3 className="text-[#F5F5F5] font-semibold mb-4 text-xs uppercase tracking-wider">Account</h3>
              <div className="space-y-3 text-sm">
                {[
                  { label: 'Name', value: user.name },
                  { label: 'Email', value: user.email },
                  { label: 'Role', value: user.role, gold: true },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between items-center">
                    <span className="text-[#444] text-xs">{row.label}</span>
                    <span className={`text-xs ${row.gold ? 'text-[#C9A84C] capitalize' : 'text-[#999] truncate max-w-[150px]'}`}>
                      {row.value}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between items-center">
                  <span className="text-[#444] text-xs">Status</span>
                  <span className="text-emerald-500 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" /> Active
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
