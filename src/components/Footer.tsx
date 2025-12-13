import React from 'react'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 pt-8 text-sm text-slate-200">
      <div className="flex items-center justify-between gap-6">
        <div>
          <p className="text-base font-semibold text-white">Wedding Company</p>
          <p className="text-slate-300">Pixel-perfect weddings with warmth and precision.</p>
        </div>
        <div className="text-right">
          <p className="text-slate-300">hello@weddingcompany.com</p>
          <p className="text-slate-400">Headquartered in Lisbon — available worldwide</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
        <p>© {new Date().getFullYear()} Wedding Company. All rights reserved.</p>
        <p>Desktop-first experience crafted for this assignment.</p>
      </div>
    </footer>
  )
}
