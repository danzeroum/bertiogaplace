# Prompt único para o Gemini — mapear negócios de Bertioga no Google

> Use no Gemini com acesso ao Google Maps/Pesquisa ligado. Rode **uma categoria + um bairro por vez** (ex.: "salão de beleza" + "Centro"). Cole o prompt abaixo trocando `{CATEGORIA}` e `{BAIRRO}`.
> **Regra de ouro:** o Gemini **acha candidatos**; quem **confirma** é o script `scripts/validar_cnpj.py` (Receita). Nunca confie em CNPJ escrito pelo Gemini sem validar.

```
Você é um assistente de pesquisa para um programa social de apoio ao pequeno comércio de Bertioga (SP).
Tarefa: liste até 25 negócios da categoria "{CATEGORIA}" no bairro "{BAIRRO}", em Bertioga/SP, que aparecem no Google Maps.

REGRAS (obrigatórias):
1. Use SOMENTE informação que aparece publicamente no perfil do negócio no Google, no site ou no Instagram do próprio negócio. Não invente nada.
2. Se um campo não estiver visível, escreva exatamente: NAO_ENCONTRADO. Nunca tente adivinhar telefone, CNPJ ou endereço.
3. CNPJ: só preencha se estiver escrito no site/perfil do negócio. Não deduza nem complete números.
4. Telefone: só o telefone ou WhatsApp COMERCIAL publicado no perfil. Não busque números pessoais. Não inclua CPF, nome de familiares, nem endereço residencial que não seja o do estabelecimento.
5. Para cada linha, inclua em "fonte_url" o link de onde tirou os dados (link do Google Maps do negócio).
6. Ignore redes grandes, franquias nacionais, órgãos públicos e negócios encerrados.
7. Não inclua nenhuma opinião nem nome de cliente que tenha avaliado.

SAÍDA: apenas uma tabela CSV com separador ponto e vírgula (;), sem texto antes ou depois, com este cabeçalho exato:
nome_fantasia;categoria;bairro;endereco_comercial;telefone_comercial;whatsapp_publicado;instagram;site;nota_google;qtd_avaliacoes;horario;tem_whatsapp_no_perfil;tem_instagram;tem_site;sinal_de_mei;cnpj_publicado;segmento;degrau_sugerido;fonte_url

Como preencher os campos calculados:
- sinal_de_mei: SIM se o negócio parece pequeno e individual (poucas avaliações, sem site próprio, nome de pessoa no título, perfil simples); NAO se parece loja estruturada; INCERTO nos demais. É só um palpite, será validado depois.
- segmento: produto (vende coisas), alimentacao (comida/bebida) ou servico (serviço).
- degrau_sugerido: 1 se não tem WhatsApp no perfil; 2 se tem WhatsApp mas não aparece bem no Maps; 3 se tem WhatsApp e Maps completos; 4 se já parece ter CNPJ/loja estruturada; 5 se já vende online.
- tem_*: SIM ou NAO.
```

## Depois do Gemini
1. Salve a saída como `.csv` (veja `modelo-prospeccao.csv`).
2. Procure o CNPJ **oficial** de cada candidato na consulta pública da Receita ou com o próprio dono na visita. Coloque na coluna `cnpj`.
3. Rode a validação:
   ```bash
   python3 scripts/validar_cnpj.py prospeccao.csv prospeccao_validada.csv
   ```
4. Use só as linhas com `cnpj_valido = SIM`, `situacao_receita = ATIVA` e `bate_bertioga = SIM`. As demais voltam para checagem humana.
