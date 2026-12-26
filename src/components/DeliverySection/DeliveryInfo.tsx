import { Icon } from '../Icon'
import { fullAddress, mapsUrl, siteConfig } from '../../config/site'
import { getWhatsappGenericUrl } from '../../utils/whatsapp'

const deliveryWhatsappUrl = getWhatsappGenericUrl(
  'Olá! Quero consultar a disponibilidade e o valor da entrega para o meu endereço.',
)

const rows = [
  {
    icon: 'location',
    label: 'Endereço',
    value: fullAddress,
    link: { href: mapsUrl, text: 'Ver no Google Maps' },
  },
  {
    icon: 'delivery',
    label: 'Entrega',
    value: siteConfig.delivery.fee,
    link: { href: deliveryWhatsappUrl, text: 'Consultar pelo WhatsApp' },
  },
  {
    icon: 'clock',
    label: 'Horário',
    value: siteConfig.businessHours.published
      ? `Todos os dias, das ${siteConfig.businessHours.opens} às ${siteConfig.businessHours.closes}`
      : null,
    link: undefined,
  },
] as const

export function DeliveryInfo({ footer = false }: { footer?: boolean }) {
  return (
    <dl className={footer
      ? 'grid gap-6 border-t border-white/10 pt-6 sm:grid-flow-col sm:auto-cols-fr'
      : 'divide-y divide-dashed divide-white/10'
    }>
      {rows.filter((row) => row.value).map(({ icon, label, value, link }) => (
        <div key={label} className={footer ? '' : 'py-4 first:pt-0 last:pb-0'}>
          <dt className="flex items-center gap-2 font-tag text-xs uppercase tracking-wide text-neon-lime">
            <Icon name={icon} size={18} />
            {label}
          </dt>
          <dd className="mt-1 text-sm text-white/75">
            {value}
            {link && (
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block w-fit font-semibold text-white underline decoration-neon-pink underline-offset-4 hover:text-neon-lime"
              >
                {link.text} <span aria-hidden>↗</span>
              </a>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}
