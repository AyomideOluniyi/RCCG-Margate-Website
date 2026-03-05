import Link from 'next/link'
import Image from 'next/image'

export function AboutSnippet() {
  return (
    <section className="section-padding bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left - text */}
          <div>
            <p className="text-[#006B35] text-xs font-bold uppercase tracking-[0.2em] mb-4">About Our Church</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1764] leading-tight font-[family-name:var(--font-playfair)]">
              Built on Faith,<br />Rooted in Community
            </h2>
            <p className="mt-6 text-gray-500 leading-relaxed">
              We are part of the Redeemed Christian Church of God (RCCG), one of the fastest-growing church networks in the world with over 10 million members across 170+ countries and more than 800 parishes across the UK.
            </p>
            <p className="mt-4 text-gray-500 leading-relaxed">
              Whether you are searching for faith, looking for a church home, or simply curious - you are welcome here. Our doors are open to all.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 py-8 border-y border-gray-200">
              {[
                { num: '170+', label: 'Countries worldwide' },
                { num: '10M+', label: 'RCCG members globally' },
                { num: '800+', label: 'UK parishes' },
                { num: '1952', label: 'Year RCCG was founded' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <p className="text-2xl font-bold text-[#1B1764] font-[family-name:var(--font-playfair)]">{num}</p>
                  <p className="text-gray-400 text-xs mt-1">{label}</p>
                </div>
              ))}
            </div>

            <Link href="/about"
              className="inline-flex items-center gap-2 mt-8 text-[#006B35] font-semibold text-sm hover:gap-3 transition-all duration-200">
              Meet the pastor
              <span className="text-lg leading-none">&#8594;</span>
            </Link>
          </div>

          {/* Right - church photo + pastor card */}
          <div className="flex flex-col items-center gap-6">
            {/* Church video */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl bg-[#1B1764]">
              <iframe
                title="RCCG Open Heaven CC Margate"
                src="https://player.vimeo.com/video/893155423?h=62603e389d&autoplay=1&loop=1&muted=1&background=1&controls=0"
                className="absolute inset-0 w-full h-full border-0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Pastor mini-card */}
            <div className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-md border border-gray-100 w-full">
              <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 border-2 border-[#1B1764]/20">
                <Image src="/pastor.png" alt="Pastor Joseph Oluniyi" fill className="object-cover object-top" />
              </div>
              <div>
                <p className="font-bold text-[#1B1764] text-sm font-[family-name:var(--font-playfair)]">Pastor Joseph Oluniyi</p>
                <p className="text-gray-400 text-xs mt-0.5">Lead Pastor</p>
                <p className="text-[#006B35] text-xs mt-1">RCCG Open Heaven CC Margate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
