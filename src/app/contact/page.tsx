'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'
import { isValidEmail } from '@/lib/utils'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: '', budget: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    const max: Record<string, number> = { name: 80, email: 254, phone: 15, interest: 50, budget: 30, message: 1000 }
    if (value.length <= (max[name] || 200)) setForm((p) => ({ ...p, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || form.name.trim().length < 2) { toast.error('Please enter your full name'); return }
    if (!isValidEmail(form.email)) { toast.error('Please enter a valid email address'); return }
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s+/g, ''))) { toast.error('Please enter a valid Indian mobile number'); return }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
    toast.success('Thank you! Our advisor will contact you within 24 hours.')
  }

  return (
    <>
      <section className="relative py-24 bg-[#0D0D0D]">
        <div className="absolute top-0 inset-x-0 h-px bg-[#C9A84C]/30" />
        <div className="container-custom text-center">
          <p className="eyebrow mb-4">Get In Touch</p>
          <h1 className="font-serif text-5xl font-bold text-[#F5F5F5] mb-3">
            Contact <span className="text-[#C9A84C]">Us</span>
          </h1>
          <div className="gold-line mx-auto mt-3 mb-5" />
          <p className="text-[#444] text-sm max-w-md mx-auto">
            Schedule a free consultation with our luxury real estate experts. We respond within 24 hours.
          </p>
        </div>
      </section>

      <section className="section-padding bg-[#141414]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Info */}
            <div className="space-y-4">
              {[
                { icon: Mail, title: 'Email Us', lines: ['reach@vramestates.com'], sub: 'Reply within 4 hours' },
                { icon: MapPin, title: 'Visit Office', lines: ['DLF Cyber City, Phase II', 'Sector 24, Gurgaon 122002'], sub: 'Parking available' },
                { icon: Clock, title: 'Hours', lines: ['Monday – Saturday', '9:00 AM – 7:00 PM'], sub: 'Sunday: By appointment' },
              ].map((info, i) => (
                <div key={i} className="flex gap-4 bg-[#0D0D0D] border border-[#1C1C1C] p-5">
                  <div className="w-9 h-9 bg-[#C9A84C]/8 border border-[#C9A84C]/15 flex items-center justify-center shrink-0">
                    <info.icon className="w-4 h-4 text-[#C9A84C]" />
                  </div>
                  <div>
                    <h4 className="text-[#F5F5F5] font-semibold text-sm mb-1">{info.title}</h4>
                    {info.lines.map((line, j) => <p key={j} className="text-[#555] text-xs">{line}</p>)}
                    <p className="text-[#333] text-[0.6875rem] mt-1">{info.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="bg-[#0D0D0D] border border-[#1C1C1C] p-12 text-center flex flex-col items-center justify-center min-h-[500px]">
                  <div className="w-14 h-14 bg-[#C9A84C] flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-7 h-7 text-[#0D0D0D]" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#F5F5F5] mb-3">Thank You!</h3>
                  <p className="text-[#444] text-sm max-w-sm">
                    Your inquiry has been received. Our advisor will call you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', interest: '', budget: '', message: '' }) }}
                    className="mt-8 btn-ghost"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="bg-[#0D0D0D] border border-[#1C1C1C] p-8 space-y-5">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#F5F5F5] mb-1">Free Consultation Request</h3>
                    <p className="text-[#333] text-xs">Your information is secure and never shared.</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[0.6875rem] text-[#444] uppercase tracking-wider mb-2">Full Name *</label>
                      <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required autoComplete="name" className="form-input" />
                    </div>
                    <div>
                      <label className="block text-[0.6875rem] text-[#444] uppercase tracking-wider mb-2">Email *</label>
                      <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required autoComplete="email" className="form-input" />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[0.6875rem] text-[#444] uppercase tracking-wider mb-2">Mobile *</label>
                      <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit number" required autoComplete="tel" className="form-input" />
                    </div>
                    <div>
                      <label className="block text-[0.6875rem] text-[#444] uppercase tracking-wider mb-2">Interested In</label>
                      <select name="interest" value={form.interest} onChange={handleChange} className="form-input cursor-pointer">
                        <option value="">Select property</option>
                        <option value="dlf">DLF Privana</option>
                        <option value="adani">Adani Samsara</option>
                        <option value="m3m">M3M Golf Estate</option>
                        <option value="max">Max Estates 361</option>
                        <option value="godrej">Godrej Projects</option>
                        <option value="other">Other / Not Sure</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[0.6875rem] text-[#444] uppercase tracking-wider mb-2">Budget Range</label>
                    <select name="budget" value={form.budget} onChange={handleChange} className="form-input cursor-pointer">
                      <option value="">Select budget</option>
                      <option value="1-2">₹1 Cr – ₹2 Cr</option>
                      <option value="2-5">₹2 Cr – ₹5 Cr</option>
                      <option value="5-10">₹5 Cr – ₹10 Cr</option>
                      <option value="10+">₹10 Cr+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[0.6875rem] text-[#444] uppercase tracking-wider mb-2">Message</label>
                    <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us your requirements…" rows={4} className="form-input resize-none" />
                  </div>

                  <div className="flex items-start gap-2 text-xs text-[#444]">
                    <input type="checkbox" required className="mt-0.5 accent-[#C9A84C]" />
                    <span>
                      I agree to VRAM Estates&apos;{' '}
                      <Link href="/privacy" className="text-[#C9A84C] hover:underline">Privacy Policy</Link>{' '}
                      and consent to being contacted.
                    </span>
                  </div>

                  <button type="submit" disabled={loading} className="btn-gold w-full justify-center disabled:opacity-50">
                    {loading ? (
                      <><div className="spinner" /> Submitting…</>
                    ) : (
                      <><Send className="w-4 h-4" /> Submit Inquiry</>
                    )}
                  </button>

                  <p className="text-[#333] text-[0.6875rem] text-center">
                    🔒 Encrypted &amp; secure. We never sell your data.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
