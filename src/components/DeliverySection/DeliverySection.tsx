import { Icon } from '../Icon'
import { DeliveryInfo } from './DeliveryInfo'
import { getWhatsappGenericUrl } from '../../utils/whatsapp'

export function DeliverySection() {
  const whatsappUrl = getWhatsappGenericUrl(
    'Olá! Quero fazer um pedido para entrega.',
  )

  return (
    <section id="entrega" className="relative overflow-hidden py-7 sm:py-9">
      <div className="relative mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
        <div>
          <div className="flex items-center gap-2 text-sm">
            <span className="font-tag text-neon-lime">03</span>
            <span className="h-px w-8 bg-white/20" aria-hidden />
            <span className="font-tag uppercase tracking-wide text-white/70">Delivery de bebidas em Viamão</span>
          </div>

          <h2 className="mt-3 font-display text-4xl uppercase leading-[0.98] text-white sm:text-6xl">
            Bateu a sede?
            <br />
            <span className="text-gradient">A gente leva.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm text-white/80 sm:text-base">
            Nossa loja fica no bairro Augusta, em Viamão (RS). Envie seu endereço
            pelo WhatsApp para consultar a entrega no seu bairro.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-brand-gradient px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-md transition-transform hover:scale-105 active:scale-95"
          >
            <Icon name="message" />
            Pedir no WhatsApp
          </a>
        </div>

        <div className="rounded-2xl border border-dashed border-white/15 bg-base-800/40 p-5 sm:p-6">
          <DeliveryInfo />
        </div>
      </div>
    </section>
  )
}
