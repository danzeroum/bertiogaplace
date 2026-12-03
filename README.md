<p align="center">
  <img src="docs/assets/mare-logo.svg" alt="Projeto Maré" width="120" />
</p>

# Projeto Maré 🌊

**Infraestrutura digital do comércio local da Riviera.**
Um esqueleto arquitetural completo (documentação + código + demo) para adaptar ao litoral paulista o modelo que transformou o pequeno comércio chinês: **clusters locais conectados a uma plataforma compartilhada**, com pagamento digital barato, logística coletiva e crédito ancorado no histórico de vendas.

> ⚠️ **Natureza do repositório:** este é um *esqueleto educacional de arquitetura* — cada decisão está documentada, referenciada e ilustrada, e o código marca explicitamente onde entram as integrações reais (`TODO`/`FIXME`). Ele foi feito para ser estendido por um time pequeno, não para rodar em produção sem hardening (veja [Escopo e avisos](#escopo-e-avisos)).

> 🗺️ **Comece pelo [guia visual (`index.html`)](index.html)** — todos os documentos, simuladores e o checklist dos próximos 90 dias em uma página.
>
> 📞 **Entregas:** [`entregas-caderno.html`](entregas-caderno.html) — roteiro para ligar, visitar e testar parceiros de entrega.
>
> 🧭 **Também:** [`painel/`](painel/index.html) — Painel de Canais (gestão simples para lojistas + quadro do operador) · [`docs/analise-consistencia.md`](docs/analise-consistencia.md) — análise de coerência da pesquisa · [`docs/pesquisa/`](docs/pesquisa/) — PDFs e planilha de taxas.

---

## Por que isso existe

Bertioga tem **64.188 habitantes** e mais de **11.800 empresas ativas** das quais **~6.500 são MEIs** (dados extraídos do Censo 2022/IBGE e da base pública de CNPJ). A economia é sazonal: dois picos por ano (temporada de verão e feriados) e uma enorme ociosidade fora deles. O comerciante local já vende por WhatsApp, mas cada um faz isso sozinho — sem vitrine comum, sem logística compartilhada, sem prova social cruzada, sem acesso a crédito baseado em venda.

A China enfrentou exatamente esse problema em escala rural e resolveu com um desenho que virou referência global (World Bank, 2019). O Projeto Maré traduz esse desenho para a realidade de cidade pequena brasileira com três vantagens que a China não tinha:

1. **Pix** como infraestrutura de pagamento universal e barata;
2. **WhatsApp** como canal de venda já adotado (82% dos pequenos negócios brasileiros);
3. **Open Finance** como trilha de consentimento para crédito transacional.

### Os números que inspiram a tese

| Camada | China (referência real) | Brasil / Bertioga (onde estamos) |
|---|---|---|
| Clusterização local | **7.780 “aldeias Taobao”** cobrindo 28 províncias (lista oficial 2022) | Vitrine única por bairro/praias (Centrinho, Enseada, Boracéia, Guaratuba, Riviera) |
| Coordenação pública | **1.489 condados** com centro público de serviços de e-commerce (Ministério do Comércio) | Prefeitura + Associação Comercial + Sebrae + operador privado |
| Logística | **337,8 mil estações logísticas** em povoados (programa “expresso ao povoado”) | Rede contratada de entregadores + pontos de coleta parceiros |
| Pagamento | QR code onipresente desde ~2014 | **Pix: 63,8 bilhões de transações em 2024** (+52% a/a) |
| Tráfego/venda | **Live commerce**: 597 mi de usuários (~jun/2024) | WhatsApp como canal principal de venda (**82%** dos pequenos negócios) |
| Crédito transacional | **MYbank**: 68,5 milhões de microempreendedores atendidos | Open Finance: centenas de milhões de consentimentos ativos (fase 3) |

Fontes detalhadas no documento [Adaptação do modelo chinês](docs/business/china-model-adaptation.md) e na seção [Fontes](#fontes).

---

## Arquitetura em 30 segundos

![Arquitetura geral do Projeto Maré](docs/assets/arch-overview.svg)

![Tradução estrutural — do cluster chinês à vitrine da Riviera](docs/assets/china-brasil-map.svg)

```mermaid
flowchart TB
  subgraph canais["Canais"]
    PW["PWA Loja (turista e morador)"]
    WA["WhatsApp oficial (pedido conversacional)"]
    OP["Painel Operador (lojista e associação)"]
  end
  subgraph core["Núcleo - API NestJS modular"]
    CAT["Catalogo e Temporalidade"]
    ORD["Pedidos (saga e idempotencia)"]
    PAY["Pagamentos (Pix + split)"]
    MSG["Mensageria (templates WhatsApp)"]
    DEL["Entrega e Zonas"]
    AI["Onboarding IA (visao computacional)"]
  end
  subgraph dados["Dados e Integracoes"]
    PG[("PostgreSQL multi-tenant + RLS")]
    RD[("Redis + filas BullMQ")]
    PSP["PSP / Baas Pix"]
    META["Meta Cloud API"]
    LLM["Visao LLM (cardapios)"]
  end
  PW --> CAT
  PW --> ORD
  WA --> MSG
  MSG --> ORD
  OP --> DEL
  ORD --> PAY
  PAY --> PSP
  ORD --> DEL
  CAT --> AI
  AI --> PG
  ORD --> PG
  MSG --> META
  DEL --> RD
  AI --> LLM
```

Em linguagem direta: **uma plataforma multi-tenant** (cada cidade/bairro é um "tenant" isolado por Row-Level Security) com um front-end **PWA offline-first** para o consumidor, um **motor de pedidos com pagamentos via Pix e split automático**, **mensageria via WhatsApp oficial**, **orquestração de entrega local** e uma **camada de mídia/IA** que transforma foto de cardápio em catálogo estruturado. O dinheiro nunca toca a conta da plataforma sem passar pelo split do PSP: lojista recebe líquido, plataforma recebe sua taxa na origem.

O padrão segue boas práticas consolidadas: **Clean Architecture** (Robert C. Martin), **DDD leve por contexto delimitado** (Eric Evans / Vaughn Vernon), **modular monolith → split gradual** (Sam Newman, Chris Richardson), **integrações por adapters** (Gregor Hohpe, *Enterprise Integration Patterns*) e **decisões registradas em ADRs** (Michael Nygard). Veja [Referências e pessoas-chave](docs/references/people-and-resources.md).

---

## Mapa do repositório

```
projeto-mare/
├── docs/                          ← documentação educativa (comece por aqui)
│   ├── architecture/
│   │   ├── overview.md            ← visão de alto nível + diagrama C4 simplificado
│   │   ├── data-model.md          ← modelo de dados (diagrama ER + decisões de schema)
│   │   ├── flows/order-flow.md    ← fluxo de pedido ponta a ponta (sequence + state machine)
│   │   └── decisions/             ← ADRs: as 5 decisões estruturais do projeto
│   ├── business/
│   │   ├── china-model-adaptation.md ← o modelo chinês adaptado (com fontes e números)
│   │   └── pilot-bertioga.md      ← plano do piloto bairro-a-bairro + KPIs
│   ├── references/
│   │   └── people-and-resources.md ← quem são as autoridades e onde aprender
│   └── assets/                    ← SVGs visuais (diagramas e logo)
├── backend/                       ← API NestJS + Prisma (multi-tenant, Pix, WhatsApp, IA)
├── frontend/                      ← PWA Next.js (vitrine, mapa, checkout, painel)
├── infra/                         ← Docker Compose, Dockerfiles, Caddy
├── scripts/                       ← seed de dados fictícios de Bertioga + setup
├── .github/workflows/ci.yml       ← pipeline CI (lint, testes, build)
└── demo/
    └── index.html                 ← protótipo navegável único-arquivo (funciona offline)
```

---

## Quickstart

```bash
# 1. Clone
git clone https://github.com/<seu-usuario>/projeto-mare.git && cd projeto-mare

# 2. Suba tudo em ambiente local (Postgres + Redis + API + Web)
cp .env.example .env           # preencha os placeholders
docker compose up --build

# 3. Popule com dados fictícios de Bertioga (demonstração)
docker compose exec api node dist/db/seed.js   # ou scripts/seed-bertioga.sql direto no Postgres

# 4. Abra
open http://localhost:3000     # loja (PWA)
open http://localhost:3000/op  # painel do operador
```

> A versão atual sobe como esqueleto funcional: os fluxos principais estão implementados até a camada de interface/integração stub (mock do PSP e do provedor de IA). As chamadas reais precisam de credenciais de PSP/BaaS e da Meta — veja os `TODO` apontando para cada adapter.

---

## Decisões estruturais (ADRs)

| # | Decisão | Por quê | Referência |
|---|---|---|---|
| ADR-001 | Plataforma única multi-tenant vs. instância por cidade | Escalar de Bertioga para a região sem multiplicar manutenção | [ADR](docs/architecture/decisions/001-multi-tenant.md) |
| ADR-002 | Frontend PWA offline-first em vez de app nativo | Conectividade instável na praia/temporada; ciclo semanal de atualização | [ADR](docs/architecture/decisions/002-pwa-offline-first.md) |
| ADR-003 | Checkout híbrido: WhatsApp + site próprio, Pix com split | Clientes já estão no WhatsApp; dinheiro precisa dividir na origem | [ADR](docs/architecture/decisions/003-checkout-whatsapp-pix.md) |
| ADR-004 | Onboarding assistido por IA com curadoria humana | Cardápio fotografado vira catálogo em minutos; revisão evita erro sobre preço | [ADR](docs/architecture/decisions/004-onboarding-ia.md) |
| ADR-005 | Deploy pragmático: container único em VPS + Caddy | Custo baixo no início; migração para nuvem gerenciada quando houver volume | [ADR](docs/architecture/decisions/005-deploy-pragmatico.md) |

---

## Demo interativo

Abra **`demo/index.html`** diretamente no navegador (não precisa de servidor nem internet). É o mesmo protótipo usado nas visitas aos lojistas: vitrine por bairro, mapa clicável, simulação de pedido via WhatsApp, split do pagamento, governança à moda chinesa (regras travadas por código) e painel do operador com exportação CSV.

---

## Roadmap

- [x] **Fase 0** — Protótipo navegável + prospecção (feito)
- [ ] **Fase 1** — Piloto em 1 bairro âncora (15–30 lojas): catálogo, pedido via WhatsApp, Pix com split, entrega local
- [ ] **Fase 2** — Cidade inteira + agenda de temporada + NFS-e integrada + painéis
- [ ] **Fase 3** — Dados e crédito: antecipação de recebíveis via Open Finance
- [ ] **Fase 4** — Expansão regional (Riviera/Baixada Santista) — playbook replicável

Detalhes em [piloto de Bertioga](docs/business/pilot-bertioga.md).

---

## Escopo e avisos

- **Não é software pronto para produção:** faltam hardening de segurança completo, testes de carga, contratos de SLA com fornecedores e política de privacidade formal. Use como blueprint e evolua com acompanhamento técnico.
- **Dados de exemplo:** todos os estabelecimentos, pedidos e métricas demonstrativos são fictícios; os números públicos citados têm fontes linkadas.
- **Crédito é fase 3:** qualquer produto financeiro exige parceiro regulado (SCP/IP/parceria bancária) e conformidade LGPD (Lei nº 13.709/2018).
- **Modelo chinês = inspiração, não cópia:** lá houve décadas de investimento estatal em logística e plataformas gigantes coordenando clusters. Aqui a aposta é outra: operação enxuta em cidade pequena, usando infraestrutura pública já existente (Pix, Open Finance, malha viária postal).

---

## Contribuir

1. Abra uma issue descrevendo a mudança proposta (bug, doc, novo módulo).
2. Para mudanças arquiteturais, crie/atualize um ADR antes do código.
3. PRs pequenos e explicados; documentos novos devem citar suas fontes.

## Licença

MIT — veja [LICENSE](LICENSE). Ajuste o titular dos direitos antes de publicar.

## Fontes

Os números públicos usados neste repositório vêm de: AliResearch/Alibaba (Taobao Villages), Ministério do Comércio da China (condados-piloto), Administração Postal da China (estações rurais), NBS/China Stats (varejo online 2024), CNNIC/Centro Internacional de E-commerce da China (live commerce), Xinhua/People's Daily (microempreendedores e crédito MYbank), Banco Mundial (estudo sobre e-commerce rural chinês), IBGE/Censo 2022 e base pública de CNPJ (Brasil e Bertioga), Banco Central/FEBRABAN (Pix), Sebrae/DataSebrae (transformação digital e tamanho dos pequenos negócios), ABComm (e-commerce brasileiro), iFood e Meta (plataformas). Links completos em [docs/business/china-model-adaptation.md](docs/business/china-model-adaptation.md).

---

**Adendo · dez/2026 — Parceiros chineses já operando no Brasil:** novo mapa em [`docs/business/china-partners-brazil.md`](docs/business/china-partners-brazil.md) com quem cobre cada camada do modelo por aqui, canais oficiais de entrada e sequência recomendada de aproximação.

**Adendo · dez/2026 — Guia operacional:** passo a passo de inscrição assistida em cada canal em [`docs/business/onboarding-inscricoes.md`](docs/business/onboarding-inscricoes.md).
