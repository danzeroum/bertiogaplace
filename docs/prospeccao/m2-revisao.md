# Revisão do M2 — lanchonetes no T1 (primeiro teste, 10 negócios) — 03/12/2026

> Dados: `dados/m2-lanchonete-t1-2026-12-03.csv` (limpo, com coluna `revisao`) e `_bruto.csv`. Telefones de 3 barracas/quiosques sem canal externo foram removidos do repositório (podem ser números pessoais). Conferência: `scripts/checar_links.py` + 2 buscas públicas (inconclusivas).

## Resultado do teste (método: Gemini no chat, só Maps)
| Critério combinado | Resultado |
|---|---|
| ≥ 80% das linhas com link que abre | **60%** (6 de 10 têm link e **todos abrem**; 4 sem canal externo) |
| Nenhum telefone/CNPJ inventado | **Não verificado.** Nenhum CNPJ inventado (todos `NAO_ENCONTRADO`); telefones **precisam de conferência no celular** |
| Disse `NAO_ENCONTRADO` onde não achou | **Sim**, e honesto nas LACUNAS |
| CSV correto (27 colunas, sem `;` quebrando) | **Sim**: 10 linhas × 27 colunas |

**Leitura:** formato e honestidade bons. Mas só usou o Maps (o próprio Gemini admite) e **não seguiu os passos 2–3 da estratégia** (abrir site/Instagram do negócio). Os 6 links são o que o Maps já mostra, não confirmação independente. Como esperado para o chat, **nada aqui prova ainda que telefone e endereço estão certos**.

## O que o resultado diz sobre a escada
Dos 10 lanchonetes: **4 no degrau 1** (Barraca do Japa, Pastel e Lanches do Carioca, Come Come, Segunda Parada: só aparecem no Maps, sem WhatsApp no perfil nem canal próprio), **2 no degrau 3** (Instagram + WhatsApp no Maps), **4 no degrau 5** (cardápio online: Casa do Pastel, Burgers On Fire, Seu Coxinha e B8). **Os alvos do modo Simples são os 4 do degrau 1**: Japa e Carioca ficam perto da balsa (T1).

## Problemas (e como tratei)
1. **`tipo_info` veio "FATO | INFERENCIA (mei e degrau)"** em todas as linhas: não é um valor válido e mistura campos. Manter assim no bruto; a regra futura: uma coluna por inferência (`sinal_de_mei` e `degrau_sugerido` já são palpites).
2. **`no_app_entrega`:** 9 linhas com `NAO_ENCONTRADO`; o certo é `NAO_VERIFICADO`. Corrigi no limpo. Só o Seu Coxinha tem "SIM (iFood)", vindo do M6.
3. **Bonna Burger × @dbonnasburguer:** nome e Instagram divergem; **conferir** se são o mesmo negócio.
4. **Seu Coxinha:** pode ser rede/franquia (regra 7 exclui redes); busca pública inconclusiva. O Gemini excluiu a Mordidela pelo mesmo motivo.
5. **Borda T1/T2:** Seu Coxinha (Av. Anchieta, 1183), B8 e Segunda Parada ficam no limite; o Gemini avisou.
6. **Barracas e Feira do Bem:** o Maps pouco registra os boxes internos da Feira do Bem e as barracas da frente da balsa. **Só se acha a pé.**
7. **Dados menores:** "Come Come" tem só 1 avaliação (evidência fraca de atividade), "1.3K" virou 1300, nome truncado em "Segunda Parada".

## Próximos passos (em ordem)
1. **Você, 10 minutos no Maps do celular:** confira telefone e endereço de **Barraca do Japa**, **Júnior's** e **Casa do Pastel** (3 de perfis diferentes). Anote acertos e erros.
2. **Rodar os mesmos 10 pelo método da API** (Maps + Search) ou testar o Ask Maps no celular. Comparar acertos.
3. **Visita a pé** a Japa e Carioca (degrau 1), e olhar a Feira do Bem: é o primeiro uso real do kit do multiplicador.
4. **Validar CNPJ** só depois de falar com o dono (`scripts/validar_cnpj.py`).
