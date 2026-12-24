# Dose Certa Bebidas

Site institucional e de pedidos (tele-entrega) da **Dose Certa Bebidas**. O
cliente monta o pedido no carrinho e finaliza pelo WhatsApp — sem backend,
sem login, sem pagamento online.

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) (build/dev server)
- [Tailwind CSS](https://tailwindcss.com/) (estilização utilitária)
- Carrinho em memória + `localStorage` (sem backend)

## Como rodar

```bash
npm install
npm run dev       # ambiente de desenvolvimento (http://localhost:5173)
npm run build     # build de produção (gera a pasta dist/)
npm run preview   # serve o build de produção localmente
npm run lint      # checagem de lint
```

## Onde editar cada coisa

| O que você quer mudar | Arquivo |
| --- | --- |
| Produtos, preços, promoções, categoria de cada item | `src/data/products.ts` |
| Categorias exibidas na Home | `src/data/categories.ts` |
| Número do WhatsApp para receber pedidos | `src/config/site.ts` (`whatsappNumber`) |
| Link/usuário do Instagram | `src/config/site.ts` (`instagram`) |
| Horário de funcionamento, região atendida, taxa de entrega | `src/config/site.ts` (`delivery`) |
| Texto/mensagem enviada ao WhatsApp | `src/utils/whatsapp.ts` |
| Logo e artes de identidade visual | `public/images/` (`logo.png`, `design.png`) |

### Número de WhatsApp

Está centralizado em **`src/config/site.ts`**, na constante `whatsappNumber`.
Use apenas dígitos, no formato `55` + DDD + número (ex.: `"5551999999999"`).
Nenhum outro arquivo deve conter esse número "hardcoded" — todos os botões de
WhatsApp do site (header, carrinho, footer) leem esse valor a partir dali.

### Fotos reais dos produtos

Por enquanto os produtos usam um emoji como identidade visual (não havia
fotos individuais de bebidas em `/images`, apenas o logo e artes
promocionais). Para usar fotos reais:

1. Salve a imagem em `public/images/products/nome-do-produto.jpg`.
2. No arquivo `src/data/products.ts`, adicione `image: '/images/products/nome-do-produto.jpg'`
   ao produto correspondente. O card passa a exibir a foto no lugar do emoji
   automaticamente.

## Estrutura do projeto

```
src/
  components/       # Header, Hero, Categories, Promotions, ProductCard,
                     # ProductGrid, Cart, CartBar, DeliverySection,
                     # InstagramSection, Footer
  context/           # CartContext (estado do carrinho + localStorage)
  data/              # products.ts, categories.ts (dados mockados)
  config/            # site.ts (WhatsApp, Instagram, horários, entrega)
  utils/             # format.ts, whatsapp.ts
  types/             # tipos compartilhados (Product, categorias)
public/
  images/            # assets estáticos (logo, artes)
```

## O que ainda não existe (intencionalmente)

Login, cadastro de cliente, painel administrativo, banco de dados, API,
autenticação, gateway de pagamento e controle de estoque **não fazem parte**
desta primeira versão. O fluxo atual é: Instagram → Site → Produtos →
Carrinho → WhatsApp.
