# Como pesquisar melhor com o Gemini (e o que ele realmente oferece)

> Pesquisa de 02/12/2026 em documentação pública do Google. **Nada abaixo foi testado por mim com a sua conta**: os testes sugeridos no fim servem para isso. Onde algo não foi confirmado, está dito.

## O que existe (e o que cada coisa dá)

| Caminho | O que oferece | Limites / dúvidas |
|---|---|---|
| **Gemini no chat** (o que você usa hoje) | Conversa livre; ele busca na Pesquisa e no Maps; fácil | Texto solto, sem identificador do lugar; você copia e cola; varia entre rodadas |
| **API do Gemini com "Grounding with Google Maps"** | Ferramenta de Maps na própria chamada: o modelo consulta lugares, avaliações, fotos, endereços e horários. Disponível desde 17/10/2025. A resposta traz **fontes estruturadas** (`uri`, `placeId`, `title`) e aceita latitude/longitude como contexto. Pode ser **combinada com Google Search** na mesma chamada | Requer chave de API e um pouco de código. O Google avisa que o resultado "pode diferir das condições reais". Nomes de modelo variam entre páginas da documentação: conferir a lista atual |
| **Places API (New)**: Text Search / Nearby Search | **Dado estruturado direto do Maps**, sem o modelo "interpretar": nome, endereço, status do negócio, telefone, site, nota. Você escolhe os campos | Telefone e site pertencem a faixas de cobrança mais caras (Enterprise); o nome das faixas mudou, confira a página de preços. Há **regras de uso e armazenamento** dos dados do Google a ler antes de montar base própria |
| **"Ask Maps"** (Gemini dentro do Google Maps) | Pergunta em linguagem natural sobre lugares, usando base de lugares e avaliações. Lançado em mar/2026 | Anunciado para **EUA e Índia**; não achei confirmação para o Brasil. Testar no seu celular |
| **Deep Research** | Pesquisa em vários passos, boa para perguntas abertas (apoio, notícias, regras) | **Não achei confirmação** de que use o Maps; não serve para inventário de lojas |
| **Visita e multiplicadores** | Única forma de achar ambulante, banca e informal | Mais lenta |

## Arquitetura que eu recomendo ("vários caminhos, cada um no que faz melhor")

1. **Fatos do lugar → Maps/Places** (ou a ferramenta Maps do Gemini). Nome, endereço, telefone, site, nota, aberto/fechado e o `placeId` vêm do Google, não da memória do modelo.
2. **Julgamento → Gemini.** Classificar segmento, sugerir o degrau da escada, resumir, ranquear categorias. Sempre marcado como INFERENCIA.
3. **CNPJ → Receita** (`scripts/validar_cnpj.py`). Nunca o modelo.
4. **Link → conferidor** (`scripts/checar_links.py`). Nota: o iFood bloqueia robôs; conferir no app.
5. **Verdade final → visita** do multiplicador.

Isso corrige o que vimos no M1 e no M6: o Gemini erra mais quando "lembra" do que quando "busca". Quanto mais o dado vier de uma ferramenta com identificador, mais fácil auditar.

## Acrescente ao prompt (estratégia de busca, vale para o M2)

```
ESTRATÉGIA DE BUSCA (siga a ordem e registre o caminho):
1. Busque no Google Maps: categoria + trecho. Anote nome e link do Maps.
2. Para cada negócio, abra o site ou o Instagram do próprio negócio e confirme telefone/WhatsApp, horário e o que vende.
3. Se Maps e site/Instagram divergirem, use a fonte mais recente e marque "divergente".
4. Só considere "alta" a confiança se houver 2 fontes independentes (ex.: Maps + Instagram). Com 1 fonte, "media". Sem confirmação, "baixa".
5. Se após 3 tentativas um campo não aparecer, escreva NAO_ENCONTRADO e siga. Não insista nem deduza.
Acrescente ao CSV as colunas: caminho_usado (ex.: maps+instagram), confianca (alta/media/baixa), divergente (SIM/NAO).
```

## Testes para fazer (1 hora no total)

1. **Mesma lista, três métodos:** 10 lanchonetes do T1 pelo (a) Gemini no chat, (b) API com Maps + Search e (c) Places Text Search. Compare: nomes que cada um acha, telefones que conferem à mão, quantos têm link.
2. **Ask Maps:** abra o Google Maps no seu celular e veja se aparece a opção; teste "lanchonete aberta agora perto da balsa".
3. **Medir:** acertos de telefone/endereço (de 10), tempo e custo. Decidir qual método fica.

Com chave de API, o modelo `scripts/gemini_maps_prospect.py` roda o teste (b). **Está sem teste**: `--dry-run` só mostra a requisição.

## Cuidados
- **Termos do Google Maps Platform:** as regras de **cache/armazenamento e uso de dados de lugares** limitam o que se pode guardar em base própria (em geral o `placeId` é a parte reaproveitável). **Ler antes de montar a lista.** Não usar raspagem.
- **LGPD:** MEI é pessoa física; só dados comerciais.
- **Custo:** a faixa de telefone/site da Places API é paga; ver preços e cota gratuita atuais.
- **Cobertura do Maps no informal:** subestima ambulantes e bancas.

## Não confirmado
- Disponibilidade do **Ask Maps** e da **ferramenta Maps do Gemini** no Brasil e em português.
- Se o **Deep Research** consulta o Maps.
- Faixa de preços atual e a cota gratuita da Places API.
- Qual modelo do Gemini aceita a ferramenta Maps hoje.
