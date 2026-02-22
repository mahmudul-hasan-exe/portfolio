const groups = [
  {
    label: 'Mobile',
    icon: '◈',
    skills: [
      { name: 'Flutter / Dart', pct: 92 },
      { name: 'Android (Kotlin)', pct: 85 },
      { name: 'Android (Java)', pct: 80 },
      { name: 'State Mgmt (GetX / Bloc)', pct: 88 },
    ],
  },
  {
    label: 'Backend',
    icon: '◉',
    skills: [
      { name: 'Laravel / PHP', pct: 90 },
      { name: 'MySQL', pct: 85 },
      { name: 'MongoDB', pct: 75 },
      { name: 'REST API Design', pct: 88 },
    ],
  },
  {
    label: 'Tools & More',
    icon: '◎',
    skills: [
      { name: 'Git / GitHub', pct: 90 },
      { name: 'Docker', pct: 68 },
      { name: 'Firebase', pct: 82 },
      { name: 'Figma / UI Design', pct: 72 },
    ],
  },
]

const tags = [
  'Flutter', 'Dart', 'Kotlin', 'Java', 'PHP', 'Laravel', 'MySQL',
  'MongoDB', 'Firebase', 'REST API', 'GetX', 'BLoC', 'MVVM',
  'Git', 'Docker', 'Figma', 'Android Studio', 'VS Code', 'Postman',
]

export default function Skills() {
  return (
    <section id="skills" className="py-28 md:py-36 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">

        {/* Label */}
        <div className="flex items-center gap-5 mb-20">
          <span className="font-mono text-[10px] text-[#d4a853] uppercase tracking-[0.2em]">03 — Skills</span>
          <div className="flex-1 h-px bg-[#1a1a17]" />
        </div>

        <h2 className="font-display font-light leading-tight mb-16">
          <span className="block text-5xl md:text-6xl text-[#ccc8bb]">What I</span>
          <span className="block text-5xl md:text-6xl gold-text italic">work with.</span>
        </h2>

        {/* Skill groups */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {groups.map((g) => (
            <div key={g.label} className="card p-7">
              <div className="flex items-center gap-3 mb-8">
                <span className="text-[#d4a853] text-base">{g.icon}</span>
                <span className="font-mono text-[10px] text-[#7a7a6a] uppercase tracking-[0.18em]">{g.label}</span>
              </div>
              <div className="space-y-5">
                {g.skills.map((s) => (
                  <div key={s.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[13px] text-[#7a7a6a] font-light">{s.name}</span>
                      <span className="font-mono text-[10px] text-[#3a3a32]">{s.pct}%</span>
                    </div>
                    <div className="h-px bg-[#181816] relative overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 animate-scale-x"
                        style={{
                          width: `${s.pct}%`,
                          background: 'linear-gradient(90deg, #d4a853, #a07030)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tag cloud */}
        <div className="border-t border-[#141412] pt-12">
          <p className="font-mono text-[10px] text-[#3a3a32] uppercase tracking-[0.2em] mb-6">Technology stack</p>
          <div className="flex flex-wrap gap-2.5">
            {tags.map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] text-[#5a5a50] border border-[#1a1a17] px-3 py-1.5 hover:border-[#d4a853]/40 hover:text-[#d4a853] transition-all duration-200 cursor-default"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
