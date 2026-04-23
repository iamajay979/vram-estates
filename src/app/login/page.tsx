'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Lock, Mail, AlertCircle } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { isValidEmail } from '@/lib/utils'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [attempts, setAttempts] = useState(0)
  const router = useRouter()
  const { login, isAuthenticated } = useAuth()

  useEffect(() => {
    if (isAuthenticated) router.replace('/dashboard')
  }, [isAuthenticated, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email.trim()) { setError('Email is required'); return }
    if (!isValidEmail(email)) { setError('Please enter a valid email address'); return }
    if (!password) { setError('Password is required'); return }
    if (attempts >= 5) { setError('Too many failed attempts. Please wait 15 minutes.'); return }
    setLoading(true)
    try {
      const result = await login(email.trim().toLowerCase(), password)
      if (result.success) {
        toast.success('Welcome back!')
        router.push('/dashboard')
      } else {
        setAttempts((a) => a + 1)
        setError(result.error || 'Invalid credentials')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] bg-[#0D0D0D] flex flex-col overflow-y-auto">

      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center opacity-60"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=80)' }}
      />
      <div className="fixed inset-0 bg-[#0D0D0D]/40" />

      {/* Full screen centered layout */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-full px-4 py-8 gap-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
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
          <div className="flex flex-col leading-none">
            <span className="font-serif text-2xl font-bold text-[#F5F5F5] tracking-[0.1em]">VRAM</span>
            <span className="text-[0.6rem] text-[#C9A84C] tracking-[0.4em] uppercase font-medium mt-0.5">ESTATES</span>
          </div>
        </Link>

        {/* Card */}
        <div className="w-full max-w-md glass border border-[#1C1C1C] p-6">
          <h1 className="font-serif text-xl font-bold text-[#F5F5F5] mb-1">Sign In</h1>
          <p className="text-[#444] text-sm mb-6">Access your VRAM Estates account</p>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {error && (
              <div className="flex items-start gap-3 p-3.5 bg-red-500/8 border border-red-500/20">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <p className="text-red-400 text-xs">{error}</p>
              </div>
            )}

            <div>
              <label className="block text-[0.6875rem] text-[#444] uppercase tracking-wider mb-2">Email</label>
              <div className="flex items-stretch bg-[#1C1C1C] border border-[#2a2a2a] focus-within:border-[#C9A84C]/40 transition-colors">
                <Mail className="w-4 h-4 text-[#444] shrink-0 self-center ml-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  autoComplete="email"
                  maxLength={254}
                  className="flex-1 bg-transparent py-3 px-3 text-sm text-[#F5F5F5] placeholder-[#444] outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[0.6875rem] text-[#444] uppercase tracking-wider">Password</label>
                <Link href="#" className="text-xs text-[#C9A84C] hover:underline">Forgot?</Link>
              </div>
              <div className="flex items-stretch bg-[#1C1C1C] border border-[#2a2a2a] focus-within:border-[#C9A84C]/40 transition-colors">
                <Lock className="w-4 h-4 text-[#444] shrink-0 self-center ml-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  maxLength={128}
                  className="flex-1 bg-transparent py-3 px-3 text-sm text-[#F5F5F5] placeholder-[#444] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="mr-3 self-center text-[#444] hover:text-[#C9A84C] transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || attempts >= 5}
              className="btn-gold w-full justify-center mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <><div className="spinner" /> Signing In…</>
              ) : 'Sign In to Account'}
            </button>
          </form>

        </div>

        <p className="text-xs text-[#444]">
          No account?{' '}
          <Link href="/contact" className="text-[#C9A84C] hover:underline">Contact our team</Link>
        </p>
      </div>
    </div>
  )
}
