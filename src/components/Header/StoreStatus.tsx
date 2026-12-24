import { useEffect, useState } from 'react'
import { siteConfig } from '../../config/site'
import { isStoreOpen } from '../../utils/businessHours'

export function StoreStatus() {
  const [open, setOpen] = useState<boolean | null>(null)

  useEffect(() => {
    let timer: number
    function refresh() {
      window.clearTimeout(timer)
      if (document.hidden) return
      setOpen(isStoreOpen(siteConfig.businessHours))
      timer = window.setTimeout(refresh, 60000 - Date.now() % 60000)
    }
    refresh()
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  if (open === null) return <span className="mt-1 h-4" aria-hidden />

  return (
    <span role="status" className="mt-1 flex items-center gap-1.5 text-xs font-medium text-white/85">
      <span aria-hidden className={`h-2 w-2 rounded-full ${open ? 'bg-neon-lime' : 'bg-neon-orange'}`} />
      {open ? 'Aberto agora' : 'Fechado'}
    </span>
  )
}
