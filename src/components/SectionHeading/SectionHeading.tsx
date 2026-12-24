interface SectionHeadingProps {
  index: string
  kicker: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  accent?: 'orange' | 'pink' | 'lime' | 'yellow' | 'purple' | 'red'
}

const ACCENT_TEXT: Record<NonNullable<SectionHeadingProps['accent']>, string> = {
  orange: 'text-neon-orange',
  pink: 'text-neon-pink',
  lime: 'text-neon-lime',
  yellow: 'text-neon-yellow',
  purple: 'text-neon-purple',
  red: 'text-neon-red',
}

/**
 * Cabeçalho editorial reutilizado pelas seções da Home:
 * numeração + "kicker" em fonte de marcador + título grande em display.
 */
export function SectionHeading({
  index,
  kicker,
  title,
  subtitle,
  align = 'left',
  accent = 'orange',
}: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'text-center' : 'text-left'}>
      <div
        className={`flex items-center gap-2 text-sm ${
          align === 'center' ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className={`font-tag ${ACCENT_TEXT[accent]}`}>{index}</span>
        <span className="h-px w-8 bg-white/20" aria-hidden />
        <span className="font-tag uppercase tracking-wide text-white/50">{kicker}</span>
      </div>
      <h2 className="mt-2 font-display text-[1.75rem] uppercase leading-[1.05] text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-2 max-w-md text-sm text-white/55 sm:text-base">{subtitle}</p>}
    </div>
  )
}
