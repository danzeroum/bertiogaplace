# Visão geral da arquitetura

> Este documento explica **o que cada bloco faz e por quê**. Se você procura o detalhamento das decisões, veja os [ADRs](decisions/) e as [referências das pessoas-chave](../references/people-and-resources.md).

## Princípios que guiam tudo

1. **Fronteiras primeiro.** Cada módulo (catálogo, pedidos, pagamentos, entregas, mensageria, IA) tem seu próprio contexto delimitado com interfaces explícitas — inspirado em *Domain-Driven Design* (Eric Evans) e na regra de dependência da *Clean Architecture* (Robert C. Martin): o domínio não importa bibliotecas externas; adapters importam o domínio.
2. **Modular monólito, hoje; extração sob demanda, amanhã.** Sam Newman e Chris Richardson defendem começar monolítico e dividir somente quando houver evidência (fitness functions, conceito de Mark Richards/Ford et al.). Um único deploy simplifica operação em cidade pequena.
3. **Idempotência sempre.** Todo endpoint que muda estado aceita chave de idempotência; todo webhook é tratado como potencialmente duplicado (*at-least-once*). Referência: *Enterprise Integration Patterns* (Gregor Hohpe) e padrões de saga orquestrada (Richardson).
4. **Dinheiro com auditabilidade.** Nenhum valor é calculado no cliente: recálculo server-side, lançamentos em razão financeira (`ledger entries`) e split executado pelo PSP na origem.
5. **Offline é requisito, não luxo.** Cidade litorânea tem conectividade ruim em pico de temporada. O PWA sincroniza fila local quando cai a rede (ADR-002).

## Mapa visual de alto nível

```mermaid
flowchart TB
  subgraph front["Camada de experiencia"]
    WEB["Loja PWA<br/>Next.js + Workbox"]
    OPUI["Painel Operador<br/>Next.js admin"]
    WABOT["WhatsApp oficial<br/>templates e botao Clique-para-Conversar"]
  end

  subgraph api["API NestJS - modulo unico, contextos separados"]
    M1["Catalogo e Temporalidade"]
    M2["Pedidos (orquestracao de saga)"]
    M3["Pagamentos (Pix + split)"]
    M4["Mensageria (canal abstrato + Meta Cloud)"]
    M5["Entregas (zonas e roteirizacao)"]
    M6["Onboarding IA (visao computacional)"]
    M7["Relatorios e Exportacao"]
  end

  subgraph platform["Plataforma compartilhada"]
    EV["Eventos internos + filas BullMQ"]
    CACHE["Redis (cache + sessoes)"]
    DB[("PostgreSQL tenant-scoped + RLS")]
    OSS["Storage de midia (fotos, videos)"]
  end

  subgraph ext["Integracoes externas (adapters)"]
    PSPX["PSP/BaaS Pix"]
    META["Meta Cloud API (WhatsApp)"]
    VLLM["Provedor de visao LLM"]
    OFIN["Open Finance (fase 3)"]
  end

  WEB --> M1 & M2 & M5
  OPUI --> M5 & M7
  WABOT <--> M4
  M2 --> M3
  M4 --> M2
  M1 --> M6
  M3 -- evento --> EV
  M5 -- evento --> EV
  M6 --> VLLM
  M3 --> PSPX
  M4 --> META
  M7 --> OFIN
  api --> DB & CACHE & OSS
```

## Componentes

| Componente | Responsabilidade | Stack sugerida | Decisão registrada |
|---|---|---|---|
| Loja PWA | Vitrine por bairro, mapa, carrinho, checkout, pedidos | Next.js (App Router), Tailwind, Leaflet, Workbox/SW nativo | ADR-002 |
| Painel Operador | Onboarding de lojas, pedidos, agenda de temporada, repasses | Mesmo app (rota `/op`), RBAC por função | ADR-001 |
| API Maré | Regra de negócio, persistência, orquestração de fluxos | NestJS 10+, TypeScript estrito, Prisma, Postgres 16 | ADR-001 |
| Filas/eventos | Side-effects assíncronos (notificação, mídia, conciliação) | Redis + BullMQ; event bus process interno | ADR-005 |
| Pagamentos | Charge Pix/cartão, split, refunds, conciliação | Adapter sobre PSP/BaaS (QI Tech, Celcoin, Efi etc.) | ADR-003 |
| Mensageria | Confirmações, ofertas, rastreamento no WhatsApp | Adapter Meta Cloud API + fallback `wa.me` | ADR-003 |
| IA de onboarding | Foto do cardápio/vitrine → catálogo estruturado | Provedor multimodal com validação de esquema + revisão humana | ADR-004 |

## Fluxos críticos

- **Pedido ponta a ponta** (cliente → pagamento → entrega → repasse): descrito em [flows/order-flow.md](flows/order-flow.md), com máquina de estados e tratamento de falhas.
- **Onboarding assistido**: foto → extração por IA → validação de esquema → rascunho publicado após revisão rápida do lojista. Custo controlado por lote e cache de embeddings do cardápio.
- **Repartição financeira (split)**: valores recalculados no servidor, taxa da plataforma e tarifa PSP retidas na origem pelo adapter; lojista recebe líquido na conta cadastrada. Toda movimentação gera lançamento contábil imutável.

## Regras de fronteira (dependências)

1. Módulo de domínio **não** importa biblioteca externa de integração (Stripe, Meta SDK, etc.) — apenas suas próprias interfaces.
2. Adapters vivem em `modules/*/infra/*` e implementam contratos definidos pelo domínio.
3. Comunicação entre módulos do núcleo passa por eventos internos ou chamadas diretas de serviço **somente quando documentadas**; proibido ciclo.
4. Webhooks externos entram por endpoints dedicados que verificam assinatura/HMAC, normalizam o payload e publicam evento interno — o resto do sistema nunca vê o formato bruto do provedor.

## Resiliência

- Retries exponenciais com jitter para todas as chamadas externas.
- *Outbox pattern*: efeitos side-channel (webhook de repasse, mensagem ao cliente) ficam registrados na mesma transação do estado e são despachados por worker — evita o clássico "estado mudou, mensagem não saiu".
- Fallback degrado: se PSP estiver fora do ar, pedido fica em `PENDING_PAYMENT` com re-tentativa programada; WhatsApp responde com botão de site quando template indisponível.

## Observabilidade

- **Traces/métricas/logs** via OpenTelemetry → exporters compatíveis com Grafana/Prometheus ou observador gerenciado.
- **Sentry** para exceções com contexto de tenant e correlação por request-id.
- Alertas mínimos: taxa de falha de pagamento > limiar, fila de entrega atrasada, webhook de PSP parado (novo evento sem sair da fila).

## Evolução planejada

Quando um módulo ganha complexidade própria (ex.: entregas com otimização de rotas reais), ele pode ser extraído para serviço separado seguindo os critérios de fitness function de Ford et al. e o playbook de decomposição gradual de Newman. Até lá, o monólito modular continua sendo a escolha mais barata e mais rápida — como foi para o varejo chinês antes da era dos apps gigantes.
