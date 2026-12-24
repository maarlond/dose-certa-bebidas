import { Icon } from '../Icon'
import { siteConfig } from '../../config/site'

export function InstagramSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-8 pt-3 sm:pb-10 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-base-900 px-6 pb-6 pt-10 text-center sm:p-10">
        <img
          src="/images/banner-bastidores.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[24%_50%] sm:object-[38%_50%] lg:object-center"
        />
        <div aria-hidden className="absolute inset-0 bg-black/60 sm:bg-transparent sm:bg-[linear-gradient(90deg,#05050711,#090510bb_35%_65%,#05050711)] lg:bg-[linear-gradient(90deg,transparent_16%,#09051099_34%_66%,transparent_88%)]" />
        <span className="relative mb-3 inline-block -rotate-3 font-tag text-xs uppercase tracking-wide text-white/80">
          Bastidores da Dose
        </span>
        <div className="relative flex flex-col items-center gap-3">
          <span className="text-3xl" aria-hidden>
            <Icon name="instagram" size={30} />
          </span>
          <h2 className="font-display text-2xl uppercase text-white sm:text-3xl">
            Segue lá no Instagram
          </h2>
          <p className="max-w-md text-sm text-white/85 sm:text-base">
            Fique por dentro das promoções, novidades e bastidores da Dose Certa
            no <span className="font-semibold text-white">{siteConfig.instagram.handle}</span>.
          </p>
          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noreferrer"
            className="mt-2 rounded-md bg-brand-gradient px-7 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md transition-transform hover:scale-105"
          >
            Seguir no Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
