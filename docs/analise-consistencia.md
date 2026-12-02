# Análise de consistência — pesquisa "Bertioga Digital" + Projeto Maré

> Data: 02/12/2026 · Escopo: o texto-base (modelo chinês → parceiros → comparativo → roteiro → guia de inscrições), os 2 PDFs, a planilha e o repositório `projeto-mare`.
> **O que foi feito:** leitura cruzada de tudo + recálculo das contas (taxas, simulador, percentuais).
> **O que NÃO foi feito:** reverificar as fontes externas (páginas das plataformas, Sebrae, NBS etc.). Os itens que dependem disso estão em "A confirmar" no fim.

## Resumo em 5 linhas

1. **A aritmética básica está certa** (tabela de R$ 49,90, fórmulas do simulador, 6.505/11.800 ≈ 55%). Os PDFs e a planilha batem entre si nas alíquotas.
2. **O maior furo é de desenho, não de conta:** os segmentos dominantes de Bertioga (cabeleireiro, lanchonete, restaurante, ambulante de comida ≈ **60%** dos 7 maiores segmentos citados) **não vendem em TikTok/Kwai/Temu/SHEIN/AliExpress**, que são canais de produto físico. O plano de marketplaces atende, de fato, ~1/5 deles (vestuário).
3. **Duas estratégias estão misturadas sem dizer:** (A) mandar lojistas para plataformas de terceiros; (B) construir a plataforma local (Projeto Maré). Elas têm nomes, cronogramas, receita e riscos diferentes — e a A **enfraquece** a camada 5 do modelo chinês (crédito pelo rastro de vendas), porque o rastro fica com a plataforma, não com a cidade.
4. **O calendário se contradiz:** "começar em janeiro, cauda da alta temporada" × "usar a baixa temporada para cadastro". Janeiro é o pico do comércio de Bertioga.
5. **Não existe modelo de receita para a sua empresa na rota A** (cadastro grátis, treinamento pelo Sebrae, plataformas não pagam nada) e o repositório diz "zero dependência de verba pública" enquanto a pesquisa diz "ancorar caixa em convênios públicos".

## Achados por gravidade

### 🔴 Alta — mudam a decisão

| # | Onde | Incoerência | Por que importa | Sugestão |
|---|---|---|---|---|
| 1 | Texto-base §2 + "Kwai… ideal para cabeleireiras, manicures, lanchonetes e ambulantes de alimentação" | Kwai Shop (e as outras 4 chinesas) vendem **produto físico despachável**. Cabeleireiro/manicure é serviço; lanchonete/ambulante é comida (vai para app de entrega). A própria lista de categorias top do Kwai (ferramentas, suplementos, cozinha, moda íntima, cabelo-*produto*) não inclui serviço. | 1.242 de 2.086 negócios nos 7 segmentos citados (59,5%) ficam sem canal na rota A. O roteiro (pergunta 1 "NÃO → serviço local e apps de entrega") empurra serviço para Keeta/99Food, **que não atendem cabeleireiro**. | Criar trilha própria para **serviço** (WhatsApp Business + Google Meu Negócio + Instagram + vitrine/agenda Maré) e para **alimentação** (iFood hoje, Keeta/99Food quando chegar + Maré). Foi o que o painel novo faz (ver `painel/`). |
| 2 | Texto-base (Keeta) — **atualização M6: Keeta segue sem cobertura confirmada em Bertioga; já a 99Food opera na cidade desde 21/07/2026** | × roteiro ("expansão iminente") | O texto diz: suspensão em fev/2026, retomada com 32 municípios e **"foco em capitais em 2027"**. Bertioga não é capital e não consta na lista. Mesmo assim o resumo do roteiro afirma "expansão pelo litoral é iminente" e o plano manda **pré-cadastrar entregadores**. | Recrutar entregadores para uma demanda que talvez não venha em 2027 cria **expectativa de emprego sem emprego** — o oposto do objetivo social. Também: Keeta já opera em Santos/São Vicente desde out/2025 e ninguém checou se já cobre Bertioga. | Antes de qualquer mutirão de entregadores: (i) checar cobertura atual no portal da Keeta/99Food; (ii) tratar "chegada ao litoral" como **hipótese**, não data; (iii) cadastrar entregadores só quando houver zona ativa. |
| 3 | Estratégia A × B (marketplaces × Maré) | A rota A manda dados de venda para TikTok/Temu/SHEIN. A camada 5 do modelo chinês (crédito sobre rastro) e a "Onda 3" dependem de **a cidade ter o histórico**. O único crédito citado (Bettr/Ant + QI Tech) é, pelo próprio texto, "focado no ecossistema AliExpress". | O rastro vira ativo da plataforma estrangeira; a cidade não acumula dado próprio. A promessa "crédito sem garantia para MEIs" só vale para quem vende no AliExpress — o canal de **maior concorrência global**. | Decidir explicitamente: marketplaces = **tráfego/renda rápida**; Maré (WhatsApp+Pix) = **relação e dado local**. O painel registra pedidos/faturamento por canal para gerar o rastro próprio (mesmo que manual). |
| 4 | Texto-base ("começar em janeiro, aproveitando a cauda da alta temporada") × Riscos ("baixa temporada para cadastro, conteúdo e logística") | Mesmo documento, dois conselhos opostos. Janeiro é **pico** em Bertioga, e dez/2026 acabou de ter Black Friday/Natal. | O mutirão de janeiro disputa a atenção do lojista no momento de maior movimento → baixa adesão e cadastro mal feito (Temu rejeita por divergência de dado). | Fase 0 (diagnóstico + documentos) em dez–jan; **mutirão de cadastro em fev–mar** (pós-feriado/Carnaval, antes da Páscoa); lives de verão ficam para o próximo ciclo. |
| 5 | Modelo de receita (**tratado em [`business/plano-receitas.md`](business/plano-receitas.md)**) | Rota A: cadastro grátis, treinamento pago por Sebrae/município, plataformas não remuneram o operador. O texto chinês propõe "assinatura baixa + taxa de entrega + convênios". O repo (`pilot-bertioga.md`) diz "zero dependência de verba pública para sobreviver". | Sem quem pague, o mutirão é voluntariado; sem meta de receita não há como saber se o projeto se sustenta. | Escolher a fonte: assinatura do lojista (Maré), convênio, ou patrocínio. Registrar no painel qual loja paga o quê (campo "plano"), e fechar a conta no piloto. |

### 🟠 Média — corrigir antes de apresentar

| # | Onde | Incoerência | Correção |
|---|---|---|---|
| 6 | Comparativo (texto): "Acima de R$ 100… TikTok ~9%, Kwai ~22%" | Em R$ 100: TikTok = (6 + 6)/100 = **12%**; Kwai = **24%**. Os valores citados (9% e 22%) são os de **R$ 200**. | Trocar por "a partir de R$ 200: ~9% / ~22%" ou usar 12% / 24% em R$ 100. |
| 7 | Chat: "um produto de R$ 39,90 fica no vermelho em quase todos os canais por causa da taxa fixa" | Com custo R$ 35 + frete R$ 9 o item **já perde R$ 4,10 antes de qualquer taxa**, em todos os canais, até no AliExpress. A conclusão ("taxa fixa destrói margem") não é demonstrada por esse teste. | Refazer o teste com custo + frete compatíveis (ex.: custo R$ 18, frete R$ 6). |
| 8 | Planilha `Simulador_Margem` | (a) Cobra o **mesmo frete (R$ 9)** em todos os canais, mas o texto diz que SHEIN subsidia o frete do consumidor, TikTok tem programa próprio de 6% e Shopee exige frete grátis. (b) Usa taxas "médias" diferentes por canal (AliExpress 8%, ML 12%) e isso decide o ranking. (c) Shopee: taxa fixa R$ 16 / 20 / 26 por faixa **não aparece na fonte citada** ("~R$ 4,50 a R$ 26"). (d) **Temu não é simulável**, mas é recomendado em Onda 1 e o guia manda "usar o simulador ANTES de precificar cada canal". | Tratar o ranking como **ilustrativo**; permitir frete e taxa por canal (o painel faz); para Temu, pedir ao lojista o "preço-base" real e comparar o líquido recebido. |
| 9 | Roteiro, pergunta 3 ("individual ou coordenado?") | Pergunta de resposta binária mal formulada: a coluna "SIM" aponta para "individual" e "NÃO" para "mutirão" — confuso em reunião. | Reescrever como "Você prefere começar sozinho? (Sim → teste de 30 dias; Não → mutirão)". |
| 10 | Ondas × Cenários × Fases | Três vocabulários: **Ondas** (chat: 1 vitrine, 2 delivery, 3 Cainiao+crédito; PDF executivo: 1 vitrine, 2 logística+delivery, 3 crédito+governança), **Cenários** A/B/C, **Fases** 0–3 (roteiro), e **Fases 0–4** (README do repo, tecnologia). O resumo do roteiro cita "Fase 4" que não existe nele. Fase 0 "dez–jan" sobrepõe Fase 1 "jan–abr". | Usar **um** esquema: Fases do programa (P0–P3) separadas das Fases técnicas (T0–T4). |
| 11 | Nomes | "Bertioga Digital" (PDFs), "Projeto Maré" (repo), "Feito em Bertioga" (marca coletiva), e "Riviera" no README (que pode significar Riviera de São Lourenço, bairro de Bertioga, ou a Riviera Paulista, região). | Definir marca guarda-chuva e usar "Riviera" só com definição. |
| 12 | `pilot-bertioga.md` | O piloto Maré (30 lojas, infra a partir de 01/12/2026) e o piloto "Bertioga Digital" (100 negócios âncora, dez/2026–dez/2027) são **dois pilotos paralelos** com metas, bairro e públicos diferentes. Risco "concorrência de app gigante: baixa-média" contradiz a pesquisa (guerra de subsídio iFood × Keeta × 99Food). | Fundir em um plano único ou declarar a relação (Bertioga Digital = programa; Maré = ferramenta). Subir a probabilidade do risco. |
| 13 | "Parceria" com as chinesas | O texto chama de "parceiros", mas todos os caminhos são **cadastro self-service**. As "concessões" do Caminho B (frete subsidiado, sessões presenciais) **não têm precedente citado**: os exemplos (Itapuí, Sebrae+Shopee) são eventos de capacitação, não subsídio. | Chamar de "canais"; tratar concessões como pedido a negociar, sem contar com elas no plano financeiro. |
| 14 | Texto-base: "R$ 700 bilhões/ano" nas Taobao Villages | O dado de origem (AliResearch) é em **yuan (¥)**, não reais. Mesmo erro de moeda pode ter vazado para outros trechos. Além disso, a fonte é a própria Alibaba e "6,83 milhões de empregos" é **emprego nas aldeias**, não "empregos movidos para o digital" como a seção 3 reescreve. | Corrigir a moeda; citar como "dado da Alibaba/AliResearch"; trocar "moveu 7 milhões" por "associa-se a 6,83 milhões de empregos nas aldeias Taobao". |

### 🟡 Baixa — acabamento

| # | Onde | Nota |
|---|---|---|
| 15 | Guia de inscrições, "Regra de ouro" | Exige "duas selfies" como se valesse para todos os canais; só o TikTok exige duas, o Temu pede selfie com documento físico. Checklist de 8 itens (roteiro) × 12 itens (guia) × 8 itens (regra de ouro). |
| 16 | Guia: Kwai | "Aprovação prioriza sellers com tração comprovada" é um círculo para quem é novo — deveria vir com plano B (começar pelo perfil/vídeos para ganhar tração). |
| 17 | Texto-base: "Bertioga abriu 2.009 empresas em 2026 (vs. 1.053 em 2024)" | +91% em 2 anos pede checagem (ano parcial? artefato do snapshot do CNPJ? ondas de MEI?). Não usar como argumento sem conferir. |
| 18 | Kwai: "evitar ticket < R$ 80" × categorias campeãs (moda íntima, cabelo, cozinha) | São itens tipicamente baratos. O conselho e a vocação do canal se chocam. |
| 19 | Chat: "baseado em Sebrae 82% WhatsApp" → "ninguém precisa convencer ninguém" | Usar WhatsApp **não** equivale a ter CNPJ, NF-e e conta PJ prontos — exigências de entrada de todos os canais. A barreira real é documental/fiscal, não de vontade. |
| 20 | Typos do guia (`Aprovations`, `útel`, `corporation/partnership`) | **Já corrigidos** neste repositório (`docs/business/onboarding-inscricoes.md`). |

## O que está consistente (conferido)

- Tabela "só a taxa de plataforma numa venda de R$ 49,90" (TikTok R$ 8,99; Kwai R$ 13,98; SHEIN R$ 8,98–9,98; AliExpress R$ 2,50–4,99). ✔
- Ex.: R$ 30 → TikTok 23,3% e Kwai 33,3%. ✔
- Simulador (R$ 99,90 / custo 35 / frete 9 / 6%): TikTok R$ 37,91 · SHEIN 31,92 · Kwai 25,93 · Shopee 19,92 — as fórmulas reproduzem os números do chat. ✔
- Alíquotas: PDF executivo ⇄ aba `Taxas_por_Canal` ⇄ guia de inscrições — iguais. ✔
- 6.505 MEIs / 11.800 empresas = 55,1%. ✔
- Descontinuidade da comissão do TikTok em R$ 50: (R$ 49,99: 10% + 4 = R$ 9,00; R$ 50: 6% + 6 = R$ 9,00) — sem "degrau" artificial. ✔

## A confirmar (não reverificado aqui)

- Alíquotas de todas as plataformas (mudam por trimestre; Kwai e parte do Shopee/AliExpress vêm de **terceiros**).
- Inadimplência do MYbank em 2,3% (citada em 3 lugares; fonte única "Forbes China").
- Cobertura atual de Keeta/99Food/iFood em Bertioga; elegibilidade de Bertioga na coleta Cainiao/Kwai.
- Números do CNPJ (2.009 novas empresas; segmentos) — refazer a consulta e guardar a data e a query.
- Efeito dos números chineses (R$/¥, escopo de "aldeias", "empregos").

## Recomendações para seguir

1. **Uma tese, dois motores.** Marketplaces = vitrine nacional para quem tem **produto**; Maré (WhatsApp + Pix + vitrine local) = quem vende **serviço e comida** e quem quer o cliente de volta. Escrever isso na primeira página de qualquer apresentação.
2. **Corrigir o calendário:** Fase 0 em dez–jan (documentos, diagnóstico, CNPJ/NF-e); mutirão em fev–mar.
3. **Medir antes de prometer emprego:** definir linha de base e meta (ex.: 30 lojas ativas, X empregos diretos) e acompanhar mensalmente no painel.
4. **Fechar a conta:** quem paga o operador? Definir em até 30 dias.
5. **Usar o painel** (`painel/`) no mutirão: cada lojista tem seu status; você enxerga todos.
