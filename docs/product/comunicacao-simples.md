# Projeto Maré para quem tem a banca mais simples

> Regra: **se a dona da barraca não consegue, o produto não está pronto.** O discurso muda conforme a maturidade da pessoa — mas a base é sempre a mais simples.

## 1. O erro da primeira versão

A pesquisa e o guia de inscrições partiam de alguém com CNPJ, conta PJ, NF-e, selfies e 7 passos por canal. Isso serve ao lojista maduro, **não** à banca simples. O painel completo continua existindo, mas agora é o degrau avançado.

## 2. O modelo: ajudante de bairro + escada

O desenho chinês não deixou cada vendedor aprender sozinho: pôs **uma pessoa da própria comunidade** para ajudar (o programa de "parceiros de aldeia" da Alibaba é a referência; números e detalhes a confirmar antes de citar). No Maré:

- **Ajudante Maré** (agente de bairro): pessoa conhecida da comunidade que senta com o lojista, faz o passo junto e registra o progresso. É também **emprego local** (jovens, aposentados) — hipótese de remuneração por loja ativa, a fechar no plano de receitas.
- **O lojista faz pouco e vê pouco:** uma tela, um passo, um botão.

### Quatro níveis de autonomia
| Nível | Quem é | Como usa | O que o Maré faz |
|---|---|---|---|
| **0** | Não usa celular sozinho | O ajudante faz **com** a pessoa, no balcão, e a pessoa só confirma | Modo Simples no celular do ajudante |
| **1** | Só usa WhatsApp, fala e manda áudio/foto | Manda foto e áudio; recebe respostas curtas e em áudio | Mensagens-modelo (seção 5) |
| **2** | Usa o celular com segurança | Modo Simples sozinho: um passo por vez, botão "Já fiz" | Escada de 5 degraus |
| **3** | Já vende, tem CNPJ | Painel Completo, simulador, números do mês | Canais, marketplaces, indicadores |

A pessoa **sobe de nível quando quiser**; nada obriga.

## 3. A escada (o que o Modo Simples ensina)

1. 💬 **WhatsApp de loja** — o cliente já está lá.
2. 📍 **Apareça no mapa** — Google Maps.
3. 🔳 **Receba pelo Pix com QR** — vitrine Maré.
4. 🪪 **Tenha seu MEI** — com apoio do Sebrae Aqui / Sala do Empreendedor.
5. 📦🛵📸 **Dar o salto** — conforme o que vende: Brasil todo (produto), entrega (comida), redes (serviço).

Por que nessa ordem: **os degraus 1–3 não pedem CNPJ.** Marketplaces só aparecem depois de formalizar — corrige o furo anterior (mandar cadastrar sem CNPJ).

## 4. Regras de linguagem

- Frase de **até 8 palavras**, verbo no começo: "Abra o Google Maps."
- **Um passo por tela.** Nunca lista de 7 itens.
- Sempre **ícone + cor + palavra** (não depender só de ler). Botão de **🔊 Ouvir** em cada passo.
- Letra grande (botão A+), botões de 64 px, contraste alto.
- Sem sigla: nada de "CNPJ", "marketplace", "Seller Center", "comissão", "onboarding", "split", "GMV".
- Quando o termo é inevitável, traduzir uma vez e repetir sempre igual.

| Em vez de | Diga |
|---|---|
| Marketplace | Loja grande da internet |
| Comissão | Parte que a loja grande leva |
| Cadastro / onboarding | Abrir sua conta |
| Pix com split | Pix que já separa a sua parte |
| Taxa por pedido | Valor por venda feita |
| MEI | Seu registro de pequeno negócio |
| Status | Em que passo você está |

## 5. Mensagens-modelo (nível 1 — WhatsApp)

Sempre curtas, com 1 pergunta, e **resposta aceita em áudio ou foto**.
1. *Boas-vindas:* "Oi, Rita! Sou o ajudante da Maré. Vou te ajudar a vender mais. Posso te ligar hoje? 👍 ou 👎"
2. *Pedir foto:* "Tire uma foto do seu produto mais vendido e mande aqui. Pode mandar o preço em áudio."
3. *Lembrete de passo:* "Rita, falta 1 passo: ponha o horário no WhatsApp. Quer que eu te ajude agora? ✔️"
4. *Comemoração:* "Parabéns! Seu WhatsApp de loja está pronto. 🎉 Próximo: aparecer no mapa."
5. *Segurança (fixa em toda conversa):* "Nunca me diga sua senha nem o código que chega por mensagem. Ninguém da Maré vai pedir."

## 6. Segurança e confiança

- **Senha e código de SMS nunca vão para o ajudante.** Ele ensina; a pessoa digita.
- Ajudante **identificado** (crachá/colete e nome na lista da associação); cadastro só pelos endereços oficiais.
- Nada de "pague para liberar vaga": o Modo Simples repete o aviso.
- Dados só no aparelho; envio ao operador é consentido (ver `docs/security-lgpd.md`).

## 7. Como saber se funciona (teste de usabilidade)

Antes de lançar: **5 pessoas reais** de níveis 0–2, em banca de verdade, sem explicar nada.
- **Tarefas:** (1) dizer em qual degrau está; (2) fazer o próximo passo; (3) anotar uma venda; (4) pedir ajuda.
- **Critério:** ≥ 4 de 5 completam as tarefas 1–3 sozinhas em até 3 minutos, ou o texto/ícone é reescrito.
- **Medir no piloto:** % que chega ao degrau 2 em 14 dias, abandono por degrau, pedidos de ajuda por loja, horas do ajudante por loja.

## 8. O que já está no repositório

- `painel/` → aba **Simples** (padrão ao abrir): perfil em 3 botões grandes, escada de 5 degraus, "Já fiz", 🔊 Ouvir, 🆘 Pedir ajuda (WhatsApp do operador), "+1 Vendi", letra grande.
- Concluir um degrau atualiza o canal correspondente (e "MEI") — o **quadro do operador** continua enxergando tudo.
- **Ainda não feito:** voz para *entrada* (falar em vez de digitar), foto direto no painel, mensagens automáticas por WhatsApp, tela de ajudante com várias lojas no mesmo aparelho.
