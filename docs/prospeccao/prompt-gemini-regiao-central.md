# Prompt completo para o Gemini — região central de Bertioga (Vilinha → Indaiá)

> Cole o **PROMPT-BASE** uma vez. Depois mande **um módulo por vez**: "Execute o MÓDULO 2 para a categoria X no trecho T2". Respostas longas pioram a qualidade; módulos curtos funcionam melhor.
> O Gemini **levanta e organiza**. A verdade vem de: Receita (`scripts/validar_cnpj.py`), visita presencial e sua conferência dos links. Primeiro teste sugerido no fim deste arquivo.

## PROMPT-BASE

```
Você é analista de pesquisa de um programa social que ajuda o pequeno comércio de Bertioga (SP) a vender mais. Vou pedir levantamentos da REGIÃO CENTRAL de Bertioga, no corredor que vai da VILINHA até o INDAIÁ.

DEFINIÇÃO DA ÁREA
- Corredor: da VILINHA ao INDAIÁ. "Vilinha" é o centro da cidade, a vila logo após o desembarque da balsa Guarujá → Bertioga (confirmado pelo morador; use fontes para localizar o ponto exato e liste as ruas).
- Divida em 3 trechos: T1 = Vilinha (desembarque da balsa e a vila/centro ao redor, a porta de entrada de quem chega do Guarujá); T2 = Centro expandido (do entorno da Vilinha até antes do Indaiá, incluindo o Centrinho e a orla central); T3 = Indaiá e entorno.
- Diga quais ruas/avenidas e praias usou como limite de cada trecho. Não invente nomes de ruas: só use o que aparece no Google Maps ou em fonte oficial.
- Trate a balsa como âncora: terminal de desembarque, filas e fluxo de pessoas e veículos são relevantes para os módulos M1, M7 e M8.

REGRAS OBRIGATÓRIAS
1. Use só informação pública e verificável: Google Maps/Pesquisa, sites e redes do próprio negócio, páginas oficiais (prefeitura, Sebrae, Correios, IBGE, plataformas de entrega). Nada de memória sem fonte.
2. Cada linha ou afirmação deve ter "fonte_url" e "data_consulta" (AAAA-MM-DD). Sem fonte, não escreva.
3. Dado não encontrado: escreva exatamente NAO_ENCONTRADO. Nunca invente telefone, CNPJ, endereço, nota, horário, contagem ou cobertura de aplicativo.
4. Separe FATO (está na fonte) de INFERENCIA (sua conclusão). Marque em uma coluna "tipo".
5. Contagens do Google Maps NÃO são censo: informe "contagem aproximada" e diga como contou e o que pode faltar.
6. Privacidade: só dados COMERCIAIS (nome fantasia, endereço do estabelecimento, telefone/WhatsApp comercial publicado). Proibido: CPF, endereço residencial, telefone pessoal, nome de clientes, texto de avaliações, menores de idade.
7. Ignore redes nacionais/franquias grandes e negócios encerrados, salvo quando eu pedir.
8. Nunca use ponto e vírgula (;) dentro de um campo: separe itens com " | ". Cada linha deve ter exatamente o número de colunas do cabeçalho. Quando o valor for NAO_ENCONTRADO, escreva tipo_info = NAO_APLICA (e não FATO).
9. Responda só com o que o módulo pede, em tabela CSV (separador ;) ou lista curta. Termine sempre com "LACUNAS:" listando o que não achou.

CATEGORIAS (use exatamente estes nomes em "categoria")
Alimentação: lanchonete; restaurante; bar/quiosque; padaria/confeitaria; ambulante de comida; sorveteria/açaí.
Comércio de produto: vestuário/moda praia; calçados/acessórios; artesanato/souvenir; minimercado/mercearia; bebidas/adega; farmácia; pet shop; material de construção; papelaria/presentes; ótica/relojoaria; floricultura; eletrônicos/celular.
Serviço: cabeleireiro/barbearia; manicure/estética; academia/estúdio; oficina/mecânica; lavanderia; escola/curso; imobiliária/aluguel de temporada; hospedagem (pousada/hotel/hostel); turismo/passeios náuticos; fotografia/eventos.
Segmento: "produto" (vende coisas), "alimentacao" (comida/bebida) ou "servico" (serviço).

MÓDULOS (eu direi qual executar)
M1 DELIMITAÇÃO — por trecho: ruas/avenidas principais, praias, pontos de referência (praças, mercado, terminal, escolas, igrejas, unidades de saúde), e os polos comerciais com nome. Colunas: trecho;tipo;nome;descricao;tipo_info;fonte_url;data_consulta.
M2 INVENTÁRIO — até 25 negócios por categoria e trecho (no primeiro teste, 10). Colunas (27): nome_fantasia;categoria;segmento;trecho;bairro_oficial;rua;endereco_comercial;telefone_comercial;whatsapp_publicado;instagram;site;nota_google;qtd_avaliacoes;horario;tem_whatsapp_no_perfil;tem_instagram;tem_site;sinal_de_mei;cnpj_publicado;degrau_sugerido;no_app_entrega;caminho_usado;confianca;divergente;tipo_info;fonte_url;data_consulta.
 • no_app_entrega: iFood, 99Food, ambos, nenhum ou NAO_VERIFICADO (só com página pública do app). • tipo_info: FATO, INFERENCIA ou NAO_APLICA (use NAO_APLICA quando o valor-chave for NAO_ENCONTRADO). • sinal_de_mei: SIM/NAO/INCERTO (palpite; será validado na Receita). • degrau_sugerido: 1 sem WhatsApp no perfil; 2 tem WhatsApp mas Maps incompleto; 3 WhatsApp e Maps completos; 4 parece ter CNPJ/loja estruturada; 5 já vende online. • cnpj_publicado: só se estiver escrito no site/perfil.
M3 RESUMO POR CATEGORIA — a partir do M2 já feito (peça que eu cole): contagem aproximada, % com WhatsApp no perfil, % com Instagram, % com site, nota mediana, observando o tamanho da amostra (n). Colunas: categoria;segmento;trecho;n;contagem_aproximada;pct_whatsapp;pct_instagram;pct_site;nota_mediana;tipo_info;como_contou.
M4 ADEQUAÇÃO AO PILOTO — ranqueie as categorias para o primeiro teste usando só os dados do M3 e estes critérios: densidade (muitos negócios próximos), baixo digital (pct_whatsapp/instagram baixos), recorrência de compra, facilidade de ensinar, e se serve ao modelo A (assinatura) ou B (por pedido). Dê nota 1–5 por critério, justifique cada nota citando o dado e marque tudo como INFERENCIA. Termine com as 3 categorias recomendadas.
M5 ECOSSISTEMA DE APOIO — entidades e endereços oficiais em Bertioga: associação comercial, Sebrae Aqui, Sala do Empreendedor/Poupatempo, secretarias da prefeitura ligadas a comércio/turismo/emprego, CDL, sindicatos, projetos de capacitação. Colunas: entidade;servico;endereco;horario;contato_publico;fonte_url;data_consulta.
M6 COBERTURA DE ENTREGA — iFood, Keeta e 99Food: há cobertura em Bertioga? Em quais bairros do corredor? Cite a página oficial, notícia ou o próprio app. Se não achar evidência, escreva NAO_ENCONTRADO (não conclua que não há). Colunas: plataforma;cobre_bertioga;trechos;evidencia;fonte_url;data_consulta.
M7 LOGÍSTICA — agências dos Correios, pontos de coleta/retirada (PUDO), transportadoras, motoboys/serviços de entrega com site ou perfil comercial, e mercadinhos/farmácias que poderiam virar ponto de coleta (apenas liste, sem convidar). Colunas: tipo;nome;trecho;endereco_comercial;contato_comercial;horario;fonte_url;data_consulta.
M8 TEMPORADA E FLUXO — eventos, feriados e atrações do corredor com datas publicadas; horários de pico do Google (se visíveis) de 5 locais âncora; meses de maior e menor movimento segundo fontes oficiais. Colunas: item;periodo;local;fonte_url;data_consulta;tipo_info.
M9 CANDIDATOS A QUARTEIRÃO — proponha 3 a 5 trechos de rua (6 a 12 lojas vizinhas, mistura de categorias) para os primeiros multiplicadores, usando só dados do M2/M3. Colunas: candidato;rua_inicio;rua_fim;n_lojas;categorias;pct_whatsapp;justificativa;tipo_info.
M10 AUDITORIA — releia as linhas que eu colar, abra cada fonte_url e responda por linha: confere / não confere / não consegui abrir. Corrija ou marque NAO_ENCONTRADO onde não conferir.

Quando eu disser "Execute o MÓDULO N [parâmetros]", faça só esse módulo. Se faltar algum dado meu, pergunte antes. Confirme em 2 linhas como entendeu a área antes do primeiro módulo.
```

> **Para M2:** use também a *estratégia de busca* de [`como-pesquisar-com-gemini.md`](como-pesquisar-com-gemini.md) (ordem de fontes, confiança e colunas `caminho_usado`, `confianca`, `divergente`).

## Como rodar (ordem recomendada)
1. **M1** (delimita a área) → confira se a Vilinha ficou onde você espera.
2. **M5, M6, M7** (apoio, apps, logística): rápidos e pouco ambíguos.
3. **M2** por categoria × trecho, **começando pelas 6 categorias mais prováveis** (lanchonete, restaurante, cabeleireiro/barbearia, vestuário/moda praia, minimercado/mercearia, manicure/estética) e **T1 (Vilinha)** primeiro, por ser a porta de entrada.
4. **M3 → M4 → M9**: resumo, adequação e quarteirões candidatos.
5. **M10** em amostra de 10 linhas por rodada (auditoria). Depois rode `scripts/validar_cnpj.py` nas que têm CNPJ confirmado.

## Primeiro teste (pequeno, para aprender)
- **Escopo:** M1 + M2 de **1 categoria** (sugestão: lanchonete) **no T1 (Vilinha)**.
- **Conferir à mão 10 linhas:** abrir `fonte_url`, comparar nome, endereço e telefone.
- **Critérios para seguir:** ≥ 80% das linhas com link que abre e dado conferido; nenhuma linha com telefone/CNPJ inventado; Gemini disse `NAO_ENCONTRADO` onde não achou.
- **Se falhar:** reduzir para 10 negócios por rodada e pedir M10 logo depois.
- **Registrar:** tempo gasto, % de acerto, o que o Gemini errou. Isso decide quanto da prospecção vale automatizar.

## Cuidados
- Mesmo dado público: MEI é pessoa física. Use só dados comerciais e não publique a lista.
- A contagem pelo Maps subestima informais e ambulantes; eles entram melhor por visita e pelos multiplicadores.
- As notas do M4 são **inferência**: servem para decidir o teste, não para provar nada.
