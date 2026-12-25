import { useState } from 'react'
import { siteConfig } from '../config/siteConfig'
import { challengeMeta } from '../data/toolsData'

const navLinks = [
  { label: '100 Tools', href: '#tools' },
  { label: 'Projects', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'Principles', href: '#why' },
  { label: 'Contact', href: '#contact' }
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-gray-950/85 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 text-white font-bold tracking-tight">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-xs font-extrabold text-white shadow">
            RS
          </span>
          <span>
            {siteConfig.developerName}
            <span className="text-indigo-400 font-medium text-sm ml-2 hidden sm:inline">
              • {siteConfig.brandName}
            </span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-gray-300 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#tools"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-indigo-500/40 bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-300 hover:bg-indigo-500/25 transition-colors"
          >
            Day {challengeMeta.currentDay} / {challengeMeta.totalDays}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-lg border border-white/15 px-3 py-1.5 text-sm text-gray-200 hover:bg-white/10"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="md:hidden border-t border-white/10 bg-gray-950 px-4 py-3 flex flex-col gap-2"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-2 text-sm text-gray-200 hover:text-indigo-400"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Navbar
