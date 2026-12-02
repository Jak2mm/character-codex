// ===================== REARRANGE LISTS =====================
// Lists (special abilities, feats, spells, items, mundane items) have a Rearrange button. While it's on, each row
// shows ↑ ↓ arrows and a ⠿ handle to drag it (drag needs a mouse; the arrows work everywhere).
// A row is marked data-rr-row="<path>|<index>|<group>": the path is the array on the character (e.g. "feats",
// "spells.Wizard.list"), and rows only move among rows of the same group (e.g. spells of the same level).
APP.rearr = APP.rearr || {};
const rrOn = key => !!APP.rearr[key];
function rrButton(key){ const on = rrOn(key);
  return `<button class="btn sm ${on ? 'pri' : ''}" data-rearr="${esc(key)}" aria-pressed="${on}" title="${on ? 'Finish rearranging' : 'Change the order: drag the ⠿ handle or use the arrows'}">${on ? 'Done' : 'Rearrange'}</button>`; }
// the row's controls (only while rearranging)
function rrCtl(key, path, i, group = ''){
  if (!rrOn(key)) return '';
  return `<span class="rr" data-rr="${esc(path)}|${i}|${esc(group)}"><span class="rr-grip" draggable="true" title="Drag to move" aria-hidden="true">⠿</span>`
    + `<button class="btn ghost sm rr-b" data-rr-move="-1" aria-label="Move up">↑</button><button class="btn ghost sm rr-b" data-rr-move="1" aria-label="Move down">↓</button></span>`;
}
const rrAttr = (key, path, i, group = '') => rrOn(key) ? ` data-rr-row="${esc(path)}|${i}|${esc(group)}"` : '';
function rrArr(c, path){ return path.split('.').reduce((o, k) => o == null ? o : o[k], c); }
const rrParse = s => { const [path, i, group] = String(s).split('|'); return {path, i: +i, group: group || ''}; };
// rows of one group in a list, in order: [{i, group}]
function rrGroupIdx(path, group){ return $$(`[data-rr-row^="${CSS.escape(path)}|"]`).map(el => rrParse(el.dataset.rrRow)).filter(r => r.group === group).map(r => r.i); }
// move arr[from] to where arr[to] is (both in the same group), keeping everything else in order
function rrMove(c, path, from, to){
  const arr = rrArr(c, path); if (!Array.isArray(arr) || from === to || from < 0 || to < 0 || from >= arr.length || to >= arr.length) return;
  const [x] = arr.splice(from, 1); arr.splice(to, 0, x);
  if (path.startsWith('spells.')) { /* spell rows refer to their index only through the page, so nothing else to fix */ }
  markDirty(); renderAll(); requestAnimationFrame(() => { const el = $(`[data-rr-row="${CSS.escape(path)}|${to}|${CSS.escape(rrRowGroup(path, to))}"] .rr-b[data-rr-move]`); if (el) el.focus({preventScroll: true}); });
}
const rrRowGroup = (path, i) => { const el = $$(`[data-rr-row^="${CSS.escape(path)}|${i}|"]`)[0]; return el ? rrParse(el.dataset.rrRow).group : ''; };
document.addEventListener('click', e => {
  const t = e.target.closest('[data-rearr]'); if (t){ const k = t.dataset.rearr; APP.rearr[k] = !APP.rearr[k];
    if (k === 'items' && APP.rearr[k]){ const c = APP_cur(); if (c && c.itemSort !== 'custom'){ c.itemSort = 'custom'; markDirty(); toast('Items now show in <b>your order</b>. Sort by type or name any time.'); } }
    renderAll(); return; }
  const b = e.target.closest('[data-rr-move]'); if (!b) return; const r = rrParse(b.closest('[data-rr]').dataset.rr), c = APP_cur(); if (!c) return;
  const idx = rrGroupIdx(r.path, r.group), at = idx.indexOf(r.i), to = idx[at + num(b.dataset.rrMove)];
  if (to == null) return; rrMove(c, r.path, r.i, to);
});
// drag and drop (mouse): drag a row's handle onto another row of the same list and group
let rrDrag = null;
document.addEventListener('dragstart', e => { const g = e.target.closest && e.target.closest('.rr-grip'); if (!g) return;
  rrDrag = rrParse(g.closest('[data-rr]').dataset.rr); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', 'rr');
  const row = g.closest('[data-rr-row]'); if (row){ row.classList.add('rr-dragging'); try { e.dataTransfer.setDragImage(row, 20, 20); } catch {} } });
document.addEventListener('dragover', e => { if (!rrDrag) return; const row = e.target.closest && e.target.closest('[data-rr-row]'); if (!row) return;
  const r = rrParse(row.dataset.rrRow); if (r.path !== rrDrag.path || r.group !== rrDrag.group) return; e.preventDefault();
  $$('.rr-over').forEach(x => x !== row && x.classList.remove('rr-over', 'rr-below')); const below = r.i > rrDrag.i; row.classList.add('rr-over'); row.classList.toggle('rr-below', below); });
document.addEventListener('drop', e => { if (!rrDrag) return; const row = e.target.closest && e.target.closest('[data-rr-row]'); const d = rrDrag; rrDrag = null; $$('.rr-over,.rr-dragging').forEach(x => x.classList.remove('rr-over', 'rr-below', 'rr-dragging'));
  if (!row) return; const r = rrParse(row.dataset.rrRow); if (r.path !== d.path || r.group !== d.group) return; e.preventDefault(); rrMove(APP_cur(), d.path, d.i, r.i); });
document.addEventListener('dragend', () => { rrDrag = null; $$('.rr-over,.rr-dragging').forEach(x => x.classList.remove('rr-over', 'rr-below', 'rr-dragging')); });
