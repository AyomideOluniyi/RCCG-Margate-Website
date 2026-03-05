import { Button } from '@/components/ui/Button'

const placeholderEvents = [
  {
    id: '1',
    title: 'Sunday Worship Service',
    date: 'Every Sunday',
    time: '10:00 AM',
    location: 'Main Sanctuary',
    description: 'Join us for our weekly worship service.',
  },
  {
    id: '2',
    title: 'Mid-Week Bible Study',
    date: 'Every Wednesday',
    time: '7:00 PM',
    location: 'Church Hall',
    description: 'Deep dive into the Word of God.',
  },
  {
    id: '3',
    title: 'Good Friday Service',
    date: 'April 18, 2025',
    time: '6:00 PM',
    location: 'Main Sanctuary',
    description: 'A solemn service of reflection and worship.',
  },
]

export function UpcomingEvents() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
          <div>
            <span className="text-[#CC0000] text-xs font-bold uppercase tracking-widest">What's On</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#006B35] font-[family-name:var(--font-playfair)]">
              Upcoming Events
            </h2>
          </div>
          <Button href="/events" variant="outline" className="border-[#006B35] text-[#006B35] hover:bg-[#006B35] hover:text-white self-start sm:self-auto">
            View All Events
          </Button>
        </div>

        <div className="space-y-4">
          {placeholderEvents.map((event, i) => (
            <div
              key={event.id}
              className="group flex flex-col sm:flex-row sm:items-center gap-4 p-6 rounded-2xl border border-gray-100 hover:border-[#CC0000]/40 hover:shadow-lg transition-all duration-300"
            >
              {/* Date block */}
              <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-[#006B35] flex flex-col items-center justify-center text-white">
                <span className="text-[#CC0000] text-xs font-bold uppercase">
                  {event.date.split(' ')[0].slice(0, 3)}
                </span>
                <span className="text-xl font-bold font-[family-name:var(--font-playfair)]">
                  {i + 1}
                </span>
              </div>

              {/* Info */}
              <div className="flex-1">
                <h3 className="font-bold text-[#006B35] text-lg mb-1">{event.title}</h3>
                <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                  <span>🗓 {event.date}</span>
                  <span>🕐 {event.time}</span>
                  <span>📍 {event.location}</span>
                </div>
                <p className="text-gray-400 text-sm mt-2">{event.description}</p>
              </div>

              <div className="flex-shrink-0 text-[#CC0000] opacity-0 group-hover:opacity-100 transition-opacity">
                →
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
