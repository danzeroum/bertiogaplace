# Referências: pessoas-chave e materiais

> Uma lista viva de quem fundamenta cada decisão deste projeto. Ordem de influência prática sobre a arquitetura do Maré.

## Fundamentos de arquitetura e design de código

- **Robert C. Martin ("Uncle Bob")** — *Clean Architecture*; princípios SOLID e regra da dependência que orientam a separação domínio/adapters deste repo.
- **Martin Fowler** — martinfowler.com; artigos sobre multi-tenancy, padrões de refatoração e o ensaio clássico sobre monólitos "MonolithFirst". Referência central para ADR-001.
- **Eric Evans** — *Domain-Driven Design*; conceitos de contexto delimitado aplicados à divisão de módulos (catálogo, pedidos, pagamentos).
- **Vaughn Vernon** — *Implementing Domain-Driven Design* e textos sobre event sourcing — referência para máquina de estados e ledger imutável.
- **Gregor Hohpe** — *Enterprise Integration Patterns* (com Bobby Woolf); adapters, canais, mensagens idempotentes — base do desenho de webhooks e integrações externas (PSP, Meta, IA).
- **Mark Richards & Neal Ford et al.** — *Fundamentals of Software Architecture*; fitness functions e critérios de decomposição usados no roadmap evolutivo (ADR-005 e seção Evolução da visão geral).

## Serviços, escalabilidade e dados

- **Chris Richardson** — *Microservices Patterns*; sagas orquestradas, idempotência e padrões de dados distribuídos. Usado diretamente no fluxo de pedido.
- **Sam Newman** — *Building Microservices*; racional de dividir apenas quando existir evidência. Também útil para política de times pequenos.
- **Martin Kleppmann** — *Designing Data-Intensive Applications*; consistência vs. disponibilidade, filas, streams e trade-offs usados ao tratar webhooks como fonte de verdade assíncrona.
- **Michael Nygard** — criador do formato ADR adotado nesta documentação; também responsável pelos clássicos "API Design for Coders" e padrões de resiliência.

## Produto, adoção e negócio

- **Marty Cagan** — *Inspired*; discovery contínuo e validação antes de construir — aplicado no processo de visitas/piloto.
- **Teresa Torres** — *Continuous Discovery Habits*; entrevistas de descoberta com lojistas (rotina semanal de escuta no piloto).
- **Don Norman & J.J. Garrett** — usabilidade aplicada a fluxos com usuários de baixa familiaridade tecnológica (base do onboarding assistido por IA, ADR-004).
- **Eric Ries** — *The Lean Startup*; ciclo construir–medir–aprender aplicado à rampa do piloto e às metas-exemplo.

## Fontes de dados brasileiras (usadas nos documentos do repo)

- **IBGE** — Censo 2022 (população, renda, domicílios de Bertioga), malha de setores censitários e cadastros territoriais.
- **Base pública de CNPJ da Receita Federal** — perfil empresarial de Bertioga (matrizes ativas, MEIs, abertura anual de empresas).
- **Sebrae/DataSebrae** — tamanho e transformação digital dos pequenos negócios; pesquisas anuais abertas.
- **Banco Central/FEBRABAN** — estatísticas de meios de pagamento (Pix) e Open Finance Brasil.
- **ABComm** — faturamento e crescimento do e-commerce brasileiro.
- **Plataformas privadas citadas** — iFood (dados públicos de portal), Meta (preços oficiais API), ABComm etc. Links completos em [china-model-adaptation.md](../business/china-model-adaptation.md).

## Ecossistema técnico aberto

- **Next.js, React, TypeScript, Node.js** — documentação oficial dos frameworks escolhidos no front-end/back-end.
- **Prisma** — ORM/schema declarativo adotado no esqueleto de persistência.
- **PostgreSQL** — Row-Level Security, jsonb, GiST/geográfico. Documentação oficial cobre todas as técnicas usadas.
- **Workbox / Service Worker** — guias MDN para PWA offline-first (referência usada no ADR-002).
- **OpenTelemetry, Sentry** — observabilidade padronizada e livre de lock-in de fornecedor.

> 📌 Regra editorial: toda vez que uma nova pessoa/livro virar referência de uma decisão, adicione-a aqui e link da decisão correspondente. Este documento é índice vivo, não enfeite.
