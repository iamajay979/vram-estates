import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center">
      <div className="absolute top-0 inset-x-0 h-px bg-[#C9A84C]/30" />
      <div className="text-center px-4">
        <div className="font-serif text-[8rem] font-black text-[#141414] leading-none mb-4 select-none">404</div>
        <h1 className="font-serif text-3xl font-bold text-[#F5F5F5] mb-4">Page Not Found</h1>
        <p className="text-[#444] text-sm mb-8 max-w-sm mx-auto leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="btn-gold flex items-center gap-2">
            <Home className="w-4 h-4" /> Go Home
          </Link>
          <Link href="/properties" className="btn-ghost flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> View Properties
          </Link>
        </div>
      </div>
    </div>
  )
}
