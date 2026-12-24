import { Icon } from '../Icon'
const HIGHLIGHTS = ['Tele-entrega rápida', 'Sempre geladinha', 'Combos']

export function Hero({ hasPromos }: { hasPromos: boolean }) {
  return (
    <section
      id="topo"
      className="relative flex flex-col justify-center overflow-hidden sm:min-h-[620px] lg:min-h-[clamp(560px,40vw,960px)]"
    >
      <picture className="absolute inset-0" aria-hidden>
        <source media="(min-width: 1024px)" srcSet="/images/grafite-panoramico.webp" />
        <img
          src="/images/design_background.webp"
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover object-[50%_30%] sm:object-[50%_38%] lg:object-[94%_50%]"
        />
      </picture>

      {/* Mobile/tablet: escurecido concentrado no centro, onde ficam os textos */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,rgba(22,6,18,0.94)_0%,rgba(16,7,14,0.82)_45%,rgba(5,5,7,0.48)_75%,rgba(5,5,7,0.12)_100%)] lg:bg-[linear-gradient(95deg,rgba(5,5,7,0.55),rgba(12,6,12,0.8)_48%,rgba(20,7,16,0.12)_64%,transparent)]"
        aria-hidden
      />

      {/* Fade forte para preto na base, transição natural para Categorias */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,5,7,0.28)_0%,rgba(5,5,7,0.02)_20%,rgba(5,5,7,0.05)_50%,rgba(5,5,7,0.62)_80%,#050507_100%)] lg:bg-[linear-gradient(to_bottom,rgba(5,5,7,0.26),transparent_24%,transparent_74%,#050507_100%)]"
        aria-hidden
      />

      <span className="bg-word right-[-2%] top-[6%] hidden text-[9rem] sm:block lg:hidden" aria-hidden>
        DOSE
      </span>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-10 text-center sm:px-6 sm:py-20 lg:items-start lg:py-12 lg:text-left">
        <div className="max-w-xl lg:max-xl:max-w-[48vw]">
          <span className="inline-flex -rotate-2 items-center gap-2 rounded-md border border-dashed border-neon-lime/50 bg-neon-lime/[0.06] px-3 py-1.5 font-tag text-xs uppercase tracking-wide text-neon-lime opacity-0 animate-fade-up [animation-delay:0.1s] [text-shadow:0_0_14px_rgba(163,255,18,0.35)]">
            <Icon name="delivery" size={16} />
            Tele-entrega de bebidas
          </span>

          <h1 className="relative mt-5 animate-fade-up text-[clamp(2rem,10.5vw,2.6rem)] font-display uppercase leading-[1.02] text-white opacity-0 [animation-delay:0.2s] [text-shadow:0_8px_30px_rgba(0,0,0,0.6)] sm:text-6xl lg:text-6xl xl:text-7xl">
            <img
              src="/images/coroa.webp"
              alt=""
              aria-hidden
              className="absolute -top-7 right-1 h-9 w-auto -rotate-12 object-contain opacity-85 drop-shadow-[0_0_12px_rgba(255,180,20,0.55)] sm:-top-9 sm:right-6 sm:h-11 lg:right-2 lg:h-12"
            />
            Sua bebida gelada,
            <br />
            <span className="relative inline-block text-gradient">
              na sua porta.
              <svg
                className="absolute -bottom-3 left-0 w-full sm:-bottom-4"
                height="12"
                viewBox="0 0 220 12"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M2,7 C45,2 90,10 130,5 C160,1 195,8 218,4"
                  stroke="url(#hero-underline-gradient)"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="hero-underline-gradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ff7a1a" />
                    <stop offset="55%" stopColor="#ff2e9a" />
                    <stop offset="100%" stopColor="#9b30ff" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h1>

          <p className="mt-6 animate-fade-up text-base text-white/75 opacity-0 [animation-delay:0.35s] sm:text-lg">
            Peça whisky, gin, gelo e combos pelo WhatsApp. A Dose Certa faz
            tele-entrega de bebidas em Viamão.
          </p>

          <div className="relative mt-8 flex w-full animate-fade-up flex-col items-center gap-4 opacity-0 [animation-delay:0.5s] sm:w-auto sm:flex-row">
            <a
              href="#produtos"
              className="w-full rounded-md bg-brand-gradient px-7 py-3.5 text-center text-sm font-bold uppercase tracking-wide text-white shadow-md transition-transform hover:scale-105 active:scale-95 sm:w-auto sm:px-9 sm:py-4 sm:text-base"
            >
              Pedir agora
            </a>
            <a
              href={hasPromos ? '#promocoes' : '#entrega'}
              className="group flex items-center gap-1.5 text-sm font-bold uppercase tracking-wide text-white/70 transition-colors hover:text-neon-lime"
            >
              {hasPromos ? 'Ver promoções' : 'Ver entrega'}
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          <div className="mt-6 hidden sm:flex flex-wrap items-center justify-center gap-x-3 gap-y-2 animate-fade-up text-xs font-medium text-white/50 opacity-0 [animation-delay:0.65s] lg:justify-start">
            {HIGHLIGHTS.map((item, index) => (
              <span key={item} className="flex items-center gap-3">
                {index > 0 && <span className="text-white/20" aria-hidden>•</span>}
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
