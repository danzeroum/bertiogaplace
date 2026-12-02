/* Catálogo de canais — fonte: docs/business/onboarding-inscricoes.md e docs/pesquisa/*.
 * Valores de dez/2026. Taxas mudam: o painel sempre manda confirmar no portal oficial.
 * kind: venda (produto físico) | entrega (comida) | social (presença) | proprio (Maré)
 * fits: para quais perfis "segmento" o canal faz sentido.
 */
window.MARE_STATUS = [
  { id: 'nao',       label: 'Não iniciado',          short: '—', color: '#cfd8dc', ink: '#37474f' },
  { id: 'docs',      label: 'Documentos prontos',    short: 'D', color: '#ffe082', ink: '#4e342e' },
  { id: 'enviado',   label: 'Cadastro enviado',      short: 'E', color: '#ffcc80', ink: '#4e342e' },
  { id: 'analise',   label: 'Em análise',            short: 'A', color: '#90caf9', ink: '#0d3c61' },
  { id: 'aprovado',  label: 'Aprovado',              short: 'OK', color: '#a5d6a7', ink: '#1b5e20' },
  { id: 'primeira',  label: '1ª venda feita',        short: '1ª', color: '#66bb6a', ink: '#0b3d12' },
  { id: 'ativo',     label: 'Vendendo com regularidade', short: '★', color: '#2e7d32', ink: '#ffffff' },
  { id: 'travado',   label: 'Travado / reprovado',   short: '!', color: '#ef9a9a', ink: '#7f0000' },
  { id: 'nao_uso',   label: 'Não vou usar',          short: 'x', color: '#eceff1', ink: '#78909c' }
];

window.MARE_CHANNELS = [
  /* ---------------- VENDA (produto físico) ---------------- */
  { id: 'tiktokshop', name: 'TikTok Shop', kind: 'venda', fits: ['produto'], needsVideo: true,
    url: 'https://seller.tiktok.com/br/register', help: 'https://seller-br.tiktok.com/university',
    fee: '10% (<R$50) / 6% (≥R$50) + R$4/R$6 por item', need: 'CNPJ (MEI serve), NF-e, duas selfies',
    steps: ['E-mail dedicado e conta de vendedor criada', 'CNPJ e razão social idênticos ao cartão CNPJ', 'RG/CNH + CPF + 2 selfies enviados', 'Conta bancária do MESMO CNPJ vinculada', 'Catálogo básico com foto clara', '3 primeiros vídeos ou 1ª live', 'Envio pela plataforma ativado'],
    sim: { rate: (p) => (p < 50 ? 10 : 6), fixed: (p) => (p < 50 ? 4 : 6) } },
  { id: 'kwai', name: 'Kwai Shop', kind: 'venda', fits: ['produto'], needsVideo: true,
    url: 'https://seller-shop.kwai.com/pt-BR/home', help: 'https://seller-shop.kwai.com/pt-BR/rules',
    fee: '~20% + R$4 por item (estimativa de terceiros*)', need: 'CNPJ ativo; perfil ativo no Kwai',
    steps: ['Perfil comercial criado no app Kwai', 'Seller Center aberto e conectado ao perfil', 'Dados da empresa enviados', 'Loja configurada (categoria, coleta, trocas)', 'Primeiros vídeos compráveis publicados'],
    sim: { rate: () => 20, fixed: () => 4 } },
  { id: 'temu', name: 'Temu (vendedor local)', kind: 'venda', fits: ['produto'],
    url: 'https://seller.temu.com', help: 'https://seller.temu.com',
    fee: 'Sem comissão tabelada — custo embutido no preço-base negociado', need: 'CNPJ, contrato/estatuto, selfie com documento, endereço idêntico à Receita',
    steps: ['Dados conferidos com a Receita Federal (nome e endereço)', 'Cartão CNPJ + contrato/estatuto anexados', 'Selfie segurando documento físico', 'Validação aprovada', 'Frete/logística configurados', 'Produtos cadastrados'],
    sim: null },
  { id: 'shein', name: 'SHEIN Marketplace', kind: 'venda', fits: ['produto'],
    url: 'https://seller-br.shein.com/', help: 'https://br.shein.com/SHEIN-Commission-Policy-a-1420.html',
    fee: '18% (20% vestuário feminino); sem taxa fixa', need: 'CNPJ, NF-e, conta PJ',
    steps: ['Pré-cadastro com CNPJ ativo', 'NF-e e conta PJ prontas', 'Documentação analisada e conta ativada', 'Loja configurada (estoque, tamanhos, envio)', 'Produtos listados', 'Rotina de despacho em ~24h úteis definida'],
    sim: { rate: () => 18, fixed: () => 0 } },
  { id: 'aliexpress', name: 'AliExpress', kind: 'venda', fits: ['produto'],
    url: 'https://br.global.aliexpress.com/ae-br-seller-server-help/cnCarrier', help: 'https://br.global.aliexpress.com/ae-br-seller-server-help/cnCarrier',
    fee: '5–10% por categoria; sem taxa fixa', need: 'CNPJ + validação fiscal',
    steps: ['Conta no Seller Centre aberta', 'Validação fiscal concluída', 'Modalidade logística escolhida', 'Catálogo de nicho montado', 'Meta de resposta ao cliente definida'],
    sim: { rate: () => 8, fixed: () => 0 } },
  { id: 'mercadolivre', name: 'Mercado Livre', kind: 'venda', fits: ['produto'],
    url: 'https://vendedores.mercadolivre.com.br', help: 'https://www.mercadolivre.com.br/simulador-de-custos',
    fee: '10–19% por categoria; frete grátis ≥R$79 sai do vendedor', need: 'CPF ou CNPJ (PJ recomendado)',
    steps: ['Conta criada e identidade validada', 'Modalidade de envio escolhida', 'Anúncio com ficha técnica completa', 'Reputação acompanhada semanalmente'],
    sim: { rate: () => 12, fixed: () => 0 } },
  { id: 'shopee', name: 'Shopee', kind: 'venda', fits: ['produto'],
    url: 'https://seller.shopee.com.br', help: 'https://seller.shopee.com.br/edu/article/26839/Comissao-para-vendedores-CNPJ-e-CPF-em-2026',
    fee: '20% até R$79,99 / 14% acima + taxa fixa por faixa', need: 'CPF ou CNPJ; 18+',
    steps: ['Conta criada (Loja Pessoal ou Empresarial)', 'Documento validado', 'Frete grátis ativado', 'Itens de volume publicados'],
    sim: { rate: (p) => (p < 80 ? 20 : 14), fixed: (p) => (p < 80 ? 4.5 : p < 100 ? 16 : p < 200 ? 20 : 26) } },

  /* ---------------- ENTREGA (comida) ---------------- */
  { id: 'ifood', name: 'iFood', kind: 'entrega', fits: ['alimentacao'],
    url: 'https://parceiros.ifood.com.br', help: 'https://parceiros.ifood.com.br',
    fee: 'Comissão por plano (confirmar no portal)', need: 'CNPJ, cardápio com fotos',
    steps: ['Cadastro do restaurante enviado', 'Cardápio com fotos revisado', 'Horários e área de entrega definidos', 'Pedido-teste feito'], sim: null },
  { id: 'keeta', name: 'Keeta (Meituan)', kind: 'entrega', fits: ['alimentacao'],
    url: 'https://merchant.keeta-global.com/br', help: 'https://courier.keeta-global.com/br',
    fee: 'Comissão abaixo do líder (promocional) — confirmar', need: 'Sem evidência pública de cobertura em Bertioga (out/2026: só Santos e São Vicente na Baixada). Testar um CEP no app antes de investir tempo',
    steps: ['Cobertura de Bertioga verificada no portal', 'Cadastro do restaurante enviado', 'Cardápio digital pronto', 'Zona de entrega ativa'], sim: null },
  { id: '99food', name: '99Food (DiDi)', kind: 'entrega', fits: ['alimentacao'],
    url: 'https://food.99app.com/store', help: 'https://food.99app.com/store',
    fee: 'Sem custo inicial divulgado; confirmar', need: 'Já opera em Bertioga desde 21/07/2026 (imprensa); confirmar por CEP no app',
    steps: ['Cobertura verificada', 'Cadastro enviado', 'Cardápio publicado'], sim: null },

  /* ---------------- PRESENÇA / SOCIAL ---------------- */
  { id: 'whatsapp', name: 'WhatsApp Business', kind: 'social', fits: ['produto', 'alimentacao', 'servico'], core: true,
    url: 'https://business.whatsapp.com/products/business-app', help: 'https://business.whatsapp.com',
    fee: 'App gratuito; API oficial paga por mensagem', need: 'Número do negócio',
    steps: ['App Business instalado no número da loja', 'Perfil completo (horário, endereço, descrição)', 'Catálogo ou lista de preços', 'Mensagens automáticas (ausência/saudação)', 'Link wa.me no Instagram e no Google'], sim: null },
  { id: 'google', name: 'Google Meu Negócio', kind: 'social', fits: ['produto', 'alimentacao', 'servico'], core: true,
    url: 'https://www.google.com/intl/pt-BR/business/', help: 'https://support.google.com/business',
    fee: 'Gratuito', need: 'Endereço verificável',
    steps: ['Perfil criado e verificado', 'Fotos da fachada e do interior', 'Horário e telefone corretos', 'Pedir 5 avaliações a clientes'], sim: null },
  { id: 'instagram', name: 'Instagram', kind: 'social', fits: ['produto', 'alimentacao', 'servico'], core: true,
    url: 'https://business.instagram.com', help: 'https://business.instagram.com',
    fee: 'Gratuito', need: 'Conta profissional',
    steps: ['Conta profissional criada', 'Bio com link do WhatsApp', 'Destaques: cardápio/preços/localização', '3 posts por semana (combinado)'], sim: null },
  { id: 'tiktokperfil', name: 'TikTok (perfil)', kind: 'social', fits: ['produto', 'alimentacao', 'servico'], needsVideo: true,
    url: 'https://www.tiktok.com/business', help: 'https://www.tiktok.com/business',
    fee: 'Gratuito', need: 'Perfil comercial',
    steps: ['Perfil comercial criado', '3 vídeos curtos (bastidor, produto, resultado)', 'Link da bio para o WhatsApp'], sim: null },
  { id: 'facebook', name: 'Facebook / grupos locais', kind: 'social', fits: ['produto', 'alimentacao', 'servico'],
    url: 'https://www.facebook.com/business', help: 'https://www.facebook.com/business',
    fee: 'Gratuito', need: 'Página da loja',
    steps: ['Página criada', 'Entrou em 2 grupos de moradores/turistas', 'Regras do grupo respeitadas'], sim: null },

  /* ---------------- PRÓPRIO ---------------- */
  { id: 'mare', name: 'Vitrine Maré (Pix + WhatsApp)', kind: 'proprio', fits: ['produto', 'alimentacao', 'servico'], core: true,
    url: '../demo/index.html', help: '../docs/architecture/overview.md',
    fee: 'Definida no piloto (assinatura/convênio)', need: 'Fotos e preços dos itens',
    steps: ['Itens fotografados e cadastrados', 'Preços e horários revisados', 'QR code impresso na loja', 'Pix de recebimento testado'], sim: null }
];

window.MARE_KINDS = {
  venda: 'Venda nacional (produto físico)',
  entrega: 'Entrega de comida',
  social: 'Presença e redes sociais',
  proprio: 'Vitrine local (Maré)'
};

/* Recomendação por perfil — corrige o furo da pesquisa: serviço e comida NÃO usam as 5 chinesas de venda. */
window.mareRecommend = function (store) {
  const seg = store.seg || 'produto';
  const video = store.video === 'sim';
  const out = [];
  const add = (id, why) => out.push({ id, why });
  add('whatsapp', 'Base de tudo: 82% dos pequenos negócios já vendem por aqui.');
  add('google', 'Quem chega na cidade procura no Google primeiro.');
  if (seg === 'produto') {
    add('mercadolivre', 'Entrada mais simples e maior audiência do país.');
    add('shopee', 'Entrada simples; cuidado com ticket baixo (taxa fixa).');
    if (video) { add('tiktokshop', 'Você grava vídeo: melhor canal para live de orla.'); add('kwai', 'Bom alcance fora das capitais; evite itens < R$80.'); }
    add('shein', 'Moda praia/acessórios: sem taxa fixa; despache em 24h.');
    add('temu', 'Volume nacional; a conta é diferente (preço-base) — simule com cuidado.');
    add('instagram', 'Vitrine e prova social.');
  } else if (seg === 'alimentacao') {
    add('ifood', 'Único app de entrega já operando no país todo.');
    add('mare', 'Pedido por WhatsApp + Pix, sem comissão de app grande.');
    add('instagram', 'Cardápio e fotos.');
    add('99food', 'Já opera em Bertioga desde jul/2026: segunda opção para negociar comissão (confira o CEP).');
    add('keeta', 'Sem cobertura confirmada em Bertioga: só vale se aparecer no app.');
  } else {
    add('instagram', 'Antes/depois e agenda.');
    add('mare', 'Agenda e pedido por WhatsApp com Pix.');
    add('facebook', 'Grupos de moradores e temporada.');
    add('tiktokperfil', 'Vídeos curtos de resultado atraem clientes novos.');
  }
  return out;
};

/* Escada de 5 degraus em linguagem simples (um passo por vez). Cada degrau mapeia para um canal (ou para "formalizou"),
 * assim o quadro do operador continua coerente. Frases curtas, sem sigla. */
window.MARE_LADDER = function (seg) {
  const topo = seg === 'alimentacao'
    ? { id: 'nacional', ch: 'ifood', icon: '🛵', title: 'Entrega em casa', why: 'Cliente pede pelo celular e o entregador leva.', steps: ['Ajudante abre o cadastro com você', 'Tire foto do seu cardápio', 'Confira os preços', 'Faça um pedido de teste'] }
    : seg === 'servico'
    ? { id: 'nacional', ch: 'instagram', icon: '📸', title: 'Mostre seu trabalho', why: 'Foto do antes e depois traz cliente novo.', steps: ['Ajudante cria a página com você', 'Tire 3 fotos do seu trabalho', 'Ponha o número do WhatsApp na página', 'Poste a primeira foto'] }
    : { id: 'nacional', ch: 'mercadolivre', icon: '📦', title: 'Venda para o Brasil todo', why: 'Gente de longe compra e recebe em casa.', steps: ['Escolha 1 produto para começar', 'Ajudante faz o cadastro com você', 'Tire foto do produto', 'Embale e leve ao Correio quando vender'] };
  return [
    { id: 'whatsapp', ch: 'whatsapp', icon: '💬', title: 'Seu WhatsApp de loja', why: 'O cliente já fala com você por aqui. Vamos deixar bonito.', steps: ['Baixe o WhatsApp Business (verde, com a letra B)', 'Ponha o nome da sua loja', 'Ponha o horário e o endereço', 'Tire foto dos produtos e dos preços', 'Mande para um cliente ver'] },
    { id: 'google', ch: 'google', icon: '📍', title: 'Apareça no mapa', why: 'Quem chega na cidade procura no mapa do celular.', steps: ['Abra o Google Maps', 'Procure o nome da sua loja', 'Não achou? Ajudante põe você no mapa', 'Ponha 3 fotos da sua loja'] },
    { id: 'mare', ch: 'mare', icon: '🔳', title: 'Receba pelo Pix com QR', why: 'O cliente paga na hora, sem troco e sem fiado.', steps: ['Ajudante tira foto dos seus produtos', 'Confira os preços na tela', 'Cole o QR code na sua banca', 'Faça um Pix de teste de R$ 1'] },
    { id: 'formal', ch: null, icon: '🪪', title: 'Tenha seu MEI', why: 'Com MEI você vende para mais lugares e pode pedir crédito.', steps: ['Separe RG, CPF e um comprovante de casa', 'Ajudante vai com você ao Sebrae Aqui ou à Sala do Empreendedor', 'Guarde o papel do MEI numa pasta'] },
    topo
  ];
};
