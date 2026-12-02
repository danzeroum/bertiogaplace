# Revisão do M1 (delimitação) — resposta do Gemini de 02/12/2026

> A resposta bruta (≈ 50 linhas CSV) não foi guardada no repositório; os pontos úteis estão aqui. Revisão feita comparando o texto com buscas públicas. **Não é verificação completa.**

## Veredito
**Bom ponto de partida, ainda não confiável como base.** Estrutura e honestidade boas (separou FATO de INFERENCIA, listou lacunas, não inventou polos). Mas há fonte trocada, fonte fraca marcada como FATO e trechos sem fonte.

## Limites adotados (inferência operacional do Gemini)
| Trecho | Do… | …ao |
|---|---|---|
| **T1 · Vilinha** | Terminal da balsa (Av. Vicente de Carvalho, Av. Henrique Costabile) | Forte São João; núcleo histórico (R. Jorge Ferreira, R. Rafael Costabile, início da Av. Tomé de Souza, Casa da Cultura); transição na R. Luiz Pereira de Campos |
| **T2 · Centro expandido** | Praça Vicente Molinari / transição de T1 | Fim de Vista Linda (Av. Anchieta ~ nº 8.300–8.619, Av. Eng. Eduardo Correa da Costa Júnior). Sul: orla da Enseada (Av. Tomé de Souza). Norte: Rio–Santos (SP-055). Inclui Av. 19 de Maio |
| **T3 · Indaiá** | Fim de Vista Linda | Cantão do Indaiá; Portal Riviera–Indaiá; Av. Waldemar Costa Filho |

**Nota do Gemini:** "Vilinha" e "Centrinho" não são bairros oficiais. O bairro oficial é **Centro**, seguido de Albatroz, Maitinga, Rio da Praia, Jardim Rafael, Vista Linda e Indaiá (não conferi). Usar o nome oficial na planilha e manter "Vilinha" como apelido de T1.

## Problemas encontrados
| Linha | Problema | Gravidade |
|---|---|---|
| Parque dos Tupiniquins | **Fonte trocada:** link é uma página da Buser sobre Praia de Maitinga. O parque existe (Lei municipal 585/2004, no entorno do Forte São João) — trocar a fonte pela lei da prefeitura | Média |
| Praia da Vista Linda | Mesma fonte da Buser sobre Maitinga: não prova a afirmação | Média |
| Av. 19 de Maio (T2) | Fonte é listagem de imóveis (ZAP), marcada **FATO**. Deveria ser INFERENCIA ou fonte oficial | Média |
| Ruas Jorge Ferreira e Rafael Costabile | Fonte é aviso de interdição; a frase "circulação até a Av. Anchieta" extrapola a fonte | Média |
| "Rua José Carlos Pace" (início de T3) | **Aparece só no texto, sem linha nem fonte.** A rua existe em Vista Linda (listagem escolar e CEP), mas o bairro varia entre fontes | Média |
| Av. Waldemar Costa Filho / Portal Indaiá | **Inconsistência:** a tabela diz "fim da Rodovia Mogi–Bertioga", o texto diz "junto à Rio–Santos". Não consegui confirmar o Portal Indaiá nem esse logradouro | Alta |
| Feira do Bem (Av. Vicente de Carvalho, 44) | Não consegui confirmar a inauguração na busca; **não é erro comprovado**, só não verificado | Baixa |
| Limpeza | O texto veio com resíduo da interface ("Clique para abrir o painel lateral…") | Baixa |

## Achados úteis para o projeto (hipóteses a confirmar com a prefeitura)
- **Receptivo Turístico** inaugurado em nov/2026, pelo título "para estimular consumo local e ampliar permanência de visitantes" → possível aliado no M5.
- **Marca "do Bem" da prefeitura** aparece em Feira do Bem, Vila do Bem Indaiá e Sementes do Bem. Se for um programa único, **alinhar o nome da marca** (hoje "Maré", "Bertioga Digital", "Feito em Bertioga").
- **Mercado Municipal de Pescados**, em modernização: pescadores e comércio de alimentos.
- **Dois portões de entrada:** balsa (T1) e Terminal Rodoviário (Vista Linda, T2/T3). Relevante para fluxo e logística (M7, M8).
- **Portal Riviera–Indaiá** (jul/2026): nova ligação com a Riviera de São Lourenço.

## Antes de usar o M1
1. Peça ao Gemini o **M10 (auditoria)** nas linhas marcadas e a correção do Portal Indaiá/Waldemar Costa Filho:
```
Execute o MÓDULO 10 (AUDITORIA) nestas linhas do M1: Parque dos Tupiniquins; Praia da Vista Linda; Avenida 19 de Maio; Rua Jorge Ferreira e Rua Rafael Costabile; Avenida Waldemar Costa Filho e Portal Indaiá. Para cada uma, abra a fonte_url e diga: confere / não confere / não consegui abrir. Onde não conferir, troque por fonte oficial (prefeitura, lei, Diário Oficial, Google Maps do local) ou escreva NAO_ENCONTRADO. Explique a contradição sobre o "fim da Rodovia Mogi–Bertioga" versus "junto à Rio–Santos". Adicione uma linha com fonte para a Rua José Carlos Pace e diga em qual bairro ela fica.
```
2. Confira **você** no mapa: a Vilinha está onde você acha, os limites de T1/T2/T3 fazem sentido.
3. Só então siga para M5, M6 e M7.
