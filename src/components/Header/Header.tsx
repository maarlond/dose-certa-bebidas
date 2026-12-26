import { Icon } from '../Icon'
import { StoreStatus } from './StoreStatus'
import { useEffect, useState } from 'react'
import { siteConfig } from '../../config/site'
import { useCart } from '../../context/CartContext'

const NAV_LINKS = [
  { label: 'Promoções', href: '#promocoes' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Entrega', href: '#entrega' },
  { label: 'Contato', href: '#contato' },
]

interface HeaderProps {
  hasPromos: boolean
  onOpenCart: () => void
}

export function Header({ hasPromos, onOpenCart }: HeaderProps) {
  const links = NAV_LINKS.filter((link) => hasPromos || link.href !== '#promocoes')
  const { totalItems } = useCart()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const handleNavClick = () => setIsMenuOpen(false)

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        isScrolled
          ? 'border-white/10 bg-base-950/90 backdrop-blur-md'
          : 'border-transparent bg-base-950/30 backdrop-blur-sm'
      }`}
    >
      {/* traço fino em gradiente, como uma linha de spray no rodapé do header */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-brand-gradient opacity-40" aria-hidden />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
        <a href="#topo" className="group flex items-center gap-2.5">
          <img
            src="/images/logo.webp"
            alt="Dose Certa Bebidas"
            className="h-12 w-12 rounded-xl object-cover shadow-glow-brand transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14"
          />
          <span className="flex flex-col">
            <span className="font-display text-sm uppercase leading-none tracking-wide text-white">
              Dose Certa
            </span>
            {siteConfig.businessHours.published && <StoreStatus />}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-xs font-bold uppercase tracking-wider text-white/75 transition-colors hover:text-white"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 h-[2px] w-0 bg-brand-gradient transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Ver carrinho"
            className="relative hidden h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-base text-white transition-colors hover:border-neon-pink/50 sm:flex"
          >
            <Icon name="cart" />
            {totalItems > 0 && (
              <span key={totalItems} className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 animate-pop items-center justify-center rounded-full bg-brand-gradient px-1 text-[10px] font-bold text-white shadow-glow-sm">
                {totalItems}
              </span>
            )}
          </button>

          <a
            href="#produtos"
            className="hidden rounded-lg bg-brand-gradient px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-glow-sm transition-transform hover:scale-[1.03] sm:inline-block"
          >
            Pedir agora
          </a>

          <button
            type="button"
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white md:hidden"
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-0 block h-0.5 w-5 bg-white transition-transform duration-300 ${
                  isMenuOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] block h-0.5 w-5 bg-white transition-opacity duration-300 ${
                  isMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 top-[14px] block h-0.5 w-5 bg-white transition-transform duration-300 ${
                  isMenuOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden">
          <div className="mx-4 mb-4 flex flex-col gap-1 rounded-2xl border border-white/10 bg-base-900/95 p-4 shadow-2xl backdrop-blur-xl">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="rounded-xl px-4 py-3 text-sm font-bold uppercase tracking-wide text-white/90 transition-colors hover:bg-white/5 hover:text-neon-pink"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noreferrer"
              onClick={handleNavClick}
              className="rounded-xl px-4 py-3 text-sm font-bold uppercase tracking-wide text-white/90 transition-colors hover:bg-white/5 hover:text-neon-pink"
            >
              Instagram
            </a>
            <a
              href="#produtos"
              onClick={handleNavClick}
              className="mt-2 rounded-lg bg-brand-gradient px-5 py-3 text-center text-sm font-bold uppercase tracking-wider text-white shadow-glow-sm"
            >
              Pedir agora
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
