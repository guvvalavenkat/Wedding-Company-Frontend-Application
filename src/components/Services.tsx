import React from 'react'

const services = [
  {
    title: 'Full-service Planning',
    body: 'Plans, budgets, vendors, and on-the-day co-ordination in one clear place.',
    icon: '🎯'
  },
  {
    title: 'Design Direction',
    body: 'Mood boards, colours, florals, lighting, staging, guest flow, and signage that feel like you.',
    icon: '🌸'
  },
  {
    title: 'Venue & Logistics',
    body: 'Venue scouting, layouts, guest flow, hospitality, transport, and back-up plans.',
    icon: '📍'
  },
  {
    title: 'Production & Tech',
    body: 'Sound, lights, livestream, staging, tech runs, and vendor quality checks.',
    icon: '🎥'
  },
  {
    title: 'Guest Experience',
    body: 'Concierge, RSVPs, travel planning, room drops, gifting, and inclusive seating.',
    icon: '💌'
  },
  {
    title: 'Content & Keepsakes',
    body: 'Editorial photos, film, social capture, and a day-of content studio for guests.',
    icon: '📸'
  }
]

const process = [
  { title: '01. Discovery', detail: 'Vision, priorities, constraints, and budget clarity in the first 72 hours.' },
  { title: '02. Design Lab', detail: 'Colours, layouts, materials, and a storyboard of the experience.' },
  { title: '03. Vendor Suite', detail: 'Curated partners with clear quotes, contracts, and tracked milestones.' },
  { title: '04. Programme Run', detail: 'Schedules, rehearsals, back-ups, and timely guest updates.' }
]

const stories = [
  {
    couple: 'Guvvala Venkat Reddy & Ananya',
    location: 'Hyderabad, India',
    quote:
      'They anticipated everything before we even asked. Our parents felt cared for, the styling was timeless, and the day ran on schedule.',
    metric: '+28 curated vendor partners'
  },
  {
    couple: 'Claire & Devon',
    location: 'Santa Barbara, CA',
    quote:
      'From the moodboard to the last dance, every promise was delivered. The team was calm, kind, and deeply organized.',
    metric: '0 schedule slips • on-time ceremony'
  }
]

export default function Services() {
  return (
    <section className="space-y-14" aria-label="Services and process">
      <div id="services" className="card-surface rounded-3xl p-10">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-600">Our capabilities</p>
            <h3 className="mt-2 text-3xl font-semibold text-slate-950">Everything you need, beautifully co-ordinated</h3>
            <p className="mt-2 max-w-2xl text-base text-slate-700">
              We handle the details so you stay present. Each service is modular—pick the depth you need, and we bring
              the right team together.
            </p>
          </div>
          <div className="hidden items-center gap-3 rounded-full bg-emerald-50 border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-800 shadow-sm sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden />
            Accepting 3 new couples for Q2
          </div>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-6">
          {services.map((service) => (
            <article
              key={service.title}
              className="group relative flex h-full flex-col rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl focus-within:border-primary/60"
              tabIndex={0}
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/25 text-lg shadow-md">
                  {service.icon}
                </div>
                <span className="rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-800">
                  Included
                </span>
              </div>
              <h4 className="mt-4 text-xl font-semibold text-slate-950">{service.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{service.body}</p>
              <div className="mt-auto pt-4 text-xs font-semibold text-primary">Hover to explore details</div>

              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent bg-gradient-to-b from-primary/5 to-transparent opacity-0 transition duration-300 group-hover:opacity-100"
              />
            </article>
          ))}
        </div>
      </div>

      <div
        id="process"
        className="rounded-3xl border border-slate-200/60 bg-gradient-to-br from-[#0f172a] via-[#111d35] to-[#0b162a] p-10 text-white shadow-xl"
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-200/80">Process</p>
            <h3 className="mt-2 text-3xl font-semibold">Clarity from day one</h3>
            <p className="mt-2 max-w-2xl text-base text-slate-200/90">
              Your dashboard includes checklists, milestone approvals, budget transparency, and weekly status notes. We
              keep updates concise so you always know what’s next.
            </p>
          </div>
          <div className="rounded-full bg-white/10 px-4 py-2 text-sm text-slate-100 shadow-lg backdrop-blur">
            Average response time: under 2 hours
          </div>
        </div>

        <div className="mt-8 grid grid-cols-4 gap-4">
          {process.map((step) => (
            <div
              key={step.title}
              className="rounded-2xl border border-white/12 bg-white/10 p-5 shadow-lg backdrop-blur transition hover:-translate-y-1 hover:border-white/35"
            >
              <p className="text-sm font-semibold text-accent">{step.title}</p>
              <p className="mt-2 text-sm text-slate-100/90">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div id="stories" className="grid grid-cols-[1.1fr,0.9fr] gap-6">
        <div className="card-surface rounded-3xl p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-600">Real couples</p>
          <h3 className="mt-2 text-3xl font-semibold text-slate-950">Calm, considered, and deeply personal</h3>
          <p className="mt-2 text-base text-slate-700">
            We partner with you, your families, and your vendors with care—ensuring inclusivity and access for every
            guest.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            {stories.map((story) => (
              <article
                key={story.couple}
                className="flex h-full flex-col justify-between rounded-2xl border-2 border-slate-200 bg-white p-5 shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-slate-950">{story.couple}</h4>
                    <span className="text-xs font-semibold text-primary">{story.location}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">"{story.quote}"</p>
                </div>
              <div className="mt-4 text-xs font-semibold text-slate-800">{story.metric}</div>
              </article>
            ))}
          </div>
        </div>

        <aside
          id="contact"
          className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#0c1426] via-[#0d1b32] to-[#0a1122] p-8 text-white shadow-2xl"
          aria-label="Consultation call-to-action"
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/30 blur-3xl" aria-hidden />
          <div className="absolute bottom-0 left-0 h-24 w-24 rounded-full bg-primary/25 blur-3xl" aria-hidden />

          <p className="text-sm uppercase tracking-[0.3em] text-slate-200">Let's meet</p>
          <h3 className="mt-2 text-3xl font-semibold leading-tight text-white">A calm conversation to start your planning.</h3>
          <p className="mt-3 text-base text-slate-200">
            Tell us about your date, your guest count, and what a perfect day feels like. We will bring ideas and a
            draft budget to the first call.
          </p>

          <div className="mt-6 flex flex-col gap-3 text-sm text-slate-200">
            <div className="inline-flex items-center gap-3 rounded-full bg-white/10 border border-white/20 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
              Currently booking: June — December
            </div>
            <div className="inline-flex items-center gap-3 rounded-full bg-white/10 border border-white/20 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />
              Accessible-first layouts, translations, and dietary mapping included
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <a
              href="mailto:hello@weddingcompany.com"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5"
            >
              Email the team
              <span aria-hidden>↗</span>
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15 hover:border-white/50"
            >
              Download portfolio
            </a>
          </div>
        </aside>
      </div>
    </section>
  )
}
