import React from 'react'

const navigation = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Stories', href: '#stories' },
  { label: 'Contact', href: '#contact' }
]

export default function Header() {
  return (
    <header className="sticky top-0 z-20 mb-6 flex items-center justify-between rounded-2xl border border-white/15 bg-gradient-to-br from-[#0c1426]/95 via-[#0d1b32]/95 to-[#0a1122]/95 backdrop-blur-xl px-6 py-4 shadow-2xl">
      <div className="flex items-center gap-4">
        <img src="/logo.svg" alt="Wedding Co. logo" className="h-12 w-12 drop-shadow-lg" />
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Est. 2014</p>
          <h1 className="text-xl font-semibold leading-tight text-white">Wedding Company</h1>
          <p className="text-sm text-slate-300">Design. Planning. Experience.</p>
        </div>
      </div>

      <nav aria-label="Primary">
        <ul className="flex items-center gap-8 text-sm font-medium text-white">
          {navigation.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="group relative py-2 transition hover:text-white focus-visible:outline-none"
              >
                <span className="absolute inset-x-1 -bottom-1 h-0.5 scale-x-0 bg-gradient-to-r from-primary to-accent transition-transform duration-300 ease-out group-hover:scale-x-100" />
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:translate-y-[-1px]"
            >
              <span>Book Consultation</span>
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

