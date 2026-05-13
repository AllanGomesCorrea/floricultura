# Floricultura Botânica

Landing page moderna para uma floricultura com catálogo de produtos e pedidos via WhatsApp.

## Sobre

Site vitrine para floricultura onde os clientes navegam pelo catálogo, montam o pedido no carrinho e enviam via WhatsApp. Sem backend, sem banco de dados — tudo estático e configurável por arquivos TypeScript.

## Stack

- **Next.js 16** — App Router, React 19, Turbopack
- **shadcn/ui v4** — Componentes (base-ui)
- **Tailwind CSS v4** — Styling com design tokens
- **Zustand** — Estado do carrinho (persist localStorage)
- **TypeScript 5** — Type safety
- **Lucide React** — Ícones
- **Sonner** — Toast notifications

## Como Usar

### Instalação

```bash
cd Floricultura
npm install
```

### Desenvolvimento

```bash
npm run dev
# Abre http://localhost:3000
```

### Build de Produção

```bash
npm run build
npm start
```

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento (Turbopack) |
| `npm run build` | Build de produção |
| `npm start` | Serve build de produção |
| `npm run lint` | Roda ESLint |

## Funcionalidades

- Landing page com 10 seções (Hero, Categorias, Catálogo, Sobre, Entrega, Depoimentos, etc.)
- Catálogo de produtos com filtro por categoria
- Carrinho com persistência no navegador
- Checkout via WhatsApp (mensagem pré-formatada)
- Botão flutuante do WhatsApp para dúvidas
- Header responsivo com menu mobile
- Suporte a dark mode
- SEO otimizado (meta tags, OpenGraph)

## Como Personalizar

### Alterar produtos

Editar `src/data/products.ts` — cada produto é um objeto tipado:

```typescript
{
  id: "meu-produto",
  name: "Nome do Produto",
  price: 12990,           // R$ 129,90 (em centavos)
  categoryId: "rosas",
  featured: true,          // aparece nos destaques
  available: true,         // false = "Esgotado"
  // ...
}
```

### Alterar dados da loja

Editar `src/data/store-info.ts`:

```typescript
{
  name: "Sua Floricultura",
  whatsappNumber: "5511999999999",  // número com DDI
  phone: "(11) 3999-9999",
  // endereço, horários, redes sociais...
}
```

### Adicionar imagens

Colocar imagens em `public/images/products/` e referenciar no campo `images` do produto.

## Design

Utiliza o **Design System 2** (inspirado na Anthropic) com paleta warm/clay:

- **Primary**: Clay `#d97757`
- **Background**: Warm ivory `#faf9f5`
- **Success**: Sage green `#788c5d`
- **Fontes**: Geist (corpo) + DM Serif Display (títulos)

## Deploy

Projeto 100% estático, ideal para:

- **Vercel** (recomendado — zero config)
- **Netlify**
- **GitHub Pages** (com `output: 'export'`)

## Estrutura

```
src/
├── app/                    # Página e layout
├── components/
│   ├── ui/                 # 10 componentes shadcn
│   ├── layout/             # Header, Footer, WhatsAppFab
│   ├── sections/           # 9 seções da landing page
│   └── cart/               # CartDrawer, CartItem
├── data/                   # Produtos, categorias, dados da loja
├── hooks/                  # useCart (Zustand)
├── lib/                    # utils, whatsapp, format
└── types/                  # TypeScript interfaces
```
