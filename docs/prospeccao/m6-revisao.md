# Revisão do M6 (cobertura de entrega) — Gemini, 02/12/2026

> Dados: `dados/m6-cobertura-entrega-2026-12-02.csv` (limpo) e `_bruto.csv`; `dados/m6b-restaurantes-ifood-2026-12-02.csv` (6 restaurantes com página no iFood). Conferi à mão as notícias; **não consegui abrir as páginas do iFood** (bloqueiam robô: HTTP 403). Conferir no navegador ou no app.

## Veredito
**Resultado mais importante até agora: o plano estava desatualizado.**

| Plataforma | Situação em Bertioga | Evidência que conferi |
|---|---|---|
| **99Food** | **Opera desde 21/07/2026** (Bertioga, Santos, Guarujá, São Vicente, Praia Grande e Cubatão) | Mobile Time (21/07/2026) e advertorial do G1 citam Bertioga ✔ |
| **Keeta** | **Sem evidência de cobertura.** Em out/2026 operava em 11 cidades, Santos e São Vicente na Baixada; Bertioga não aparece | Mobile Time (27/10/2026): lista sem Bertioga ✔ |
| **iFood** | Cobre a cidade (restaurantes com página pública em Centro, Maitinga, Vista Linda e Indaiá) | Não consegui abrir; marcado como FATO pelo Gemini |

## O que muda
- **A narrativa "preparar para a chegada de Keeta/99Food" cai:** a **99Food já chegou**. Atualizei o painel (catálogo e recomendação para comida) e o guia: 99Food é segunda opção real; Keeta só se aparecer no app.
- **Cuidado com emprego:** a Keeta continua sem cobertura confirmada: **não recrutar entregadores para Keeta**. A 99Food opera, mas isso é um canal de terceiros, não emprego do Maré.
- **Comissão e poder de barganha:** com iFood e 99Food ativos, o argumento de "dois apps para negociar" passa a valer já. Mas as condições de entrada são promocionais e mudam.

## Problemas do arquivo
1. **CSV quebrado:** o campo `trechos` do iFood e da Keeta usa `;` dentro do campo e as linhas ficaram com 9 colunas em vez de 7. Limpei (separador ` | `) e acrescentei ao prompt-base a regra "nunca usar `;` dentro de campo".
2. **`tipo_info = FATO` em linhas `NAO_ENCONTRADO`:** passa a ser `NAO_APLICA` (regra nova no prompt).
3. **Números não conferidos:** "raio de 5 km", "mais de 1,5 mil restaurantes" e "10 mil entregadores" não aparecem na página do G1 que ele cita (só a cidade aparece). Tratar como **não verificados**.
4. **Cobertura por trecho (T1/T2/T3):** só se confirma digitando um CEP no app. Os 6 restaurantes do iFood são amostra, não censo; nenhum está provadamente na Vilinha estrita.

## Teste de 15 minutos (você, no celular)
1. Instale ou abra **iFood, 99Food e Keeta**; digite um CEP de **T1** (perto da balsa), um de **T2** (Av. Anchieta) e um de **T3** (Indaiá).
2. Anote para cada app/CEP: aparece restaurante? quantos? tempo estimado? taxa de entrega?
3. Isso vale mais que qualquer pesquisa: é a cobertura real.

## Próximo passo
**M7 (logística)** e depois **M2 (lanchonetes no T1)**. Com a 99Food ativa, o inventário de lanchonetes deve incluir a coluna "está no iFood/99Food?".
