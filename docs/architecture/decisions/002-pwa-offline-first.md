# ADR-002 - Frontend PWA offline-first em vez de app nativo

- Status: Aceito
- Data: 2026-12-02

## Contexto

Na temporada, praias e condomínios têm Wi-Fi congestionado e sinal móvel instável. Usuário turista não instala app de cidade pequena; ele acessa por link/QR code. Time inicial não tem capacidade de manter dois códigos nativos (iOS/Android). Já existe protótipo web navegável validado nas visitas aos lojistas.

## Decisão

Front-end único em **Next.js com manifest PWA e service worker** (offline-first): página pública, carrinho e pedidos funcionam sem conectividade; fila local sincroniza automaticamente quando a volta. App nativo somente se/quando houver requisito comprovado (ex.: notificações push agressivas para entregadores).

## Consequências

- (+) Atualização instantânea (sem lojas de apps); ciclo semanal de produto viável.
- (+) Alcance imediato via QR code físico nos estabelecimentos — barato e rastreável.
- (+) Um código só reduz custo de manutenção drástico para time enxuto.
- (-) Push notifications limitadas em iOS/PWA; mitigado com WhatsApp (onde o cliente já está).
- (-) Recursos avançados (background location de entregador) exigem app dedicado mais tarde — previsto como evolução separada, não bloqueante.
- (-) Dependemos de padrões abertos maduros (Service Worker/Web Share/Web Vitals) — monitorar compatibilidade em dispositivo Android antigo ainda usado por parte do público.

## Referências

- Google/MDN — documentação oficial de PWAs e padrões web (web.dev).
- Martin Fowler — "Mobile Apps Have Long Lives, So Choose Wisely" (racional de escolher plataforma com menor fricção).
- Robert C. Martin — princípio da responsabilidade single e economia de mudança em sistemas pequenos.
