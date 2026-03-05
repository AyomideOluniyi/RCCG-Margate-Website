interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  light?: boolean
  center?: boolean
}

export function SectionHeader({ eyebrow, title, subtitle, light, center = true }: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <span className={`text-xs font-bold uppercase tracking-widest ${light ? 'text-[#CC0000]' : 'text-[#CC0000]'}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight font-[family-name:var(--font-playfair)] ${light ? 'text-white' : 'text-[#006B35]'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base sm:text-lg max-w-2xl ${center ? 'mx-auto' : ''} ${light ? 'text-white/70' : 'text-gray-500'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
