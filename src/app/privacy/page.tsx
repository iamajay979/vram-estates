import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'VRAM Estates Privacy Policy.',
}

export default function PrivacyPage() {
  return (
    <>
      <section className="relative py-24 bg-[#0D0D0D]">
        <div className="absolute top-0 inset-x-0 h-px bg-[#C9A84C]/30" />
        <div className="container-custom text-center">
          <h1 className="font-serif text-4xl font-bold text-[#F5F5F5] mb-2">Privacy Policy</h1>
          <p className="text-[#444] text-sm">Last updated: January 2024</p>
        </div>
      </section>
      <section className="section-padding bg-[#141414]">
        <div className="container-custom max-w-3xl">
          <div className="space-y-8">
            {[
              { title: '1. Information We Collect', content: 'We collect information you provide directly, such as name, email address, phone number, and property preferences when you fill out our contact forms or register for an account. We also collect usage data through cookies and analytics tools.' },
              { title: '2. How We Use Your Information', content: "Your information is used to respond to inquiries, provide property recommendations, send relevant updates about projects you've expressed interest in, and improve our services. We do not sell or share your personal data with third parties for marketing purposes." },
              { title: '3. Data Security', content: 'We implement industry-standard security measures including SSL/TLS encryption, secure cookie attributes (HttpOnly, SameSite, Secure), and rate limiting on all form submissions. All data is stored on encrypted servers with regular security audits.' },
              { title: '4. Cookies', content: 'We use essential cookies for authentication and session management, and analytics cookies (with your consent) to understand how visitors use our website. You can disable non-essential cookies through your browser settings.' },
              { title: '5. Your Rights', content: 'Under applicable data protection laws, you have the right to access, correct, or delete your personal data. You may also opt out of marketing communications at any time. Contact us at privacy@vramestates.com.' },
              { title: '6. Contact', content: 'For privacy-related queries: privacy@vramestates.com · VRAM Estates, DLF Cyber City Phase II, Sector 24, Gurgaon 122002, Haryana, India.' },
            ].map((section, i) => (
              <div key={i} className="pb-6 border-b border-[#1C1C1C] last:border-0">
                <h2 className="font-serif text-xl font-bold text-[#F5F5F5] mb-3">{section.title}</h2>
                <p className="text-[#555] text-sm leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
