import { Button } from '@/components/ui/Button'

export function GiveCTA() {
  return (
    <section className="section-padding bg-gradient-to-br from-[#CC0000] to-[#E03333]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <span className="text-[#006B35]/70 text-xs font-bold uppercase tracking-widest">Support the Ministry</span>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[#006B35] font-[family-name:var(--font-playfair)]">
          Give &amp; Make a Difference
        </h2>
        <p className="mt-4 text-[#006B35]/70 text-lg leading-relaxed max-w-2xl mx-auto">
          "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver." - 2 Corinthians 9:7
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/give" variant="primary">
            Give Online
          </Button>
          <Button href="/give" variant="outline" className="border-[#006B35] text-[#006B35] hover:bg-[#006B35] hover:text-white">
            Learn About Giving
          </Button>
        </div>
      </div>
    </section>
  )
}
