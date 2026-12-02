/* ============================================================
   Projeto Maré — Demo navegável (camada de comportamento)
   Separado de estrutura (index.html) e apresentação (styles.css),
   como boa prática educativa de engenharia web.
   Sem nenhuma dependência externa e sem chamadas de rede: funciona até offline.
   ============================================================ */
(function () {
  'use strict';

  // ---------- Utilidades ----------
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /** Dinheiro sempre em centavos inteiros; formatação apenas aqui. */
  function brl(cents) {
    return (Number(cents) / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  /** Escape básico para nunca injetar marcação inesperada. */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function fmtHour(d) {
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  // Aviso breve estilo "toast", montado uma única vez por injeção de estilo inline.
  let toastEl = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.style.cssText = [
        'position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(12px)',
        'background:#082f49;color:#fff;padding:.6rem 1rem;border-radius:999px;z-index:9999',
        'font-size:.85rem;font-weight:600;opacity:0;transition:opacity .3s,transform .3s;pointer-events:none',
        'box-shadow:0 8px 24px rgba(2,84,197,.35)'
      ].join(';');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    requestAnimationFrame(() => {
      toastEl.style.opacity = '1';
      toastEl.style.transform = 'translateX(-50%) translateY(0)';
    });
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => {
      toastEl.style.opacity = '0';
      toastEl.style.transform = 'translateX(-50%) translateY(12px)';
    }, 1600);
  }

  // ---------- Navegação de abas ----------
  const tabButtons = $$('.tab-btn');
  const panels = $$('.panel');
  function activateTab(target) {
    tabButtons.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.target === target)));
    panels.forEach((p) => { p.hidden = p.id !== target; });
  }
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => activateTab(btn.dataset.target));
  });
  $('.tabs').addEventListener('keydown', (ev) => {
    const idx = tabButtons.indexOf(document.activeElement);
    if (idx < 0) return;
    if (ev.key === 'ArrowRight') { ev.preventDefault(); tabButtons[(idx + 1) % tabButtons.length].focus(); }
    if (ev.key === 'ArrowLeft') { ev.preventDefault(); tabButtons[(idx - 1 + tabButtons.length) % tabButtons.length].focus(); }
  });

  // Botões do herói: rolagem suave entre seções.
  $$('[data-goto]').forEach((b) => {
    b.addEventListener('click', () => {
      const el = $('#vitrine .map-wrap');
      if (b.dataset.goto === 'china') {
        activateTab('china');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (el) {
        activateTab('vitrine');
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---------- Catálogo de lojas (dados FICTÍCIOS para demonstração) ----------
  const ZONAS = {
    centrinho: { nome: 'Centrinho', freteCents: 790 },
    enseada: { nome: 'Enseada', freteCents: 990 },
    boraceia: { nome: 'Boracéia', freteCents: 890 },
    guaratuba: { nome: 'Guaratuba', freteCents: 1090 },
    riviera: { nome: 'Riviera', freteCents: 690 }
  };

  const LOJAS = [
    { id: 'padaria', nome: 'Padaria Pão de Maré', zona: 'centrinho', cat: 'Padaria & conveniência', x: 220, y: 195,
      desc: 'Pão na chapa, café coado e compras rápidas de bairro.',
      itens: [['Pão francês na chapa', 850], ['Café coado da Riviera', 900], ['Suco de laranja natural', 1200]] },
    { id: 'sarau', nome: 'Café Sarau', zona: 'centrinho', cat: 'Cafetería & cultura', x: 275, y: 215,
      desc: 'Encontro de leitura, jazz de fim de tarde e cafés especiais.',
      itens: [['Espresso duplo', 1000], ['Fatia de bolo do dia', 750], ['Tábua de frios', 4800]] },
    { id: 'taina', nome: 'Quiosque da Tainá', zona: 'enseada', cat: 'Praia & petiscos', x: 455, y: 118,
      desc: 'Parada obrigatória da Enseada: água de coco, pastéis e iscas.',
      itens: [['Água de coco gelada', 900], ['Pastel de camarão', 1200], ['Porção de iscas peixe', 2600]] },
    { id: 'acai', nome: 'Açaí da Mata', zona: 'boraceia', cat: 'Alimentação saudável', x: 150, y: 105,
      desc: 'Açaí batido na hora, com granola feita no local.',
      itens: [['Açaí 300 ml', 1400], ['Açaí 500 ml', 1900], ['Granola extra (50 g)', 450]] },
    { id: 'marecheia', nome: 'Restaurante Maré Cheia', zona: 'guaratuba', cat: 'Frutos do mar', x: 400, y: 305,
      desc: 'Peixes e frutos do mar frescos direto do canal.',
      itens: [['Moqueca para 2 pessoas', 8900], ['Peixe na telha', 9800], ['Arroz de polvo', 6200]] },
    { id: 'vistaazul', nome: 'Pousada Vista Azul', zona: 'riviera', cat: 'Hospitalidade', x: 560, y: 250,
      desc: 'Diárias, day-use e café da manhã estendido para hóspedes e vizinhos.',
      itens: [['Day-use com café', 7500], ['Diária casal (alta temporada)', 28000]] }
  ];

  // ---------- Mapa: pinos + filtro de zonas ----------
  const svgNS = 'http://www.w3.org/2000/svg';
  const pinLayer = $('#pinLayer');
  const LEGEND_CHIPS = $$('.chip-zone');

  function renderPins(filterZone) {
    pinLayer.innerHTML = '';
    LOJAS
      .filter((l) => filterZone === 'todos' || l.zona === filterZone)
      .forEach((loja) => {
        const g = document.createElementNS(svgNS, 'g');
        g.setAttribute('class', 'pin');
        g.setAttribute('tabindex', '0');
        g.setAttribute('role', 'button');
        g.setAttribute('aria-label', loja.nome);
        const ring = document.createElementNS(svgNS, 'circle');
        ring.setAttribute('class', 'ring');
        ring.setAttribute('cx', loja.x); ring.setAttribute('cy', loja.y); ring.setAttribute('r', '11');
        const dot = document.createElementNS(svgNS, 'circle');
        dot.setAttribute('class', 'dot');
        dot.setAttribute('cx', loja.x); dot.setAttribute('cy', loja.y); dot.setAttribute('r', '4.5');
        const title = document.createElementNS(svgNS, 'title');
        title.textContent = loja.nome + ' — ' + ZONAS[loja.zona].nome;
        g.append(ring, dot, title);
        g.addEventListener('click', () => openStore(loja.id));
        g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openStore(loja.id); } });
        pinLayer.appendChild(g);
      });
  }

  function setFilter(zone) {
    LEGEND_CHIPS.forEach((c) => c.setAttribute('aria-selected', String(c.dataset.zone === zone)));
    $$('.zone-blob').forEach((b) => {
      b.classList.toggle('active', zone !== 'todos' && b.dataset.zone === zone);
    });
    renderPins(zone);
  }

  LEGEND_CHIPS.forEach((chip) => chip.addEventListener('click', () => setFilter(chip.dataset.zone)));
  $$('.zone-blob').forEach((blob) => {
    blob.addEventListener('click', () => setFilter(blob.dataset.zone));
  });

  // ---------- Loja aberta (sheet lateral) ----------
  let currentStoreId = null;
  const sheet = $('#storeSheet');

  function openStore(id) {
    const loja = LOJAS.find((l) => l.id === id);
    if (!loja) return;
    currentStoreId = id;
    $('#storeName').textContent = loja.nome;
    $('#storeMeta').textContent = loja.cat + ' · ' + ZONAS[loja.zona].nome;
    const box = $('#storeMenu');
    box.innerHTML = '';
    loja.itens.forEach(([nome, preco]) => {
      const row = document.createElement('div');
      row.className = 'menu-item';
      row.innerHTML =
        '<span class="name">' + esc(nome) + '</span>' +
        '<span class="price">' + esc(brl(preco)) + '</span>' +
        '<button class="add-btn" aria-label="Adicionar ' + esc(nome) + '">+</button>';
      row.querySelector('.add-btn').addEventListener('click', () => {
        addToCart(loja.id, nome, preco);
        toast('Item adicionado ao carrinho ✅');
        pulseBadge();
      });
      box.appendChild(row);
    });
    sheet.hidden = false;
    // Marca o pino selecionado visualmente
    $$('.pin').forEach((p) => p.classList.remove('selected'));
    const pin = Array.from(pinLayer.children).find((g) =>
      g.getAttribute('aria-label') === loja.nome);
    if (pin) pin.classList.add('selected');
  }

  $('#sheetClose').addEventListener('click', () => {
    sheet.hidden = true;
    $$('.pin').forEach((p) => p.classList.remove('selected'));
  });

  // ---------- Carrinho (com persistência local opcional) ----------
  const STORE_KEY = 'mare.cart.v1';
  let cart = []; // [{lojaId, nome, precoCents, qty}]

  try {
    const saved = localStorage.getItem(STORE_KEY);
    if (saved) cart = JSON.parse(saved) || [];
  } catch (_) { /* armazenamento indisponível: segue em memória */ }

  function saveCart() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch (_) { /* silencioso */ }
  }

  function addToCart(lojaId, nome, precoCents) {
    const found = cart.find((i) => i.lojaId === lojaId && i.nome === nome);
    if (found) found.qty += 1;
    else cart.push({ lojaId, nome, precoCents, qty: 1 });
    saveCart();
    renderCart();
  }

  function updateQty(index, delta) {
    const item = cart[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart.splice(index, 1);
    saveCart();
    renderCart();
  }

  function subtotalCents() {
    return cart.reduce((s, i) => s + i.precoCents * i.qty, 0);
  }

  function freightCents() {
    if (!cart.length) return 0;
    const zones = cart.map((i) => (LOJAS.find((l) => l.id === i.lojaId) || {}).zona).filter(Boolean);
    const max = Math.max.apply(null, zones.map((z) => ZONAS[z].freteCents));
    return Number.isFinite(max) ? max : 0;
  }

  function renderCart() {
    const itemsBox = $('#cartItems');
    itemsBox.innerHTML = '';
    if (!cart.length) {
      itemsBox.innerHTML = '<p class="hint">Nenhum item ainda. Adicione produtos a partir do mapa do bairro.</p>';
    } else {
      cart.forEach((item, idx) => {
        const line = document.createElement('div');
        line.className = 'cart-line';
        line.innerHTML =
          '<div style="flex:1"><strong>' + esc(item.nome) + '</strong><br><span class="hint">' +
            esc(brl(item.precoCents)) + ' × ' + item.qty + '</span></div>' +
          '<div class="qty">' +
            '<button aria-label="Remover um">−</button><span>' + item.qty + '</span><button aria-label="Adicionar mais">+</button>' +
          '</div>';
        const [minus, plus] = line.querySelectorAll('button');
        minus.addEventListener('click', () => updateQty(idx, -1));
        plus.addEventListener('click', () => updateQty(idx, +1));
        itemsBox.appendChild(line);
      });
    }
    const sub = subtotalCents();
    const fre = freightCents();
    $('#cartSubtotal').textContent = brl(sub);
    const firstZone = (LOJAS.find((l) => l.id === (cart[0] || {}).lojaId) || {}).zona;
    const zonaNome = firstZone && ZONAS[firstZone] ? ZONAS[firstZone].nome : '—';
    $('#cartFrete').textContent = cart.length ? '+ ' + brl(fre) + ' (Zona ' + zonaNome + ')' : '—';
    $('#cartTotal').textContent = brl(sub + fre);
    $('#cartBadgeCount').textContent = String(cart.reduce((s, i) => s + i.qty, 0));
    $('#cartBadgeTotal').textContent = brl(sub + fre);
  }

  function pulseBadge() {
    const badge = $('#cartBtn');
    badge.style.transition = 'transform .15s';
    badge.style.transform = 'scale(1.12)';
    setTimeout(() => { badge.style.transform = ''; }, 180);
  }

  // Abrir/fechar gaveta do carrinho
  const drawer = $('#cartDrawer');
  const overlay = $('#cartOverlay');
  function openCart() {
    if (!cart.length) { toast('Adicione pelo menos um item antes de finalizar 😉'); return; }
    drawer.hidden = false;
    overlay.hidden = false;
  }
  function closeCart() {
    drawer.hidden = true;
    overlay.hidden = true;
  }
  $('#cartBtn').addEventListener('click', openCart);
  overlay.addEventListener('click', closeCart);
  $('#clearCartBtn').addEventListener('click', () => {
    cart = [];
    saveCart();
    renderCart();
    toast('Carrinho limpo');
  });

  // ---------- Checkout simulado (Pix + conversa WhatsApp) ----------
  const modal = $('#checkoutModal');
  const card = $('#checkoutCard');
  let phase = 0; // 0 fechado, 1 revisão, 2 pix, 3 concluído
  let orderProto = '';

  function randomCode(n) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let out = '';
    for (let i = 0; i < n; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  function openCheckout() {
    if (!cart.length) { toast('Carrinho vazio — adicione itens primeiro.'); return; }
    phase = 1;
    orderProto = 'MARE-' + randomCode(6);
    renderStep();
    modal.hidden = false;
    closeCart();
  }

  function closeCheckout() {
    phase = 0;
    modal.hidden = true;
    card.innerHTML = '';
  }

  function stepDots(active) {
    return '<div class="stepdots">' +
      '<i class="' + (active >= 1 ? 'done' : '') + '"></i>' +
      '<i class="' + (active >= 2 ? 'done' : '') + '"></i>' +
      '<i class="' + (active >= 3 ? 'done' : '') + '"></i></div>';
  }

  function renderStep() {
    const total = subtotalCents() + freightCents();
    if (phase === 1) {
      card.innerHTML =
        stepDots(1) +
        '<h3 style="margin:0 0 .4rem;color:var(--sea-900);">Revisão do pedido</h3>' +
        '<div class="hint">' + esc(orderProto) + ' · demonstração, sem cobrança real</div>' +
        '<div style="margin:.7rem 0;">' + cart.map((i) =>
          '<div class="menu-item"><span class="name">' + esc(i.nome) + ' × ' + i.qty + '</span><span class="price">' + esc(brl(i.precoCents * i.qty)) + '</span></div>').join('') +
          '<div class="menu-item"><span class="name">Entrega por zona</span><span class="price">' + esc(brl(freightCents())) + '</span></div>' +
          '<div class="totals grand"><span>Total</span><span>' + esc(brl(total)) + '</span></div></div>' +
        '<button class="btn primary" id="nextPay" style="width:100%">Ir para pagamento Pix</button>';
      $('#nextPay').addEventListener('click', () => { phase = 2; renderStep(); });
    } else if (phase === 2) {
      card.innerHTML =
        stepDots(2) +
        '<h3 style="margin:0 0 .4rem;color:var(--sea-900);">Pagamento por Pix (simulado)</h3>' +
        '<p class="hint">Valor <strong>' + esc(brl(total)) + '</strong> · protocolo <span class="protocolo">' + esc(orderProto) + '</span></p>' +
        '<div class="qr-sim" id="qrGrid" role="img" aria-label="QR Code simulado"></div>' +
        '<p class="sim-note">⚠️ Código ilustrativo gerado no navegador — não é um código de pagamento real.</p>' +
        '<button class="btn primary" id="paySim" style="width:100%;margin-top:.6rem;">Simular pagamento no banco</button>';
      drawFakeQr($('#qrGrid'), orderProto);
      $('#paySim').addEventListener('click', () => { commitSessionOrder(subtotalCents() + freightCents()); phase = 3; renderStep(); });
    } else if (phase === 3) {
      card.innerHTML =
        stepDots(3) +
        '<h3 style="margin:0 0 .4rem;color:var(--ok);">✅ Pagamento confirmado — pedido aceito</h3>' +
        '<p class="hint">Repasse líquido calculado automaticamente: <strong id="netShare"></strong> seguirão para a conta da loja no lote diário; taxa da plataforma retida na origem.</p>' +
        '<div class="chat" id="chatBox"><div class="who">Conversa com o lojista (simulação)</div></div>' +
        '<button class="btn" id="closeFlow" style="width:100%;margin-top:.7rem;">Voltar à vitrine</button>';
      const net = Math.round((total - freightCents()) * 0.92); // demo simples (taxa fixa ilustrativa 8%)
      $('#netShare').textContent = brl(net);
      runChatSimulation(cart.map((i) => i.nome).join(', '), total);
      $('#closeFlow').addEventListener('click', () => {
        closeCheckout();
        activateTab('operador');
      });
    }
  }

  /** Gera padrão pseudo-QR determinístico (somente visual) a partir do protocolo. */
  function drawFakeQr(grid, seedStr) {
    grid.innerHTML = '';
    let h = 2166136261 >>> 0;
    for (let i = 0; i < seedStr.length; i++) {
      h = Math.imul(h ^ seedStr.charCodeAt(i), 16777619) >>> 0;
    }
    const SIZE = 21;
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const span = document.createElement('span');
        const finder = (r < 7 && c < 7) || (r < 7 && c >= SIZE - 7) || (r >= SIZE - 7 && c < 7);
        h = (Math.imul(h, 1103515245) + 12345) >>> 0;
        const on = finder || ((h >> 13) & 0xff) < 108;
        span.className = finder ? 'finder on' : on ? 'on' : '';
        grid.appendChild(span);
      }
    }
  }

  /** Sequência conversacional que mostra o pós-venda acontecendo no mensageiro. */
  function runChatSimulation(itemsText, total) {
    const chat = $('#chatBox');
    const lines = [
      { who: 'them', t: 'Oi! Aqui é da equipe Maré 👋 Recebi seu pedido (' + esc(itemsText) + '). Já estou avisando a cozinha.' },
      { who: 'me', t: 'Perfeito! Pode mandar o comprovante por aqui?' },
      { who: 'them', t: 'Claro — confirmamos tudo por mensagem. Seu pedido está na frente da fila de produção.' },
      { who: 'them', t: 'Assim que ficar pronto, você recebe o link de rastreio do entregador por aqui mesmo. Entrega prevista em ~35 min na zona cadastrada.' },
      { who: 'them', t: 'Qualquer coisa é só responder esta conversa. Obrigado por apoiar o comércio local! 🌊' }
    ];
    let i = 0;
    function next() {
      if (i >= lines.length || phase !== 3) return;
      const line = lines[i++];
      const div = document.createElement('div');
      div.className = 'bubble ' + (line.who === 'me' ? 'me' : 'them');
      div.innerHTML = line.t;
      chat.appendChild(div);
      setTimeout(next, 900);
    }
    next();
  }

  $('#checkoutBtn').addEventListener('click', openCheckout);
  // Fechamento pelos cliques externos (na área escurecida) e tecla Esc
  modal.addEventListener('click', (e) => { if (e.target === modal) closeCheckout(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!modal.hidden) closeCheckout();
      else if (!drawer.hidden) closeCart();
      else if (!sheet.hidden) sheet.hidden = true;
    }
  });

  // ---------- Estado compartilhado do “Operador” ----------
  const state = {
    pedidos: 47,
    valores: [3890, 5220, 4150, 7350, 6100], // históricos fictícios para ticket médio
    repassesBaseCents: 894000,
    sessionExtraMerchantCents: 0,
    recentes: [
      { ts: 'Hoje 14:32', st: 'Pago · repasse agendado', cents: 4150 },
      { ts: 'Hoje 13:05', st: 'Pago · repasse agendado', cents: 6100 },
      { ts: 'Ontem 19:41', st: 'Pago · repasse realizado', cents: 5220 }
    ]
  };

  function refreshOperator() {
    const ticket = state.valores.reduce((a, b) => a + b, 0) / state.valores.length;
    animateValue($('#kpiPedidos'), state.pedidos, 0);
    animateValue($('#kpiTicket'), Math.round(ticket), 0, true);
    animateValue($('#kpiRepasses'), state.repassesBaseCents + state.sessionExtraMerchantCents, 0, true);
    animateValue($('#kpiLojas'), 5, 0);
    animateValue($('#kpiAprov'), 92, 0);
    renderRecentes();
  }

  function animateValue(el, target, delayMs, money) {
    if (!el) return;
    const suffix = el.dataset.suffix === '%' ? '%' : '';
    const dur = 900;
    const t0 = performance.now() + (delayMs || 0);
    const from = Number(el.dataset.cur || 0);
    el.dataset.cur = String(target);
    function frame(t) {
      const p = Math.min(1, Math.max(0, (t - t0) / dur));
      const val = Math.round(from + (target - from) * p);
      el.textContent = money ? brl(val) : (val.toLocaleString('pt-BR') + suffix);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function renderRecentes() {
    const tb = $('#simOrdersTbody');
    if (!tb) return;
    tb.innerHTML = '';
    state.recentes.slice(0, 8).forEach((r) => {
      const tr = document.createElement('tr');
      tr.innerHTML = '<td>' + esc(r.ts) + '</td><td>' + esc(r.st) + '</td><td>' + esc(brl(r.cents)) + '</td>';
      tb.appendChild(tr);
    });
  }

  function commitSessionOrder(totalCents) {
    state.pedidos += 1;
    state.valores.push(totalCents);
    state.sessionExtraMerchantCents += Math.round(totalCents * 0.92);
    const last = state.valores.slice(-1)[0];
    state.recentes.unshift({
      ts: 'Hoje ' + fmtHour(new Date()),
      st: 'Pago · repasse agendado',
      cents: last
    });
  }

  // ---------- Trava de desconto (regra dura ≤ 5%) ----------
  const discRange = $('#discRange');
  if (discRange) {
    const discVal = $('#discVal');
    const ruleMsg = $('#ruleMsg');
    const TETO = 5;
    discRange.addEventListener('input', () => {
      const v = Number(discRange.value);
      const applied = Math.min(v, TETO);
      discVal.textContent = v + '%';
      if (v > TETO) {
        ruleMsg.className = 'rule-msg bad';
        ruleMsg.textContent = '🚫 Bloqueado — teto permitido é ' + TETO + '%; aplicaremos ' + applied + '% no pedido';
      } else {
        ruleMsg.className = 'rule-msg ok';
        ruleMsg.textContent = '✅ Liberado dentro do teto — aplicar ' + applied + '%';
      }
    });
  }

  // ---------- Anti-duplicidade (botão com bloqueio) ----------
  const dblBtn = $('#dblBtn');
  if (dblBtn) {
    let lockUntil = 0;
    let attempts = 0;
    let rejected = 0;
    dblBtn.addEventListener('click', () => {
      attempts += 1;
      $('#dblAttempts').textContent = attempts + ' tentativas';
      const now = Date.now();
      if (now < lockUntil) {
        rejected += 1;
        $('#dblRejected').textContent = rejected + ' descartadas';
        dblBtn.textContent = 'Descartado ✅ (bloqueio ativo)';
        return;
      }
      lockUntil = now + 2500;
      dblBtn.disabled = true;
      dblBtn.textContent = 'Aceito — aguardando...' + (lockUntil - now) / 1000 + 's';
      const iv = setInterval(() => {
        const left = lockUntil - Date.now();
        if (left <= 0) {
          clearInterval(iv);
          dblBtn.disabled = false;
          dblBtn.textContent = 'Confirmar pedido (tentativa)';
          $('#dblRejected').textContent = rejected + ' descartadas';
        } else {
          dblBtn.textContent = 'Bloqueio ativo ' + (left / 1000).toFixed(1) + 's';
        }
      }, 100);
    });
  }

  // ---------- Feed “em tempo real” (simulação honestamente rotulada) ----------
  const FEED_SAMPLES = [
    'Pix confirmado · Padaria Pão de Maré',
    'Novo pedido · Quiosque da Tainá',
    'Entrega concluída · Açaí da Mata',
    'Pix confirmado · Café Sarau',
    'Pedido em preparo · Restaurante Maré Cheia',
    'Repasse diário processado · 5 lojas'
  ];
  const feed = $('#liveFeed');
  if (feed) {
    let fi = 0;
    setInterval(() => {
      const li = document.createElement('li');
      const ts = fmtHour(new Date());
      li.innerHTML = '<span>' + esc(FEED_SAMPLES[fi % FEED_SAMPLES.length]) + '</span><time>' + ts + '</time>';
      feed.prepend(li);
      while (feed.children.length > 6) feed.removeChild(feed.lastChild);
      fi += 1;
    }, 3200);
  }

  // ---------- Exportação CSV operacional ----------
  const csvBtn = $('#exportCsvBtn');
  if (csvBtn) {
    csvBtn.addEventListener('click', () => {
      const head = ['data_hora', 'status', 'valor_bruto_centavos'];
      const rows = state.recentes.map((r) => [r.ts, r.st, r.cents]);
      const body = rows.map((row) =>
        row.map((cell) => {
          const s = String(cell);
          return /[";]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
        }).join(';'));
      const csv = '\ufeff' + [head.join(';'), ...body].join('\r\n');
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'mare-operacao-demo.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 500);
      toast('CSV exportado — abrir no Excel/Sheets brasileiro');
    });
  }

  // ---------- Boot ----------
  renderPins('todos');
  renderCart();
  refreshOperator();
})();
