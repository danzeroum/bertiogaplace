# Adaptação do modelo chinês para Bertioga

> O que exatamente deu certo na China com o pequeno comércio rural/urbano, quais números comprovam isso, e como cada camada vira produto no Projeto Maré — sem copiar cegamente o que não faz sentido aqui.

## 1. Por que olhar para a China

Na última década a China construiu o maior mercado digital de varejo do mundo **puxando pequenos comerciantes e produtores rurais para dentro da rede**. Não foi um app mágico: foi uma pilha em camadas com coordenação pública-privada, ancorada em duas unidades: o **povoado/bairro comercial como cluster** ("Taobao Village") e o **condado como unidade de serviço público** (centros públicos de e-commerce). O Banco Mundial estudou o fenômeno justamente por ser exportável ([World Bank](https://documents1.worldbank.org/curated/en/344961574449770307/txt/E-commerce-Development-Experience-from-China.txt)).

## 2. As cinco camadas chinesas e sua tradução técnica

| # | Camada na China | Dado verificável | Tradução Maré (código/arquitetura) |
|---|---|---|---|
| 1 | Logística capilar ("expresso ao povoado", 快递进村) | **337,8 mil estações multisserviço** em vilas até out/2024 ([Science and Technology Daily](https://www.stdaily.com/web/gdxw/2024-10/17/content_244161.html)); entrega postal básica universal ([gov.cn](https://app.www.gov.cn/govdata/gov/202401/27/511612/article.html)) | Módulo `deliveries`: zonas geolocalizadas, roteirização simples, pontos de coleta parceiros, entregadores autônomos contratados sob demanda |
| 2 | Cluster produtivo conectado à plataforma ("Aldeias Taobao") | **7.780 aldeias** em 28 províncias, **+757 em um ano**, e **2.429 "cidades Taobao"** (lista oficial AliResearch 2022 via [Abeedata](https://www.abeedata.com/home/article/detail/id/18503)); juntas faturam **> R$ 70 bilhões/ano**, ~metade do varejo online rural, com **6,83 milhões de empregos** e 2,44 mi de lojas ativas ([Alibaba News](https://www.alibabanews.com/%E4%B8%AD%E5%9C%8B%E9%9B%BB%E5%95%86%E5%8F%8A%E6%B7%98%E5%AF%B6%E6%9D%91%E7%B6%93%E9%A9%97%E6%9C%89%E5%8A%A9%E6%8C%AF%E8%88%88%E6%B5%B7%E5%A4%96%E8%BE%B2%E6%9D%91/) / [AliResearch](http://www.aliresearch.com/cn/activity/recentactivities?eventCode=16390628896280576)) | "Vitrine coletiva" por bairro/zona: página única regional, mapa clicável, cross-sell entre lojas vizinhas, selos de confiança compartilhados |
| 3 | Coordenação pública por condado | **1.489 condados** com centro público de serviços de e-commerce, financiado pelo Ministério do Comércio ([MOFCOM](https://www.mofcom.gov.cn/zfxxgk/gkml/art/2024/art_93ae97e497ad41e1b182ae30cd492d62.html)) | Modelo de governança do piloto: prefeitura + associação comercial + Sebrae fornecendo treinamento, foto de cardápios, conectividade; operação privada da plataforma |
| 4 | Tráfego/venda: live commerce e conteúdo | **597 milhões** de usuários de live shopping (~jun/2024, 54,7% dos internautas) ([Centro Internacional de E-commerce da China](https://ciecc.ec.com.cn/upload/article/20250508/20250508102036216.pdf)); setor movimentou **¥5,3 trilhões** (+8,3%) em 2024 ([100EC](https://www.100ec.cn/detail--6649899.html)); varejo online nacional **¥15,5 trilhões** (+7,2%), bens físicos = 26,8% do consumo social ([NBS](https://www.stats.gov.cn/sj/zxfb/202501/t20250117_1958327.html)) | Módulo `media` + calendário promocional de temporada; produção assistida por IA (roteiro, cortes), cupons rastreáveis por loja |
| 5 | Crédito sobre rastro transacional | **MYbank** (Ant Group): **68,5 milhões** de microempreendedores atendidos financeiramente até dez/2024 ([Xinhua Tech](https://www.news.cn/tech/20250515/6939daa8151f4a94b655574e5e990b26/c.html)) — com alerta: inadimplência subiu para 2,3% em 2024 ([Forbes China](https://www.forbeschina.com/insights/70563)) | Fase 3: score local sobre pedidos próprios + Open Finance (**centenas de milhões de consentimentos ativos** no Brasil; [Letsmoney](https://www.letsmoney.com.br/noticias/open-finance-288-milhoes-consentimentos-outubro-bip/)) e parceiro financeiro regulado |

Base demográfica que sustenta tudo lá: **125 milhões de negócios individuais registrados** (≈67% dos agentes econômicos), apoiando ~**300 milhões de empregos** ([Xinhua](https://www.news.cn/fortune/20241108/2c412fc39ab746ec938aab0d59e715b3/c.html); [People's Daily](https://paper.people.com.cn/rmrb/html/2024-02/14/nw.D110000renmrb_20240214_4-01.htm)). A escala é outra ordem de grandeza — mas a **arquitetura de camadas é replicável**; só muda a dose.

## 3. Os números do Brasil onde já temos vantagem

| Infraestrutura | Situação brasileira | Implicação para o projeto |
|---|---|---|
| Pagamento instantâneo | Pix: **63,8 bi transações em 2024 (+52%)**, meio mais usado do país ([FEBRABAN](https://portal.febraban.org.br/noticia/4290/pt-br/)) | Não construir carteira própria; PSP/BaaS resolve (ADR-003) |
| Canal de vendas | **82%** dos pequenos negócios vendem pelo WhatsApp ([Sebrae SC](https://sc.agenciasebrae.com.br/inovacao-e-tecnologia/whatsapp-se-consolida-nas-vendas-on-line-enquanto-facebook-e-lojas-proprias-perdem-folego/)); 98% usam internet diariamente e 44% já usam IA nos negócios ([DataSebrae](https://datasebrae.com.br/transformacao-digital/)) | Mensageria como canal cidadão, não acessório (ADR-003) |
| Base empreendedora | **~24 milhões** de pequenos negócios ativos; **26,5% do PIB** e **80% das vagas formais criadas em 2025** ([Agência Sebrae](https://agenciasebrae.com.br/dados/pequenos-negocios-somam-24-milhoes-de-empresas-ativas/)); **13,9 milhões de MEIs ativos** (base CNPJ) | Público-alvo estrutural da economia, não nicho |
| E-commerce | **R$ 204,3 bi em 2024 (+10,5%)** ([ABComm](https://www.ecommercebrasil.com.br/noticias/e-commerce-resultados-2024-brasil-abcomm)) | Mercado consumidor existe e cresce dois dígitos |
| Delivery maduro | iFood: **+500 mil estabelecimentos** parceiros, >180 mi pedidos/mês, R$ 2 bi crédito concedido ([iFood Dados](https://institucional.ifood.com.br/releases/ifood-lanca-portal-de-dados-que-compartilha-informacoes-ineditas-sobre-entregadores/)) | Disputar pela diferenciação (local/temporada), não pela escala |

## 4. O que NÃO copiar (lições honestas)

1. **Não tentar reproduzir investimento estatal massivo.** A logística chinesa teve décadas de subsídio e obras públicas. Aqui: infraestrutura alugada (PSP, Meta, provedor IA), frota terceirizada, pontos de coleta existentes.
2. **Concentração de plataformas gera atrito regulatório.** No Brasil, apps gigantes de delivery enfrentam escrutínio antitruste; nosso desenho aposta em operação municipal fragmentada e aberta (vitrine interoperável, dados portáveis).
3. **Crédito fácil algorítmico tem custo de inadimplência.** O próprio MYbank viu NPL subir. Crédito entra apenas na fase 3, com parceiro regulado, limites conservadores e educação financeira.
4. **Churn alto:** a China registrou 27 milhões de novos agentes econômicos em um ano — dinamismo enorme, mas renovação constante exige onboarding rápido (nosso diferencial: IA + revisão humana).
5. **Modelo de gestão nativa digital funciona melhor que imposição burocrática.** Centros de condado funcionaram porque operavam como serviço, não como obrigação. Nossa versão municipal precisa ter dono operacional diário (operação privada) com apoio institucional — nunca vice-versa.

## 5. Síntese da tese (por que pode dar certo aqui)

O Brasil tem hoje três coisas que faltavam à China no início dos anos 2000: **infraestrutura de pagamento pública, mensageria ubíqua e framework aberto de dados financeiros**. A oportunidade não é criar "mais um marketplace", mas sim o **glue local**: organizar os bairros comerciais de uma cidade pequena em vitrine unificada com pedido único, pagamento dividido automaticamente e reputação cruzada — capturando valor na camada de operação e confiança, exatamente onde a China capturou, em escala menor e velocidade muito maior.

Bertioga concentra as condições ideais para testar: densidade turística sazonal, alta proporção de MEIs ([dados do censo e CNPJ analisados neste projeto](../../README.md)), comércio centralizado em poucos bairros e eventos naturais de pico (réveillon, feriados, verão). Cidade pequena = laboratório completo; temporada = acelerador de adoção; sucesso replica para Riviera e Baixada.
