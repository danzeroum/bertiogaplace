# Plano de receitas — quem paga o operador (revisado)

> Base: "Plano de Receitas — Projeto Maré" (02/12/2026; 4 PDFs enviados, que são o **mesmo plano** em dois layouts — guardei uma cópia em `docs/pesquisa/receitas/`).
> Este documento resume a proposta, **corrige o que não fecha** e deixa a versão que sugiro usar. Fontes externas do plano não foram reverificadas aqui.

## A proposta (resumo)

Cinco pagadores em camadas, nesta ordem de implantação:

| # | Pagador | O que paga | Preço sugerido no plano |
|---|---|---|---|
| 1 | Lojista | Assinatura simbólica + micro-taxa por pedido do canal próprio | R$ 19–49/mês (MEI), R$ 49–99 (ME/Simples); 2–4% por pedido |
| 2 | Poder público | Contrato de solução inovadora (CPSI, LC 182/2021) e convênios | Até R$ 1,6 mi por contrato; plano assume R$ 400–900 mil no ano 1 |
| 3 | Patrocinadores | Vitrine/mídia local sob regras do CONAR | Campanhas sazonais |
| 4 | Parceiros regionais | Presença em guias, logística, crédito | R$ 300–1.500/mês por parceiro |
| 5 | Consumidor | Clube de vantagens | R$ 9,90–19,90/mês (ou patrocinado grátis) |

O diagnóstico e a lógica geral estão **coerentes**: SaaS cobra recorrência baixa, delivery cobra caro porque carrega logística, e o Maré não deve competir por subsídio. As contas isoladas de assinatura (300 × R$ 59 × 12 = R$ 212,4 mil), micro-taxa (R$ 2,5 mi × 3% = R$ 75 mil), parceiros (6 × R$ 800 × 12 = R$ 57,6 mil) e clube (1.500 × R$ 14,90 × 12 = R$ 268,2 mil) conferem.

## O que não fecha

### Erro de conta
- **Patrocínios:** "4 campanhas trimestrais × R$ 15 mil" dá **R$ 60 mil**, não R$ 240 mil (a tabela do PDF está 4× acima). Soma correta do cenário: **R$ 1,07–1,57 mi**, não 1,25–1,75 (o plano diz "1,0–1,7").

### Contradições que mudam o resultado
1. **Micro-taxa de 3% contradiz a própria âncora.** O texto diz que o preço fica "abaixo dos 0,7–2% dos SaaS" (Nuvemshop: 2%→0,7% em venda externa e **zero** com pagamento nativo; Pix interno 0,99%; Goomer: R$ 1,39 por pedido excedente). Um canal próprio com Pix nativo cobrando 3% está **acima** disso — e o custo do PSP (0,89–1,45%, levantado antes) não foi descontado: líquido ≈ 1,5–2,1%. O demo ainda usa 8%.
2. **Assinatura + micro-taxa + freemium é cobrança tripla.** Os benchmarks usam *um* mecanismo: plano fixo **ou** grátis + valor por pedido excedente (Goomer). Escolha um por tier.
3. **300 lojas pagantes × piloto de 40–60 lojas.** `pilot-bertioga.md` prevê 15–30 lojas nos meses 1–2 e 40–60 nos meses 3–6; o próprio sequenciamento do plano fala em 30–50 lojas âncora em 90 dias. A conta usa 300 pagando os 12 meses desde o mês 1. É uma meta de ano 2.
4. **O CPSI é 35–55% da receita e não é "convênio".** É licitação especial: a **prefeitura** precisa publicar o desafio/edital; a empresa concorre (e deve se enquadrar como startup pela LC 182 — receita ≤ R$ 16 mi e até 10 anos de CNPJ, a confirmar). "Protocolar proposta CPSI em 30–90 dias" não está nas suas mãos. Isso também contradiz o `pilot-bertioga.md` ("zero dependência de verba pública") e a análise anterior (achado 5).
5. **Camada 4 cria conflito de interesse.** Ela lista "plataformas chinesas em expansão" (Keeta etc.) como pagadoras. Mas o operador **recomenda canais ao lojista** e o plano exige "tratamento isonômico, sem exclusividade". Receber de plataforma que você indica fere a neutralidade, e não há evidência de que elas paguem esse tipo de serviço (a própria pesquisa mostra que o foco da Keeta em 2027 são capitais).
6. **Clube de R$ 268 mil no ano 1 contradiz o sequenciamento.** O plano só habilita clube de consumidor quando ≥30% das lojas tiverem recorrência (meses 6–12) e prefere a versão **patrocinada grátis** — receita zero para o clube, que passa a competir com a camada 3 (dupla contagem). Cashback "revertido na rede" também não aparece como custo.
7. **Ponto de coleta:** os R$ 0,62–1,21 por encomenda são pagos pelos Correios **ao ponto parceiro** (a loja), não ao operador. O plano não diz quanto fica com quem.
8. **Faixa "ME/Simples R$ 49–99":** os 9.368 optantes do Simples **incluem** os 6.505 MEIs; fora MEI são ≈ 2.863 (a confirmar na base).
9. **Ticket Pix de R$ 245,91** é média de todas as transações PF+PJ (inclui transferências e aluguel), não ticket de pedido. Não serve para justificar a taxa.
10. **Calendário:** "30–90 dias: onboard de 30–50 lojas" cai em jan–fev, o pico que o próprio plano diz concentrar caixa e atenção do lojista. Mesma contradição já apontada na análise de consistência.
11. **Datas e números desatualizados:** "votação prevista para abril/2026" (trabalho por aplicativo) já passou em dez/2026; população 69.714 (2025) × 64.188 (Censo 2022 no README); 12.064 empresas × 11.800 em outros documentos — datar cada um.
12. **Sem lado do custo.** Falta equipe, infraestrutura, PSP, WhatsApp, impostos sobre a receita e ponto de equilíbrio. E se o operador for MEI, R$ 1 mi passa de longe o limite do MEI (R$ 81 mil/ano): será preciso ME/EPP.

## Três cenários de receita do ano 1 (R$ mil)

| Cenário | Assinaturas | Micro-taxa | CPSI | Patroc. | Parceiros | Clube | **Total** |
|---|---|---|---|---|---|---|---|
| A. Plano como escrito, **corrigido** | 212 | 75 | 400–900 | 60 | 58 | 268 | **1.073–1.573** |
| B. A sem CPSI | 212 | 75 | 0 | 60 | 58 | 268 | **673** |
| C. Piloto conforme `pilot-bertioga.md`* | 29 | 14 | 0 | 15 | 0 | 0 | **≈ 59** |

\* 50 lojas × R$ 49 × 12; 50 lojas × 10 pedidos/mês × R$ 80 (hipótese de ticket) × 3%; 1 campanha de R$ 15 mil; sem parceiros (exige ≥ 50 lojas) e sem clube.

**Leitura:** o resultado depende de duas apostas — 300 lojas pagantes e um contrato público. No ritmo do piloto, o primeiro ano rende ordem de **R$ 60 mil**. Para cobrir um custo de R$ 10 mil/mês só com assinatura de R$ 59, seriam ≈ 170 lojas pagantes (≈ 340 para R$ 20 mil/mês).

## Versão recomendada

1. **Preço por tier, um mecanismo só.** Entrada grátis até N pedidos/mês; acima, assinatura fixa (R$ 19–49 MEI; R$ 49–99 ME) **sem** micro-taxa, ou micro-taxa de 1,5–2% **sem** assinatura. Testar os dois no piloto.
2. **Meta realista do ano 1:** 40–60 lojas pagantes, patrocínio 1–2 campanhas, CPSI tratado como **upside** (fora do caixa-base).
3. **Retirar plataformas (Keeta, Temu etc.) da camada 4** ou, se mantidas, com política escrita de neutralidade (nunca pagam por recomendação).
4. **Clube de consumidor:** fora do ano 1, ou só patrocinado e contado na camada 3.
5. **Fechar o custo:** equipe, infra, PSP (≈ 0,9–1,5%), WhatsApp, impostos; definir ponto de equilíbrio antes de qualquer meta de receita.
6. **Calendário:** cadastro em fev–mar; conversa com a prefeitura sobre o desafio de inovação começa já (dez–jan), porque depende do ciclo orçamentário dela.

## No painel

O campo **Plano/contribuição** da loja agora usa os tiers acima, e o quadro do operador mostra **lojas pagantes** (assinatura). Isso dá a medida real da camada 1 sem planilha à parte.
