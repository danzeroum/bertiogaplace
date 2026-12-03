# Logística na China e como organizar entregadores por zona (com revezamento)

> Pesquisa pública de 03/12/2026. Fontes oficiais e de imprensa; o que não confirmei está dito. Números chineses são de fontes e anos diferentes.

## 1. Na China são **dois sistemas diferentes**

### A) Encomendas (correio e e-commerce): rede em camadas, com troca de mãos
- **Três níveis: condado → município/distrito → vila.** Um centro de **distribuição compartilhada** no condado, uma **estação de transferência** na cidade menor e um **ponto de serviço** na vila ([People's Daily, 2023](https://paper.people.com.cn/rmrb/html/2023-12/01/nw.D110000renmrb_20231201_1-10.htm)).
- **Distribuição compartilhada** (共同配送): em vez de cada transportadora ter sua rede, várias dividem pontos e veículos. Em Yucheng (Shandong), antes cada empresa "ia por conta própria", com volume pequeno e custo alto.
- **Aproveitar o que já roda:** em Donghai (Jiangsu), o ônibus rural leva a encomenda; em Qingyang (Anhui), usam linhas de ônibus com pouco passageiro, que ganharam mais de 2 mil yuans por mês por linha (mesma fonte).
- **Estações com área própria, sem sobreposição:** a Cainiao Post conecta estações e armários inteligentes operados por **parceiros locais**, com padrão de serviço e sistema únicos ([Cainiao](https://www.cainiao.com/en/technology-cainiao-post.html)). O cliente retira, ou o entregador final leva.
- **Escala:** mais de 337,8 mil estações em vilas (2024), segundo o órgão postal; a Cainiao fala em mais de 170 mil estações (número da empresa, sem data) ([UPU, 2025](https://upu.int/en/news/2025/april/bridging-chinas-logistics-landscape-how-china-post-and-cainiao-are-reimagining-lastmile-rural-d)).
- **Custo:** no campo, o preço do frete costuma ficar **abaixo do custo**, porque as casas são dispersas. Por isso a política fala em "juntar" operações para baixar custo.
- **Estação multiuso:** as estações vendem também serviços (lavanderia, compra coletiva), para fechar a conta.

### B) Entrega imediata (comida e comércio): um entregador faz a corrida inteira
- A **Meituan** usa um sistema que a cada **30 segundos** distribui os pedidos da cidade entre os entregadores livres, olhando proximidade, risco de atraso e preferência do entregador. Mais de 85% dos pedidos são **agrupados**: um entregador leva vários ([artigo no INFORMS](https://pubsonline.informs.org/doi/fpi/10.1287/inte.2023.0084); [arXiv 2025](https://arxiv.org/pdf/2502.16862)). A empresa informa 20,96% menos tempo médio por pedido desde 2019 (dado da própria Meituan).
- **Não encontrei evidência de revezamento entre entregadores** nesse tipo de entrega: o mesmo entregador **coleta e entrega**. A "conexão entre bairros" é feita pelo **algoritmo de despacho**, não por troca de mãos.
- **Não confirmei** nas fontes que li: divisão por "estações" ou zonas fixas e raio padrão de 3 km (pergunta aberta).

**Resumo:** na China, **revezamento** existe em **encomendas** (centro → estação → entrega final, com rotas e horários). Em **pedido imediato**, é **despacho inteligente com um entregador só**.

## 2. O que isso muda para Bertioga

1. **Pedido imediato (comida, loja → cliente):** uma corrida só, com o entregador **livre mais próximo** da loja. Nada de revezamento: cada troca de mãos adiciona espera e risco, e a cidade é pequena.
2. **Encomenda não urgente (e-commerce, entre bairros, outras cidades):** aí vale o modelo chinês: **ponto de coleta** (farmácia ou mercado, os candidatos do M7) + **rodadas em horários fixos** (ex.: 10h, 14h, 17h) com um entregador por zona.
3. **Revezamento só em três casos:** (a) **balsa**: troca de mãos no terminal entre quem vem de Santos/Guarujá e quem entrega em Bertioga; (b) **pico**: o entregador da zona vizinha ajuda; (c) **encomenda para outra cidade**, com ponto de troca.

## 3. Como organizar por zonas (proposta)

| Elemento | Regra |
|---|---|
| **Zonas** | T1 Vilinha, T2 Centro expandido, T3 Indaiá; 1 ou 2 **entregadores-base** por zona, mais 1 reserva |
| **Despacho** | Início: grupo de WhatsApp, "o primeiro que aceita leva". Regras: mais próximo livre → melhor avaliado → quem fez menos corridas hoje. Depois de 2 semanas de dados, revisar |
| **Agrupar pedidos** | Mesma loja, até 10 minutos de diferença e mesmo sentido: **um entregador leva os dois** |
| **Preço** | Tabela por **par de zonas** (T1–T1, T1–T2, T1–T3…), valor fixo por entrega, com adicional se cruzar 2 zonas |
| **Ponto de troca (se houver revezamento)** | Local fixo e visível (farmácia ou mercado); entrega com **código de 4 dígitos** ou QR; comprovante com hora; a responsabilidade passa na leitura do código; o valor se divide pela distância |
| **Estação (ponto de coleta)** | Cada zona tem 1: guarda encomenda por até 24 h, com seguro e horário; ganha um valor por pacote |
| **Reserva** | Uber Envios ou 99Entrega quando não há credenciado livre |
| **O que medir no piloto** | Tempo coleta→entrega, quantos pedidos cruzam zona, quantas vezes houve espera por entregador, % agrupados, custo por entrega |

**Teste simples para decidir se precisa de revezamento:** se menos de 15% dos pedidos cruzarem duas zonas e o tempo médio ficar dentro da meta, **dispense o revezamento**. Se muitos cruzarem e o entregador voltar vazio, teste o ponto de troca.

## 4. Limites e cuidados
- A China tem **centenas de milhares de estações**, algoritmos pagos por grandes plataformas e subsídio; uma cidade de 70 mil habitantes **não replica a escala**, só a **ideia**.
- O custo no campo chinês é maior que o preço cobrado: **juntar operações** (ponto único, entrega compartilhada) é o que torna viável.
- Fontes de empresa (Cainiao e Meituan) falam em favor próprio: tratar números como indicativos.
- **Direito do entregador:** ponto de troca e agrupamento mudam o ganho por corrida: combinar a **tabela** antes, e **medir, não punir** por recusa.
