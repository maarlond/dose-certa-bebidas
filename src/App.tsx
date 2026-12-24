import { useState } from 'react'
import { Header } from './components/Header/Header'
import { Hero } from './components/Hero/Hero'
import { Promotions } from './components/Promotions/Promotions'
import { CtaBanner } from './components/CtaBanner/CtaBanner'
import { ProductsSection } from './components/ProductGrid/ProductsSection'
import { DeliverySection } from './components/DeliverySection/DeliverySection'
import { InstagramSection } from './components/InstagramSection/InstagramSection'
import { Footer } from './components/Footer/Footer'
import { CartDrawer } from './components/Cart/CartDrawer'
import { CartFeedback } from './components/Cart/CartFeedback'
import { CartBar } from './components/CartBar/CartBar'
import { Reveal } from './components/Reveal/Reveal'
import { products } from './data/products'
import type { AvailableProduct } from './types/product'

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false)

  const promoProducts = products.filter((product): product is AvailableProduct => product.available === true && !!product.isPromo)

  return (
    <div className="min-h-screen bg-base-950">
      <Header hasPromos={promoProducts.length > 0} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        <Hero hasPromos={promoProducts.length > 0} />

        <section id="produtos" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-6 sm:px-6 sm:py-9">
          <ProductsSection products={products} />
        </section>

        {promoProducts.length > 0 && (
          <Reveal>
            <Promotions products={promoProducts} />
          </Reveal>
        )}

        <Reveal>
          <CtaBanner />
        </Reveal>

        <Reveal>
          <DeliverySection />
        </Reveal>

        <Reveal>
          <InstagramSection />
        </Reveal>
      </main>

      <Footer />

      <CartBar isOpen={isCartOpen} onOpenCart={() => setIsCartOpen(true)} />
      <CartFeedback />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  )
}

export default App
