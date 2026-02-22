'use client'

import { useState } from 'react'

export default function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setLoading(false)
    setSubmitted(true)
  }

  const info = [
    {
      label: 'Email',
      value: 'mahmudulhasan7780@gmail.com',
      href: 'mailto:mahmudulhasan7780@gmail.com',
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
      ),
    },
    {
      label: 'GitHub',
      value: 'mahmudul-hasan-exe',
      href: 'https://github.com/mahmudul-hasan-exe',
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
      ),
    },
    {
      label: 'Location',
      value: 'Tangail, Bangladesh',
      href: '#',
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
      ),
    },
    {
      label: 'Availability',
      value: 'Open to opportunities',
      href: '#',
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      ),
    },
  ]

  return (
    <section id="contact" className="py-28 md:py-36 px-6 md:px-10 bg-[#0a0a09]">
      <div className="max-w-6xl mx-auto">

        {/* Label */}
        <div className="flex items-center gap-5 mb-20">
          <span className="font-mono text-[10px] text-[#d4a853] uppercase tracking-[0.2em]">04 — Contact</span>
          <div className="flex-1 h-px bg-[#1a1a17]" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">

          {/* Left */}
          <div>
            <h2 className="font-display font-light leading-tight mb-6">
              <span className="block text-5xl md:text-6xl text-[#ccc8bb]">Let's work</span>
              <span className="block text-5xl md:text-6xl gold-text italic">together.</span>
            </h2>

            <p className="text-[#5a5a50] text-[15px] leading-relaxed font-light mb-12 max-w-md">
              Whether you need a mobile app built from scratch, a backend API, or a full product —
              I'm open to freelance projects, contracts, and full-time opportunities.
            </p>

            <div className="space-y-5">
              {info.map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <span className="text-[#3a3a32] flex-shrink-0">{item.icon}</span>
                  <span className="font-mono text-[10px] text-[#3a3a32] uppercase tracking-[0.15em] w-20 flex-shrink-0">{item.label}</span>
                  <span className="w-6 h-px bg-[#1e1e1a] flex-shrink-0" />
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-[#7a7a6a] hover:text-[#d4a853] transition-colors text-[13px] font-light hover-line truncate"
                  >
                    {item.value}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div>
            {submitted ? (
              <div className="card p-12 text-center">
                <div className="w-12 h-12 rounded-full border border-[#d4a853]/30 flex items-center justify-center mx-auto mb-5">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d4a853" strokeWidth="1.5"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <h3 className="font-display text-2xl text-[#ccc8bb] mb-2">Message sent!</h3>
                <p className="text-[#5a5a50] text-sm font-light">I'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { label: 'Name',    type: 'text',  key: 'name',  ph: 'Your full name' },
                  { label: 'Email',   type: 'email', key: 'email', ph: 'your@email.com' },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="font-mono text-[10px] text-[#4a4a42] uppercase tracking-[0.15em] block mb-2">
                      {f.label}
                    </label>
                    <input
                      type={f.type}
                      placeholder={f.ph}
                      value={form[f.key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                      required
                      className="w-full bg-[#0e0e0c] border border-[#1c1c19] px-4 py-3 text-[#ccc8bb] placeholder:text-[#2e2e28] text-sm font-light focus:outline-none focus:border-[#d4a853]/40 transition-colors"
                    />
                  </div>
                ))}
                <div>
                  <label className="font-mono text-[10px] text-[#4a4a42] uppercase tracking-[0.15em] block mb-2">
                    Message
                  </label>
                  <textarea
                    placeholder="Tell me about your project or idea..."
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    className="w-full bg-[#0e0e0c] border border-[#1c1c19] px-4 py-3 text-[#ccc8bb] placeholder:text-[#2e2e28] text-sm font-light focus:outline-none focus:border-[#d4a853]/40 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-[#d4a853] text-[#080807] font-mono text-xs uppercase tracking-[0.18em] hover:bg-[#c8963c] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending…' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
