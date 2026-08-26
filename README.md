# Império Barber Club — Landing Page

Landing page de vitrine para portfólio, construída com **React + TypeScript + Vite + Tailwind CSS v4 + Framer Motion**.

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Editando o conteúdo

Todo o conteúdo textual (nome da marca, WhatsApp, serviços, preços, galeria, equipe, depoimentos, endereço e horários) fica centralizado em:

```
src/data/content.ts
```

Basta editar os valores desse arquivo — nenhum componente precisa ser tocado.

Pontos importantes para configurar antes de publicar:

- `brand.whatsapp`: número no formato `55DDDNÚMERO` (sem espaços/símbolos).
- `brand.instagram` / `brand.email`: links reais das redes/contato.
- `contact.mapEmbedUrl`: troque pelo endereço real (basta gerar um link `https://www.google.com/maps?q=SEU+ENDEREÇO&output=embed`).
- Imagens: atualmente usam fotos de placeholder do Unsplash — troque pelas fotos reais da barbearia (`src/data/content.ts`, campos `src`/`photo`).

## Build de produção

```bash
npm run build
```

Gera os arquivos estáticos em `dist/`, prontos para deploy em Vercel, Netlify, Cloudflare Pages, etc.

## Stack

- **Vite** — build e dev server
- **React 19 + TypeScript**
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **Framer Motion** — animações de entrada e transições
- **lucide-react** — ícones
