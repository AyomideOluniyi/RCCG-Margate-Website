import Link from 'next/link'
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="bg-[#100E4A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 pb-12 border-b border-white/10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-white/15 flex-shrink-0">
                <Image src="/rccg-logo.png" alt="RCCG Open Heaven CC" fill className="object-cover" />
              </div>
              <div>
                <p className="font-semibold font-[family-name:var(--font-playfair)] text-sm">Open Heaven Christian Centre</p>
                <p className="text-white/50 text-xs tracking-wider uppercase mt-0.5">Margate, Kent</p>
              </div>
            </div>
            <p className="text-white/55 text-sm leading-relaxed">
              A welcoming church family where all are welcome. Part of the global RCCG family, serving Margate and surrounding communities.
            </p>
            <p className="mt-5 text-white/35 text-xs italic border-l-2 border-[#006B35] pl-3 leading-relaxed">
              "Jesus Christ the same yesterday, today and forever." Hebrews 13:8
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white/50 font-semibold text-xs uppercase tracking-widest mb-5">Find Us</h4>
            <div className="space-y-3 text-sm text-white/60">
              <p className="leading-relaxed">
                Millmead Hall<br />
                115 Millmead Road<br />
                Margate, Kent CT9 3QN
              </p>
              <p>
                <a href="tel:07492654040" className="hover:text-white transition-colors">07492 654040</a>
                <span className="text-white/30 mx-2">/</span>
                <a href="tel:07471095819" className="hover:text-white transition-colors">07471 095819</a>
              </p>
              <p>
                <a href="mailto:thechurch@rccgopenheavenccmargate.co.uk" className="hover:text-white transition-colors text-xs break-all">
                  thechurch@rccgopenheavenccmargate.co.uk
                </a>
              </p>
            </div>

            {/* Social */}
            <div className="mt-6 flex items-center gap-3">
              <a href="https://www.instagram.com/rccgmargate?igsh=c2d4OGlmaGlxbjgx" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E1306C] flex items-center justify-center text-white/70 hover:text-white transition-all text-sm font-bold">
                IG
              </a>
              <a href="https://www.tiktok.com/@rccg.ohccmargate?_r=1&_t=ZN-94RITeUKoFO" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-black flex items-center justify-center text-white/70 hover:text-white transition-all text-xs font-bold">
                TT
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#1877F2] flex items-center justify-center text-white/70 hover:text-white transition-all text-sm font-bold">
                f
              </a>
            </div>
          </div>

          {/* Service times */}
          <div>
            <h4 className="text-white/50 font-semibold text-xs uppercase tracking-widest mb-5">Service Times</h4>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-white font-medium">Sunday School</p>
                <p className="text-white/50 text-xs mt-0.5">9:00 AM - 10:00 AM</p>
              </div>
              <div>
                <p className="text-white font-medium">Sunday Main Service</p>
                <p className="text-white/50 text-xs mt-0.5">10:00 AM - 12:00 PM</p>
              </div>
              <div>
                <p className="text-white font-medium">Wednesday Bible Study</p>
                <p className="text-white/50 text-xs mt-0.5">6:30 PM - 8:00 PM <span className="text-white/30">(Virtual)</span></p>
              </div>
              <div className="pt-2 border-t border-white/10 space-y-1">
                <p className="text-white/40 text-xs">1st Sunday: Thanksgiving Service</p>
                <p className="text-white/40 text-xs">3rd Sunday: Youth &amp; Children Sunday</p>
                <p className="text-white/40 text-xs">Last Sunday: Anointing Service</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} RCCG Open Heaven Christian Centre Margate
          </p>
          <p className="text-white/25 text-xs">
            Part of the Redeemed Christian Church of God
          </p>
        </div>
      </div>
    </footer>
  )
}
