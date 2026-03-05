import Image from 'next/image'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1B1764]">

      {/* Layered background depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#100E4A] via-[#1B1764] to-[#241D8A]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,107,53,0.15),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,107,53,0.08),transparent_60%)]" />

      {/* Subtle grid texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto pt-24 pb-16">

        {/* Logo centred */}
        <div className="flex justify-center mb-8">
          <div className="relative w-20 h-20 rounded-full overflow-hidden ring-2 ring-white/20 shadow-2xl">
            <Image src="/rccg-logo.png" alt="RCCG Open Heaven CC" fill className="object-cover" />
          </div>
        </div>

        <p className="text-[#4ade80] text-xs font-bold uppercase tracking-[0.25em] mb-5">
          RCCG Open Heaven CC Margate
        </p>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] font-[family-name:var(--font-playfair)]">
          A Place to Belong,<br />
          <span className="italic text-white/60">Believe &amp; Grow</span>
        </h1>

        <p className="mt-7 text-base sm:text-lg text-white/55 max-w-xl mx-auto leading-relaxed">
          A welcoming church family in the heart of Margate. Join us as we worship, grow together, and serve our community in love.
        </p>

        {/* Live indicator */}
        <div className="mt-8 inline-flex items-center gap-2.5 bg-white/8 border border-white/12 rounded-full px-5 py-2.5 text-white/60 text-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse" />
          Sundays at 10:00 AM · 115 Millmead Road, Margate
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/contact"
            className="bg-[#006B35] hover:bg-[#008547] text-white font-semibold px-8 py-3.5 rounded-full text-sm tracking-wide transition-all duration-200 shadow-lg shadow-[#006B35]/25">
            Plan Your Visit
          </Link>
          <Link href="/about"
            className="border border-white/20 hover:border-white/40 hover:bg-white/5 text-white font-semibold px-8 py-3.5 rounded-full text-sm tracking-wide transition-all duration-200">
            Learn About Us
          </Link>
        </div>
      </div>

      {/* Bottom fade to white */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
