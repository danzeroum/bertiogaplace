# Prompt para o Gemini: motoboys e empresas de entrega de Bertioga (possíveis parceiros)

> Cole inteiro numa conversa nova (o prompt já traz as regras). Rode **uma parte por vez** (P1, P2, P3, P4). Depois cole o CSV aqui para revisão.
> **Cuidado com pessoas:** muitos motoboys são autônomos (pessoas físicas). O prompt só aceita quem **se anuncia como negócio** e só guarda contato **comercial publicado**. No repositório, telefone de autônomo é removido.

## PROMPT

```
Você é analista de pesquisa de um programa social que ajuda o pequeno comércio de Bertioga (SP). Estamos montando uma rede de entregas locais, inclusive no mesmo dia, e precisamos MAPEAR motoboys, empresas de motofrete, centrais e cooperativas de Bertioga que poderiam ser PARCEIROS de entrega.

ÁREA: município de Bertioga/SP, com foco no corredor Vilinha (balsa) – Centro – Indaiá. Trechos: T1 Vilinha (balsa e centro ao redor), T2 Centro expandido até o fim de Vista Linda, T3 Indaiá. Bairros oficiais: Centro, Albatroz, Maitinga, Jardim Raphael, Rio da Praia, Vista Linda, Indaiá, entre outros.

REGRAS OBRIGATÓRIAS
1. Use só informação pública e verificável (Google Maps/Pesquisa, site e redes do próprio negócio, páginas oficiais). Nada de memória sem fonte.
2. Cada linha precisa de fonte_url e data_consulta (AAAA-MM-DD). Sem fonte, não escreva a linha.
3. Dado não encontrado: escreva exatamente NAO_ENCONTRADO. Nunca invente telefone, CNPJ, endereço, horário, avaliação ou licença.
4. Separe FATO de INFERENCIA na coluna tipo_info (FATO, INFERENCIA ou NAO_APLICA; use NAO_APLICA quando o valor principal for NAO_ENCONTRADO).
5. PRIVACIDADE: só inclua quem se anuncia COMO NEGÓCIO (empresa, central, cooperativa, associação, ou autônomo com perfil comercial público no Maps, Instagram comercial ou site). Use o NOME COMERCIAL publicado, nunca o nome civil. Só telefone/WhatsApp COMERCIAL que esteja no perfil. NÃO use: grupos privados ou fechados, anúncios de classificados de pessoa física, CPF, endereço residencial, telefone pessoal, fotos de pessoas, texto de avaliações de clientes. Não inclua menores de idade.
6. Formato rígido: separador ; entre colunas, nunca ; dentro de um campo (use " | " para listas e horários). Cada linha deve ter exatamente o número de colunas do cabeçalho. Texto puro, sem links de painel, sem markdown dentro do CSV.
7. Se uma mesma empresa aparecer em mais de uma fonte, junte em UMA linha (mesmo telefone ou endereço) e liste as fontes em caminho_usado.
8. Termine sempre com "LACUNAS:" listando o que não achou.

ESTRATÉGIA DE BUSCA (vários caminhos; registre cada um):
- Google Maps: pesquise "motoboy Bertioga", "moto frete Bertioga", "serviço de entrega Bertioga", "transportadora Bertioga", "courier Bertioga", "entregas rápidas Bertioga", "motofretista Bertioga", "central de motoboy Bertioga", em cada trecho (T1, T2, T3). Anote as consultas usadas.
- Google Pesquisa: as mesmas consultas, mais "cooperativa de entregadores Bertioga", "associação de motofretistas Baixada Santista", "Sindimoto Baixada Santista Bertioga".
- Instagram e Facebook: SOMENTE páginas públicas comerciais (perfil de empresa, não perfis pessoais) que citem entregas em Bertioga.
- Fontes oficiais: se a Prefeitura de Bertioga ou o órgão de trânsito local publicar lista, regra ou formulário de autorização de motofrete, traga o link.
- Empresas de alcance maior que já atendem Bertioga (por exemplo, Uber Flash/Courier Moto, 99Entrega): inclua numa seção separada, só com a página oficial e a evidência de cobertura.
- Para cada negócio encontrado, tente confirmar em uma SEGUNDA fonte independente (site ou Instagram comercial). Só use confianca "alta" com 2 fontes; com 1, "media"; sem confirmação, "baixa".

SAÍDA (mande uma parte por vez quando eu pedir)
P1 - Google Maps: tabela principal com até 40 negócios. Colunas (29): nome_comercial;tipo;trecho;bairro_oficial;endereco_comercial;telefone_comercial;whatsapp_publicado;instagram;site;horario;cobertura_declarada;servicos;aceita_pix;declara_licenca_motofrete;cnpj_publicado;nota_google;qtd_avaliacoes;sinais_de_formalizacao;sinal_de_mei;nivel_parceiro;motivo;caminho_usado;confianca;divergente;tipo_info;fonte_url;data_consulta;consultas_usadas;observacao
 - tipo: empresa, central, cooperativa, associacao, autonomo_com_perfil_comercial.
 - servicos: comida, encomendas, documentos, farmacia, outros (separe com |), só se o perfil disser.
 - aceita_pix e declara_licenca_motofrete: SIM só se estiver escrito no perfil ou site; senão NAO_ENCONTRADO.
 - sinais_de_formalizacao: CNPJ publicado, site, nota fiscal, uniforme, frota, curso (separe com |), só se estiver visível.
 - nivel_parceiro (INFERENCIA): A = empresa ou central com WhatsApp comercial, horário e site/Instagram comercial, pronta para cotar; B = perfil comercial no Maps com telefone comercial e pelo menos 5 avaliações, sem formalização visível; C = pouca evidência. Explique em "motivo" em até 12 palavras.
P2 - Web e redes: acrescente o que NÃO apareceu no Maps (pesquisa e páginas comerciais públicas), mesmo formato.
P3 - Entidades e regras: associações, sindicato, cooperativas e regras locais de motofrete. Colunas: entidade;tipo;servico_ou_regra;endereco;contato_publico;tipo_info;fonte_url;data_consulta.
P4 - Consolidação: junte P1, P2 e P3 sem duplicar, ordene por nivel_parceiro (A, B, C) e traga: (a) os 10 mais promissores com justificativa; (b) a lista de consultas feitas e quantos resultados cada uma deu; (c) uma estimativa SEM inventar: quantos negócios distintos achou e quantos têm WhatsApp comercial.

Antes de começar, confirme em 2 linhas que entendeu a área e as regras de privacidade. Depois faça só a parte que eu pedir.
```

## Como usar
1. Cole o prompt e responda "**Execute P1**". Depois **P2**, **P3**, **P4**.
2. Salve cada CSV. Rode `scripts/checar_links.py` nos links e leia as linhas marcadas `baixa`.
3. **Só ligue para os de nível A e B** com a ficha de cotação de `docs/business/logistica-entregas.md`.
4. **Primeiro contato** (identifique-se e ofereça sair):
   > "Olá! Sou [nome], do Projeto Maré, que está montando uma rede de entregas para pequenos comércios de Bertioga. Posso te explicar em 2 minutos e combinar um teste de duas semanas? Se não quiser receber mais mensagens, é só responder SAIR."
5. **No repositório:** telefone de autônomo vira `REMOVIDO_LGPD` antes de salvar.

## Limites
- O chat só enxerga o que o Maps e a pesquisa mostram: **autônomo sem perfil comercial não aparece**, e nem deve aparecer. Esses motoboys entram por indicação dos multiplicadores e pela associação.
- Nada aqui confirma licença de motofrete, seguro nem regularidade: isso se pede ao próprio motoboy (ver regras do motofrete em `logistica-entregas.md`).
