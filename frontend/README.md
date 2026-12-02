# Front-end — Loja PWA + Painel Operador (Next.js)

Esqueleto da camada de experiência. Decisões estruturais registradas em [`docs/architecture/decisions/`](../docs/architecture/decisions/) — este arquivo explica como o código traduz cada decisão.

## Estrutura de pastas

```text
frontend/
├── public/
│   ├── sw.js                 # service worker (estrategia shell essencial)
│   └── site.webmanifest      # manifest PWA
└── src/
    ├── app/                  # rotas App Router (server components na borda)
    │   └── [tenantSlug]/     # loja publica resolvida por cidade/bairro no dominio
    ├── components/           # interatividade ("use client"): mapa, carrinho, checkout
    └── lib/                  # cliente de API, formatadores (dinheiro centavos→BRL)
```

## Como as decisões viraram código

| Decisão | Onde ver no código |
|---|---|
| ADR-001 Multi-tenant único | Header `X-Tenant` resolvido por subdomínio/path e enviado pelo `api-client.ts` (nunca inferido do body) |
| ADR-002 PWA offline-first | `public/sw.js`, `RegisterSw`, fila de comandos comentada no `api-client.ts`; fontes 100% do sistema (`tailwind.config.js`) |
| ADR-003 Checkout híbrido WhatsApp+Pix | Componente de checkout deve oferecer QR Pix + link `wa.me` fallback (helper já existente no back-end) |
| ADR-004 Onboarding assistido | Fluxo "revisão humana obrigatória" refletido em `MediaAsset.reviewedByHuman` no schema |
| ADR-005 Deploy pragmático | Imagens multi-stage enxutas neste diretório; CI reprova builds pesados demais |

## Checklist de performance (PWA em cidade litorânea)

- **LCP < 2,5s** em 3G simulado: fonte do sistema, herói sem peso, mapas montados só após hidratação (`dynamic(ssr:false)`).
- **Zero dependência de rede para render básico**: nenhuma CDN de fonte/serviço remoto no primeiro paint.
- **Imagens responsivas** com `next/image` e placeholders blur (gerador em produção).
- **Ícones do PWA**: colocar `icon-192.png` e `icon-512.png` em `public/icons/`; adicionar `<link rel="apple-touch-icon">` no `layout.tsx` antes de habilitar instalação nas lojas.

## Acessibilidade mínima aceitável

- Rótulos explícitos em botões/mapas (`aria-label` presentes no `store-map`).
- Ordem de foco lógica no fluxo de pedido (carrinho → endereço → pagamento).
- Contraste AA mínimo entre texto e fundo costeiro; teste real com usuários locais idosos (muitos lojistas têm esse perfil!).

## Testes sugeridos para evoluir

1. **Playwright + throttling de rede** (slow 3G + offline): pedir um item offline, reabrir o link, conferir se sincroniza ao voltar a rede.
2. **Vitest/jest dos componentes críticos** (carrinho/calcular frete) usando valores em centavos inteiros.
3. **Auditoria Lighthouse semanal** no CI com metas de performance/acessibilidade documentadas acima.

## Referências úteis

- MDN/Web.dev — guias oficiais de PWAs e padrões web usados neste esqueleto.
- Documentação oficial Leaflet para o mapa interativo (nossa escolha evita wrapper React desnecessário nesta fase).
- Design tokens adaptados à marca costeira da Riviera no Tailwind.
