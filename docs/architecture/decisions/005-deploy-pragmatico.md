# ADR-005 - Deploy pragmático: VPS única com containers + Caddy

- Status: Aceito
- Data: 2026-12-02

## Contexto

Projeto iniciando com tráfego sazonal concentrado e equipe mínima. Kubernetes gerenciado e malhas complexas adicionam custo fixo alto e carga cognitiva desproporcional. Precisa: baixo custo base, deploys simples, TLS automático, isolamento razoável, caminho claro de migração futura.

## Decisão

Infraestrutura inicial: **VPS única** rodando Docker Compose com serviços versionados (Postgres, Redis, API, Web) atrás de **Caddy** (TLS automático, HTTP/2, roteamento reverso). Backups diários do Postgres para armazenamento externo (mesmo fornecedor de nuvem escolhido depois). Observabilidade mínima: OTel + Sentry + métricas no Grafana Cloud gratuito ou similar. Migração para cloud gerenciada (contêineres com autoescala ou FaaS) será avaliada **somente quando** existirem evidências: fila saturando, >X requisições/min sustentadas, exigência legal de certificação específica (ex.: SOC 2/ISO).

## Consequências

- (+) Custo base baixíssimo (VPS modesta suporta milhares de clientes ativos; perfil sazonal tolera burst de verão com upgrade elástico temporário).
- (+) Deploys rápidos: build imagens no CI (GitHub Actions) e `docker compose up -d` no servidor.
- (-) Disponibilidade depende de 1 nó até migração; mitigado com snapshots, healthchecks e plano de recuperação documentado (restore < 1h).
- (-) Escala manual (vertical) nos picos de Ano Novo/carnaval; aceitar como trade-off honesto em vez de pagar autoescala ociosa o ano inteiro.
- (-) HTTPS/domínio/dev environment precisam de cuidado operacional básico (backups testados!), incluindo rotina de renovação DNS/TLS.

## Referências

- Kief Morris — *Infrastructure as Code* principles (repetibilidade antes de sofisticação).
- Sam Newman — recomendações sobre infraestrutura de startup (simplicidade evolutiva).
- 12-Factor App methodology — config externa, port binding, disposables (heroku.com/12factor.net).
