import { Icon } from '../Icon'
import { DeliveryInfo } from '../DeliverySection/DeliveryInfo'
import { siteConfig } from '../../config/site'
import { getWhatsappGenericUrl } from '../../utils/whatsapp'

export function Footer() {
  const contactWhatsappUrl = getWhatsappGenericUrl('Olá! Vim pelo site da Dose Certa Bebidas 🍻')

  return (
    <footer id="contato" className="border-t border-white/10 bg-base-900/80 pb-28 pt-10 sm:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.webp"
              alt="Dose Certa Bebidas"
              className="h-16 w-16 rounded-xl object-cover shadow-glow-brand"
            />
            <div>
              <p className="font-display text-lg uppercase text-white">Dose Certa Bebidas</p>
              <p className="text-xs text-white/50">{siteConfig.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-white/70">{siteConfig.instagram.handle}</span>
            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-lg text-white transition-colors hover:border-neon-pink/50"
              aria-label={`Instagram ${siteConfig.instagram.handle}`}
            >
              <Icon name="instagram" />
            </a>
            <a
              href={contactWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-lg text-white transition-colors hover:border-neon-lime/50"
              aria-label="WhatsApp"
            >
              <Icon name="message" />
            </a>
          </div>
        </div>

        <DeliveryInfo footer />

        <div className="border-t border-white/10 pt-6">
          <p className="text-xs leading-relaxed text-white/40">
            Venda proibida para menores de 18 anos. Beba com moderação.
          </p>
          <div className="mt-2 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p suppressHydrationWarning className="text-xs text-white/50">
              © {new Date().getFullYear()} Dose Certa Bebidas. Todos os direitos reservados.
            </p>
            <a
              href={siteConfig.studioInstagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded text-xs text-white/70 transition-colors hover:text-white focus-visible:outline-neon-pink"
            >
              <Icon name="instagram" size={16} />
              Desenvolvido por <span className="font-bold text-neon-lime">{siteConfig.studioInstagram.handle}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
