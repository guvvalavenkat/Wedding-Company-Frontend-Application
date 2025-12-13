import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-4 h-72 w-72 rounded-full bg-sky-300/35 blur-[120px]" />
        <div className="absolute right-[-30px] top-16 h-72 w-72 rounded-full bg-pink-200/35 blur-[140px]" />
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-b from-white/70 via-white/35 to-transparent blur-[180px]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-8">
        <Header />
        <main role="main" className="mt-10 space-y-16">
          <Hero />
          <Services />
        </main>
        <Footer />
      </div>
    </div>
  )
}
