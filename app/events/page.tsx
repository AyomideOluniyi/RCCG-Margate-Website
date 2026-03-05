import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Events | RCCG Open Heaven CC Margate',
  description: 'Stay up to date with upcoming services, events, and activities at RCCG Open Heaven CC Margate.',
}

const upcomingEvents = [
  {
    id: '1',
    title: 'Sunday Worship Service',
    date: 'Every Sunday',
    time: '10:00 AM - 12:30 PM',
    location: 'Main Sanctuary',
    description: 'Our main weekly worship service featuring praise, prayer, and powerful preaching of the Word.',
    category: 'Weekly',
    isRecurring: true,
  },
  {
    id: '2',
    title: 'Mid-Week Bible Study',
    date: 'Every Wednesday',
    time: '7:00 PM - 8:30 PM',
    location: 'Church Hall',
    description: 'An in-depth study of the Scriptures to help you grow in your understanding of the Word.',
    category: 'Weekly',
    isRecurring: true,
  },
  {
    id: '3',
    title: 'Friday Prayer Night',
    date: 'Every Friday',
    time: '7:00 PM - 9:00 PM',
    location: 'Main Sanctuary',
    description: 'Corporate prayer and intercession. Come and experience the power of praying together.',
    category: 'Weekly',
    isRecurring: true,
  },
  {
    id: '4',
    title: 'Good Friday Service',
    date: 'April 18, 2025',
    time: '6:00 PM',
    location: 'Main Sanctuary',
    description: 'A solemn and reflective service commemorating the sacrifice of Jesus Christ on the cross.',
    category: 'Special',
    isRecurring: false,
  },
  {
    id: '5',
    title: 'Easter Sunday Celebration',
    date: 'April 20, 2025',
    time: '10:00 AM',
    location: 'Main Sanctuary',
    description: 'Join us for a joyful celebration of the Resurrection of Jesus Christ! Everyone is welcome.',
    category: 'Special',
    isRecurring: false,
  },
]

const categoryColors: Record<string, string> = {
  Weekly: 'bg-[#006B35] text-white',
  Special: 'bg-[#CC0000] text-[#006B35]',
}

export default function EventsPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative pt-32 pb-20 bg-gradient-to-br from-[#004523] via-[#006B35] to-[#008547] text-white text-center px-4">
        <span className="text-[#CC0000] text-xs font-bold uppercase tracking-widest">What&apos;s On</span>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold font-[family-name:var(--font-playfair)]">Events &amp; Services</h1>
        <p className="mt-4 text-white/60 max-w-xl mx-auto">Stay connected with everything happening at Open Heaven CC Margate.</p>
      </div>

      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="group rounded-2xl border border-gray-100 p-6 sm:p-8 hover:border-[#CC0000]/40 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                  {/* Left accent */}
                  <div className="flex-shrink-0 w-1.5 h-16 rounded-full bg-gradient-to-b from-[#006B35] to-[#CC0000] hidden sm:block" />

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${categoryColors[event.category] || 'bg-gray-100 text-gray-600'}`}>
                        {event.category}
                      </span>
                      {event.isRecurring && (
                        <span className="text-xs text-gray-400 border border-gray-200 rounded-full px-2.5 py-1">Recurring</span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-[#006B35] mb-3 font-[family-name:var(--font-playfair)]">{event.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
                      <span className="flex items-center gap-1.5">🗓 <span>{event.date}</span></span>
                      <span className="flex items-center gap-1.5">🕐 <span>{event.time}</span></span>
                      <span className="flex items-center gap-1.5">📍 <span>{event.location}</span></span>
                    </div>
                    <p className="text-gray-500 leading-relaxed">{event.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add to Calendar note */}
          <div className="mt-12 bg-[#fafafa] rounded-2xl p-8 text-center border border-gray-100">
            <h3 className="text-lg font-bold text-[#006B35] mb-2 font-[family-name:var(--font-playfair)]">Never Miss an Event</h3>
            <p className="text-gray-500 text-sm mb-5">Follow us on social media or contact us to stay up to date with all upcoming events and announcements.</p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#006B35] text-white font-semibold px-6 py-2.5 rounded-full text-sm hover:bg-[#008547] transition-colors"
            >
              Subscribe to Updates
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
