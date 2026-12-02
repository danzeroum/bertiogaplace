# Memorando de pesquisa — estruturação jurídica, CPSI (LC 182) e consequências acessórias

> **Status:** pesquisa jurídica **exploratória, verificação parcial** (02/12/2026). Não substitui parecer de advogado antes de protocolo de edital, contrato público ou lançamento do modelo tarifário.
> Itens: ✔ verificado · ⚠ parcialmente verificado · ❌ lacuna.

## Reconciliação com o repositório (leia primeiro)

1. **"Janela até dez/2029" (lacuna ❌ do memorando).** Essa data veio de uma anotação **minha** em `docs/business/operador-cnpj.md`, baseada na lembrança de que a LC 182 define startup com *até 10 anos de inscrição no CNPJ* e *receita bruta ≤ R$ 16 mi*. O memorando não achou o dispositivo. Eu o localizaria nos **arts. 2º–4º (provavelmente art. 4º, § 1º)**, mas **não li o texto**. Tratar como hipótese até conferir a letra da lei e o edital (a idade do CNPJ conta 10 anos a partir de 02/12/2019).
2. **"Inova Simples/LC 123" como origem possível da janela:** é um programa distinto; improvável ser a fonte. Não usar.
3. **CPSI como meta formal.** O memorando sugere "converter somente o CPSI em meta formal". O `plano-receitas.md` recomenda o oposto: CPSI como **upside fora do caixa-base**, porque depende de a prefeitura abrir a licitação. Concordo com o memorando em que é **financiador de fase (12+12 meses), não recorrência**; a divergência é só de uso no orçamento. Decisão sugerida: meta formal **do contrato** na proposta, **zero** no caixa-base.
4. **Valores:** o memorando repete "R$ 1,0–1,7 mi potenciais"; o recálculo é **R$ 1,07–1,57 mi** (patrocínios eram R$ 60 mil, não R$ 240 mil). Ver `docs/business/plano-receitas.md`.
5. **ISS:** além da regra geral (LC 116/2003, art. 3º), conferir se alterações posteriores (ex.: LC 157/2016) deslocam o ISS para o município do tomador em algum item do seu serviço. Pendente de contador.
6. **Reforça, com base legal, o que o painel já faz:** pilotos A/B com sorteio intrabloco, "vazamento" medido e não punido, regra de decisão combinada antes.

---

## 1. Conclusões executivas

1. **CPSI (LC 182/2021, art. 14) é viável como *uma* camada, não a única.** ✔ Teto de **R$ 1.600.000,00 por CPSI**; vigência **12 meses + prorrogação de até 12**; cinco critérios de remuneração (preço fixo; fixo + variável de incentivo; reembolso sem adicional; reembolso + variável; reembolso + fixa de incentivo); **matriz de riscos** obrigatória (caso fortuito, força maior, risco tecnológico, fato do príncipe, álea extraordinária); pagamento proporcional à execução havendo risco tecnológico; **pagamento antecipado** da etapa inicial mediante justificativa.
2. **Cobrança híbrida (assinatura × por pedido) é lícita** (CC, arts. 421/421-A). O modelo B pede cláusula **anti-evasão** (declaração do pedido via vitrine, auditoria amostral, remédio leve como perda de priorização) e transparência perante o CDC se houver componente consumerista. ⚠
3. **Janela por idade do CNPJ:** não verificada (ver reconciliação 1). ❌
4. **ISS e presença local:** regra geral é o estabelecimento prestador (LC 116/2003, art. 3º), com exceções taxativas. Filial/endereço/parceria em Bertioga reduz risco fiscal e institucional. ⚠
5. **Antitruste preventivo** (isenção entre canais, sem exclusividade): compatível com a orientação do CADE no delivery; tratar como condição de contorno. ✔ direção / ❌ casos.

## 2. Direito aplicável

### 2.1 Contratação pública (camada institucional)
| Norma | Conteúdo | Status |
|---|---|---|
| LC 182/2021, art. 14 | Teto, vigência, matriz de riscos, 5 critérios de remuneração (§ 3º), pagamento proporcional (§ 4º), continuidade mesmo sem resultado por risco tecnológico (§ 5º), etapas distintas (§ 6º), antecipação (§ 7º) | ✔ texto lido |
| LC 182/2021, arts. 2º–4º (definição de startup) | Requisitos subjetivos | ❌ não localizado |
| Licitação especial / diálogo competitivo (art. 13) | Procedimento citado em minuta AGU e editais reais (ex.: BH) | ⚠ referências indiretas |

**Leitura para o Maré:** as fases do programa casam com cronograma físico-financeiro e matriz de riscos. O risco tecnológico do art. 14 protege de falha técnica, **não** de fracasso comercial (adesão abaixo da meta): desenhar metas contratuais com cuidado. O ciclo é de ~1 ano prorrogável: financia as Fases 0–2.

### 2.2 Contratos com lojistas
- Lojista, em regra, não é consumidor frente ao SaaS (B2B), mas contrato de adesão pede destaque de cláusulas limitativas e **registro de aceite versionado**.
- Teto mensal do modelo B vira, na prática, valor previsível: declarar com clareza (impacto em CNAE/tributação).

### 2.3 Consumidor, clube e mídia
- CONAR: publicidade identificada, cuidado com menores e IA (guia de mai/2026); ranking editorial distinto de anúncio. ✔ referência secundária.
- Clube/cashback: evitar desenho que configure conta remunerada; cancelamento claro (CDC art. 51 e regras de assinatura digital). ⚠
- WhatsApp Business API: custo por mensagem mudou em out/2026; entra no opex. ⚠

### 2.4 Logística
- Credenciamento Correios (R$ 0,62–1,21/encomenda) e redes privadas existem; rede terceirizada sem vínculo direto reduz passivo trabalhista, mas contratos precisam de LGPD, segurança e responsabilidade na cadeia (CDC arts. 7º/25). ⚠
- Entregadores: modelar antes (autônomo PJ × intermitente × CLT); jurisprudência e PLs de aplicativo **não pesquisados** neste ciclo. ❌

### 2.5 Societária/tributária
- ME Ltda., não MEI: limite do MEI irrelevante. ✔
- CNAEs: software/consultoria/hospedagem cobrem o SaaS; **mídia patrocinada, treinamento e clube/cashback podem exigir códigos adicionais**. ⚠
- Cartão CNPJ de 17/08/2026: reemitir antes de cadastros em plataformas. ✔

## 3. Checklist executivo
| Plano | Ponto | Tratamento |
|---|---|---|
| Forma | Contrato-modelo com lojista | Versionar, registrar aceite, anexar tabela comercial |
| Prazos | CPSI 12+12; sazonalidade dez–mar | Marcos amarrados à temporada; reserva de 30% |
| Competência | CPSI municipal × convênio Sebrae × encomenda tecnológica | Confirmar rito e órgão; diálogo prévio informal |
| Quantificação | Estimativa multi-camada | Exploratória; ver `plano-receitas.md` |
| Antitruste | Canais concorrentes na mesma vitrine | Isenção, sem exclusividade cruzada, política pública |
| LGPD/Open Finance | Crédito por rastro de vendas | Consentimento granular, finalidade auditável, RIPD antes de qualquer scoring |
| Consumidor | Assinatura e clube | Cancelamento fácil, aviso de renovação |

## 4. Incertezas
1. **Idade do CNPJ / janela:** pedir parecer pontual; até lá, hipótese.
2. **Enquadramento como startup** do operador: não afirmar automaticidade sem ler os arts. 2º–4º.
3. **Regime trabalhista de entregadores:** especialista antes de operar logística própria.

## 5. Lacunas
- Não lidos: LC 182 arts. 2º–4º e 13+; Lei 14.133/2021 subsidiária; decretos regulamentadores; jurisprudência TCU/TCE; julgados trabalhistas (gig economy); casos CADE; jurisprudência de clubes de assinatura.
- Pendentes: minuta AGU de edital CPSI; editais municipais reais; notas Sebrae sobre Contrata+Brasil.
- **Dado operacional faltante:** custo mensal do operador (equipe + infraestrutura), necessário ao ponto de equilíbrio de cada braço do piloto.

## 6. Recomendações
1. Camadas sim, aposta única não: recorrência (freemium), CPSI como financiador de fase, patrocínios com CONAR, logística credenciada, clube só com base instalada.
2. **Provar antes de prometer:** proposta técnica com metas aferíveis, matriz de riscos e critério de remuneração do § 3º já escolhido (provavelmente fixo + variável de incentivo).
3. **Fechar duas validações antes de protocolar:** (i) dispositivo da idade/constituição; (ii) mix de CNAEs + local do ISS.
4. **Blindar o piloto:** sorteio intrabloco, 15–30 lojas por braço, métrica combinada antes (receita líquida por loja aos 90 dias, retenção ≥ 80%, zero reclamação de cobrança), medir vazamento no modelo B.
5. **Documentar tudo:** atas de teste, versões da tabela, aceites, evidências de LGPD/CONAR/cadastro fiscal.
