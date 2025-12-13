import React from 'react'

const highlights = [
  'End-to-end planning and co-ordination',
  'Award-winning design and décor direction',
  'Trusted vendors with clear budgets'
]

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#0c1426] via-[#0d1b32] to-[#0a1122] p-12 shadow-2xl"
      role="region"
      aria-label="Hero"
    >
      <div className="absolute right-[-140px] top-[-120px] h-[420px] w-[420px] rounded-full bg-accent/20 blur-[160px]" />
      <div className="absolute left-[-80px] bottom-[-120px] h-[320px] w-[320px] rounded-full bg-primary/25 blur-[140px]" />

      <div className="relative grid grid-cols-[1.1fr,0.9fr] items-center gap-10">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-sm text-slate-100 shadow-md shadow-primary/20">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-accent to-primary animate-pulse" aria-hidden />
            Desktop-first experience crafted for pixel-perfection
          </div>

          <div className="space-y-4">
            <h2 className="text-5xl font-bold leading-tight text-white">
              Thoughtfully crafted weddings, organised to the last detail.
            </h2>
            <p className="max-w-2xl text-lg text-slate-200">
              We turn your story into a celebration—pairing warmth with careful co-ordination, design
              direction, and planning tools that keep every promise on track.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-3 text-sm text-slate-100">
            {highlights.map((item) => (
              <li
                key={item}
                className="group flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition hover:border-white/25 hover:bg-white/10"
              >
                <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-[10px] font-semibold text-white shadow-md shadow-primary/30">
                  ✓
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 pt-2">
            <a
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-base font-semibold text-white shadow-lg shadow-primary/30 transition hover:translate-y-[-1px] focus-visible:outline-none"
              href="#contact"
            >
              Schedule a consultation
              <span aria-hidden className="text-xl">
                ↗
              </span>
            </a>
            <a
              className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-base font-semibold text-white transition hover:border-white/35 hover:bg-white/10 focus-visible:outline-none"
              href="#services"
            >
              View our approach
              <span aria-hidden>—</span>
            </a>
          </div>

          <div className="flex flex-wrap gap-6 pt-2 text-slate-200">
            <div>
              <p className="text-3xl font-bold text-white">350+</p>
              <p className="text-sm text-slate-300">Celebrations guided since 2014</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">4.9 ★</p>
              <p className="text-sm text-slate-300">From couples & partners</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">12</p>
              <p className="text-sm text-slate-300">Countries coordinated</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-8 -top-8 h-20 w-20 rounded-full bg-white/10 blur-2xl" aria-hidden />
          <div className="absolute -right-10 bottom-10 h-28 w-28 rounded-full bg-primary/15 blur-2xl" aria-hidden />

          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#0c1426]/90 via-[#0d1b32]/90 to-[#0a1122]/90 backdrop-blur-xl p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-200">Signature Suite</p>
                <p className="text-2xl font-semibold text-white">Amelia & Rowan</p>
              </div>
              <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-semibold text-white">Lisbon</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#182235] to-[#111a2d] p-4 shadow-lg">
                <p className="text-sm text-slate-200">Lookbook preview</p>
                <div className="mt-3 h-28 rounded-xl bg-[radial-gradient(circle_at_30%_30%,rgba(244,114,182,0.35),transparent_55%),radial-gradient(circle_at_70%_50%,rgba(124,58,237,0.35),transparent_40%),linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]" />
              </div>
              <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/12 p-4 shadow-lg backdrop-blur">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-100 font-semibold">Mood board</p>
                  <p className="mt-1 text-sm text-white">Modern romantic • Sea cliffs • Soft lilac</p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-3xl font-bold text-white">+22</p>
                  <span className="text-xs text-slate-100 font-medium">curated scenes</span>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-white/15 bg-white/8 p-4 text-sm">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-white">Coordination timeline</p>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/25 px-3 py-1 text-xs font-semibold text-emerald-100">
                  On track
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3 text-xs">
                <div className="rounded-lg border border-white/10 bg-white/8 p-3">
                  <p className="font-semibold text-white">Design lock</p>
                  <p className="text-slate-200">Week 3</p>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/8 p-3">
                  <p className="font-semibold text-white">Vendors</p>
                  <p className="text-slate-200">Curated & booked</p>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/8 p-3">
                  <p className="font-semibold text-white">Run of show</p>
                  <p className="text-slate-200">Draft v2</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
