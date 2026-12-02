# Modelo de dados

> Fonte canônica do schema: [`backend/prisma/schema.prisma`](../../backend/prisma/schema.prisma). Este documento mostra o diagrama conceitual e as decisões de modelagem.

## Diagrama conceitual

```mermaid
erDiagram
  TENANT ||--o{ ESTABLISHMENT : possui
  TENANT ||--o{ USER : tem
  ESTABLISHMENT ||--o{ MENU_ITEM : oferece
  ESTABLISHMENT ||--o{ AVAILABILITY : opera_em
  ESTABLISHMENT ||--o{ MEDIA_ASSET : exibe
  ESTABLISHMENT ||--o{ DELIVERY_ZONE : serve

  USER ||--o{ ORDER : cria
  ORDER ||--o{ ORDER_ITEM : contem
  MENU_ITEM ||--o{ ORDER_ITEM : referencia
  ORDER ||--|| PAYMENT : paga
  ORDER ||--o{ DELIVERY : entrega
  ORDER ||--o{ LEDGER_ENTRY : movimenta

  TENANT {
    uuid id PK
    string slug UK "bertioga-centrinho"
    string nome
    jsonb config "temas, taxas, zonas"
  }
  ESTABLISHMENT {
    uuid id PK
    uuid tenant_id FK
    string nome
    string categoria "restaurante, pousada, quiosque"
    decimal lat_lng "geolocalizacao"
    string bairro
    boolean ativo
  }
  MENU_ITEM {
    uuid id PK
    uuid tenant_id FK
    uuid establishment_id FK
    string nome
    int price_cents "sempre em centavos"
    string moeda "BRL"
    jsonb meta "alergenicos, tags"
  }
  ORDER {
    uuid id PK
    uuid tenant_id FK
    string idempotency_key UK
    enum status "draft pending_payment paid preparing dispatched delivered completed cancelled refunded"
    int subtotal_cents
    int frete_cents
    int total_cents
    timestamp created_at
  }
  PAYMENT {
    uuid id PK
    uuid order_id FK
    string provider "pix-cartao"
    string provider_charge_id
    enum status "pending confirmed failed refunded"
    int fee_psp_cents
    int platform_share_cents
    int merchant_share_cents
  }
  DELIVERY {
    uuid id PK
    uuid order_id FK
    string zona "praia-centrinho"
    string courier_id
    enum status "scheduled picked dispatched delivered"
  }
  LEDGER_ENTRY {
    uuid id PK
    uuid tenant_id FK
    uuid order_id FK
    enum direction "credit debit"
    string account "plataforma, lojista, psp"
    int amount_cents
  }
```

## Decisões de modelagem

### Dinheiro é inteiro, nunca float

Todos os valores monetários são armazenados em **centavos** (`*_cents`, tipo `Int`) com coluna `moeda` padrão `BRL`. Formatação acontece só na borda (front-end/painéis). Elimina uma classe inteira de bugs de arredondamento contábil.

### Multi-tenancy com Row-Level Security

Toda tabela tenant-scoped tem `tenant_id` e políticas RLS no Postgres:

```sql
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY orders_tenant_isolation ON orders
  USING (tenant_id = current_setting('app.current_tenant')::uuid);
```

O aplicativo define `app.current_tenant` em cada sessão/transação. Mesmo com bug de código, o banco devolve zero linha de outro tenant. Reforço: testes automatizados obrigatórios que cruzam tenants (deve vazar zero registro).

### Chaves públicas opacas

IDs expostos para fora (URLs, recibos, QR codes) usam **código curto público** (ex.: `ORD-7K3F9Q`) enquanto chaves internas são UUID — evita enumeração e permite troca de estratégia de ID sem quebrar clientes.

### Máquina de estados do pedido

`status` segue fluxo definido (ver [order-flow.md](flows/order-flow.md)) e **nunca regride**. Transições válidas são validadas no domínio e testadas caso a caso; cancelamento e estorno geram novos eventos, não sobrescrevem histórico.

### Soft delete vs. hard delete

Nada de exclusão física de pedidos/pagamentos: histórico é lei. Itens de catálogo saem de circulação via `ativo=false`, preservando referências históricas dos pedidos (nome/preço gravados como snapshot em `ORDER_ITEM` — outro princípio contábil: preço do momento congelado, não referência mutável).

### Snapshot do item do pedido

`ORDER_ITEM` grava `nome`, `unit_price_cents` e `quantity` no momento do pedido. O cardápio pode mudar depois sem distorcer pedidos antigos nem recibos.

## Índices essenciais

- `(tenant_id, slug)` em `establishment` (busca pública por vitrine);
- `(tenant_id, bairro, ativo)` para listas por zona;
- `(tenant_id, status, created_at)` em `order` para painéis operacionais;
- GIN em `meta jsonb` para filtros flexíveis (tags, alergênicos).

## Geolocalização

Armazenamos `lat/lng` como decimal com SRID 4326 (WGS84). Para consultas de vizinhança (mapa, raio de entrega), índice GiST com `ST_DWithin` — preparado para a malha de bairros de Bertioga via setores censitários IBGE (evita depender de nomes de bairro informais digitados por lojistas).
