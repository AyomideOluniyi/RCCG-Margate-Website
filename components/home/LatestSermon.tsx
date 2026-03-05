// Sermon snippet - full messages available on social channels

export function LatestSermonSnippet() {
  return (
    <section className="section-padding bg-[#1B1764]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left text */}
          <div>
            <p className="text-[#4ade80] text-xs font-bold uppercase tracking-[0.2em] mb-4">Fresh Word</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-[family-name:var(--font-playfair)] leading-tight">
              Catch Up on Last Sunday&apos;s Message
            </h2>
            <p className="mt-5 text-white/50 leading-relaxed">
              Our sermons are shared every week on Instagram and TikTok. Follow us to stay connected with the Word, get notified of upcoming services, and catch up whenever you miss a Sunday.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href="https://www.instagram.com/rccgmargate?igsh=c2d4OGlmaGlxbjgx"
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] text-white font-semibold px-6 py-3 rounded-full text-sm hover:opacity-90 transition-opacity">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                Instagram
              </a>
              <a href="https://www.tiktok.com/@rccg.ohccmargate?_r=1&_t=ZN-94RITeUKoFO"
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 bg-black text-white font-semibold px-6 py-3 rounded-full text-sm hover:bg-white/10 transition-colors border border-white/15">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.28 6.28 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.96a8.19 8.19 0 004.79 1.52V7.01a4.85 4.85 0 01-1.02-.32z"/>
                </svg>
                TikTok
              </a>
            </div>
          </div>

          {/* Right - quote card */}
          <div className="bg-white/6 border border-white/10 rounded-3xl p-8">
            <div className="w-10 h-10 rounded-full bg-[#006B35]/20 border border-[#006B35]/30 flex items-center justify-center mb-6">
              <span className="text-[#4ade80] text-lg font-serif">"</span>
            </div>
            <p className="text-white/80 text-lg font-[family-name:var(--font-playfair)] leading-relaxed italic">
              Faith comes by hearing, and hearing by the word of God.
            </p>
            <p className="mt-5 text-white/35 text-xs tracking-wider uppercase">Romans 10:17</p>

            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-white/40 text-xs">Join us every Sunday for a fresh word from God</p>
              <p className="text-white font-semibold text-sm mt-1">10:00 AM · Millmead Hall, Margate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
