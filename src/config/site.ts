/**
 * Configuração central do site.
 *
 * Edite este arquivo para atualizar contatos, horários e área de entrega.
 * Nenhum outro arquivo deve conter esses valores "hardcoded".
 */
export const siteConfig = {
  brandName: 'Dose Certa Bebidas',
  url: 'https://dose-certa-bebidas.pages.dev/',
  tagline: 'Monte o seu copão!',

  /**
   * Número de WhatsApp usado para receber os pedidos.
   * Formato: código do país + DDD + número, apenas dígitos (ex.: 55519XXXXXXXX).
   * TODO: substituir pelo número oficial da Dose Certa.
   */
  whatsappNumber: '5551989220154',

  instagram: {
    handle: '@dosecerta_bebidas',
    url: 'https://www.instagram.com/dosecerta_bebidas/',
  },
  studioInstagram: {
    handle: '@dtch.studios',
    url: 'https://www.instagram.com/dtch.studios/',
  },

  address: {
    street: 'Rua Dário Gonçalves Molho, 1142',
    neighborhood: 'Augusta',
    city: 'Viamão',
    state: 'RS',
    postalCode: '94510-200',
  },
  // Horário diário em HH:mm. O fechamento pode cair no dia seguinte.
  businessHours: {
    // Ativar somente quando os horários estiverem confirmados.
    published: false,
    timeZone: 'America/Sao_Paulo',
    opens: '18:00',
    closes: '00:00',
  },
  delivery: {
    fee: 'Fazemos entregas! Consulte a disponibilidade e o valor da entrega pelo WhatsApp, de acordo com sua região.',
  },
} as const

const { street, neighborhood, city, state, postalCode } = siteConfig.address
export const fullAddress = `${street}, ${neighborhood}, ${city} – ${state}, CEP ${postalCode}`
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`
