# Segurança e LGPD por design

> Princípio: se proteção de dados fosse um módulo opcional, ela chegaria tarde demais. Aqui, ela é requisito de arquitetura — igual a dinheiro e idempotência.

## Quem dá o tom legal

No Brasil, o tratamento de dados pessoais é regido pela **Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018)**. Projetos que envolvem consumidores e comerciantes precisam operar com base legal explícita, transparência e segurança demonstrável desde o protótipo.

## Mapa resumido de dados

| Categoria | Exemplos | Base legal principal | Retenção máxima sugerida |
|---|---|---|---|
| Dados de conta/usuário | nome, telefone, e-mail, credenciais | Execução de contrato | Enquanto durar o vínculo + 5 anos (obrigações civis) |
| Dados de pedido | itens, endereço de entrega, status | Execução de contrato | 5 anos (contábil/civil) |
| Dados de pagamento | charge_id, dados do split, antifraude | Cumprimento de obrigação legal/contrato | Conforme regras do arranjo/PSP |
| Geolocalização aproximada | bairro/zona de entrega | Legítimo interesse (anti-fraude/logística) | 12 meses agregado; bruto mínimo necessário |
| Comunicações de marketing | histórico de ofertas aceitas | Consentimento opt-in | Até revogação (opt-out imediato e gratuito) |
| Imagens enviadas para IA (cardápios) | fotos de menu/vitrine | Contrato de processamento (lojista) | Processamento efêmero; armazenamento mínimo para reuso aprovado |
| Logs técnicos | request-id, IP, timestamps | Legítimo interesse (segurança) | 6–12 meses |

## Fluxo de consentimento (marketing)

1. Cadastro separado: cliente compra sem marketing (default = sem marketing).
2. Opt-in explícito por checkbox descrito, guardando data/hora/fonte e texto exibido.
3. Qualquer mensagem de marketing inclui instrução de saída gratuita; opt-out apaga marcações imediatamente (não “descadastrar em 5 dias”).
4. Relatórios de auditoria consultáveis no painel do operador.

## Requisitos técnicos mínimos do código

- **TLS obrigatório** em qualquer comunicação externa e interna entre containers (redes Docker isoladas; TLS entre API e Postgres em staging/prod).
- **Criptografia em repouso** para volumes de banco e buckets de mídia; chaves gerenciadas fora do container.
- **Segredos nunca em código**: variáveis injetadas em runtime; `.env` fora do Git (`.gitignore`); rotação periódica de tokens da Meta/PSP.
- **RBAC por tenant**: papéis predefinidos (super-admin plataforma, admin local/associação, gestor de loja, operador de entrega, cliente); permissões checada em nível de dado (evitar vazamento horizontal de paineis).
- **Audit log imutável** para ações sensíveis (aprovação de catálogo, alterações de taxa, estornos, exportações de CSV).
- **Limitação de exposição**: listagens sempre paginadas, campos minimizados por endpoint (nunca devolver `phone` completo para roles que não precisam), mascarar nomes/contatos para funções administrativas superiores desnecessariamente.
- **Rate limiting** nas bordas públicas (login, busca, webhook endpoints com verificação HMAC) e bloqueio pro-rata por IP/tenant em abusos.
- **Backups testados**: restauração simulada pelo menos trimestralmente (backup não testado não é backup).

## IA com responsabilidade (LGPD + qualidade)

- Somente dados necessários vão ao provedor externo de visão; contratos exigem sigilo, retenção zero e conformidade de transferência internacional.
- Saída passa por **validação de esquema estrito** — nada de confiar em resposta natural livre para publicar preços.
- Preços/publicações só entram no ar após **aprovação humana do lojista** (ADR-004).

## Incidentes — roteiro enxuto

1. Contenção: rotacionar credencial/revogar token imediatamente afetado.
2. Avaliação: logs correlacionam horário/tenant/usuário; classificar gravidade com impacto a titulares brasileiros.
3. Comunicação: ANPD e titulares quando aplicável pela lei; prazo curto e linguagem clara.
4. Pós-mortem técnico com ação preventiva publicada internamente (e atualizar este documento se novo tipo de risco identificado).

## Encarregado(a) de dados (DPO)

Operação inicial pode contratar DPO as a service; contato público e canal de titulares publicados no rodapé do app. Em município, combinar com jurídico municipal quando houver componente público no programa.
