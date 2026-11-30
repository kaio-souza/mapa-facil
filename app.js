(() => {
const $ = s => document.querySelector(s);
const board = $('#board'), panel = $('#panel'), viewport = $('#viewport'), stage = $('#stage');
const STORE = 'mapafacil.doc.v1';
const SHAPES = [
  ['card', 'Cartão'], ['soft', 'Pastel'], ['solid', 'Cheio'], ['cloud', 'Nuvem'],
  ['tag', 'Etiqueta'], ['marker', 'Marca-texto'], ['circle', 'Círculo'], ['plain', 'Só texto'],
];
const BGS = [['white', 'Branco'], ['cream', 'Creme'], ['grid', 'Quadriculado'], ['dots', 'Pontilhado'], ['lilac', 'Lilás'], ['mint', 'Menta']];
const EMOJIS = '💡🎯🧠⭐❤️🔥✅❌⚠️📌📚✏️🔬🧪🌱🌎☀️🌧️💧⚡🏆🎨🎵💰⏰📅🚀🔑💬👀👍🙂😀🤔🩸💪🦴🫀🐾🌳'.match(/\p{Extended_Pictographic}️?/gu);

let doc = null, selected = null, editingId = null, zoom = 1, linking = false;
const undoStack = [], redoStack = [];

// ---------- helpers ----------
const uid = () => Math.random().toString(36).slice(2, 9);
const clone = o => JSON.parse(JSON.stringify(o));
const byId = id => doc.nodes.find(n => n.id === id);
function isLight(hex) {
  const h = hex.replace('#', ''); if (h.length < 6) return false;
  const [r, g, b] = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16));
  return (r * 299 + g * 587 + b * 114) / 1000 > 175;
}
function snapshot() { undoStack.push(JSON.stringify(doc)); if (undoStack.length > 100) undoStack.shift(); redoStack.length = 0; }
function save() { try { localStorage.setItem(STORE, JSON.stringify(doc)); } catch (e) {} }
function commit() { save(); render(); }

function fromTemplate(t) {
  return {page: clone(t.page), nodes: t.nodes().map(n => ({fs: 1, ...n}))};
}

// ---------- rendering ----------
function renderBoard(target, d, interactive) {
  target.innerHTML = '';
  target.className = 'board bg-' + d.page.bg;
  target.style.width = d.page.w + 'px';
  target.style.height = d.page.h + 'px';
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'edges');
  svg.setAttribute('width', d.page.w); svg.setAttribute('height', d.page.h);
  target.appendChild(svg);
  const els = {};
  for (const n of d.nodes) {
    const el = document.createElement('div');
    el.className = 'node s-' + n.shape;
    if (n.shape === 'solid' && isLight(n.color)) el.classList.add('light-c');
    el.dataset.id = n.id;
    el.style.left = n.x + 'px'; el.style.top = n.y + 'px'; el.style.width = n.w + 'px';
    el.style.setProperty('--c', n.color);
    el.style.setProperty('--fs', n.fs || 1);
    el.style.setProperty('--nf', `'${n.font || d.page.font}'`);
    const t = document.createElement('div'); t.className = 'n-title'; t.textContent = n.title;
    const x = document.createElement('div'); x.className = 'n-text'; x.textContent = n.text;
    el.append(t, x);
    if (interactive) {
      const rh = document.createElement('div'); rh.className = 'rh'; rh.title = 'Arraste para mudar a largura';
      el.appendChild(rh);
      if (n.id === selected) el.classList.add('selected');
      if (linking && n.id !== selected) el.classList.add('link-target');
    }
    target.appendChild(el);
    els[n.id] = el;
  }
  drawEdges(svg, d, els);
  return els;
}

function rectOf(el) { return {x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight}; }
function boundaryPoint(r, tx, ty, pad) {
  const cx = r.x + r.w / 2, cy = r.y + r.h / 2, dx = tx - cx, dy = ty - cy;
  if (!dx && !dy) return {x: cx, y: cy};
  const s = 1 / Math.max(Math.abs(dx) / (r.w / 2 + pad), Math.abs(dy) / (r.h / 2 + pad));
  return {x: cx + dx * s, y: cy + dy * s};
}

function drawEdges(svg, d, els) {
  svg.innerHTML = '';
  const NS = 'http://www.w3.org/2000/svg';
  for (const n of d.nodes) {
    if (!n.parent || n.noEdge || !els[n.parent] || !els[n.id]) continue;
    const p = d.nodes.find(m => m.id === n.parent);
    const a = rectOf(els[p.id]), b = rectOf(els[n.id]);
    const ac = {x: a.x + a.w / 2, y: a.y + a.h / 2}, bc = {x: b.x + b.w / 2, y: b.y + b.h / 2};
    const s = boundaryPoint(a, bc.x, bc.y, 6), e = boundaryPoint(b, ac.x, ac.y, 10);
    const color = d.page.edge === 'node' ? n.color : d.page.edge;
    const w = d.page.edgeWidth || 3;
    // gentle curve
    const mx = (s.x + e.x) / 2, my = (s.y + e.y) / 2, dx = e.x - s.x, dy = e.y - s.y;
    const len = Math.hypot(dx, dy) || 1, bend = Math.min(40, len * .15);
    const cxp = mx - dy / len * bend, cyp = my + dx / len * bend;
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', `M${s.x},${s.y} Q${cxp},${cyp} ${e.x},${e.y}`);
    path.setAttribute('fill', 'none'); path.setAttribute('stroke', color);
    path.setAttribute('stroke-width', w); path.setAttribute('stroke-linecap', 'round');
    svg.appendChild(path);
    // arrow head
    const ang = Math.atan2(e.y - cyp, e.x - cxp), L = 8 + w * 2.2, sp = .45;
    const head = document.createElementNS(NS, 'path');
    head.setAttribute('d', `M${e.x - L * Math.cos(ang - sp)},${e.y - L * Math.sin(ang - sp)} L${e.x},${e.y} L${e.x - L * Math.cos(ang + sp)},${e.y - L * Math.sin(ang + sp)}`);
    head.setAttribute('fill', 'none'); head.setAttribute('stroke', color);
    head.setAttribute('stroke-width', w); head.setAttribute('stroke-linecap', 'round'); head.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(head);
  }
}

let els = {};
function render() {
  els = renderBoard(board, doc, true);
  applyZoom();
  renderPanel();
}
function redrawEdgesOnly() { drawEdges(board.querySelector('svg.edges'), doc, els); }

// ---------- zoom ----------
const pageStyle = document.createElement('style'); document.head.appendChild(pageStyle);
function updatePrintStyle() {
  const land = doc.page.w > doc.page.h;
  const pxW = ((land ? 297 : 210) - 16) * 96 / 25.4, pxH = ((land ? 210 : 297) - 16) * 96 / 25.4; // A4 minus 8mm margins
  const s = Math.min(pxW / doc.page.w, pxH / doc.page.h) * 0.99;
  pageStyle.textContent = `@page{size:A4 ${land ? 'landscape' : 'portrait'};margin:8mm}
    @media print{.board{--print-scale:${s}} .stage{width:${doc.page.w * s}px!important;height:${doc.page.h * s}px!important;overflow:hidden}}`;
}
function applyZoom() {
  updatePrintStyle();
  board.style.transform = `scale(${zoom})`;
  stage.style.width = (doc.page.w * zoom + 80) + 'px';
  stage.style.height = (doc.page.h * zoom + 80) + 'px';
  $('#zoomLabel').textContent = Math.round(zoom * 100) + '%';
}
function fit() {
  const vw = viewport.clientWidth - 80, vh = viewport.clientHeight - 80;
  zoom = Math.max(.2, Math.min(1.5, vw / doc.page.w, vh / doc.page.h));
  applyZoom();
}
$('#btnZoomIn').onclick = () => { zoom = Math.min(3, zoom + .1); applyZoom(); };
$('#btnZoomOut').onclick = () => { zoom = Math.max(.2, zoom - .1); applyZoom(); };
$('#btnFit').onclick = fit;

// ---------- panel ----------
function btn(label, fn, cls) { const b = document.createElement('button'); b.innerHTML = label; b.onclick = fn; if (cls) b.className = cls; return b; }
function section(title, ...children) {
  const s = document.createElement('div'); s.className = 'sec';
  if (title) { const l = document.createElement('label'); l.className = 'l'; l.textContent = title; s.appendChild(l); }
  s.append(...children); return s;
}
function wrap(cls, ...children) { const d = document.createElement('div'); d.className = cls; d.append(...children); return d; }
function swatches(current, onPick) {
  const w = wrap('swatches');
  for (const c of PALETTE) {
    const b = document.createElement('button'); b.className = 'sw' + (c.toLowerCase() === (current || '').toLowerCase() ? ' on' : '');
    b.style.background = c; b.title = c; b.onclick = () => onPick(c); w.appendChild(b);
  }
  const cb = document.createElement('label'); cb.className = 'sw sw-custom'; cb.title = 'Outra cor';
  const inp = document.createElement('input'); inp.type = 'color'; inp.value = current && current.startsWith('#') ? current : '#888888';
  inp.onchange = () => onPick(inp.value); cb.appendChild(inp); w.appendChild(cb);
  return w;
}
function update(fn) { snapshot(); fn(); commit(); }

function renderPanel() {
  panel.innerHTML = '';
  const n = selected && byId(selected);
  if (!n) {
    const h = document.createElement('h3'); h.textContent = 'Página';
    const p = document.createElement('p'); p.className = 'muted';
    p.textContent = 'Clique em um bloco para mudar cor, formato e texto. Clique duas vezes para escrever.';
    panel.append(h, p);
    panel.append(section('Fundo', wrap('grid2', ...BGS.map(([id, l]) =>
      btn(l, () => update(() => doc.page.bg = id), doc.page.bg === id ? 'on' : '')))));
    panel.append(section('Formato da folha', wrap('grid2',
      btn('▭ Deitada', () => update(() => setOrient(true)), doc.page.w > doc.page.h ? 'on' : ''),
      btn('▯ Em pé', () => update(() => setOrient(false)), doc.page.w <= doc.page.h ? 'on' : ''))));
    panel.append(section('Letra padrão', fontSelect(doc.page.font, f => update(() => doc.page.font = f))));
    panel.append(section('Cor das setas', wrap('col',
      btn('🎨 Mesma cor do bloco', () => update(() => doc.page.edge = 'node'), doc.page.edge === 'node' ? 'on' : ''),
      swatches(doc.page.edge, c => update(() => doc.page.edge = c)))));
    panel.append(section('Espessura das setas', wrap('grid3',
      ...[[2, 'Fina'], [3.5, 'Média'], [5, 'Grossa']].map(([v, l]) =>
        btn(l, () => update(() => doc.page.edgeWidth = v), doc.page.edgeWidth === v ? 'on' : '')))));
    panel.append(section('', btn('🗑️ Limpar e escolher modelo', openTemplates)));
    return;
  }
  const h = document.createElement('h3'); h.textContent = 'Bloco selecionado';
  const p = document.createElement('p'); p.className = 'muted'; p.textContent = 'Clique duas vezes no bloco para escrever.';
  panel.append(h, p);
  panel.append(section('Ações', wrap('grid2',
    btn('➕ Ramo', () => addChild(n)),
    btn('✏️ Editar texto', () => startEdit(n.id)),
    btn('⧉ Duplicar', () => duplicate(n)),
    btn('🗑️ Excluir', () => removeNode(n.id), 'danger'))));
  if (n.shape !== 'sticker') {
    panel.append(section('Cor', swatches(n.color, c => update(() => n.color = c))));
    panel.append(section('Formato', wrap('grid2', ...SHAPES.map(([id, l]) =>
      btn(l, () => update(() => n.shape = id), n.shape === id ? 'on' : '')))));
    panel.append(section('Letra', fontSelect(n.font || '', f => update(() => n.font = f || undefined), true)));
  }
  panel.append(section('Tamanho do texto', wrap('grid3',
    btn('A−', () => update(() => n.fs = Math.max(.5, +((n.fs || 1) - .15).toFixed(2)))),
    btn(Math.round((n.fs || 1) * 100) + '%', () => update(() => n.fs = 1)),
    btn('A+', () => update(() => n.fs = Math.min(8, +((n.fs || 1) + .15).toFixed(2)))))));
  panel.append(section('Seta / ligação', wrap('col',
    btn(linking ? '👉 Agora clique no bloco de origem…' : '🔗 Ligar a outro bloco', () => { linking = !linking; render(); }, linking ? 'on' : ''),
    ...(n.parent ? [btn('✂️ Remover seta', () => update(() => n.parent = null))] : []))));
  panel.append(section('Ordem', wrap('grid2',
    btn('⬆ Para frente', () => update(() => { doc.nodes.splice(doc.nodes.indexOf(n), 1); doc.nodes.push(n); })),
    btn('⬇ Para trás', () => update(() => { doc.nodes.splice(doc.nodes.indexOf(n), 1); doc.nodes.unshift(n); })))));
}
function fontSelect(cur, onChange, allowDefault) {
  const s = document.createElement('select');
  if (allowDefault) s.add(new Option('Padrão da página', ''));
  for (const f of FONTS) { const o = new Option(f.label, f.id); o.style.fontFamily = f.id; s.add(o); }
  s.value = cur; s.onchange = () => onChange(s.value); return s;
}
function setOrient(landscape) {
  const {w, h} = doc.page; const big = Math.max(w, h), small = Math.min(w, h);
  doc.page.w = landscape ? big : small; doc.page.h = landscape ? small : big;
}

// ---------- node operations ----------
function addChild(p) {
  update(() => {
    const kids = doc.nodes.filter(k => k.parent === p.id).length;
    const ang = kids * 0.9 + .3, r = 260;
    const pc = {x: p.x + p.w / 2, y: p.y + 40};
    let x = pc.x + Math.cos(ang) * r - 110, y = pc.y + Math.sin(ang) * r * .7 - 30;
    x = Math.max(10, Math.min(doc.page.w - 230, x)); y = Math.max(10, Math.min(doc.page.h - 100, y));
    const color = p.shape === 'sticker' ? PALETTE[kids % PALETTE.length] : PALETTE[(PALETTE.indexOf(p.color) + 1 + kids) % PALETTE.length];
    const shape = ['circle', 'marker', 'sticker', 'plain'].includes(p.shape) ? 'soft' : p.shape;
    const n = {id: uid(), x: Math.round(x), y: Math.round(y), w: 220, title: 'Novo tópico', text: 'Escreva aqui', color, shape, parent: p.id, fs: 1};
    doc.nodes.push(n); selected = n.id;
  });
}
function addFree(shape, title, text) {
  update(() => {
    const vr = viewport.getBoundingClientRect(), br = board.getBoundingClientRect();
    const x = (vr.left + vr.width / 2 - br.left) / zoom - 110, y = (vr.top + vr.height / 2 - br.top) / zoom - 40;
    const n = {id: uid(), x: Math.round(Math.max(0, x)), y: Math.round(Math.max(0, y)), w: shape === 'sticker' ? 80 : 220,
      title, text, color: '#4a7cf0', shape, parent: null, fs: 1};
    doc.nodes.push(n); selected = n.id;
  });
}
function duplicate(n) {
  update(() => { const c = {...clone(n), id: uid(), x: n.x + 30, y: n.y + 30}; doc.nodes.push(c); selected = c.id; });
}
function removeNode(id) {
  update(() => {
    const n = byId(id);
    doc.nodes.forEach(k => { if (k.parent === id) k.parent = n.parent; });
    doc.nodes = doc.nodes.filter(k => k.id !== id);
    selected = null;
  });
}

// ---------- editing ----------
function startEdit(id) {
  stopEdit();
  const el = els[id]; if (!el) return;
  editingId = id; el.classList.add('editing');
  const fields = el.querySelectorAll('.n-title,.n-text');
  fields.forEach(f => { f.contentEditable = 'true'; f.addEventListener('input', onEditInput); });
  const target = fields[0];
  target.focus();
  const r = document.createRange(); r.selectNodeContents(target);
  const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  if (!editSnapTaken) { snapshot(); editSnapTaken = true; }
}
let editSnapTaken = false;
function onEditInput() {
  const n = byId(editingId); const el = els[editingId]; if (!n || !el) return;
  n.title = el.querySelector('.n-title').innerText.replace(/\n$/, '');
  n.text = el.querySelector('.n-text').innerText.replace(/\n$/, '');
  redrawEdgesOnly(); save();
}
function stopEdit() {
  if (!editingId) return;
  const el = els[editingId];
  if (el) { el.classList.remove('editing'); el.querySelectorAll('[contenteditable]').forEach(f => f.contentEditable = 'false'); }
  editingId = null; editSnapTaken = false;
  render();
}

// ---------- pointer interactions ----------
let drag = null;
board.addEventListener('pointerdown', e => {
  const nodeEl = e.target.closest('.node');
  if (!nodeEl) { // empty space
    if (editingId) stopEdit();
    if (selected || linking) { selected = null; linking = false; render(); }
    return;
  }
  const id = nodeEl.dataset.id;
  if (id === editingId) return; // let text editing work
  if (editingId) stopEdit();
  if (linking && selected && id !== selected) {
    const child = byId(selected);
    // avoid cycles
    let p = id, ok = true; while (p) { if (p === child.id) { ok = false; break; } p = byId(p)?.parent; }
    linking = false;
    if (ok) update(() => child.parent = id); else render();
    return;
  }
  const n = byId(id);
  const resizing = e.target.classList.contains('rh');
  if (selected !== id) { selected = id; render(); }
  drag = {id, sx: e.clientX, sy: e.clientY, x: n.x, y: n.y, w: n.w, resizing, moved: false, before: JSON.stringify(doc)};
  els[id].setPointerCapture(e.pointerId);
  e.preventDefault();
});
board.addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = (e.clientX - drag.sx) / zoom, dy = (e.clientY - drag.sy) / zoom;
  if (!drag.moved && Math.hypot(dx, dy) < 3) return;
  drag.moved = true;
  const n = byId(drag.id), el = els[drag.id];
  if (drag.resizing) { n.w = Math.round(Math.max(50, drag.w + dx)); el.style.width = n.w + 'px'; }
  else { n.x = Math.round(drag.x + dx); n.y = Math.round(drag.y + dy); el.style.left = n.x + 'px'; el.style.top = n.y + 'px'; }
  redrawEdgesOnly();
});
board.addEventListener('pointerup', () => {
  if (drag && drag.moved) { undoStack.push(drag.before); redoStack.length = 0; save(); }
  drag = null;
});
board.addEventListener('dblclick', e => {
  const nodeEl = e.target.closest('.node');
  if (nodeEl) startEdit(nodeEl.dataset.id);
  else { // double-click on empty space creates a topic there
    const br = board.getBoundingClientRect();
    update(() => {
      const n = {id: uid(), x: Math.round((e.clientX - br.left) / zoom - 110), y: Math.round((e.clientY - br.top) / zoom - 30), w: 220,
        title: 'Novo tópico', text: '', color: PALETTE[doc.nodes.length % PALETTE.length], shape: 'soft', parent: null, fs: 1};
      doc.nodes.push(n); selected = n.id;
    });
    startEdit(selected);
  }
});

document.addEventListener('keydown', e => {
  const typing = editingId || ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName);
  if (e.key === 'Escape') { if (editingId) stopEdit(); else { selected = null; linking = false; render(); } closeEmoji(); return; }
  if (typing) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
  else if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'y' || (e.shiftKey && e.key.toLowerCase() === 'z'))) { e.preventDefault(); redo(); }
  else if ((e.key === 'Delete' || e.key === 'Backspace') && selected) { e.preventDefault(); removeNode(selected); }
  else if (e.key === 'Enter' && selected) { e.preventDefault(); startEdit(selected); }
  else if (e.key === 'Tab' && selected) { e.preventDefault(); addChild(byId(selected)); }
  else if (selected && e.key.startsWith('Arrow')) {
    e.preventDefault(); const n = byId(selected), s = e.shiftKey ? 20 : 4;
    snapshot();
    if (e.key === 'ArrowLeft') n.x -= s; if (e.key === 'ArrowRight') n.x += s;
    if (e.key === 'ArrowUp') n.y -= s; if (e.key === 'ArrowDown') n.y += s;
    commit();
  }
});

function undo() { if (!undoStack.length) return; redoStack.push(JSON.stringify(doc)); doc = JSON.parse(undoStack.pop()); if (selected && !byId(selected)) selected = null; commit(); }
function redo() { if (!redoStack.length) return; undoStack.push(JSON.stringify(doc)); doc = JSON.parse(redoStack.pop()); if (selected && !byId(selected)) selected = null; commit(); }
$('#btnUndo').onclick = undo; $('#btnRedo').onclick = redo;
$('#btnAdd').onclick = () => { addFree('soft', 'Novo tópico', 'Escreva aqui'); };

// ---------- emoji ----------
const pop = $('#emojiPop');
EMOJIS.forEach(em => pop.appendChild(btn(em, () => {
  closeEmoji();
  const n = selected && byId(selected);
  if (n && editingId) { document.execCommand('insertText', false, em); return; }
  addFree('sticker', em, '');
})));
function closeEmoji() { pop.classList.add('hidden'); }
$('#btnSticker').onclick = e => {
  e.stopPropagation();
  const r = e.currentTarget.getBoundingClientRect();
  pop.style.left = r.left + 'px'; pop.style.top = (r.bottom + 6) + 'px';
  pop.classList.toggle('hidden');
};
$('#btnSticker').onmousedown = e => e.preventDefault(); // keep text focus while editing
pop.onmousedown = e => e.preventDefault();
document.addEventListener('click', e => { if (!pop.contains(e.target) && e.target.id !== 'btnSticker') closeEmoji(); });

// ---------- templates ----------
const modal = $('#modal');
function openTemplates() {
  const g = $('#gallery'); g.innerHTML = '';
  for (const t of TEMPLATES) {
    const card = document.createElement('div'); card.className = 'tpl';
    const th = document.createElement('div'); th.className = 'thumb';
    const b = document.createElement('div'); th.appendChild(b);
    const title = document.createElement('b'); title.textContent = t.name;
    const d = document.createElement('span'); d.textContent = t.desc;
    card.append(th, title, d);
    card.onclick = () => {
      if (doc && undoStack.length && !confirm('Começar um novo mapa com este modelo? (o mapa atual será substituído — use "Salvar" antes se quiser guardá-lo)')) return;
      if (doc) snapshot();
      doc = fromTemplate(t); selected = null; modal.classList.add('hidden'); commit(); fit();
    };
    g.appendChild(card);
    const td = fromTemplate(t);
    requestAnimationFrame(() => {
      renderBoard(b, td, false);
      const s = Math.min(210 / td.page.w, 165 / td.page.h);
      b.style.transform = `scale(${s})`; b.style.transformOrigin = '0 0';
      b.style.marginRight = (td.page.w * s - td.page.w) + 'px'; b.style.marginBottom = (td.page.h * s - td.page.h) + 'px';
    });
  }
  modal.classList.remove('hidden');
}
$('#btnTemplates').onclick = openTemplates;
$('#modalClose').onclick = () => { if (doc) modal.classList.add('hidden'); };
modal.onclick = e => { if (e.target === modal && doc) modal.classList.add('hidden'); };

// ---------- save / open / print ----------
$('#btnSave').onclick = () => {
  const name = (doc.nodes[0]?.title || 'mapa').replace(/[^\p{L}\p{N}]+/gu, '-').toLowerCase().slice(0, 40) || 'mapa';
  const blob = new Blob([JSON.stringify(doc, null, 1)], {type: 'application/json'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name + '.mapa.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$('#btnOpen').onclick = () => $('#fileInput').click();
$('#fileInput').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (!d.page || !Array.isArray(d.nodes)) throw 0;
    if (doc) snapshot();
    doc = d; selected = null; modal.classList.add('hidden'); commit(); fit();
  } catch (_) { alert('Não consegui abrir este arquivo. Ele precisa ser um mapa salvo pelo Mapa Fácil (.json).'); }
  e.target.value = '';
};
$('#btnPrint').onclick = () => {
  stopEdit(); const prevSel = selected; selected = null; render();
  setTimeout(() => { window.print(); selected = prevSel; render(); }, 50);
};

window.addEventListener('beforeunload', save);

// ---------- start ----------
try { const s = localStorage.getItem(STORE); if (s) doc = JSON.parse(s); } catch (e) {}
const qt = new URLSearchParams(location.search).get('modelo');
const qtpl = qt && TEMPLATES.find(t => t.id === qt);
if (qtpl) { doc = fromTemplate(qtpl); history.replaceState(null, '', location.pathname); }
if (doc) { render(); fit(); setTimeout(() => $('#hint').style.opacity = 0, 7000); }
else { doc = fromTemplate(TEMPLATES[0]); render(); fit(); openTemplates(); setTimeout(() => $('#hint').style.opacity = 0, 9000); }
document.fonts && document.fonts.ready.then(() => render());
})();
