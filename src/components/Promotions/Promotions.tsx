import type { AvailableProduct } from '../../types/product'
import { PromoCard } from '../PromoCard/PromoCard'
import { SectionHeading } from '../SectionHeading/SectionHeading'

interface PromotionsProps {
  products: AvailableProduct[]
}

export function Promotions({ products }: PromotionsProps) {
  if (products.length === 0) return null

  const [first, ...rest] = products

  return (
    <section id="promocoes" className="relative overflow-hidden py-8">
      {/* Camada de cor (vinho/roxo) da seção — mesma de sempre. */}
      <div className="absolute inset-x-0 top-0 h-full bg-brand-gradient-soft" aria-hidden />

      {/*
        Fades verticais por cima da camada de cor: escurecem o topo e a base de
        volta para o preto do body, pra a transição com Categorias (acima) e com
        o CTA "Sextou" (abaixo) sair do preto aos poucos em vez de cortar seco.
      */}
      <div
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-base-950 to-transparent sm:h-56"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-base-950 to-transparent sm:h-48"
        aria-hidden
      />

      <span className="bg-word left-1/2 top-[-8%] -translate-x-1/2 text-8xl sm:text-9xl" aria-hidden>
        Oferta
      </span>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="03"
          kicker="Encarte da semana"
          title="Ofertas que não dá pra deixar passar"
          subtitle="Preço bom, gelada e no combo certo — direto na sua porta."
          accent="orange"
        />

        {/* Mobile: cartaz principal + scroll horizontal para o restante */}
        <div className="mt-7 sm:hidden">
          <PromoCard product={first} size="large" />
          <div className="no-scrollbar -mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2">
            {rest.map((product) => (
              <div key={product.id} className="w-40 shrink-0 snap-start">
                <PromoCard product={product} />
              </div>
            ))}
          </div>
        </div>

        {/*
          Desktop/tablet: grid editorial.
          - sm/md: 2 colunas, cartaz principal ocupa a linha inteira no topo.
          - lg+: 3 colunas, cartaz principal ocupa a 1ª coluna esticando por 2 linhas
            (featured | product | product), os demais produtos seguem abaixo.
          Tudo via CSS Grid nativo (sem position absolute), com alturas de linha
          calculadas automaticamente pelo próprio grid.
        */}
        <div className="mt-8 hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:col-span-1 lg:row-span-2">
            <PromoCard product={first} size="large" />
          </div>
          {rest.map((product) => (
            <PromoCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
