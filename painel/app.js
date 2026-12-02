/* Painel de Canais — Projeto Maré. Sem dependências, offline, dados só no aparelho. */
(function () {
  'use strict';
  const CH = window.MARE_CHANNELS, ST = window.MARE_STATUS, KINDS = window.MARE_KINDS;
  const STI = Object.fromEntries(ST.map((s, i) => [s.id, i]));
  const STB = Object.fromEntries(ST.map((s) => [s.id, s]));
  const CHB = Object.fromEntries(CH.map((c) => [c.id, c]));
  const SEG = { produto: 'Produto', alimentacao: 'Comida/bebida', servico: 'Serviço' };
  const LS_SELF = 'mare.painel.self.v1', LS_OP = 'mare.painel.op.v1', LS_MODE = 'mare.painel.mode';
  const STALE_DAYS = 14;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const h = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (v) => { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : 0; };
  const brl = (n) => 'R$ ' + (n || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const uid = () => 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const monthNow = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
  const dayStr = (ts) => ts ? new Date(ts).toLocaleDateString('pt-BR') : '—';
  const daysSince = (ts) => ts ? Math.floor((Date.now() - ts) / 86400000) : 0;

  const ls = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast('Não consegui salvar neste navegador.'); return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  };
  let toastT;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }

  /* ---------------------------------------------------------------- estado */
  const blank = () => ({ v: 1, id: uid(), store: { name: '', owner: '', bairro: 'Centrinho', seg: 'produto', video: 'nao', jobs: 0, formal: false, plan: '', helper: '' }, ch: {}, months: {}, sim: { price: 99.9, cost: 35, ship: 9, tax: 6, mkt: 0, over: {} }, simple: { steps: {} }, opPhone: '', updatedAt: 0 });
  let self = Object.assign(blank(), ls.get(LS_SELF) || {});
  self.store = Object.assign(blank().store, self.store || {});
  self.sim = Object.assign(blank().sim, self.sim || {});
  self.simple = Object.assign({ steps: {} }, self.simple || {});
  let op = ls.get(LS_OP) || { stores: {} };
  if (!op.stores) op.stores = {};
  const saveSelf = () => ls.set(LS_SELF, self);
  const saveOp = () => ls.set(LS_OP, op);
  function touch() { self.updatedAt = Date.now(); saveSelf(); }
  const chState = (id) => self.ch[id] || { status: 'nao', steps: [], handle: '', note: '', next: '', nextDate: '', statusAt: 0, updatedAt: 0 };
  function setCh(id, patch) { self.ch[id] = Object.assign(chState(id), patch, { updatedAt: Date.now() }); touch(); }

  /* ------------------------------------------------------- pacote / código */
  const b64u = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64u = (t) => { t = t.replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; const s = atob(t); const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; };
  const toPkg = (d) => ({ app: 'mare-painel', v: 1, id: d.id, updatedAt: d.updatedAt || Date.now(), store: d.store, ch: d.ch, months: d.months });
  async function encode(pkg) {
    const bytes = new TextEncoder().encode(JSON.stringify(pkg));
    if (window.CompressionStream) {
      try { const buf = await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer(); return 'MARE1Z:' + b64u(new Uint8Array(buf)); } catch (e) { /* fallback */ }
    }
    return 'MARE1:' + b64u(bytes);
  }
  async function decode(text) {
    text = String(text || '').trim();
    if (text[0] === '{') return JSON.parse(text);
    const m = text.match(/MARE1(Z?):([A-Za-z0-9_-]+)/);
    if (!m) throw new Error('Código não reconhecido.');
    let bytes = unb64u(m[2]);
    if (m[1] === 'Z') {
      if (!window.DecompressionStream) throw new Error('Este navegador não abre código comprimido. Use o arquivo.');
      bytes = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    }
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  /* Tudo que vem de fora é tratado como não confiável: só campos conhecidos, tamanhos limitados. */
  function sanitize(p) {
    if (!p || p.app !== 'mare-painel' || typeof p.id !== 'string' || !/^[\w-]{1,64}$/.test(p.id)) throw new Error('Arquivo não é do Painel Maré.');
    const clip = (s, n) => String(s == null ? '' : s).slice(0, n);
    const s = p.store || {};
    const out = { app: 'mare-painel', v: 1, id: p.id, updatedAt: Math.min(num(p.updatedAt), Date.now() + 864e5),
      store: { name: clip(s.name, 80), owner: clip(s.owner, 80), bairro: clip(s.bairro, 40), seg: SEG[s.seg] ? s.seg : 'produto', video: s.video === 'sim' ? 'sim' : 'nao', jobs: Math.max(0, Math.min(1000, Math.round(num(s.jobs)))), formal: !!s.formal, plan: clip(s.plan, 40), helper: clip(s.helper, 60) }, ch: {}, months: {} };
    Object.keys(p.ch || {}).forEach((id) => {
      if (!CHB[id]) return; const c = p.ch[id] || {};
      out.ch[id] = { status: STI[c.status] != null ? c.status : 'nao', steps: (Array.isArray(c.steps) ? c.steps : []).map((n) => Math.round(num(n))).filter((n) => n >= 0 && n < CHB[id].steps.length), handle: clip(c.handle, 120), note: clip(c.note, 240), next: clip(c.next, 120), nextDate: /^\d{4}-\d{2}-\d{2}$/.test(c.nextDate || '') ? c.nextDate : '', statusAt: num(c.statusAt), updatedAt: num(c.updatedAt) };
    });
    Object.keys(p.months || {}).forEach((mk) => {
      if (!/^\d{4}-\d{2}$/.test(mk)) return; out.months[mk] = {};
      Object.keys(p.months[mk] || {}).forEach((id) => { if (CHB[id]) { const v = p.months[mk][id] || {}; out.months[mk][id] = { p: Math.max(0, Math.round(num(v.p))), f: Math.max(0, num(v.f)) }; } });
    });
    return out;
  }
  function mergeIntoOp(pkgs) {
    let added = 0, updated = 0, skipped = 0;
    pkgs.forEach((p) => {
      const ex = op.stores[p.id];
      if (!ex) { op.stores[p.id] = Object.assign({ receivedAt: Date.now() }, p); added++; }
      else if (p.updatedAt > ex.updatedAt) { op.stores[p.id] = Object.assign({ receivedAt: Date.now() }, p); updated++; }
      else skipped++;
    });
    saveOp();
    return { added, updated, skipped };
  }
  const download = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type || 'application/json' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); };
  const readFile = (f) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsText(f); });

  /* ------------------------------------------------------------- utilitários */
  const statusChip = (id) => { const s = STB[id] || STB.nao; return '<span class="chip" style="background:' + s.color + ';color:' + s.ink + '">' + h(s.label) + '</span>'; };
  const legendHtml = () => ST.map((s) => '<span class="chip" style="background:' + s.color + ';color:' + s.ink + '"><b>' + h(s.short) + '</b> ' + h(s.label) + '</span>').join('');
  const progress = (id, st) => { const n = CHB[id].steps.length; return n ? Math.round(((st.steps || []).length / n) * 100) : 0; };
  const statusOptions = (cur) => ST.map((s) => '<option value="' + s.id + '"' + (s.id === cur ? ' selected' : '') + '>' + h(s.label) + '</option>').join('');
  const dlg = $('#dlg');
  function showDlg(html, mount) { $('#dlgBody').innerHTML = html; if (mount) mount($('#dlgBody')); if (!dlg.open) dlg.showModal(); }

  /* ============================================================ MODO LOJISTA */
  let tab = 'inicio', chanFilter = 'reco';
  const openCards = new Set();

  function switchTab(t) {
    tab = t;
    $$('#tabsLojista button').forEach((b) => b.classList.toggle('on', b.dataset.tab === t));
    ['inicio', 'canais', 'numeros', 'simulador', 'enviar', 'aprenda'].forEach((n) => { $('#pane-' + n).hidden = n !== t; });
    renderLojista();
  }
  function renderLojista() {
    if (tab === 'inicio') renderInicio();
    if (tab === 'canais') renderCanais();
    if (tab === 'numeros') renderNumeros();
    if (tab === 'simulador') renderSim();
    if (tab === 'enviar') renderEnviar();
  }

  /* ---- Início */
  function renderInicio() {
    const s = self.store;
    $('#f_name').value = s.name; $('#f_owner').value = s.owner; $('#f_bairro').value = s.bairro; $('#f_seg').value = s.seg;
    $('#f_video').value = s.video; $('#f_helper').value = s.helper || ''; $('#f_jobs').value = s.jobs; $('#f_formal').checked = !!s.formal; $('#f_plan').value = s.plan || '';
    renderReco(); renderSummary();
  }
  function renderReco() {
    const rec = window.mareRecommend(self.store);
    let html = '<ol>' + rec.map((r) => '<li><b>' + h(CHB[r.id].name) + '</b> — ' + h(r.why) + '</li>').join('') + '</ol>';
    if (self.store.seg !== 'produto') html += '<p class="hint">TikTok Shop, Kwai, Temu, SHEIN, AliExpress, Mercado Livre e Shopee vendem <b>produto físico</b>. Para ' + (self.store.seg === 'servico' ? 'serviço' : 'comida') + ' o caminho é outro (acima).</p>';
    html += '<button class="primary" id="goCanais">Ver meus canais</button>';
    $('#reco').innerHTML = html;
    $('#goCanais').onclick = () => switchTab('canais');
  }
  function renderSummary() {
    const rec = window.mareRecommend(self.store).map((r) => r.id);
    const vals = rec.map((id) => chState(id).status);
    const ativos = vals.filter((s) => STI[s] >= STI.aprovado && s !== 'travado' && s !== 'nao_uso').length;
    const travados = Object.keys(self.ch).filter((id) => self.ch[id].status === 'travado').length;
    const mk = monthNow(); const m = self.months[mk] || {};
    const ped = Object.values(m).reduce((a, v) => a + (v.p || 0), 0), fat = Object.values(m).reduce((a, v) => a + (v.f || 0), 0);
    $('#summary').innerHTML = [
      ['' + ativos + '/' + rec.length, 'canais recomendados já aprovados'],
      ['' + travados, 'canais travados'],
      ['' + ped, 'pedidos neste mês'],
      [brl(fat), 'faturamento neste mês']
    ].map((x) => '<div class="stat"><b>' + h(x[0]) + '</b><span>' + h(x[1]) + '</span></div>').join('');
  }
  function bindInicio() {
    const map = { f_name: 'name', f_owner: 'owner', f_bairro: 'bairro', f_seg: 'seg', f_video: 'video', f_plan: 'plan', f_helper: 'helper' };
    Object.keys(map).forEach((id) => $('#' + id).addEventListener('change', (e) => { self.store[map[id]] = e.target.value; touch(); renderReco(); renderSummary(); }));
    $('#f_name').addEventListener('input', (e) => { self.store.name = e.target.value; touch(); });
    $('#f_jobs').addEventListener('change', (e) => { self.store.jobs = Math.max(0, Math.round(num(e.target.value))); touch(); });
    $('#f_formal').addEventListener('change', (e) => { self.store.formal = e.target.checked; touch(); });
  }

  /* ---- Canais */
  function renderCanais() {
    $('#legend').innerHTML = legendHtml();
    const recIds = window.mareRecommend(self.store).map((r) => r.id);
    const f = [['reco', 'Recomendados'], ['all', 'Todos']].concat(Object.keys(KINDS).map((k) => [k, KINDS[k]]));
    $('#chanFilters').innerHTML = f.map((x) => '<button data-f="' + x[0] + '" class="' + (chanFilter === x[0] ? 'on' : '') + '">' + h(x[1]) + '</button>').join('');
    let list = CH.slice();
    if (chanFilter === 'reco') list = recIds.map((id) => CHB[id]);
    else if (chanFilter !== 'all') list = CH.filter((c) => c.kind === chanFilter);
    const why = Object.fromEntries(window.mareRecommend(self.store).map((r) => [r.id, r.why]));
    $('#chanList').innerHTML = list.map((c) => chanCard(c, recIds.indexOf(c.id) >= 0, why[c.id])).join('') || '<p class="hint">Nada aqui.</p>';
  }
  function chanCard(c, isRec, why) {
    const st = chState(c.id), pr = progress(c.id, st), late = st.nextDate && st.nextDate < new Date().toISOString().slice(0, 10) && st.status !== 'ativo' && st.status !== 'nao_uso';
    const steps = c.steps.map((t, i) => '<li><input type="checkbox" id="st_' + c.id + '_' + i + '" data-step="' + c.id + ':' + i + '"' + ((st.steps || []).indexOf(i) >= 0 ? ' checked' : '') + '><label for="st_' + c.id + '_' + i + '" style="font-weight:500">' + h(t) + '</label></li>').join('');
    return '<details class="chan" data-id="' + c.id + '"' + (openCards.has(c.id) ? ' open' : '') + '><summary>' +
      '<div><span class="name">' + h(c.name) + '</span>' + (isRec ? '<span class="tag reco">recomendado</span>' : '') + '<span class="tag">' + h(KINDS[c.kind]) + '</span></div>' +
      '<div>' + statusChip(st.status) + '</div><div class="bar" aria-label="Progresso ' + pr + '%"><i style="width:' + pr + '%"></i></div></summary>' +
      '<div class="body">' +
      (why ? '<p class="kv"><b>Por que:</b> ' + h(why) + '</p>' : '') +
      '<label>Em que pé está?<select data-st="' + c.id + '">' + statusOptions(st.status) + '</select></label>' +
      '<ul class="steps">' + steps + '</ul>' +
      '<p class="kv"><b>Taxas:</b> ' + h(c.fee) + '</p><p class="kv"><b>Precisa de:</b> ' + h(c.need) + '</p>' +
      '<div class="row"><a class="btn primary" href="' + h(c.url) + '" target="_blank" rel="noopener noreferrer">Abrir endereço oficial</a><a class="btn" href="' + h(c.help) + '" target="_blank" rel="noopener noreferrer">Ajuda / regras</a></div>' +
      '<div class="grid2"><label>Link ou @ da minha loja aqui<input data-f="handle:' + c.id + '" value="' + h(st.handle) + '" maxlength="120"></label>' +
      '<label>Anotação<input data-f="note:' + c.id + '" value="' + h(st.note) + '" maxlength="240"></label>' +
      '<label>Próxima ação<input data-f="next:' + c.id + '" value="' + h(st.next) + '" maxlength="120"></label>' +
      '<label>Para quando?<input type="date" data-f="nextDate:' + c.id + '" value="' + h(st.nextDate) + '"></label></div>' +
      (late ? '<p class="warn">⚠ Ação atrasada.</p>' : '') +
      '<p class="hint">Última mudança de status: ' + dayStr(st.statusAt) + '</p></div></details>';
  }
  function bindCanais() {
    const list = $('#chanList');
    list.addEventListener('toggle', (e) => { const d = e.target.closest('details.chan'); if (d) (d.open ? openCards.add(d.dataset.id) : openCards.delete(d.dataset.id)); }, true);
    list.addEventListener('change', (e) => {
      const t = e.target;
      if (t.dataset.st) { setCh(t.dataset.st, { status: t.value, statusAt: Date.now() }); renderCanais(); toast('Status salvo.'); }
      else if (t.dataset.step) { const [id, i] = t.dataset.step.split(':'); const st = chState(id); const set = new Set(st.steps || []); t.checked ? set.add(+i) : set.delete(+i); setCh(id, { steps: Array.from(set).sort((a, b) => a - b) }); renderCanais(); }
      else if (t.dataset.f) { const [k, id] = t.dataset.f.split(':'); setCh(id, { [k]: t.value }); }
    });
    $('#chanFilters').addEventListener('click', (e) => { const b = e.target.closest('button[data-f]'); if (b) { chanFilter = b.dataset.f; renderCanais(); } });
  }

  /* ---- Números */
  let showAllNum = false;
  function renderNumeros() {
    const mk = $('#n_month').value || monthNow(); $('#n_month').value = mk;
    const data = self.months[mk] || {};
    let ids = CH.filter((c) => c.kind !== 'social' || data[c.id]).filter((c) => showAllNum || data[c.id] || STI[chState(c.id).status] >= STI.aprovado && chState(c.id).status !== 'travado' && chState(c.id).status !== 'nao_uso').map((c) => c.id);
    let html = '';
    if (!ids.length) html = '<p class="hint">Nenhum canal aprovado ainda. Marque um canal como “Aprovado” ou mostre todos.</p>';
    else html = '<div class="scroll"><table><thead><tr><th>Canal</th><th>Pedidos</th><th>Faturamento (R$)</th></tr></thead><tbody>' + ids.map((id) => { const v = data[id] || {}; return '<tr><td>' + h(CHB[id].name) + '</td><td><input type="number" min="0" inputmode="numeric" data-n="p:' + id + '" value="' + (v.p || '') + '"></td><td><input type="number" min="0" step="0.01" inputmode="decimal" data-n="f:' + id + '" value="' + (v.f || '') + '"></td></tr>'; }).join('') + '</tbody></table></div>';
    html += '<div class="row"><label class="check"><input type="checkbox" id="numAll"' + (showAllNum ? ' checked' : '') + '> Mostrar todos os canais</label></div>';
    $('#numTable').innerHTML = html; $('#numAll').onchange = (e) => { showAllNum = e.target.checked; renderNumeros(); };
    renderNumTotal();
  }
  function renderNumTotal() {
    const mk = $('#n_month').value || monthNow(); const m = self.months[mk] || {};
    const ped = Object.values(m).reduce((a, v) => a + (v.p || 0), 0), fat = Object.values(m).reduce((a, v) => a + (v.f || 0), 0);
    $('#numTotal').innerHTML = '<div class="stat"><b>' + ped + '</b><span>pedidos no mês</span></div><div class="stat"><b>' + brl(fat) + '</b><span>faturamento no mês</span></div><div class="stat"><b>' + (ped ? brl(fat / ped) : '—') + '</b><span>ticket médio</span></div>';
  }
  function bindNumeros() {
    $('#n_month').addEventListener('change', renderNumeros);
    $('#numTable').addEventListener('change', (e) => {
      const t = e.target; if (!t.dataset.n) return; const [k, id] = t.dataset.n.split(':'); const mk = $('#n_month').value || monthNow();
      self.months[mk] = self.months[mk] || {}; const v = self.months[mk][id] || { p: 0, f: 0 };
      v[k] = k === 'p' ? Math.max(0, Math.round(num(t.value))) : Math.max(0, num(t.value)); self.months[mk][id] = v; touch(); renderNumTotal();
    });
  }

  /* ---- Simulador (mesmas fórmulas da planilha; taxa/fixo/frete editáveis por canal) */
  function simCalc(c) {
    const s = self.sim, P = num(s.price), ov = (s.over || {})[c.id] || {};
    const rate = ov.rate != null && ov.rate !== '' ? num(ov.rate) : c.sim.rate(P);
    const fixed = ov.fixed != null && ov.fixed !== '' ? num(ov.fixed) : c.sim.fixed(P);
    const ship = ov.ship != null && ov.ship !== '' ? num(ov.ship) : num(s.ship);
    const fee = P * rate / 100 + fixed, tax = P * num(s.tax) / 100, mkt = P * num(s.mkt) / 100, cost = num(s.cost);
    const left = P - fee - ship - tax - mkt - cost;
    return { rate, fixed, ship, fee, left, pct: P ? left / P : 0 };
  }
  function renderSim() {
    const s = self.sim; $('#s_price').value = s.price; $('#s_cost').value = s.cost; $('#s_ship').value = s.ship; $('#s_tax').value = s.tax; $('#s_mkt').value = s.mkt;
    const rows = CH.filter((c) => c.kind === 'venda' && c.sim).map((c) => Object.assign({ c }, simCalc(c))).sort((a, b) => b.left - a.left);
    const best = rows.length ? rows[0].c.id : '';
    const ov = (id, k) => { const o = (s.over || {})[id]; return o && o[k] != null ? o[k] : ''; };
    let html = '<div class="scroll"><table><thead><tr><th>Canal</th><th>Comissão %</th><th>Fixo R$</th><th>Frete R$</th><th>Sobra R$</th><th>Sobra %</th></tr></thead><tbody>';
    rows.forEach((r) => {
      html += '<tr><td>' + h(r.c.name) + (r.c.id === best ? ' <span class="tag reco">melhor aqui</span>' : '') + '</td>' +
        '<td><input type="number" step="0.1" data-o="rate:' + r.c.id + '" placeholder="' + r.rate + '" value="' + h(ov(r.c.id, 'rate')) + '"></td>' +
        '<td><input type="number" step="0.01" data-o="fixed:' + r.c.id + '" placeholder="' + r.fixed + '" value="' + h(ov(r.c.id, 'fixed')) + '"></td>' +
        '<td><input type="number" step="0.01" data-o="ship:' + r.c.id + '" placeholder="' + r.ship + '" value="' + h(ov(r.c.id, 'ship')) + '"></td>' +
        '<td class="' + (r.left < 0 ? 'neg' : 'pos') + '">' + brl(r.left) + '</td><td class="' + (r.left < 0 ? 'neg' : 'pos') + '">' + (r.pct * 100).toFixed(1).replace('.', ',') + '%</td></tr>';
    });
    html += '<tr><td>Temu</td><td colspan="5">Não simulável: a Temu negocia o <b>preço-base</b>. Peça o valor líquido que ela paga por unidade e compare com a coluna “Sobra R$” acima.</td></tr></tbody></table></div>';
    $('#simOut').innerHTML = html;
    const P = num(s.price), pre = P - num(s.cost) - num(s.ship);
    $('#simWarn').textContent = pre < 0 ? '⚠ Com esse custo e frete o produto já dá prejuízo antes das taxas da plataforma.' : (P < 50 ? '⚠ Abaixo de R$ 50 as taxas fixas pesam muito: considere vender kits.' : '');
  }
  function bindSim() {
    [['s_price', 'price'], ['s_cost', 'cost'], ['s_ship', 'ship'], ['s_tax', 'tax'], ['s_mkt', 'mkt']].forEach(([id, k]) => $('#' + id).addEventListener('change', (e) => { self.sim[k] = num(e.target.value); touch(); renderSim(); }));
    $('#simOut').addEventListener('change', (e) => {
      const t = e.target; if (!t.dataset.o) return; const [k, id] = t.dataset.o.split(':');
      self.sim.over = self.sim.over || {}; self.sim.over[id] = self.sim.over[id] || {}; self.sim.over[id][k] = t.value === '' ? '' : num(t.value); touch(); renderSim();
    });
  }

  /* ---- Enviar */
  async function makeCode() {
    if (!self.store.name.trim()) { toast('Preencha o nome da loja no Início.'); return null; }
    self.updatedAt = Date.now(); saveSelf();
    const code = await encode(toPkg(self)); $('#codeOut').value = code; updateWpp(code); return code;
  }
  function updateWpp(code) {
    const ph = String(self.opPhone || '').replace(/\D/g, '');
    const txt = 'Status da minha loja (Painel Maré):\n' + code;
    $('#btnWpp').href = 'https://wa.me/' + (ph ? (ph.length <= 11 ? '55' + ph : ph) : '') + '?text=' + encodeURIComponent(txt);
  }
  function renderEnviar() {
    if (!$('#opPhone')) {
      const lab = document.createElement('label'); lab.innerHTML = 'WhatsApp do operador (opcional, só números com DDD)<input id="opPhone" inputmode="tel" placeholder="13999999999">';
      $('#btnMakeCode').closest('.row').before(lab);
      $('#opPhone').addEventListener('change', (e) => { self.opPhone = e.target.value; touch(); if ($('#codeOut').value) updateWpp($('#codeOut').value); });
    }
    $('#opPhone').value = self.opPhone || '';
  }
  function bindEnviar() {
    $('#btnMakeCode').onclick = async () => { if (await makeCode()) toast('Código gerado.'); };
    $('#btnCopy').onclick = async () => { const c = $('#codeOut').value || await makeCode(); if (!c) return; try { await navigator.clipboard.writeText(c); toast('Copiado.'); } catch (e) { $('#codeOut').select(); toast('Selecionei o texto: copie manualmente.'); } };
    $('#btnDownload').onclick = () => { if (!self.store.name.trim()) return toast('Preencha o nome da loja no Início.'); self.updatedAt = Date.now(); saveSelf(); const slug = self.store.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'loja'; download('mare-' + slug + '.mare', JSON.stringify(toPkg(self), null, 1)); };
    $('#btnWpp').addEventListener('click', async (e) => { if (!$('#codeOut').value) { e.preventDefault(); if (await makeCode()) toast('Código gerado — toque de novo para abrir o WhatsApp.'); } });
    $('#fileImportSelf').addEventListener('change', async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { const p = sanitize(await decode(await readFile(f))); if (!confirm('Substituir os dados deste aparelho pelos do arquivo (' + (p.store.name || 'sem nome') + ')?')) return; self = Object.assign(blank(), self, { id: p.id, store: p.store, ch: p.ch, months: p.months, updatedAt: p.updatedAt }); saveSelf(); toast('Importado.'); switchTab('inicio'); } catch (err) { toast(err.message || 'Arquivo inválido.'); }
      e.target.value = '';
    });
  }

  /* ---- Aprenda */
  function demoSelf() {
    const now = Date.now(), d = (n) => now - n * 86400000;
    self.store = { name: 'Moda Praia da Rita (exemplo)', owner: 'Rita', bairro: 'Centrinho', seg: 'produto', video: 'sim', jobs: 1, formal: true, plan: 'Gratuito (piloto)' };
    self.ch = {
      whatsapp: { status: 'ativo', steps: [0, 1, 2], handle: '', note: '', next: '', nextDate: '', statusAt: d(40), updatedAt: d(2) },
      mercadolivre: { status: 'primeira', steps: [0, 1, 2], handle: 'ml.com/loja-rita', note: 'Revisar frete', next: 'Subir 5 anúncios', nextDate: '2026-12-20', statusAt: d(12), updatedAt: d(3) },
      tiktokshop: { status: 'analise', steps: [0, 1, 2, 3], handle: '', note: 'Aguardando selfies', next: 'Cobrar aprovação', nextDate: '2026-12-05', statusAt: d(20), updatedAt: d(20) },
      shein: { status: 'docs', steps: [0], handle: '', note: '', next: '', nextDate: '', statusAt: d(5), updatedAt: d(5) },
      temu: { status: 'travado', steps: [0, 1], handle: '', note: 'Endereço não bate com a Receita', next: 'Atualizar CNPJ', nextDate: '2026-12-10', statusAt: d(9), updatedAt: d(9) }
    };
    self.months = { [monthNow()]: { mercadolivre: { p: 14, f: 1380.5 }, whatsapp: { p: 22, f: 1890 } } };
    touch();
  }
  function bindAprenda() {
    $('#btnDemo').onclick = () => { if (!self.store.name || confirm('Isso substitui os dados atuais pelo exemplo. Continuar?')) { demoSelf(); toast('Exemplo carregado.'); switchTab('inicio'); } };
    $('#btnReset').onclick = () => { if (confirm('Apagar TUDO deste aparelho (loja, canais, números)? Não dá para desfazer.')) { const keepOp = op; ls.del(LS_SELF); self = blank(); saveSelf(); op = keepOp; toast('Apagado.'); switchTab('inicio'); } };
  }

  /* ============================================================ MODO OPERADOR */
  let opTab = 'quadro';
  function opTabSwitch(t) {
    opTab = t; $$('#tabsOp button').forEach((b) => b.classList.toggle('on', b.dataset.tab === t));
    ['quadro', 'lojas', 'importar', 'indicadores'].forEach((n) => { $('#op-' + n).hidden = n !== t; });
    renderOp();
  }
  const storeList = () => Object.values(op.stores).sort((a, b) => (a.store.name || '').localeCompare(b.store.name || '', 'pt-BR'));
  function renderOp() { if (opTab === 'quadro') renderQuadro(); if (opTab === 'lojas') renderLojas(); if (opTab === 'indicadores') renderIndicadores(); }
  function usedChannels(list) {
    const used = new Set(); list.forEach((s) => Object.keys(s.ch || {}).forEach((id) => { if (CHB[id] && s.ch[id].status !== 'nao' && s.ch[id].status !== 'nao_uso') used.add(id); }));
    const base = used.size ? used : new Set(['whatsapp', 'instagram', 'mercadolivre', 'tiktokshop', 'shein', 'ifood', 'mare']);
    return CH.filter((c) => base.has(c.id));
  }
  function renderQuadro() {
    $('#legendOp').innerHTML = legendHtml(); const list = storeList(), cols = usedChannels(list);
    if (!list.length) { $('#matrix').innerHTML = '<tr><td class="hint">Nenhuma loja ainda. Use “Importar” ou “Lojas → Cadastrar”.</td></tr>'; $('#stuck').innerHTML = '<p class="hint">—</p>'; return; }
    let t = '<thead><tr><th>Loja</th>' + cols.map((c) => '<th class="rot"><span>' + h(c.name) + '</span></th>').join('') + '</tr></thead><tbody>';
    list.forEach((s) => {
      t += '<tr><td class="who" data-store="' + h(s.id) + '">' + h(s.store.name || '(sem nome)') + '</td>' + cols.map((c) => { const st = (s.ch[c.id] || {}).status || 'nao'; const m = STB[st]; return '<td class="cell" title="' + h(c.name + ': ' + m.label) + '" style="background:' + m.color + ';color:' + m.ink + '">' + h(m.short) + '</td>'; }).join('') + '</tr>';
    });
    $('#matrix').innerHTML = t + '</tbody>';
    const issues = stuckList(list);
    $('#stuck').innerHTML = issues.length ? '<table><tbody>' + issues.map((i) => '<tr><td><b>' + h(i.store) + '</b> · ' + h(i.channel) + '</td><td>' + h(i.reason) + '</td></tr>').join('') + '</tbody></table>' : '<p class="hint">Nada parado. 🎉</p>';
  }
  function stuckList(list) {
    const out = [], today = new Date().toISOString().slice(0, 10);
    list.forEach((s) => Object.keys(s.ch || {}).forEach((id) => {
      const c = s.ch[id], nm = { store: s.store.name || '(sem nome)', channel: CHB[id].name };
      if (c.status === 'travado') out.push(Object.assign({ w: 0, reason: 'Travado' + (c.note ? ' — ' + c.note : '') }, nm));
      else if (['docs', 'enviado', 'analise'].indexOf(c.status) >= 0 && daysSince(c.statusAt) > STALE_DAYS) out.push(Object.assign({ w: 1, reason: 'Parado há ' + daysSince(c.statusAt) + ' dias em “' + STB[c.status].label + '”' }, nm));
      if (c.nextDate && c.nextDate < today && c.status !== 'ativo' && c.status !== 'nao_uso') out.push(Object.assign({ w: 2, reason: 'Ação atrasada (' + c.nextDate.split('-').reverse().join('/') + '): ' + (c.next || '—') }, nm));
    }));
    return out.sort((a, b) => a.w - b.w);
  }
  function renderLojas() {
    const list = storeList();
    $('#storeList').innerHTML = list.length ? list.map((s) => {
      const used = Object.keys(s.ch || {}).filter((id) => s.ch[id].status !== 'nao' && s.ch[id].status !== 'nao_uso').length;
      return '<div class="store"><div><b>' + h(s.store.name || '(sem nome)') + '</b><br><small>' + h(s.store.bairro) + ' · ' + h(SEG[s.store.seg]) + ' · ' + used + ' canais em andamento' + (s.store.helper ? ' · ajudante: ' + h(s.store.helper) : '') + ' · atualizado ' + dayStr(s.updatedAt) + '</small></div><div class="row"><button data-view="' + h(s.id) + '">Abrir</button><button class="danger" data-del="' + h(s.id) + '">Remover</button></div></div>';
    }).join('') : '<p class="hint">Nenhuma loja ainda.</p>';
  }
  function openStore(id) {
    const s = op.stores[id]; if (!s) return;
    const rows = CH.map((c) => { const st = s.ch[c.id] || {}; return '<tr><td>' + h(c.name) + '</td><td><select data-ost="' + c.id + '">' + statusOptions(st.status || 'nao') + '</select></td><td>' + h(st.note || '') + '</td></tr>'; }).join('');
    const months = Object.keys(s.months || {}).sort().slice(-3).map((mk) => { const v = Object.values(s.months[mk]); return h(mk) + ': ' + v.reduce((a, x) => a + x.p, 0) + ' pedidos / ' + brl(v.reduce((a, x) => a + x.f, 0)); }).join('<br>');
    showDlg('<h2>' + h(s.store.name || '(sem nome)') + '</h2><p class="hint">' + h(s.store.owner) + ' · ' + h(s.store.bairro) + ' · ' + h(SEG[s.store.seg]) + ' · empregos: ' + s.store.jobs + ' · formalizou: ' + (s.store.formal ? 'sim' : 'não') + '</p><p>' + (months || '<span class="hint">Sem números lançados.</span>') + '</p><div class="scroll"><table><thead><tr><th>Canal</th><th>Status</th><th>Anotação</th></tr></thead><tbody>' + rows + '</tbody></table></div><p class="hint">Mudanças feitas aqui valem como “mais recentes”.</p>', (root) => {
      root.addEventListener('change', (e) => { const t = e.target; if (!t.dataset.ost) return; const c = s.ch[t.dataset.ost] || { status: 'nao', steps: [], handle: '', note: '', next: '', nextDate: '', statusAt: 0, updatedAt: 0 }; c.status = t.value; c.statusAt = Date.now(); c.updatedAt = Date.now(); s.ch[t.dataset.ost] = c; s.updatedAt = Date.now(); saveOp(); renderOp(); });
    });
  }
  function addStoreDialog() {
    showDlg('<h2>Cadastrar loja (mutirão)</h2><div class="grid2"><label>Nome da loja<input id="a_name"></label><label>Responsável<input id="a_owner"></label><label>Bairro<select id="a_bairro"><option>Centrinho</option><option>Enseada</option><option>Boracéia</option><option>Guaratuba</option><option>Riviera de São Lourenço</option><option>Outro</option></select></label><label>O que vende<select id="a_seg"><option value="produto">Produto</option><option value="alimentacao">Comida/bebida</option><option value="servico">Serviço</option></select></label></div><div class="row"><button class="primary" id="a_ok" type="button">Salvar</button></div>', (root) => {
      $('#a_ok', root).onclick = () => { const name = $('#a_name', root).value.trim(); if (!name) return toast('Informe o nome.'); const id = 'op' + uid(); op.stores[id] = { app: 'mare-painel', v: 1, id, updatedAt: Date.now(), receivedAt: Date.now(), store: { name: name.slice(0, 80), owner: $('#a_owner', root).value.slice(0, 80), bairro: $('#a_bairro', root).value, seg: $('#a_seg', root).value, video: 'nao', jobs: 0, formal: false, plan: '' }, ch: {}, months: {} }; saveOp(); dlg.close(); renderOp(); toast('Loja cadastrada.'); };
    });
  }
  function renderIndicadores() {
    const list = storeList(), mk = monthNow();
    const usedBy = (id, min) => list.filter((s) => s.ch[id] && STI[s.ch[id].status] >= STI[min] && s.ch[id].status !== 'travado' && s.ch[id].status !== 'nao_uso').length;
    const anyActive = list.filter((s) => Object.values(s.ch).some((c) => c.status === 'ativo' || c.status === 'primeira')).length;
    let fatMes = 0, fatTotal = 0, pedMes = 0;
    list.forEach((s) => Object.keys(s.months || {}).forEach((m) => Object.values(s.months[m]).forEach((v) => { fatTotal += v.f; if (m === mk) { fatMes += v.f; pedMes += v.p; } })));
    const jobs = list.reduce((a, s) => a + (s.store.jobs || 0), 0), formal = list.filter((s) => s.store.formal).length;
    const k = [[list.length, 'lojas cadastradas'], [anyActive, 'lojas vendendo em algum canal'], [brl(fatMes), 'faturamento no mês (' + mk + ')'], [pedMes, 'pedidos no mês'], [brl(fatTotal), 'faturamento acumulado'], [jobs, 'empregos diretos informados'], [formal, 'MEIs formalizados no programa'], [(function () { const hs = {}; list.forEach((s) => { if (s.store.helper) hs[s.store.helper.trim().toLowerCase()] = (hs[s.store.helper.trim().toLowerCase()] || 0) + 1; }); const n = Object.keys(hs).length; return n ? n + ' (média ' + (list.filter((s) => s.store.helper).length / n).toFixed(1).replace('.', ',') + ' lojas)' : '—'; })(), 'ajudantes ativos'], [list.filter((s) => /^Piloto A/.test(s.store.plan || '')).length, 'lojas pagantes (assinatura)'], ['a coletar', 'recompra e avaliação média'], ['a coletar', 'pontos de coleta ativos']];
    $('#kpis').innerHTML = k.map((x) => '<div class="stat"><b>' + h(x[0]) + '</b><span>' + h(x[1]) + '</span></div>').join('');
    renderArms(list, mk);
    const cols = usedChannels(list);
    $('#funnel').innerHTML = list.length ? cols.map((c) => {
      const counts = ST.map((st) => list.filter((s) => ((s.ch[c.id] || {}).status || 'nao') === st.id).length);
      const tot = list.length || 1;
      return '<div class="funnel-row"><span>' + h(c.name) + ' <small>(' + usedBy(c.id, 'aprovado') + ' aprov.)</small></span><div class="stack" role="img" aria-label="' + h(c.name) + '">' + ST.map((st, i) => counts[i] ? '<i title="' + h(st.label + ': ' + counts[i]) + '" style="width:' + counts[i] / tot * 100 + '%;background:' + st.color + '"></i>' : '').join('') + '</div></div>';
    }).join('') + '<div class="legend" style="margin-top:10px">' + legendHtml() + '</div>' : '<p class="hint">Sem dados.</p>';
  }
  function renderArms(list, mk) {
    const cfg = op.cfg = Object.assign({ A: 39, B: 1.2, cap: 49 }, op.cfg || {});
    ['A', 'B', 'cap'].forEach((k) => { const el = $(k === 'cap' ? '#cfgCap' : '#cfg' + k); if (document.activeElement !== el) el.value = cfg[k]; });
    const A = list.filter((s) => /^Piloto A/.test(s.store.plan || '')), B = list.filter((s) => /^Piloto B/.test(s.store.plan || ''));
    const maré = (s) => ((s.months || {})[mk] || {}).mare || { p: 0, f: 0 };
    const recA = A.length * num(cfg.A);
    const ped = B.reduce((a, s) => a + maré(s).p, 0), recB = B.reduce((a, s) => a + Math.min(maré(s).p * num(cfg.B), num(cfg.cap)), 0);
    const ativosB = B.filter((s) => maré(s).p > 0).length;
    $('#arms').innerHTML = [
      [A.length, 'lojas no piloto A'], [brl(recA), 'A · receita bruta estimada/mês', ], [brl(A.length ? recA / A.length : 0), 'A · por loja'],
      [B.length, 'lojas no piloto B'], [ped, 'B · pedidos Maré no mês'], [ativosB + '/' + B.length, 'B · lojas com ao menos 1 pedido'], [brl(recB), 'B · receita bruta estimada/mês'], [brl(B.length ? recB / B.length : 0), 'B · por loja']
    ].map((x) => '<div class="stat"><b>' + h(x[0]) + '</b><span>' + h(x[1]) + '</span></div>').join('');
  }
  function csvEscape(v) { v = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return /[",;\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function exportCsv() {
    const rows = [['loja', 'responsavel', 'bairro', 'segmento', 'canal', 'status', 'ultima_mudanca', 'proxima_acao', 'data_proxima', 'mes', 'pedidos', 'faturamento']];
    storeList().forEach((s) => CH.forEach((c) => {
      const st = s.ch[c.id]; const ms = Object.keys(s.months || {}).filter((m) => s.months[m][c.id]).sort();
      if (!st && !ms.length) return;
      const base = [s.store.name, s.store.owner, s.store.bairro, SEG[s.store.seg], c.name, STB[(st || {}).status || 'nao'].label, st && st.statusAt ? new Date(st.statusAt).toISOString().slice(0, 10) : '', (st || {}).next || '', (st || {}).nextDate || ''];
      if (!ms.length) rows.push(base.concat(['', '', ''])); else ms.forEach((m) => rows.push(base.concat([m, s.months[m][c.id].p, s.months[m][c.id].f])));
    }));
    download('mare-painel-lojas.csv', '﻿' + rows.map((r) => r.map(csvEscape).join(';')).join('\n'), 'text/csv');
  }
  function demoOp() {
    const now = Date.now(), d = (n) => now - n * 86400000, mk = monthNow();
    const mk1 = (i, name, seg, bairro, ch, jobs, formal, m) => { op.stores['demo-' + i] = { app: 'mare-painel', v: 1, id: 'demo-' + i, updatedAt: now, receivedAt: now, store: { name, owner: 'Exemplo', bairro, seg, video: 'nao', jobs, formal, plan: i % 2 ? 'Piloto A · assinatura' : 'Piloto B · grátis + por pedido' }, ch, months: m ? { [mk]: m } : {} }; };
    const c = (status, ago, extra) => Object.assign({ status, steps: [], handle: '', note: '', next: '', nextDate: '', statusAt: d(ago), updatedAt: d(ago) }, extra || {});
    mk1(1, '[Exemplo] Moda Praia da Rita', 'produto', 'Centrinho', { whatsapp: c('ativo', 40), mercadolivre: c('primeira', 12), tiktokshop: c('analise', 21), shein: c('docs', 5), temu: c('travado', 9, { note: 'Endereço não bate com a Receita' }) }, 1, true, { mercadolivre: { p: 14, f: 1380 } });
    mk1(2, '[Exemplo] Lanchonete do Zé', 'alimentacao', 'Enseada', { whatsapp: c('ativo', 30), ifood: c('aprovado', 8), keeta: c('nao', 0), mare: c('enviado', 3) }, 2, true, { ifood: { p: 60, f: 2900 }, mare: { p: 18, f: 900 } });
    mk1(3, '[Exemplo] Salão da Ana', 'servico', 'Centrinho', { whatsapp: c('ativo', 50), google: c('aprovado', 18), instagram: c('primeira', 6) }, 0, false, null);
    mk1(4, '[Exemplo] Artesanato Caiçara', 'produto', 'Boracéia', { shopee: c('enviado', 17, { next: 'Cobrar validação', nextDate: '2026-11-25' }), shein: c('analise', 16), whatsapp: c('docs', 4) }, 0, false, null);
    mk1(5, '[Exemplo] Mercadinho Guará', 'alimentacao', 'Guaratuba', { whatsapp: c('ativo', 25), ifood: c('docs', 2), mare: c('aprovado', 6) }, 1, true, { whatsapp: { p: 35, f: 1700 } });
    saveOp(); renderOp(); toast('Lojas de exemplo carregadas.');
  }
  function bindOp() {
    $('#tabsOp').addEventListener('click', (e) => { const b = e.target.closest('button[data-tab]'); if (b) opTabSwitch(b.dataset.tab); });
    $('#matrix').addEventListener('click', (e) => { const t = e.target.closest('[data-store]'); if (t) openStore(t.dataset.store); });
    $('#storeList').addEventListener('click', (e) => {
      const v = e.target.closest('[data-view]'), d = e.target.closest('[data-del]');
      if (v) openStore(v.dataset.view);
      if (d && confirm('Remover esta loja do seu quadro?')) { delete op.stores[d.dataset.del]; saveOp(); renderOp(); }
    });
    $('#btnAddStore').onclick = addStoreDialog;
    [['cfgA', 'A'], ['cfgB', 'B'], ['cfgCap', 'cap']].forEach(([id, k]) => $('#' + id).addEventListener('change', (e) => { op.cfg = Object.assign({ A: 39, B: 1.2, cap: 49 }, op.cfg || {}); op.cfg[k] = Math.max(0, num(e.target.value)); saveOp(); renderOp(); }));
    const importAll = async (items) => {
      const pkgs = []; let bad = 0;
      for (const it of items) { try { pkgs.push(sanitize(await decode(it))); } catch (e) { bad++; } }
      const r = mergeIntoOp(pkgs); $('#opMsg').textContent = r.added + ' nova(s), ' + r.updated + ' atualizada(s), ' + r.skipped + ' já estava(m) atualizada(s)' + (bad ? ', ' + bad + ' inválida(s)' : '') + '.'; renderOp();
    };
    $('#btnOpImport').onclick = async () => { const t = $('#opCode').value; if (!t.trim()) return; const codes = t.match(/MARE1Z?:[A-Za-z0-9_-]+/g) || [t]; await importAll(codes); $('#opCode').value = ''; };
    $('#opFiles').addEventListener('change', async (e) => { const texts = []; for (const f of e.target.files) texts.push(await readFile(f)); await importAll(texts); e.target.value = ''; });
    $('#btnCsv').onclick = exportCsv;
    $('#btnOpBackup').onclick = () => download('mare-operador-backup.json', JSON.stringify(op));
    $('#opRestore').addEventListener('change', async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { const data = JSON.parse(await readFile(f)); const clean = {}; Object.values(data.stores || {}).forEach((p) => { try { const s = sanitize(p); clean[s.id] = Object.assign({ receivedAt: num(p.receivedAt) }, s); } catch (x) { /* skip */ } }); if (confirm('Restaurar ' + Object.keys(clean).length + ' loja(s)? Substitui o quadro atual.')) { op = { stores: clean }; saveOp(); renderOp(); toast('Restaurado.'); } } catch (err) { toast('Backup inválido.'); }
      e.target.value = '';
    });
    const extra = document.createElement('div'); extra.className = 'row'; extra.innerHTML = '<button id="btnOpDemo">Carregar lojas de exemplo</button><button id="btnOpDemoDel" class="danger">Remover exemplos</button>'; $('#opMsg').after(extra);
    $('#btnOpDemo').onclick = demoOp; $('#btnOpDemoDel').onclick = () => { Object.keys(op.stores).forEach((k) => { if (k.indexOf('demo-') === 0) delete op.stores[k]; }); saveOp(); renderOp(); toast('Exemplos removidos.'); };
  }


  /* ============================================================ MODO SIMPLES */
  const LS_BIG = 'mare.painel.big';
  const say = (t) => { try { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'pt-BR'; u.rate = 0.9; speechSynthesis.speak(u); } catch (e) { /* sem voz */ } };
  const hasVoice = () => !!window.speechSynthesis;
  const ladder = () => window.MARE_LADDER(self.store.seg);
  const stepsDone = (d) => (self.simple.steps[d.id] || []).length;
  const degDone = (d) => stepsDone(d) >= d.steps.length;
  function applyDegrau(d) {
    if (d.ch) setCh(d.ch, { status: d.ch === 'whatsapp' ? 'ativo' : 'aprovado', statusAt: Date.now(), steps: d.steps.map((_, i) => i).filter((i) => i < CHB[d.ch].steps.length) });
    if (d.id === 'formal') { self.store.formal = true; touch(); }
  }
  function renderSimples() {
    const body = $('#simpleBody'), s = self.store;
    if (!s.name) {
      body.innerHTML = '<div class="card"><h1>Oi! 👋</h1><p class="say">Vamos ver como está a sua loja. O que você vende?</p>' +
        '<label>Nome da sua loja<input id="sn" autocomplete="off" placeholder="Ex.: Banca da Rita"></label><div class="opts" style="margin-top:14px">' +
        '<button data-seg="produto">🛍️ Coisas (roupa, artesanato…)</button><button data-seg="alimentacao">🍲 Comida e bebida</button><button data-seg="servico">✂️ Serviço (cabelo, unha, aluguel…)</button></div></div>';
      $$('#simpleBody [data-seg]').forEach((b) => b.onclick = () => { self.store.name = ($('#sn').value || '').trim().slice(0, 80) || 'Minha loja'; self.store.seg = b.dataset.seg; touch(); renderSimples(); });
      return;
    }
    const L = ladder(); let idx = L.findIndex((d) => !degDone(d)); const all = idx < 0; if (all) idx = L.length - 1;
    const d = L[idx], n = stepsDone(d), mk = monthNow(), vendas = ((self.months[mk] || {}).whatsapp || {}).p || 0;
    const intro = 'Oi, ' + s.name + '!';
    let html = '<div class="card"><h1>' + h(intro) + '</h1>' + (all ? '<p class="say">🎉 Você subiu a escada toda! Parabéns!</p>' : '<p class="say">Você está no degrau ' + (idx + 1) + ' de ' + L.length + '.</p>') +
      '<div class="stairs" aria-hidden="true">' + L.map((x, i) => '<span class="' + (degDone(x) ? 'done' : i === idx ? 'now' : '') + '">' + (degDone(x) ? '✔' : x.icon) + '</span>').join('') + '</div></div>';
    if (!all) {
      html += '<div class="card"><h1>' + d.icon + ' ' + h(d.title) + '</h1><p class="say">' + h(d.why) + '</p>' +
        '<p class="hint">Passo ' + (n + 1) + ' de ' + d.steps.length + '</p><p class="stepnow">' + h(d.steps[n]) + '</p>' +
        '<div class="opts">' + (hasVoice() ? '<button id="sayIt">🔊 Ouvir</button>' : '') + '<button class="go" id="didIt">✔ Já fiz</button>' + (n > 0 ? '<button id="undo">↩ Voltar um passo</button>' : '') + '<button class="help" id="needHelp">🆘 Preciso de ajuda</button></div></div>';
    }
    html += '<div class="card"><h1>🧾 Vendi!</h1><div class="counter"><b>' + vendas + '</b><span class="say">vendas pelo WhatsApp neste mês</span></div><div class="opts"><button class="go" id="plusSale">+1 Vendi mais uma</button>' + (vendas > 0 ? '<button class="small" id="minusSale">Errei, tirar uma</button>' : '') + '</div></div>' +
      '<div class="card"><p class="hint">🔒 Nunca diga sua senha nem o código que chega por mensagem para ninguém, nem para o ajudante.</p><div class="opts"><button class="small" id="goFull">Ver painel completo</button></div></div>';
    body.innerHTML = html;
    const on = (id, fn) => { const el = $('#' + id); if (el) el.onclick = fn; };
    on('sayIt', () => say(d.title + '. ' + d.why + ' Passo ' + (n + 1) + '. ' + d.steps[n]));
    on('didIt', () => { const arr = self.simple.steps[d.id] || []; if (arr.indexOf(n) < 0) arr.push(n); self.simple.steps[d.id] = arr; touch(); if (degDone(d)) { applyDegrau(d); toast('Degrau completo! 🎉'); say('Parabéns! Degrau completo!'); } renderSimples(); });
    on('undo', () => { const arr = self.simple.steps[d.id] || []; arr.pop(); self.simple.steps[d.id] = arr; touch(); renderSimples(); });
    on('needHelp', () => {
      const ph = String(self.opPhone || '').replace(/\D/g, '');
      const msg = 'Preciso de ajuda na loja ' + s.name + ' (degrau ' + (idx + 1) + ': ' + d.title + ', passo ' + (n + 1) + ').';
      if (ph) window.open('https://wa.me/' + (ph.length <= 11 ? '55' + ph : ph) + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
      else showDlg('<h1>🆘 Fale com seu ajudante</h1><p class="say">Mostre esta tela para o ajudante Maré da sua região.</p><p class="stepnow">' + h(msg) + '</p>');
    });
    const sale = (delta) => { self.months[mk] = self.months[mk] || {}; const v = self.months[mk].whatsapp || { p: 0, f: 0 }; v.p = Math.max(0, v.p + delta); self.months[mk].whatsapp = v; touch(); renderSimples(); };
    on('plusSale', () => sale(1)); on('minusSale', () => sale(-1));
    on('goFull', () => setMode('lojista'));
  }
  $('#bigToggle').onclick = () => { const on = !document.body.classList.contains('big'); document.body.classList.toggle('big', on); $('#bigToggle').setAttribute('aria-pressed', on); ls.set(LS_BIG, on); };
  if (ls.get(LS_BIG)) { document.body.classList.add('big'); $('#bigToggle').setAttribute('aria-pressed', 'true'); }

  /* ------------------------------------------------------------------ modo */
  function setMode(m) {
    ls.set(LS_MODE, m);
    ['Simples', 'Lojista', 'Operador'].forEach((n) => { $('#mode' + n).classList.toggle('on', m === n.toLowerCase()); $('#view' + n).hidden = m !== n.toLowerCase(); });
    $('#subtitle').textContent = { simples: 'Projeto Maré · passo a passo', lojista: 'Projeto Maré · painel completo', operador: 'Projeto Maré · visão do operador' }[m];
    if (m === 'simples') renderSimples(); else if (m === 'lojista') renderLojista(); else renderOp();
  }

  $('#modeSimples').onclick = () => setMode('simples');
  $('#modeLojista').onclick = () => setMode('lojista');
  $('#modeOperador').onclick = () => setMode('operador');
  $('#tabsLojista').addEventListener('click', (e) => { const b = e.target.closest('button[data-tab]'); if (b) switchTab(b.dataset.tab); });
  bindInicio(); bindCanais(); bindNumeros(); bindSim(); bindEnviar(); bindAprenda(); bindOp();
  $('#n_month').value = monthNow();
  setMode(['operador', 'lojista'].indexOf(ls.get(LS_MODE)) >= 0 ? ls.get(LS_MODE) : 'simples');
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) navigator.serviceWorker.register('sw.js').catch(() => {});
  window.__mare = { sanitize, encode, decode }; // facilita testes
})();
