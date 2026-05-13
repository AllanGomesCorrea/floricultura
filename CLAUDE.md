# CLAUDE.md

Arquivo de referência para construção e manutenção da **Floricultura Botânica** — landing page moderna para venda de flores e presentes com pedidos via WhatsApp.

> **Projeto:** `floricultura` (nome técnico)
> **Marca/Site:** `Floricultura Botânica` (nome exibido no frontend)

---

## Visão Geral do Projeto

Landing page moderna e responsiva para uma floricultura, onde o cliente navega pelo catálogo de produtos (flores, buquês, arranjos, presentes) e realiza pedidos via WhatsApp. Não possui backend — os produtos são configurados estaticamente em arquivos TypeScript e o pedido é montado no frontend e enviado como mensagem formatada para o WhatsApp do dono da loja.

### Conceito

- **Vitrine digital**: o site exibe os produtos organizados por categorias
- **Carrinho simples**: o cliente seleciona produtos e quantidades
- **Checkout via WhatsApp**: ao finalizar, uma mensagem pré-formatada é gerada e enviada ao WhatsApp do lojista
- **Sem autenticação**: não há login, cadastro ou área do cliente
- **Sem banco de dados**: tudo é estático, configurável via arquivos `.ts`

### Stack Principal

| Camada | Tecnologia | Versão |
|--------|-----------|--------|
| Frontend | Next.js (App Router) | 16 |
| UI Components | shadcn/ui v4 (base-ui) | 4.x |
| Styling | Tailwind CSS | v4 |
| Ícones | Lucide React | latest |
| Fonts | Geist (sans), DM Serif Display (headings), Geist Mono (mono) |
| Estado (carrinho) | Zustand (com persist) | latest |
| Toast notifications | Sonner | latest |
| Linguagem | TypeScript 5 (strict mode) | 5 |

---

## Arquitetura

> **Diretório de trabalho principal:** `Floricultura/` — todo o código do projeto vive aqui.
> O `Design System 2/` fica na raiz (`QRmenu/`) como referência de tokens e componentes.

```
Floricultura/
├── CLAUDE.md                       # Este arquivo (guia de construção)
├── README.md                       # Documentação do projeto
├── package.json                    # Dependências e scripts
├── next.config.ts                  # Configuração Next.js
├── tsconfig.json                   # TypeScript config
├── components.json                 # Configuração shadcn/ui (base-nova style)
├── public/
│   ├── images/
│   │   └── products/
│   │       └── placeholder.svg     # Placeholder SVG para produtos
│   └── favicon.ico
└── src/
    ├── app/
    │   ├── globals.css             # Design tokens (copiado do Design System 2)
    │   ├── layout.tsx              # Root layout (fontes, metadata, Toaster)
    │   └── page.tsx                # Landing page (página única, client component)
    ├── components/
    │   ├── ui/                     # 10 componentes shadcn
    │   │   ├── badge.tsx
    │   │   ├── button.tsx
    │   │   ├── card.tsx
    │   │   ├── scroll-area.tsx
    │   │   ├── separator.tsx
    │   │   ├── sheet.tsx
    │   │   ├── skeleton.tsx
    │   │   ├── sonner.tsx
    │   │   ├── tabs.tsx
    │   │   └── tooltip.tsx
    │   ├── layout/
    │   │   ├── Header.tsx          # Header fixo com nav, logo e carrinho
    │   │   ├── Footer.tsx          # Footer com contato, redes, categorias
    │   │   └── WhatsAppFab.tsx     # Botão flutuante WhatsApp (verde, canto inferior direito)
    │   ├── sections/
    │   │   ├── Hero.tsx            # Banner principal com stats e CTAs
    │   │   ├── Categories.tsx      # Grid de categorias com ícones
    │   │   ├── FeaturedProducts.tsx # Produtos em destaque (featured=true)
    │   │   ├── AllProducts.tsx     # Catálogo completo com filtro por categoria
    │   │   ├── ProductCard.tsx     # Card de produto reutilizável
    │   │   ├── About.tsx           # Sobre a floricultura + features
    │   │   ├── Delivery.tsx        # Info de entrega, horário, pagamento
    │   │   ├── Testimonials.tsx    # Depoimentos de clientes com estrelas
    │   │   └── CtaBanner.tsx       # Banner CTA "arranjo personalizado"
    │   └── cart/
    │       ├── CartDrawer.tsx      # Sheet lateral com itens e botão WhatsApp
    │       └── CartItem.tsx        # Item individual no carrinho
    ├── data/
    │   ├── products.ts             # Catálogo de 16 produtos
    │   ├── categories.ts           # 6 categorias
    │   └── store-info.ts           # Dados da loja + 5 depoimentos
    ├── hooks/
    │   └── useCart.ts              # Store Zustand (add, remove, update, clear, persist)
    ├── lib/
    │   ├── utils.ts                # cn() utility
    │   ├── whatsapp.ts             # Gerador de mensagem e links WhatsApp
    │   └── format.ts               # formatCurrency(), formatPhone()
    └── types/
        └── index.ts                # Product, Category, CartItem, StoreInfo, Testimonial
```

---

## Tipos e Interfaces

```typescript
// types/index.ts
export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;         // Nome do ícone Lucide
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;        // Em centavos (ex: 12990 = R$ 129,90)
  originalPrice?: number;
  images: string[];
  categoryId: string;
  tags: string[];
  available: boolean;
  featured: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface StoreInfo {
  name: string;
  whatsappNumber: string;   // Com DDI (ex: "5511999999999")
  phone: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  workingHours: { weekdays: string; saturday: string; sunday: string };
  socialMedia: { instagram?: string; facebook?: string };
  deliveryAreas: string[];
  deliveryFee: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
}
```

---

## Dados Estáticos (Catálogo)

Todos os dados são definidos em `src/data/` em arquivos TypeScript. Para alterar o catálogo:

| Arquivo | O que editar |
|---------|-------------|
| `data/products.ts` | Adicionar/remover/editar produtos |
| `data/categories.ts` | Categorias disponíveis |
| `data/store-info.ts` | Dados da loja (nome, WhatsApp, endereço) + depoimentos |

### Regras de Preços

- Armazenados em **centavos** (int) para evitar problemas com float
- `12990` = R$ 129,90
- Formatados com `formatCurrency()` de `@/lib/format.ts`

### Regras de Produtos

- `featured: true` → aparece na seção "Destaques" (máx. 8)
- `available: false` → exibe badge "Esgotado" e botão desabilitado
- `originalPrice` preenchido → exibe preço riscado e badge de desconto
- `images[0]` é a imagem principal do card

---

## Carrinho (Zustand + persist)

```typescript
// hooks/useCart.ts
interface CartStore {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;    // Retorna em centavos
}
```

- Persiste no `localStorage` (key: `floricultura-cart`)
- `addItem` incrementa quantidade se produto já existir
- `updateQuantity(id, 0)` remove o item

---

## Integração WhatsApp

### Fluxo do Pedido

```
1. Cliente adiciona produtos ao carrinho
2. Abre o CartDrawer (Sheet lateral)
3. Clica em "Enviar Pedido via WhatsApp"
4. Mensagem pré-formatada é gerada (lib/whatsapp.ts)
5. Abre WhatsApp Web/App via link https://wa.me/{phone}?text={message}
6. Cliente envia a mensagem
7. Lojista recebe e responde pelo WhatsApp
```

### Formato da Mensagem

```
*Novo Pedido - Floricultura Botânica*

• 1x Buquê 12 Rosas Vermelhas — R$ 129,90
• 2x Orquídea Phalaenopsis Branca — R$ 379,80

*Total: R$ 509,70*

Olá! Gostaria de fazer este pedido. 😊
```

### Botão Flutuante

Botão verde fixo (canto inferior direito) que abre conversa direta com a loja para dúvidas.

---

## Landing Page — Seções (em ordem)

| # | Seção | Componente | Descrição |
|---|-------|-----------|-----------|
| 1 | Header | `Header.tsx` | Fixo, transparente → sólido ao scroll. Logo, nav, cart badge |
| 2 | Hero | `Hero.tsx` | Gradiente, título serif, CTAs, stats |
| 3 | Destaques | `FeaturedProducts.tsx` | Grid 4 colunas com produtos `featured=true` |
| 4 | Categorias | `Categories.tsx` | Grid 6 colunas com ícones, clique filtra catálogo |
| 5 | Catálogo | `AllProducts.tsx` | Filtro por pills, grid completo de produtos |
| 6 | Sobre | `About.tsx` | Texto institucional + 4 features com ícones |
| 7 | Entrega | `Delivery.tsx` | 4 cards: entrega, cobertura, horário, pagamento |
| 8 | Depoimentos | `Testimonials.tsx` | 3 cards com estrelas e citação |
| 9 | CTA | `CtaBanner.tsx` | "Arranjo personalizado?" + botão WhatsApp |
| 10 | Footer | `Footer.tsx` | 4 colunas: institucional, categorias, contato, entrega |

---

## Design System (Referência)

O Design System 2 está na pasta `Design System 2/` na raiz do workspace e serve como **referência somente leitura**.

### Tokens Principais

- **Primary**: Clay `#d97757` — terracotta/cerâmica
- **Background**: Warm ivory `#faf9f5` (light) / Charcoal `#141414` (dark)
- **Success**: Sage green `#788c5d` — complementa tema floral
- **Fonts**: Geist (sans), DM Serif Display (headings — `font-serif`), Geist Mono (mono)
- **Radius**: `0.5rem` base

### Regra Absoluta

- Tokens de design via CSS variables do `globals.css` — **NUNCA hardcode de cores**
- Usar `cn()` para classes condicionais
- shadcn v4 usa `@base-ui/react` — **NÃO existe prop `asChild`** em triggers/components

---

## Responsividade

| Breakpoint | Layout |
|-----------|--------|
| Mobile (<640px) | 1 coluna, menu Sheet, cards empilhados |
| Tablet (640-1024px) | 2 colunas, grid adaptado |
| Desktop (>1024px) | 3-4 colunas, layout completo |

---

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento com Turbopack |
| `npm run build` | Build de produção otimizado |
| `npm start` | Serve build de produção |
| `npm run lint` | Roda ESLint |

---

## Regras de Código

### Nomenclatura

- **Variáveis, funções, classes, arquivos**: em **inglês**
- **Textos exibidos no site**: em **português**
- **Commits**: inglês, imperativo ("add product catalog", "fix cart total")
- **Sem `any`**: usar `unknown` e type guards
- **Named exports** (exceto páginas Next.js)
- **Imports absolutos**: `@/components/...`, `@/lib/...`, `@/data/...`

### Convenções de Componentes

- Server Components por padrão; `"use client"` somente quando necessário
- Componentes UI: `@/components/ui/`
- Componentes de seção: `@/components/sections/`
- Componentes de layout: `@/components/layout/`
- shadcn v4 usa `@base-ui/react` — **NÃO usar `asChild`**

### Imagens

- Usar `next/image` com `sizes` adequados
- Organização: `/public/images/products/{categoria}/nome.jpg`
- Fallback: `placeholder.svg` genérico

---

## Como Adicionar Produtos

1. Editar `src/data/products.ts`
2. Adicionar um novo objeto ao array seguindo a interface `Product`
3. Colocar a imagem em `/public/images/products/`
4. Se necessário, adicionar nova categoria em `src/data/categories.ts`

## Como Alterar Dados da Loja

Editar `src/data/store-info.ts`:
- `whatsappNumber`: número com DDI (ex: `"5511999999999"`)
- `name`: nome exibido no site
- Endereço, horários, redes sociais, áreas de entrega

---

## Deploy

Projeto 100% estático (sem backend), ideal para:
- **Vercel** (recomendado, zero config)
- **Netlify** (com adapter)
- **GitHub Pages** (com `output: 'export'` no next.config)

---

## Checklist de Funcionalidades

### Implementado (MVP)

- [x] Projeto Next.js 16 configurado com Design System 2
- [x] Landing page com 10 seções (Hero → Footer)
- [x] Catálogo de 16 produtos com dados estáticos
- [x] 6 categorias com ícones
- [x] Filtro por categoria (pills)
- [x] Carrinho com Zustand (add, remove, update, persist localStorage)
- [x] Cart drawer (Sheet lateral) com resumo e botão WhatsApp
- [x] Integração WhatsApp (mensagem formatada + link wa.me)
- [x] Botão flutuante WhatsApp (dúvidas diretas)
- [x] Header responsivo com menu mobile (Sheet)
- [x] Footer completo (4 colunas)
- [x] SEO básico (meta tags, OpenGraph, lang pt-BR)
- [x] Dark mode suporte (via Design System tokens)
- [x] Toast "Produto adicionado" (Sonner)
- [x] Depoimentos de clientes com estrelas
- [x] CTA para orçamento personalizado
- [x] Badge de desconto em produtos com `originalPrice`
- [x] Badge "Esgotado" em produtos indisponíveis

### Fase 2 (Futuro)

- [ ] Imagens reais dos produtos (substituir placeholder.svg)
- [ ] Página individual de produto (`/produto/[slug]`)
- [ ] Busca de produtos
- [ ] Galeria de imagens (carousel)
- [ ] FAQ com Accordion
- [ ] Google Maps embed no footer
- [ ] PWA (manifest + service worker)
- [ ] Analytics (Google Analytics / Vercel Analytics)
- [ ] Animações de scroll (Framer Motion)

---

## Git Conventions

- Branch naming: `feature/description`, `fix/description`, `chore/description`
- Commit messages: inglês, imperativo, conciso
- Nunca commitar imagens pesadas (usar `.gitignore`)
- Rodar `npm run lint` antes de commitar
