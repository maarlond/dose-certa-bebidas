import { getWhatsappGenericUrl } from '../../utils/whatsapp'

export function CtaBanner() {
  const whatsappUrl = getWhatsappGenericUrl('Olá! Quero fazer um pedido na Dose Certa.')

  return (
    <section className="relative flex flex-col justify-center overflow-hidden pb-8 sm:min-h-[clamp(310px,26vw,480px)] sm:py-10">
      <div aria-hidden className="relative flex aspect-[2/1] w-full sm:absolute sm:inset-0 sm:my-auto sm:aspect-[3/1] lg:aspect-auto">
        {/* No celular, aproximamos as duas pontas da mesma foto sem cortar o grafite. */}
        <img
          src="/images/banner-copao-grafite.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-1/2 object-cover object-left sm:w-full sm:object-center"
        />
        <img
          src="/images/banner-copao-grafite.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-1/2 object-cover object-right sm:hidden"
        />
        <div className="absolute inset-0 bg-[linear-gradient(#050507,transparent_12%,transparent_70%,#050507),linear-gradient(90deg,transparent_36%,#050507_50%,transparent_64%)] sm:bg-[linear-gradient(#050507,transparent_20%,transparent_78%,#050507),radial-gradient(ellipse_at_center,#05050788,transparent_72%)]" />
      </div>

      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-4 px-4 text-center sm:px-6">
        <h2 className="font-display text-[clamp(1.75rem,8.6vw,2.5rem)] uppercase leading-[0.95] text-white drop-shadow-md sm:max-w-[80%] sm:text-5xl xl:max-w-none xl:text-6xl 2xl:text-7xl">
          Monte seu copão
        </h2>
        <p className="max-w-[78%] text-base text-white/90 sm:max-w-sm sm:text-lg">
          Escolha sua bebida e peça pelo WhatsApp. A Dose Certa leva até você.
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-2 rounded-md bg-brand-gradient px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-md transition-transform hover:scale-105 active:scale-95 sm:text-base"
        >
          Pedir pelo WhatsApp
        </a>
      </div>
    </section>
  )
}
