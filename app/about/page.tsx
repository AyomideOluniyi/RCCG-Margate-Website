import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'About Us | RCCG Open Heaven CC Margate',
  description: 'Learn about RCCG Open Heaven Christian Centre Margate, our pastor, history, mission and vision.',
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative pt-36 pb-24 bg-[#1B1764] text-white text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,107,53,0.12),transparent_60%)]" />
        <div className="relative z-10">
          <p className="text-[#4ade80] text-xs font-bold uppercase tracking-[0.2em] mb-4">Our Story</p>
          <h1 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-playfair)]">About Our Church</h1>
          <p className="mt-4 text-white/50 max-w-lg mx-auto text-sm leading-relaxed">A church family rooted in faith, grounded in love, and committed to community.</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
      </div>

      {/* Pastor Section */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

            {/* Pastor headshot */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#1B1764] to-[#241D8A]">
                <div className="relative w-full aspect-[3/4]">
                  <Image
                    src="/pastor.png"
                    alt="Pastor Joseph Oluwole Oluniyi"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B1764]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-center">
                    <h3 className="text-white font-bold text-lg font-[family-name:var(--font-playfair)]">Pastor Joseph Oluniyi</h3>
                    <p className="text-white/60 text-xs mt-1">Lead Pastor</p>
                    <p className="text-[#4ade80] text-xs mt-1">RCCG Open Heaven CC Margate</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-5 rounded-2xl bg-[#F8F7F4] border border-gray-100">
                <p className="text-[#1B1764] text-xs font-bold uppercase tracking-wider mb-3">Get in Touch</p>
                <p className="text-gray-500 text-sm mb-3">Have a question or want to arrange a visit?</p>
                <Link href="/contact"
                  className="block w-full text-center bg-[#1B1764] hover:bg-[#241D8A] text-white text-sm font-semibold py-2.5 rounded-xl transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Bio */}
            <div className="lg:col-span-3">
              <p className="text-[#006B35] text-xs font-bold uppercase tracking-[0.2em] mb-4">Meet Our Pastor</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1B1764] font-[family-name:var(--font-playfair)] leading-tight">
                A Heart for God, A Passion for People
              </h2>

              <div className="mt-6 space-y-4 text-gray-500 leading-relaxed text-sm sm:text-base">
                <p>
                  Pastor Joseph Oluwole Oluniyi leads our congregation with a heart for God and a genuine passion for people. Under his leadership, our church has grown into a vibrant community of believers impacting Margate and beyond.
                </p>
                <p>
                  With a deep commitment to the Word of God and authentic love for the community, he brings a message of hope, restoration, and purpose to every service.
                </p>
                <p>
                  His vision for the church is rooted in Matthew 28:19 - to make disciples of all nations, reaching the lost and building up believers in faith.
                </p>
              </div>

              <blockquote className="mt-8 border-l-2 border-[#006B35] pl-5 text-gray-400 text-sm italic leading-relaxed">
                "Our goal is simple - to create a place where people can encounter God, grow in their faith, and find genuine community."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="section-padding bg-[#F8F7F4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#006B35] text-xs font-bold uppercase tracking-[0.2em] mb-3">Our Foundation</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1B1764] font-[family-name:var(--font-playfair)]">Mission and Vision</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: '🎯',
                title: 'Our Mission',
                body: 'To make heaven and to take as many people as possible with us. We exist to win souls, plant churches, and establish the Kingdom of God in every sphere of society.',
              },
              {
                icon: '👁',
                title: 'Our Vision',
                body: 'To be a church where lives are transformed by the power of God - a community that reaches the unreached, disciples the saved, and serves the world with love.',
              },
            ].map(({ icon, title, body }) => (
              <div key={title} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-[#1B1764]/6 flex items-center justify-center mb-5 text-xl">{icon}</div>
                <h3 className="text-lg font-bold text-[#1B1764] mb-3 font-[family-name:var(--font-playfair)]">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RCCG Heritage */}
      <section className="section-padding bg-[#1B1764] text-white text-center px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#4ade80] text-xs font-bold uppercase tracking-[0.2em] mb-4">Our Heritage</p>
          <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-playfair)]">Part of a Global Movement</h2>
          <p className="mt-5 text-white/55 leading-relaxed">
            The Redeemed Christian Church of God (RCCG) was founded in Nigeria in 1952 with just nine members. Today it is one of the fastest-growing church networks on earth, with congregations in over 170 countries, more than 10 million members, and over 800 parishes across the UK alone.
          </p>
          <p className="mt-4 text-white/55 leading-relaxed">
            Our Margate congregation is a proud part of this global family, bringing the same spirit of faith, love, and service to the people of Kent.
          </p>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-sm mx-auto">
            {[['1952', 'Founded'], ['170+', 'Countries'], ['10M+', 'Members']].map(([num, label]) => (
              <div key={label}>
                <p className="text-2xl font-bold text-white font-[family-name:var(--font-playfair)]">{num}</p>
                <p className="text-white/35 text-xs mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
