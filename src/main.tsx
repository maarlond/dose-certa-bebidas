import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import Root from './Root'

const root = document.getElementById('root')!
if (root.hasChildNodes()) {
  hydrateRoot(root, <Root />)
} else {
  createRoot(root).render(<Root />)
}
