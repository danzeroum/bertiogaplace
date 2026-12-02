# Backend — API Maré (NestJS + TypeScript)

Esqueleto arquitetural da plataforma. **Não é um produto finalizado**: cada arquivo foi escrito para explicar uma decisão, com referências diretas aos livros/padrões e às decisões registradas nos ADRs.

## Mapa dos módulos

| Pasta | Papel | Padrão/referência |
|---|---|---|
| `src/common/multi-tenant.ts` | Isolamento por RLS (Row-Level Security) | ADR-001, Martin Fowler multi-tenancy |
| `src/modules/orders/` | Máquina de estados, idempotência, snapshots | Chris Richardson sagas; Hohpe EIP |
| `src/modules/payments/` | Adapter PSP + split server-side | Adapter pattern; regras contábeis |
| `src/modules/whatsapp/` | Canal abstrato + Meta Cloud API | Adapter + frequência/custo controlados |
| `src/modules/onboarding/` | Foto → IA → revisão humana | DDD (Vernon); usabilidade (Norman) |
| `prisma/schema.prisma` | Modelo de dados canônico | Data model doc + índices comentados |

## Como rodar localmente (modo esqueleto)

```bash
cp .env.example .env          # preencher segredos (nunca commitar)
npm install
npx prisma generate           # gerar cliente a partir do schema
npm run dev                   # API em http://localhost:3000
```

Com Docker na raiz do repositório:

```bash
cd .. && docker compose up --build api   # sobe Postgres+Redis+API juntos
```

## Convenções deste esqueleto

1. **Preços são inteiros em centavos** (`priceCents`). Formatação só no front.
2. **Validação estrita na borda**: todo input passa por schema (`class-validator`); respostas nunca expõem campos internos desnecessários.
3. **Todo endpoint mutante aceita idempotency-key**. Todo webhook verifica assinatura antes de tocar estado.
4. **Dependência invertida nas integrações**: domínio define interface (`PaymentProvider`, `MessagingChannel`); adapters ficam isolados e mockáveis.
5. **Eventos internos primeiro** (fila BullMQ): side-effects desacoplados evitam o pecado clássico “pedido mudou de status, mensagem não saiu” (*outbox pattern*).

## Testes sugeridos para evoluir este esqueleto

- Unitários das regras puras: cálculo de totais/split (valores esperados conhecidos).
- Integração: transições válidas/inválidas de `OrderStatus`; RLS retornando zero linha entre tenants (prova real de isolamento).
- Contrato: simulação de webhooks duplicados do PSP/Meta (idempotência observável).
- Propriedade: nenhuma operação financeira sem entrada correspondente no ledger.

## Referências estruturantes

- Robert C. Martin — *Clean Architecture* (regra da dependência usada acima).
- Eric Evans / Vaughn Vernon — DDD aplicado à separação por contexto delimitado.
- Gregor Hohpe — *Enterprise Integration Patterns* (adapters, canais, mensagens idempotentes).
- Chris Richardson — *Microservices Patterns* (saga, idempotência, outbox).
- Sam Newman — racional monolito modular → extração gradual (ver ADR-005).
