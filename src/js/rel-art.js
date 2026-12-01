// ===================== RELIGION PICTURES AND SPELLING =====================
// Default holy-symbol pictures (src/rel-art) appear on a religion in Notes → Religions only once the player has
// added that religion themselves; nothing is listed in advance. After the name is typed, a close match to a known
// name is offered as a spelling ("Did you mean Selûne?").
const relNorm = s => String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/^(the\s+)?(church|temple|cult|faith|house|order)\s+of\s+(the\s+)?/, '').replace(/^the\s+/, '').replace(/[^a-z0-9]+/g, ' ').trim();
const REL_KEYS = (() => { const m = new Map(); for (const [id, v] of Object.entries(REL_ART_NAMES)) for (const n of [v.n, ...(v.aka || [])]) m.set(relNorm(n), id); return m; })();
function relArtId(name){ const n = relNorm(name); return n ? REL_KEYS.get(n) || null : null; }
// the default picture for a religion card (when the player hasn't added their own)
function relArtFor(x){ const id = !x.img && relArtId(x.n); return id ? REL_ART[id] : null; }
// how alike two names are, 0–1 (edit distance)
function editSim(a, b){
  if (a === b) return 1; const m = a.length, n = b.length; if (!m || !n) return 0;
  let prev = Array.from({length: n + 1}, (_, j) => j);
  for (let i = 1; i <= m; i++){ const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return 1 - prev[n] / Math.max(m, n);
}
// a known name the typed one is probably meant to be, or null (exact matches and accent-only differences need no hint
// unless the accent is missing, e.g. "Selune" → "Selûne")
function relSpelling(name){
  const raw = String(name || '').trim(), n = relNorm(raw); if (n.length < 3) return null;
  const id = REL_KEYS.get(n); if (id){ const right = REL_ART_NAMES[id].n; return raw.toLowerCase().endsWith(right.toLowerCase()) ? null : right; }
  let best = null, score = 0;
  for (const v of Object.values(REL_ART_NAMES)){ const s = Math.max(editSim(n, relNorm(v.n)), ...(v.aka || []).map(a => editSim(n, relNorm(a)))); if (s > score){ score = s; best = v.n; } }
  return score >= 0.7 ? best : null;
}
function relSpellHint(x){ const s = relSpelling(x.n); if (!s) return '';
  return `<div class="rel-spell" role="status">Did you mean <b>${esc(s)}</b>? <button class="btn sm" data-act="relSpell" data-id="${x.id}" data-v="${esc(s)}">Use “${esc(s)}”</button></div>`; }
// religion names: after typing the name, show the spelling hint and the default picture
document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.k; if (k && /^religions\.\d+\.n$/.test(k)) setTimeout(renderAll, 0); });
