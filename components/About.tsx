export default function About() {
  const highlights = [
    { icon: '◈', title: 'Mobile First', desc: 'Flutter & native Android apps with polished UX and performant, production-ready code.' },
    { icon: '◉', title: 'Backend Craft', desc: 'Laravel APIs and full-stack web apps with MySQL & MongoDB, built to scale reliably.' },
    { icon: '◎', title: 'Clean Code', desc: 'Strong emphasis on clean architecture, design patterns, and maintainable codebases.' },
    { icon: '◌', title: 'Open Source', desc: 'Active GitHub contributor. I believe in building in public and learning from community.' },
  ]

  return (
    <section id="about" className="py-28 md:py-36 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">

        {/* Label */}
        <div className="flex items-center gap-5 mb-20">
          <span className="font-mono text-[10px] text-[#d4a853] uppercase tracking-[0.2em]">01 — About Me</span>
          <div className="flex-1 h-px bg-[#1a1a17]" />
        </div>

        <div className="grid md:grid-cols-5 gap-16 items-start">

          {/* Left col: text (3/5) */}
          <div className="md:col-span-3">
            <h2 className="font-display font-light leading-tight mb-10">
              <span className="block text-5xl md:text-6xl text-[#ccc8bb]">A developer who</span>
              <span className="block text-5xl md:text-6xl gold-text italic">cares about craft.</span>
            </h2>

            <div className="space-y-5 text-[#6a6a5a] leading-[1.85] text-[15px]">
              <p>
                I'm <span className="text-[#aaa89a]">Mahmudul Hasan</span>, a mobile and web developer from{' '}
                <span className="text-[#aaa89a]">Tangail, Bangladesh</span>. I specialise in building
                cross-platform mobile applications with <span className="text-[#aaa89a]">Flutter</span>, as
                well as native Android development using Java and Kotlin.
              </p>
              <p>
                On the web side, I work with <span className="text-[#aaa89a]">Laravel</span> to craft robust,
                scalable backends powered by MySQL and MongoDB. I care deeply about clean architecture,
                performant code, and delivering experiences that feel effortless to the end user.
              </p>
              <p>
                I'm passionate about writing code that others can understand and build upon — because
                software is ultimately a team sport.
              </p>
            </div>

            {/* Links */}
            <div className="flex gap-6 mt-10">
              <a
                href="https://github.com/mahmudul-hasan-exe"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-xs text-[#5a5a50] hover:text-[#d4a853] transition-colors uppercase tracking-[0.15em] hover-line"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                GitHub
              </a>
              <a
                href="mailto:mahmudulhasan7780@gmail.com"
                className="flex items-center gap-2 font-mono text-xs text-[#5a5a50] hover:text-[#d4a853] transition-colors uppercase tracking-[0.15em] hover-line"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                Email
              </a>
            </div>
          </div>

          {/* Right col: highlights (2/5) */}
          <div className="md:col-span-2 grid grid-cols-1 gap-4">
            {highlights.map((h) => (
              <div key={h.title} className="card p-5 group">
                <div className="flex items-start gap-4">
                  <span className="text-[#d4a853] text-lg mt-0.5 flex-shrink-0">{h.icon}</span>
                  <div>
                    <div className="font-mono text-xs text-[#9a9a8a] uppercase tracking-[0.12em] mb-1.5 group-hover:text-[#d4a853] transition-colors">
                      {h.title}
                    </div>
                    <p className="text-[13px] text-[#5a5a50] leading-relaxed">{h.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
