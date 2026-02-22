'use client'

import { useEffect, useState } from 'react'

const roles = [
  'Flutter Developer',
  'Android Developer',
  'Laravel Backend Dev',
  'Mobile UI Designer',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping]       = useState(true)

  useEffect(() => {
    const role = roles[roleIndex]
    if (typing) {
      if (displayed.length < role.length) {
        const t = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 65)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setTyping(false), 2200)
        return () => clearTimeout(t)
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 38)
        return () => clearTimeout(t)
      } else {
        setRoleIndex((i) => (i + 1) % roles.length)
        setTyping(true)
      }
    }
  }, [displayed, typing, roleIndex])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* Fine grid */}
      <div className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `linear-gradient(#d4a853 1px, transparent 1px), linear-gradient(90deg, #d4a853 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-1/3 -left-32 w-[500px] h-[500px] rounded-full bg-[#d4a853]/[0.04] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-[#a07030]/[0.04] blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-10 pt-28 pb-20 w-full">
        <div className="max-w-4xl">

          {/* Status pill */}
          <div className="animate-fade-up op-0 d-100 inline-flex items-center gap-2.5 mb-10 px-4 py-2 border border-[#1c1c19] bg-[#0e0e0c]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[11px] text-[#5a5a50] uppercase tracking-[0.18em]">Available for hire</span>
          </div>

          {/* Name */}
          <h1 className="animate-fade-up op-0 d-200 font-display font-light leading-[0.95] mb-7">
            <span className="block text-[#6a6a5a] text-2xl md:text-3xl tracking-wide mb-3">Hello, I'm</span>
            <span className="block gold-text text-7xl md:text-8xl lg:text-[108px] italic">Mahmudul</span>
            <span className="block text-[#ccc8bb] text-7xl md:text-8xl lg:text-[108px]">Hasan.</span>
          </h1>

          {/* Typewriter */}
          <div className="animate-fade-up op-0 d-300 flex items-center gap-3 mb-10">
            <span className="font-mono text-[#d4a853] text-sm select-none">_</span>
            <span className="font-mono text-[#7a7a6a] text-base md:text-lg">{displayed}</span>
            <span className="inline-block w-[2px] h-5 bg-[#d4a853] animate-blink" />
          </div>

          {/* Tagline */}
          <p className="animate-fade-up op-0 d-400 text-[#6a6a5a] text-lg md:text-xl max-w-xl leading-relaxed font-light mb-12">
            I build cross-platform mobile apps with Flutter and scalable web backends with Laravel —
            focused on clean architecture and exceptional user experience.
          </p>

          {/* CTAs */}
          <div className="animate-fade-up op-0 d-500 flex flex-wrap gap-4 items-center">
            <a
              href="#work"
              className="group flex items-center gap-3 px-8 py-3.5 bg-[#d4a853] text-[#080807] font-mono text-xs uppercase tracking-[0.15em] hover:bg-[#c8963c] transition-colors duration-300"
            >
              View My Work
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#contact"
              className="flex items-center gap-3 px-8 py-3.5 border border-[#2a2a26] text-[#7a7a6a] font-mono text-xs uppercase tracking-[0.15em] hover:border-[#d4a853]/50 hover:text-[#d4a853] transition-all duration-300"
            >
              Let's Talk
            </a>
          </div>

          {/* Stats row */}
          <div className="animate-fade-up op-0 d-600 flex flex-wrap gap-10 mt-16 pt-16 border-t border-[#1a1a17]">
            {[
              { n: '4+',  l: 'Years Experience' },
              { n: '30+', l: 'Apps Shipped' },
              { n: '10+', l: 'Clients Served' },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-4xl gold-text font-light">{s.n}</div>
                <div className="font-mono text-[10px] text-[#4a4a42] uppercase tracking-[0.15em] mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="animate-fade-in op-0 d-700 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-[1px] h-10 bg-gradient-to-b from-transparent via-[#d4a853]/40 to-transparent animate-pulse" />
        <span className="font-mono text-[9px] text-[#3a3a32] uppercase tracking-[0.2em]">Scroll</span>
      </div>
    </section>
  )
}
