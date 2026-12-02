# ADR-001 - Plataforma única multi-tenant

- Status: Aceito
- Data: 2026-12-02

## Contexto

O projeto começa em Bertioga, mas o plano é expandir para Riviera, Baixada Santista e outras cidades litorâneas. Instanciar uma cópia da aplicação por cidade multiplica custos de manutenção, migrações, suporte e time. Por outro lado, dados de comerciantes são sensíveis entre si (concorrência, faturamento) e as regras locais mudam por bairro/cidade.

## Decisão

Uma única instalação da plataforma com **multi-tenancy lógico**: todo dado pertence a um `tenant` (cidade/região), coluna `tenant_id` obrigatória em todas as tabelas tenant-scoped e **Row-Level Security** ativa no Postgres. O front-end resolve o tenant pela URL (`maré.app/bertioga-centrinho`) e por contexto geográfico.

## Consequências

- (+) Um deploy só, um banco só, um time pequeno opera. Expansão = criar tenant + configurar vitrine (playbook replicável).
- (+) Aprendizado compõe: melhoria feita para Bertioga beneficia toda a rede imediatamente.
- (-) Exige disciplina permanente nos testes (casos de vazamento entre tenants falham CI). RLS no banco cobre bugs, mas a verificação automatizada cruzando tenants é obrigatória.
- (-) Performance isolada por cidade exige atenção com índices/particionamento quando volume crescer (particionar por `tenant_id` no futuro se necessário).
- (-) Regras muito específicas de cidade viram configuração/temas, nunca forks de código.

## Referências

- Martin Fowler — artigos sobre aplicações multi-tenant e "single database, shared schema" pattern (martinfowler.com).
- Sam Newman — *Building Microservices*: escala organizacional antes de divisão prematura.
- Chris Richardson — *Microservices Patterns* (trade-offs de dados compartilhados).
