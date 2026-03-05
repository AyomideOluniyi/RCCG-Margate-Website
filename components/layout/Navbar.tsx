'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1B1764]/96 backdrop-blur-md border-b border-white/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo + name */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-full overflow-hidden ring-2 ring-white/20 flex-shrink-0">
              <Image src="/rccg-logo.png" alt="RCCG Open Heaven CC" fill className="object-cover" />
            </div>
            <div className="hidden sm:block leading-tight">
              <p className="text-white text-sm font-semibold font-[family-name:var(--font-playfair)] tracking-wide">Open Heaven CC</p>
              <p className="text-white/50 text-xs tracking-wider uppercase">Margate, Kent</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-white/70 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-[#006B35] hover:bg-[#008547] text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors duration-200 tracking-wide"
            >
              Plan Your Visit
            </Link>
          </nav>

          {/* Mobile burger */}
          <button onClick={() => setOpen(!open)} className="lg:hidden text-white p-2" aria-label="Toggle menu">
            <span className={`block w-5 h-px bg-white transition-all duration-300 ${open ? 'rotate-45 translate-y-1.5' : ''}`} />
            <span className={`block w-5 h-px bg-white my-1.5 transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-px bg-white transition-all duration-300 ${open ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-white/10 py-5 space-y-1">
            {links.map(({ href, label }) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}
                className="block text-white/70 hover:text-white px-1 py-2.5 text-sm font-medium transition-colors">
                {label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)}
              className="block mt-4 bg-[#006B35] text-white text-sm font-semibold px-6 py-3 rounded-full text-center">
              Plan Your Visit
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
