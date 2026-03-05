import { Metadata } from 'next'
import { ContactForm } from '@/components/contact/ContactForm'
import { PrayerForm } from '@/components/contact/PrayerForm'

export const metadata: Metadata = {
  title: 'Contact Us | RCCG Open Heaven CC Margate',
  description: 'Get in touch with RCCG Open Heaven Christian Centre Margate. Find us at Millmead Hall, 115 Millmead Road, Margate CT9 3QN.',
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative pt-36 pb-24 bg-[#1B1764] text-white text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,107,53,0.12),transparent_60%)]" />
        <div className="relative z-10">
          <p className="text-[#4ade80] text-xs font-bold uppercase tracking-[0.2em] mb-4">Reach Out</p>
          <h1 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-playfair)]">Contact Us</h1>
          <p className="mt-4 text-white/50 max-w-lg mx-auto text-sm leading-relaxed">
            We would love to hear from you. Get in touch and a member of our team will respond shortly.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
      </div>

      {/* Main content */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">

            {/* Info sidebar */}
            <div className="lg:col-span-2 space-y-8">

              {/* Contact details */}
              <div>
                <p className="text-[#006B35] text-xs font-bold uppercase tracking-wider mb-5">Find Us</p>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <span className="text-lg mt-0.5 flex-shrink-0">📍</span>
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1">Address</p>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        Millmead Hall<br />
                        115 Millmead Road<br />
                        Margate, Kent CT9 3QN
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-lg mt-0.5 flex-shrink-0">📞</span>
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1">Phone</p>
                      <a href="tel:07492654040" className="text-gray-700 text-sm hover:text-[#006B35] transition-colors block">07492 654040 (Pastor)</a>
                      <a href="tel:07471095819" className="text-gray-700 text-sm hover:text-[#006B35] transition-colors block">07471 095819 (Church)</a>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-lg mt-0.5 flex-shrink-0">✉️</span>
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1">Email</p>
                      <a href="mailto:thechurch@rccgopenheavenccmargate.co.uk"
                        className="text-gray-700 text-sm hover:text-[#006B35] transition-colors break-all">
                        thechurch@rccgopenheavenccmargate.co.uk
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service times */}
              <div className="bg-[#F8F7F4] rounded-2xl p-5">
                <p className="text-[#1B1764] text-xs font-bold uppercase tracking-wider mb-4">Service Times</p>
                <div className="space-y-3 text-sm">
                  {[
                    ['Sunday School', '9:00 - 10:00 AM'],
                    ['Sunday Main Service', '10:00 AM - 12:00 PM'],
                    ['Wednesday Bible Study', '6:30 - 8:00 PM (Virtual)'],
                  ].map(([name, time]) => (
                    <div key={name} className="flex justify-between items-center py-1.5 border-b border-gray-200 last:border-0">
                      <span className="text-gray-600">{name}</span>
                      <span className="font-semibold text-[#1B1764] text-xs">{time}</span>
                    </div>
                  ))}
                  <div className="pt-2 space-y-1">
                    <p className="text-xs text-gray-400">1st Sunday: <span className="text-[#1B1764] font-medium">Thanksgiving Service</span></p>
                    <p className="text-xs text-gray-400">3rd Sunday: <span className="text-[#1B1764] font-medium">Youth &amp; Children Sunday</span></p>
                    <p className="text-xs text-gray-400">Last Sunday: <span className="text-[#1B1764] font-medium">Anointing Service</span></p>
                  </div>
                </div>
              </div>

              {/* Transportation */}
              <div className="border border-[#006B35]/15 rounded-2xl p-5 bg-[#006B35]/3">
                <p className="text-[#006B35] text-xs font-bold uppercase tracking-wider mb-4">Getting Here</p>
                <div className="space-y-4 text-sm">
                  <div className="flex gap-3">
                    <span className="text-base flex-shrink-0">🅿️</span>
                    <div>
                      <p className="font-semibold text-gray-700 mb-0.5">Free Parking</p>
                      <p className="text-gray-500 text-xs">Free parking is available on site. No need to worry about where to park.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-base flex-shrink-0">🚌</span>
                    <div>
                      <p className="font-semibold text-gray-700 mb-0.5">Free Transportation</p>
                      <p className="text-gray-500 text-xs">
                        Free transport is available for those who are not mobile.<br />
                        Call <a href="tel:07492654040" className="text-[#006B35] font-medium hover:underline">07492 654040</a> to arrange a pickup.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Map */}
              <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm h-56">
                <iframe
                  title="Church location"
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://maps.google.com/maps?q=115+Millmead+Road,+Margate,+CT9+3QN,+UK&output=embed&z=16"
                  className="border-0"
                />
              </div>

              <a
                href="https://maps.google.com/maps?q=115+Millmead+Road,+Margate,+CT9+3QN,+UK"
                target="_blank" rel="noopener noreferrer"
                className="block text-center text-[#006B35] font-semibold text-sm hover:underline">
                Open in Google Maps
              </a>
            </div>

            {/* Forms */}
            <div className="lg:col-span-3 space-y-12">
              <div>
                <p className="text-[#006B35] text-xs font-bold uppercase tracking-wider mb-2">Get in Touch</p>
                <h2 className="text-2xl font-bold text-[#1B1764] font-[family-name:var(--font-playfair)] mb-2">Send Us a Message</h2>
                <p className="text-gray-400 text-sm mb-7">Whether you have a question, want to visit, or just want to say hello, we are here.</p>
                <ContactForm />
              </div>

              <div className="border-t border-gray-100 pt-10">
                <p className="text-[#006B35] text-xs font-bold uppercase tracking-wider mb-2">Prayer</p>
                <h2 className="text-2xl font-bold text-[#1B1764] font-[family-name:var(--font-playfair)] mb-2">Submit a Prayer Request</h2>
                <p className="text-gray-400 text-sm mb-7">Share your prayer needs with us. Our prayer team will pray specifically for you.</p>
                <PrayerForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
