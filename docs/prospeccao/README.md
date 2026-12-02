# Prospecção assistida: achar e validar negócios de Bertioga

Objetivo: montar a **lista dos primeiros lojistas e quarteirões** com dados públicos, sem inventar nada.

> **Para a região central (Vilinha → Indaiá):** use [`prompt-gemini-regiao-central.md`](prompt-gemini-regiao-central.md), com 10 módulos.

## Fluxo em 4 passos
1. **Gemini acha candidatos** (`prompt-gemini.md`): nome, bairro, canais que já usa, palpite de degrau da escada.
2. **Humano confirma o CNPJ** (consulta pública da Receita ou conversa com o dono).
3. **Script valida** (`scripts/validar_cnpj.py`): dígitos verificadores, situação ATIVA, MEI sim/não, CNAE, município. Foi testado: CNPJ inventado é barrado, CNPJ real volta com situação e município.
4. **Visita e entrada no painel:** loja confirmada vira cadastro no modo mutirão; o degrau sugerido vira ponto de partida.

## Ferramentas de conferência
- `scripts/validar_cnpj.py` — valida CNPJ na Receita.
- `scripts/checar_links.py` — confere se cada `fonte_url` abre e se a página cita o assunto. Teste com o M1: 49 linhas, 35 links únicos, todos abriram.

## Por que não deixar só o Gemini
Modelos de linguagem erram ou inventam telefone, CNPJ e endereço. O Gemini é ótimo para *achar* no Google; a *verdade* vem da Receita e da visita. Por isso o prompt manda escrever `NAO_ENCONTRADO` em vez de chutar, e o script barra CNPJ com dígito errado.

## LGPD e boa conduta (confirmar com o jurídico)
- Mesmo sendo dado público, **MEI é pessoa física**. Use só dados **comerciais** (telefone comercial, endereço do estabelecimento). Nada de CPF, residência ou telefone pessoal.
- **Finalidade clara:** convite para programa de apoio. Guarde só o necessário e apague quem pedir (base legal provável: legítimo interesse, a validar).
- **Primeiro contato identifica quem somos e oferece sair:**
  > "Olá! Sou [nome], do Projeto Maré, um programa que ajuda comerciantes de Bertioga a vender mais, de graça no começo. Posso te contar em 2 minutos? Se não quiser receber mais mensagens, é só responder SAIR."
- **Nunca** pedir senha, código de SMS ou dinheiro. Prefira visita presencial, com crachá e indicação de associação/Sebrae.
- Não publicar a lista. Compartilhe só com quem faz a visita.

## Limites
- Gemini acessa o Google Maps melhor que este ambiente: por isso o prompt está pronto para você rodar lá.
- A API pública usada pelo script tem limite de consultas: o script espera 1,2 s por CNPJ.
- Se a base da Receita não trouxer município como "BERTIOGA" (ex.: matriz em outro lugar, filial em Bertioga), a linha vai para checagem humana, não é descartada.
