export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-[#131311] py-10 px-6 md:px-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">

        <a href="#" className="font-display text-xl gold-text select-none">MH.</a>

        <p className="font-mono text-[10px] text-[#3a3a32] tracking-[0.1em] text-center">
          © {year} Mahmudul Hasan · Tangail, Bangladesh
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/mahmudul-hasan-exe"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] text-[#4a4a42] hover:text-[#d4a853] transition-colors uppercase tracking-[0.15em] hover-line"
          >
            GitHub ↗
          </a>
          <a
            href="mailto:mahmudulhasan7780@gmail.com"
            className="font-mono text-[10px] text-[#4a4a42] hover:text-[#d4a853] transition-colors uppercase tracking-[0.15em] hover-line"
          >
            Email ↗
          </a>
        </div>
      </div>
    </footer>
  )
}
