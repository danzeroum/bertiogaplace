# Revisão do M7 (logística) — Gemini, 02/12/2026

> Dados: `dados/m7-logistica-2026-12-02.csv` (29 linhas, já com colunas `caminho_usado`, `confianca`, `divergente`). **Telefones das 4 linhas de motoboy foram removidos do repositório** (`REMOVIDO_LGPD`): são pessoas físicas autônomas. Conferência: `scripts/checar_links.py` + uma busca pública.

## O que funcionou
- **A nova estratégia de busca pegou:** o Gemini preencheu `caminho_usado`, `confianca` e `divergente`, marcou os candidatos a ponto de coleta como **INFERENCIA** e deu confiança "baixa" a 3 linhas incertas.
- **Mapa da cidade:** 19 candidatos a ponto de coleta (farmácias e mercados), 2 do Correios, 1 transportadora com ponto (J&T), 3 transportadoras e 4 motoboys. Há farmácias e mercados nos três trechos (T2: 17 linhas; T3: 7; T1: 5).
- **Correios, Av. Anchieta 387** (CEP 11250-970) bate com diretórios de CEP; a confirmação oficial deve ser feita no localizador dos Correios.

## Problemas
1. **22 de 29 linhas tinham `;` dentro do horário** e ficaram com 13–14 colunas. Corrigi (separador ` | `). A regra já está no prompt-base do repositório; o chat do Gemini provavelmente usava a versão antiga: **colar o prompt-base de novo a cada sessão**.
2. **18 de 29 linhas sem `fonte_url`** (62%), contra a regra do prompt. Mesmo assim muitas receberam confiança **"media"**: com uma fonte só (Maps) e sem link, **não dá para auditar**. Tratar essas linhas como "baixa" até alguém abrir o Maps. É o argumento mais forte para o caminho da **API com Maps** (devolve `placeId` e link).
3. **Telefones com DDD (11) em negócio de Bertioga (DDD 13):** o dos Correios, o da Drogalis (Maps) e o do Mercado Minuto Indaiá. Podem ser números centrais ou erro. Conferir.
4. **Fonte fraca marcada como confiança alta:** a agência dos Correios cita só a página inicial do site. Ponto de coleta Albatroz vem de um diretório de terceiros.
5. **Site do BERTLOG não abriu** (status 0 no teste); o próprio Gemini marcou `divergente = SIM` nessa linha.
6. **Sem bloco LACUNAS** na colagem: não sabemos o que ele não achou (ex.: Mercado Livre, Shopee, Cainiao/AliExpress, pontos de retirada de outras redes).
7. **T1 (Vilinha) subcoberto:** só 5 linhas.

## Dados de pessoas
Os 4 motoboys são **trabalhadores autônomos**: telefone pessoal, às vezes 24 horas. Não prospectar por mensagem sem finalidade clara e sem oferecer saída. Para o projeto, eles interessam como **possíveis parceiros de entrega**, não como lista de contatos.

## Próximo passo
Pedir ao Gemini o complemento (texto abaixo) e **só então** usar os candidatos a ponto de coleta. Mas a **prioridade agora é o M2**: lanchonetes no T1, com o teste de 3 métodos.

```
Complete o MÓDULO 7. (1) Para as linhas com fonte_url NAO_ENCONTRADO, devolva o link do Google Maps de cada negócio; se não conseguir, mude confianca para baixa. (2) Confira os telefones com DDD (11) de Correios, Drogalis e Mercado Minuto Indaiá e corrija ou marque NAO_ENCONTRADO. (3) Acrescente mais 5 pontos em T1 (Vilinha) se existirem. (4) Informe se há, em Bertioga: agência ou ponto de retirada do Mercado Livre, Shopee e Cainiao/AliExpress, e lockers dos Correios. (5) Nunca use ponto e vírgula dentro de um campo; use " | ". (6) Termine com LACUNAS.
```

---

## Rodada 2 do M7 (complemento) — `dados/m7-logistica-2026-12-02_rodada2.csv`
- **Atendeu ao pedido:** +5 pontos no **T1** (Litoral Formula, Kampai Mercado, Rei Natural, Drogaria Itapanhaú, Paula Pet Shop); telefone dos Correios virou `NAO_ENCONTRADO`; linhas sem link baixaram para confiança **baixa** (3 "alta/media" a menos).
- **Retirada de outras redes:** Mercado Livre, Shopee, Cainiao/AliExpress e locker dos Correios aparecem como `NAO_ENCONTRADO`. **Isso não prova que não existem**; só que o Gemini não achou no Maps. Testar no app de cada plataforma com um CEP de Bertioga.
- **Ainda pendente:** quase todas as linhas **sem link do Maps** (o chat não os fornece); Drogalis e Mercado Minuto mantêm telefone com DDD (11), marcados `divergente = SIM`; as linhas `NAO_ENCONTRADO` continuam com `tipo_info = FATO` (deveria ser `NAO_APLICA`).
- **Conclusão:** o **chat chegou ao limite** para logística: boa lista de candidatos, mas sem identificador do lugar. Para decidir ponto de coleta, **visitar** os 3–5 melhores candidatos (farmácias e mercados no T1 e no T2, que já têm horário amplo).
