'use client'

import { useState } from 'react'

const projects = [
  {
    id: '01',
    title: 'ShopEase',
    category: 'Flutter · Firebase',
    year: '2024',
    tech: ['Flutter', 'Dart', 'Firebase', 'GetX'],
    description:
      'A full-featured cross-platform e-commerce app with real-time cart sync, payment gateway integration, push notifications, and an admin dashboard. Published on Play Store.',
    accent: '#d4a853',
    link: 'https://github.com/mahmudul-hasan-exe',
  },
  {
    id: '02',
    title: 'TaskFlow API',
    category: 'Laravel · REST API',
    year: '2024',
    tech: ['Laravel', 'MySQL', 'Redis', 'Docker'],
    description:
      'A robust task management REST API with JWT auth, role-based access control, real-time notifications via Laravel Echo, and comprehensive Swagger documentation.',
    accent: '#8ba89c',
    link: 'https://github.com/mahmudul-hasan-exe',
  },
  {
    id: '03',
    title: 'ChatBridge',
    category: 'Android · Kotlin',
    year: '2023',
    tech: ['Kotlin', 'MVVM', 'WebSocket', 'Room DB'],
    description:
      'A native Android messaging app with end-to-end encrypted chats, offline message queuing, media sharing, and material design 3 UI. Clean MVVM architecture.',
    accent: '#9b8ec4',
    link: 'https://github.com/mahmudul-hasan-exe',
  },
  {
    id: '04',
    title: 'MediCare Portal',
    category: 'Laravel · Vue.js',
    year: '2023',
    tech: ['Laravel', 'Vue.js', 'MongoDB', 'Tailwind'],
    description:
      'A healthcare appointment management system with patient records, doctor scheduling, billing, and an analytics dashboard for clinic administrators.',
    accent: '#a8866e',
    link: 'https://github.com/mahmudul-hasan-exe',
  },
]

export default function Work() {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <section id="work" className="py-28 md:py-36 px-6 md:px-10 bg-[#0a0a09]">
      <div className="max-w-6xl mx-auto">

        {/* Label */}
        <div className="flex items-center gap-5 mb-20">
          <span className="font-mono text-[10px] text-[#d4a853] uppercase tracking-[0.2em]">02 — Selected Work</span>
          <div className="flex-1 h-px bg-[#1a1a17]" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <h2 className="font-display font-light leading-tight">
            <span className="block text-5xl md:text-6xl text-[#ccc8bb]">Things I've</span>
            <span className="block text-5xl md:text-6xl gold-text italic">built.</span>
          </h2>
          <a
            href="https://github.com/mahmudul-hasan-exe"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 font-mono text-xs text-[#5a5a50] hover:text-[#d4a853] transition-colors uppercase tracking-[0.15em] hover-line"
          >
            View GitHub →
          </a>
        </div>

        {/* Projects */}
        <div className="divide-y divide-[#141412]">
          {projects.map((p) => (
            <a
              key={p.id}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col md:flex-row md:items-start gap-6 md:gap-10 py-10 cursor-pointer"
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Number */}
              <span
                className="font-display text-[52px] font-light leading-none transition-colors duration-400 flex-shrink-0 w-16"
                style={{ color: hovered === p.id ? p.accent : '#1e1e1a' }}
              >
                {p.id}
              </span>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-baseline gap-3 mb-3">
                  <h3
                    className="font-display text-3xl md:text-4xl font-light transition-colors duration-300"
                    style={{ color: hovered === p.id ? p.accent : '#ccc8bb' }}
                  >
                    {p.title}
                  </h3>
                  <span className="font-mono text-[10px] text-[#4a4a42] border border-[#1e1e1a] px-2.5 py-1 uppercase tracking-[0.12em]">
                    {p.category}
                  </span>
                </div>
                <p className="text-[#5a5a50] text-sm leading-relaxed max-w-2xl mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="font-mono text-[10px] text-[#4a4a42] bg-[#0e0e0c] border border-[#1a1a17] px-2 py-0.5">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Arrow */}
              <div className="flex-shrink-0 flex flex-col items-end gap-3 md:pt-2">
                <span className="font-mono text-[10px] text-[#3a3a32]">{p.year}</span>
                <span
                  className="text-xl transition-all duration-300"
                  style={{
                    color: p.accent,
                    opacity: hovered === p.id ? 1 : 0.15,
                    transform: hovered === p.id ? 'translate(3px,-3px)' : 'translate(0,0)',
                  }}
                >
                  ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
