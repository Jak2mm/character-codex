// ===================== +1 TO +5 AND MASTERWORK WEAPONS AND ARMOR (3.5 rules) =====================
// An SRD weapon, armor or shield can be made masterwork or +1 to +5 straight from its item card. It stays the
// same item, renamed "Longsword +1", priced by the 3.5 rules, and its attack or armor stats follow:
//   weapons: masterwork +300 gp and +1 to attack; +N = masterwork + N² × 2,000 gp and +N to attack and damage
//   armor and shields: masterwork +150 gp and armor check penalty 1 lower; +N = masterwork + N² × 1,000 gp and +N to AC
// "Customize" is still there for special abilities (flaming, keen…), which need the custom item editor.

// "Longsword +1" → {plus: 1, mw: true, base: 'Longsword'}; "Masterwork chainmail" → {plus: 0, mw: true, base: 'chainmail'}
function enhParse(name){
  const n = String(name || '').trim(), m = n.match(/\s\+([1-5])\s*$/), plus = m ? +m[1] : 0;
  let b = m ? n.slice(0, m.index) : n; const mw = /^masterwork\s+/i.test(b) || /,\s*masterwork$/i.test(b);
  b = b.replace(/^masterwork\s+/i, '').replace(/,\s*masterwork$/i, '').trim();
  return {plus, mw: mw || plus > 0, base: b};
}
const srdFlip = n => n.includes(' ') && !n.includes(',') ? n.replace(/^(.*)\s(\S+)$/, '$2, $1') : n; // "heavy mace" → "mace, heavy"
// the SRD weapon or armor an item is (with its bonus), or null for anything else
function baseGear(name){
  const p = enhParse(name), k = p.base.toLowerCase(); if (!k) return null;
  const w = IDX.weapons.get(k) || IDX.weapons.get(srdFlip(k));
  if (w && !(w.dM === '—' && /arrow|bolt|bullet/i.test(w.n))) return {...p, kind: 'weapon', x: w};
  const a = IDX.armor.get(k) || IDX.armor.get(srdFlip(k));
  if (a && !/spikes|gauntlet, locked/i.test(a.n)) return {...p, kind: /shield|buckler/i.test(a.n) ? 'shield' : 'armor', x: a};
  return null;
}
const gpOf = x => { const m = String(x && x.cost || '').replace(/,/g, '').match(/([\d.]+)\s*(pp|gp|sp|cp)?/i); return m ? parseFloat(m[1]) * ({pp: 10, gp: 1, sp: .1, cp: .01}[(m[2] || 'gp').toLowerCase()]) : 0; };
// price by the 3.5 rules, in gp
function gearPrice(g){ const base = gpOf(g.x), wpn = g.kind === 'weapon';
  return base + (g.mw ? (wpn ? 300 : 150) : 0) + g.plus * g.plus * (wpn ? 2000 : 1000); }
// what the bonus does, for the item card and the info popup
function enhNote(g){
  const wpn = g.kind === 'weapon', fmt = v => Math.round(v).toLocaleString() + ' gp';
  const what = g.plus ? (wpn ? `+${g.plus} enhancement bonus on attack and damage rolls` : `+${g.plus} enhancement bonus to AC${g.kind === 'armor' ? '' : ' (shield)'}, armor check penalty 1 lower`)
    : wpn ? '+1 bonus on attack rolls (masterwork)' : 'armor check penalty 1 lower (masterwork)';
  const how = `${g.x.n} ${g.x.cost} + masterwork ${wpn ? '300' : '150'} gp${g.plus ? ` + ${g.plus}² × ${wpn ? '2,000' : '1,000'} gp` : ''}`;
  return `${what}. Price ${fmt(gearPrice(g))} (${how}).`;
}
// the name for a bonus: "Longsword" → "Masterwork longsword" / "Longsword +2"
function enhName(base, mw, plus){ return plus ? `${base} +${plus}` : mw ? `Masterwork ${base.charAt(0).toLowerCase() + base.slice(1)}` : base.charAt(0).toUpperCase() + base.slice(1); }
// armor stats for an armor item with its bonus
function gearArmorStats(g, name){ const x = g.x, acp = parseSigned(x.acp) || 0;
  return {n: name, bonus: parseSigned(x.ac) || 0, enh: g.plus, mdx: g.kind === 'shield' ? undefined : parseSigned(x.mdx), acp: g.mw ? Math.min(0, acp + 1) : acp, asf: parseSigned(x.asf) || 0}; }
// a new attack for a weapon item with its bonus
function gearAttack(g, name){ const a = attackFromSRD(g.x); a.n = name; a.enh = g.plus; a.misc = g.mw && !g.plus ? 1 : 0; return a; }

// the Enhancement menu on an item card (SRD weapons, armor and shields that aren't custom items)
function enhSelect(c, it){
  if (it.lib) return ''; const g = baseGear(it.n); if (!g) return '';
  const cur = g.plus ? String(g.plus) : g.mw ? 'mw' : '';
  const opts = [['', 'Normal'], ['mw', 'Masterwork'], ...[1, 2, 3, 4, 5].map(k => [String(k), '+' + k])];
  return `<select class="ienh" data-order="keep" data-itemenh="${it.id}" aria-label="Enhancement" title="Masterwork or +1 to +5 (3.5 rules: price and stats change to match)">${opts.map(([v, l]) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
}
function enhLine(it){ if (it.lib) return ''; const g = baseGear(it.n); return g && (g.mw || g.plus) ? `<div class="hint ienh-note">${esc(enhNote(g))}</div>` : ''; }

// change an item's bonus: rename it, and update the attack or worn armor made from it
function setItemEnh(c, it, v){
  const g = baseGear(it.n); if (!g) return;
  const plus = /^[1-5]$/.test(v) ? +v : 0, mw = plus > 0 || v === 'mw', old = it.n, n = enhName(g.base, mw, plus);
  if (n === old) return; const g2 = {...g, plus, mw};
  it.n = n;
  for (const a of c.attacks) if (a.n === old && !a.lib){ a.n = n; a.enh = plus; if (num(a.misc) === (g.mw && !g.plus ? 1 : 0)) a.misc = mw && !plus ? 1 : 0; }
  if (g.kind === 'armor' && c.armor.n === old && !c.armor.lib){ const s = gearArmorStats(g2, n); Object.assign(c.armor, {n, enh: s.enh, acp: s.acp}); }
  if (g.kind === 'shield' && c.shield.n === old && !c.shield.lib){ const s = gearArmorStats(g2, n); Object.assign(c.shield, {n, enh: s.enh, acp: s.acp}); }
  markDirty(); renderAll();
  toast(plus ? `<b>${esc(n)}</b>: ${esc(enhNote(g2))}` : mw ? `<b>${esc(n)}</b>: ${esc(enhNote(g2))}` : `<b>${esc(n)}</b> is a normal ${g.kind} again.`);
}
document.addEventListener('change', e => { const id = e.target.dataset && e.target.dataset.itemenh; if (!id) return;
  const c = APP_cur(), it = c && c.items.find(i => i.id === id); if (it) setItemEnh(c, it, e.target.value); });

// an SRD magic item for a name, allowing "+3", "(lesser)" or ", greater" variants of it
function magicFor(name){
  let n = String(name || '').toLowerCase().replace(/[’‘]/g, "'").trim(); const tries = [n, n.replace(/\s*\+\d+$/, '')];
  for (let k = n; /,|\(/.test(k);){ k = k.replace(/\s*(,\s*[^,]*|\([^)]*\))\s*$/, '').trim(); tries.push(k); }
  for (const t of tries){ const m = IDX.magic.get(t) || IDX.magic.get(t.replace(/'/g, '’')); if (m) return m; }
  return null;
}
// the price of one version of a magic item whose rules list several ("16,000 gp (+4), 36,000 gp (+6)",
// "9,000 gp (lesser), 32,500 gp (normal), 73,000 gp (greater)"); '' when the name doesn't pick one
function variantPrice(m, name){
  const pm = String(m && m.d || '').replace(/<\/?em>/g, '').match(/Price ([^;<]*)/); if (!pm) return '';
  const n = String(name || '').toLowerCase(), plus = (n.match(/\+(\d+)\s*$/) || [])[1];
  for (const part of pm[1].split(/,\s+(?=\d[\d,]* ?gp)/)){ const x = part.match(/([\d,]+)\s*gp\s*\(([^)]*)\)/); if (!x) continue;
    const label = x[2].toLowerCase().trim(), lp = (label.match(/\+(\d+)/) || [])[1];
    if ((plus && lp === plus) || (!lp && label && new RegExp('\\b' + label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b').test(n))) return parseFloat(x[1].replace(/,/g, '')); }
  return '';
}

// ---- Add item: choose Masterwork or +1 to +5 for a weapon, armor or shield before adding it ----
function pickerEnhSelect(){ return `<label class="row pf-enh" id="pf-enhw" hidden style="gap:6px"><span class="cap">Enhancement</span><select id="pf-enh" data-order="keep" style="width:auto">${[['', 'Normal'], ['mw', 'Masterwork'], ...[1, 2, 3, 4, 5].map(k => [String(k), '+' + k])].map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select></label>`; }
const pickerEnhOk = e => e && (e.type === 'weapon' || e.type === 'armor') && !!baseGear(e.name);
function pickerEnhName(e, bg){ const s = bg && $('#pf-enh', bg); if (!s || !pickerEnhOk(e) || !s.value) return e.name;
  const g = baseGear(e.name), plus = /^[1-5]$/.test(s.value) ? +s.value : 0; return enhName(g.base, true, plus); }
function pickerEnhShow(e, bg){ const w = $('#pf-enhw', bg), s = $('#pf-enh', bg); if (!w) return; w.hidden = !pickerEnhOk(e);
  const show = () => { if (!pickerEnhOk(e)) return; const n = pickerEnhName(e, bg), r = getRef(n === e.name ? e.type : 'item', n === e.name ? e.key : n);
    if (r) $('#pf-prev', bg).innerHTML = `<h4>${esc(r.title)}</h4><p class="hint" style="margin-top:0">${esc(r.sub || '')}</p>${r.html}`; };
  s.onchange = show; show(); }
