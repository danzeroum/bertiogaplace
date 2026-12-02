# ADR-003 - Checkout híbrido (WhatsApp + site próprio) com Pix e split na origem

- Status: Aceito
- Data: 2026-12-02

## Contexto

82% dos donos de pequenos negócios brasileiros usam WhatsApp como principal canal de comunicação/venda. Consumidor paga quase universalmente por Pix. Mas pedido conversacional precisa virar estado estruturado (catálogo, mesa/endereço, taxa de entrega) e dinheiro precisa ser dividido entre plataforma, lojista e custos de entrega sem atrito contábil.

## Decisão

Pedidos fluem por **dois canais igualmente cidadãos**: (1) loja PWA própria e (2) fluxo conversacional no **WhatsApp oficial** com catálogo estruturado e deep links. Pagamentos sempre via PSP com API de pagamento (Pix/cartão) e **split automático**: plataforma recebe sua taxa retida na origem; lojista recebe líquido. Mensagens seguem categorias oficiais da Meta (serviço/utility/marketing) com controle de frequência.

## Consequências

- (+) Fricção próxima de zero para o cliente final (paga onde já paga; conversa onde já conversa).
- (+) Modelo financeiro auditável: nada passa "por fora"; conciliação deixa de ser planilha mensal.
- (-) Custos variáveis de mensageria (modelos de cobrança por mensagem entregue — ex.: Brasil ~R$ 0,32 marketing / ~R$ 0,035 utility por mensagem em valores recentes). Disparar pouco e com intenção: confirmação e rastreamento sim; marketing esporádico opt-in apenas.
- (-) Dependência das políticas da Meta (regras de template, categorias, opt-out) — adapter isola trocas futuras.
- (-) Educação do lojista: cardápio digital vira fonte da verdade; item fora de estoque gera problema reputacional. Mitigado pela revisão rápida pós-IA (ADR-004).

## Referências

- Meta Business Platform — documentação de preços e categorias da API oficial (developers.facebook.com).
- Banco Central do Brasil — Pix e Pix Automático como infraestrutura de pagamentos (bcb.gov.br).
- Gregor Hohpe — adapters e canais ponto-a-ponto em *Enterprise Integration Patterns*.
