# Fluxo de pedido ponta a ponta

> Do clique (ou mensagem) até o repasse ao lojista. Este é o fluxo que sustenta toda a economia da plataforma.

## Sequência principal

```mermaid
sequenceDiagram
  autonumber
  actor C as Cliente (PWA/WhatsApp)
  participant API as API Maré
  participant PSP as PSP Pix
  participant WK as Worker (filas)
  participant DL as Entrega
  participant MT as WhatsApp/Meta

  C->>API: POST /orders (idempotency-key)
  API->>API: Recalcula totais server-side
  API->>PSP: Criar cobrança Pix (QR dinâmico)
  PSP-->>API: charge_id + QR code
  API-->>C: Pedido criado (status PENDING_PAYMENT)
  C->>PSP: Paga via app do banco
  PSP-->>WK: Webhook confirmação (HMAC verificado)
  WK->>API: Evento PaymentConfirmed
  API->>API: Transition Order -> PAID + LedgerEntry (split)
  API->>MT: Template utilidade "pedido confirmado"
  API->>DL: Encomenda entrega (zona + janela)
  DL-->>WK: Evento Dispatched (motoboy aceitou)
  WK->>MT: Template "seu pedido saiu" (link rastreio)
  DL-->>API: Entregue
  API->>API: Order -> COMPLETED + agendamento repasse
  WK->>PSP: (lote diário) split transfer saldo ao lojista
```

## Máquina de estados do pedido

```mermaid
stateDiagram-v2
  [*] --> DRAFT
  DRAFT --> PENDING_PAYMENT : checkout iniciado
  PENDING_PAYMENT --> PAID : pagamento confirmado
  PENDING_PAYMENT --> EXPIRED : timeout (retenta automático)
  PAID --> PREPARING : cozinha/acota aceite
  PREPARING --> DISPATCHED : entregador coletou
  DISPATCHED --> DELIVERED : confirmado na porta
  DELIVERED --> COMPLETED : avaliação/fechamento
  PAID --> REFUND_PENDING : cancelamento
  REFUND_PENDING --> REFUNDED : estorno concluído
  COMPLETED --> [*]
  REFUNDED --> [*]
  EXPIRED --> [*]
```

## Onde as coisas dão errado e como tratamos

| Falha | Tratamento |
|---|---|
| Cliente abandona antes de pagar | Pedido fica em `EXPIRED` após N minutos; tentativa automática de retomada via WhatsApp utility (1x por pedido) |
| Webhook chega duplicado | Idempotência por `provider_charge_id`: segunda confirmação não gera novo efeito |
| PSP instável no checkout | Status `PENDING_PAYMENT` com re-tentativa programada de consulta ativa (polling backoff) além do webhook |
| Motoboy não aparece | Escalonamento: nova atribuição automática após X min + alerta manual no painel |
| Estorno parcial/nota fiscal inconsistente | Reflexo financeiro isolado no ledger; auditoria registra quem alterou o quê (audit log imutável) |

## Por que esse desenho é assim

- **Orquestração explícita de estados** em vez de "cada serviço decide sozinho": em times pequenos, transparência vale mais que desacoplamento absoluto (leitura crítica recomendada: Chris Richardson sobre sagas e o trade-off de orquestração vs. coreografia).
- **Separação entre pagamento e entrega:** o pedido avança por confirmação financeira e logística de forma independente; a UI reflete ambos por eventos. Referência clássica de integração: *Enterprise Integration Patterns* (Hohpe) — message channel, point-to-point channel e event channel aplicados aos lados financeiros/logísticos.
- **Ledger na mesma transação do estado:** garante que nenhum movimento de dinheiro exista sem contrapartida contábil. É o mesmo princípio de dupla escrita usado há décadas em sistemas financeiros — e a razão pela qual o modelo chinês escalou tanto quanto escalou: confiança operacional.
