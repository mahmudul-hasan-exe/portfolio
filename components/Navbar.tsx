'use client'

import { useState, useEffect } from 'react'

const links = [
  { label: 'About',   href: '#about' },
  { label: 'Work',    href: '#work' },
  { label: 'Skills',  href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [active, setActive]       = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#080807]/95 backdrop-blur-xl border-b border-[#1c1c19]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-display text-2xl text-[#d4a853] tracking-wider hover:opacity-75 transition-opacity select-none">
          MH<span className="text-[#333330]">.</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] text-[#5a5a50] hover:text-[#d4a853] transition-colors duration-300 uppercase tracking-[0.15em] hover-line"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://github.com/mahmudul-hasan-exe"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] px-5 py-2 border border-[#2a2a26] text-[#9a9a8a] hover:border-[#d4a853] hover:text-[#d4a853] transition-all duration-300 uppercase tracking-[0.15em]"
          >
            GitHub ↗
          </a>
        </div>

        {/* Mobile burger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] p-2"
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-px bg-[#d4a853] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
          <span className={`block w-5 h-px bg-[#d4a853] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-[#d4a853] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-400 ${menuOpen ? 'max-h-64' : 'max-h-0'}`}>
        <div className="bg-[#0e0e0c] border-t border-[#1c1c19] px-6 py-6 flex flex-col gap-5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-mono text-xs text-[#5a5a50] hover:text-[#d4a853] transition-colors uppercase tracking-[0.15em]"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}
