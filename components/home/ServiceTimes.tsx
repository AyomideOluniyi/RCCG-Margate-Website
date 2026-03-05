const services = [
  {
    icon: '📖',
    day: 'Sunday',
    name: 'Sunday School',
    time: '9:00 - 10:00 AM',
    note: 'Bible teaching for all ages before the main service',
  },
  {
    icon: '☀️',
    day: 'Sunday',
    name: 'Main Service',
    time: '10:00 AM - 12:00 PM',
    note: 'Corporate worship, prayer and the preaching of the Word',
  },
  {
    icon: '💻',
    day: 'Wednesday',
    name: 'Bible Study',
    time: '6:30 - 8:00 PM',
    note: 'In-depth Word study held virtually online',
  },
]

export function ServiceTimes() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <p className="text-[#006B35] text-xs font-bold uppercase tracking-[0.2em] mb-3">Come and Worship</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1B1764] font-[family-name:var(--font-playfair)]">
            Service Times
          </h2>
          <p className="mt-3 text-gray-400 text-sm">Millmead Hall, 115 Millmead Road, Margate CT9 3QN</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {services.map((s, i) => (
            <div key={i}
              className="group relative rounded-2xl border border-gray-100 p-8 hover:shadow-xl hover:border-[#1B1764]/10 transition-all duration-300 bg-white overflow-hidden">
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#1B1764] to-[#006B35] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <span className="text-3xl block mb-5">{s.icon}</span>
              <p className="text-[#006B35] text-xs font-bold uppercase tracking-wider mb-1">{s.day}</p>
              <h3 className="text-lg font-bold text-[#1B1764] mb-2 font-[family-name:var(--font-playfair)]">{s.name}</h3>
              <p className="text-[#1B1764] font-semibold text-base mb-3">{s.time}</p>
              <p className="text-gray-400 text-sm leading-relaxed">{s.note}</p>
            </div>
          ))}
        </div>

        {/* Special services */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {[
            { label: '1st Sunday of every month', name: 'Thanksgiving Service' },
            { label: '3rd Sunday of every month', name: 'Youth & Children Sunday' },
            { label: 'Last Sunday of every month', name: 'Anointing Service' },
          ].map(({ label, name }) => (
            <div key={name}
              className="flex items-center gap-3 bg-[#1B1764]/4 border border-[#1B1764]/8 rounded-xl px-5 py-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#006B35] flex-shrink-0" />
              <div>
                <p className="text-[#1B1764] font-semibold text-sm">{name}</p>
                <p className="text-gray-400 text-xs mt-0.5">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
