# Contribuir com o Projeto Maré

Este é um esqueleto arquitetural **didático**. Cada arquivo existe para comunicar uma decisão; cada comentário cita a referência que o fundamentou. Ao contribuir, mantenha esse padrão.

## Regras de estilo técnico

1. **Toda decisão estrutural tem ADR.** Mude arquitetura? Abra um ADR novo referenciando o anterior que ela substitui ou complementa.
2. **Todo módulo tem contexto delimitado explícito** (DDD): importa interface própria, nunca SDK externo por dentro.
3. **Valores monetários sempre em centavos inteiros**; formatação só na última milha.
4. **Nenhuma operação financeira sem lançamento no ledger** (dupla escrita auditável).
5. **Webhooks verificam assinatura antes de tocar estado** e tratam duplicidade (idempotência).
6. **Preço ao consumidor jamais sai direto de IA**: requer aprovação humana (ADR-004).

## Fluxo de trabalho

1. Abrir issue descrevendo problema (não solução) com cenário concreto de cidade pequena.
2. Discussão técnica curta → PR pequeno, focado, com comentários explicando o porquê.
3. CI precisa passar (lint/build). Testes novos devem cobrir o pior caso do risco: vazamento entre tenants, webhook duplicado, arredondamento de split.

## Documentação viva

- Referências novas de pessoas/livros entram em `docs/references/people-and-resources.md`.
- Fontes de dados citáveis entram com **ano do dado** junto do número (nunca soltos no texto).
