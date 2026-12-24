import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

interface RevealProps {
  children: ReactNode
  className?: string
  delayMs?: number
}

/**
 * Faz a seção surgir suavemente (fade + leve translação) quando entra na tela.
 * Efeito único e leve — não repete a cada rolagem, para manter o mobile rápido.
 */
export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const { ref, isInView } = useInView<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`reveal-section transition-[opacity,transform] duration-300 ease-out focus-within:opacity-100 ${
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      } ${className}`}
      style={{ transitionDelay: isInView ? `${delayMs}ms` : '0ms' }}
    >
      {children}
    </div>
  )
}
