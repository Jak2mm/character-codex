// ===================== ITEM PICTURES, TYPE ICONS AND RARITY =====================
// Every item has a picture (a stand-in until default pictures are added, or your own upload: it.img), a type icon
// (from itemCat, or your choice: it.icat) and a rarity (it.rarity, or guessed from its price). The icon sits on the
// item's top-left corner in the rarity's colour.
const ITEM_ICONS = {
  weapon: '<path d="M19 3l2 2-9.5 9.5-2-2z" fill="currentColor"/><path d="M8 13l3 3-2 2-1.2-1.2L4.5 20 4 19.5l3.2-3.3L6 15z" fill="currentColor"/><path d="M6.5 12.5l5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  armor: '<path d="M12 2.5l7.5 2.8v6.1c0 4.7-3.2 8.3-7.5 10.1-4.3-1.8-7.5-5.4-7.5-10.1V5.3z" fill="currentColor"/><path d="M12 5.3v13.9" stroke="rgba(0,0,0,.28)" stroke-width="1.6"/>',
  ammo: '<path d="M4 20L17 7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M20.5 3.5l-1.2 5.3-4.1-4.1z" fill="currentColor"/><path d="M4 20l-.8-3.4M4 20l3.4.8M6.4 17.6l-.8-3.4M6.4 17.6l3.4.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  potion: '<path d="M9.5 2.5h5v1.8h-.9v4.1c2.8 1 4.7 3.6 4.7 6.7a7.3 7.3 0 0 1-14.6 0c0-3.1 1.9-5.7 4.7-6.7V4.3h-.9z" fill="currentColor"/><path d="M6.6 14.6h10.8" stroke="rgba(0,0,0,.28)" stroke-width="1.6"/><circle cx="10" cy="17.2" r="1.1" fill="rgba(0,0,0,.28)"/>',
  scroll: '<path d="M7 4h11a2.5 2.5 0 0 1 0 5h-1v8.5a3 3 0 0 1-3 3H6a2.5 2.5 0 0 1 0-5h1z" fill="currentColor"/><path d="M10 10h4.5M10 13h4.5" stroke="rgba(0,0,0,.3)" stroke-width="1.5" stroke-linecap="round"/>',
  wand: '<path d="M4 20L14.5 9.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M17.5 2.5l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z" fill="currentColor"/><circle cx="20" cy="11.5" r="1" fill="currentColor"/><circle cx="12.5" cy="4" r="1" fill="currentColor"/>',
  magic: '<circle cx="12" cy="14.5" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M9 3.5h6l1.6 2.5-4.6 4.8-4.6-4.8z" fill="currentColor"/>',
  gear: '<path d="M8 6.5V5a4 4 0 0 1 8 0v1.5" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="4.5" y="6.5" width="15" height="14.5" rx="3" fill="currentColor"/><path d="M4.5 12h15M10 12v3h4v-3" stroke="rgba(0,0,0,.3)" stroke-width="1.5" fill="none"/>',
  treasure: '<ellipse cx="9" cy="17.5" rx="5.5" ry="2.2" fill="currentColor"/><ellipse cx="9" cy="14.5" rx="5.5" ry="2.2" fill="currentColor" stroke="rgba(0,0,0,.25)" stroke-width="1"/><ellipse cx="9" cy="11.5" rx="5.5" ry="2.2" fill="currentColor" stroke="rgba(0,0,0,.25)" stroke-width="1"/><path d="M17 3l3.5 3.5L17 11l-3.5-4.5z" fill="currentColor"/>',
};

// 3.5 magic item tiers (DMG / SRD random tables): Minor, Medium, Major, plus Artifacts. Mundane = not magic.
// [label, colour for the badge and stripe, colour for text]
const RARITY = {mundane: ['Mundane', 'var(--rule)', 'var(--ink-2)'], minor: ['Minor', '#646a73', 'var(--t-minor)'], medium: ['Medium', '#2a7d3a', 'var(--t-medium)'],
  major: ['Major', '#2a5cbf', 'var(--t-major)'], artifact: ['Artifact', '#7d3bbd', 'var(--t-artifact)']};
const OLD_RARITY = {common: '', uncommon: 'minor', rare: 'medium', veryrare: 'major', legendary: 'major'}; // saves from 0.6.8–0.6.10
const ITEM_TYPE_NAMES = {weapon: 'Weapon', armor: 'Armor & shield', ammo: 'Ammunition', potion: 'Potion & oil', scroll: 'Scroll', wand: 'Wand, staff & rod', magic: 'Ring & wondrous', gear: 'Gear', treasure: 'Treasure'};
// default pictures per type (shown when an item has no picture of its own in src/item-art), e.g. ITEM_PICS.weapon = 'data:image/webp;base64,…'
const ITEM_PICS = {};
const itemType = it => (it.icat && ITEM_CATS[it.icat]) ? it.icat : itemCat(it);
// tier: your choice, or worked out the way the 3.5 rules place it on the random magic item tables
const enhTier = e => e <= 1 ? 'minor' : e <= 3 ? 'medium' : 'major';           // weapons and armor by total bonus (+1 minor, +2/+3 medium, +4/+5 major)
// rings and wondrous items by price, with the limits the 3.5 random tables use (rings run higher at Medium)
const priceTier = (v, medTop = 24000) => v === '' || v <= 9000 ? 'minor' : v <= medTop ? 'medium' : 'major';
const spellLvl = sp => { const ls = String(sp && sp.lvl || '').match(/\d+/g); return ls ? Math.min(...ls.map(Number)) : 1; };
function rarityGuess(it){
  const n = String(it.n || '').toLowerCase().trim(), L = it.lib ? libById(it.lib) : null;
  if (L){ const w = L.wpn || {}, ar = L.arm || {}, am = L.ammo || {};
    const e = L.kind === 'weapon' ? num(w.enh) : L.kind === 'armor' || L.kind === 'shield' ? num(ar.enh) : L.kind === 'ammo' ? num(am.enh) : 0;
    const sp = L.kind === 'weapon' ? (w.specials || []).length : L.kind === 'armor' || L.kind === 'shield' ? (ar.specials || []).length : L.kind === 'ammo' ? (am.specials || []).length : 0;
    if (e || sp) return enhTier(e + sp); // a special ability counts as about +1
    return (L.abil || []).length || (L.spells || []).length || (L.bon || []).length ? priceTier(itemValue(it)) : 'mundane'; }
  const cx = IDX.consumables.get(n) || [...IDX.consumables.values()].find(x => x.n.toLowerCase().startsWith(n + ' ('));
  if (cx){ const l = num(cx.lvl); return cx.k === 'wand' ? (l <= 1 ? 'minor' : l <= 3 ? 'medium' : 'major') : (l <= 1 ? 'minor' : l <= 2 ? 'medium' : 'major'); } // potions, oils and wands by spell level
  if (/^scroll of /.test(n)){ const l = spellLvl(IDX.spells.get(n.replace(/^scroll of /, '').replace(/\s*\(.*$/, ''))); return l <= 2 ? 'minor' : l <= 5 ? 'medium' : 'major'; }
  const m = magicFor(n);
  if (m || /^(rod|staff) of /.test(n)){ if (!m || m.cat === 'Rod' || m.cat === 'Staff') /* rods and staffs are never minor */{ const v = itemValue(it); return v !== '' && v > 40000 ? 'major' : 'medium'; } return priceTier(itemValue(it), m.cat === 'Ring' ? 40000 : 24000); }
  const g = baseGear(it.n); if (g) return g.plus ? enhTier(g.plus) : 'mundane';
  const t = itemType(it); if (t === 'magic' || t === 'wand' || t === 'potion' || t === 'scroll') return priceTier(itemValue(it));
  return 'mundane';
}
function itemRarity(it){ if (it.rarity in OLD_RARITY){ it.rarity = OLD_RARITY[it.rarity]; if (!it.rarity) delete it.rarity; } return RARITY[it.rarity] ? it.rarity : rarityGuess(it); }
function itemIcon(it, size = 'md'){
  const t = itemType(it), r = itemRarity(it), k = iconKeyFor(it, t);
  return `<span class="ib ${size}${r === 'mundane' ? ' mundane' : ''}" style="background:${RARITY[r][1]}" title="${esc(ITEM_TYPE_NAMES[t])} · ${esc(RARITY[r][0])}${RARITY[it.rarity] ? '' : ' (worked out from the 3.5 rules)'}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ITEM_ICONS[t]}</svg></span>`;
}
// default pictures (src/item-art): found by the item's name, its plain version (+1 and masterwork use the plain
// item's picture) or, for custom items, the weapon or armor they're based on
function itemArtKey(name){
  const n = String(name || '').toLowerCase().replace(/[’‘]/g, "'").trim(); if (!n) return null;
  const p = enhParse(n), b = p.base.toLowerCase();
  for (const t of [n, b, srdFlip(b), n.replace(/\s*\(\d+\)$/, ''), b.replace(/\s*\(\d+\)$/, '')]) if (ITEM_ART_NAMES[t]) return ITEM_ART_NAMES[t];
  return null;
}
const itemArt = name => { const k = itemArtKey(name); return k ? ITEM_ART[k] : null; };
function itemArtFor(it){ const L = it.lib ? libById(it.lib) : null;
  return itemArt(it.n) || (L && (itemArt(L.n) || itemArt((L.wpn || {}).base) || itemArt((L.arm || {}).base))) || ITEM_PICS[itemType(it)] || null; }
function itemPic(it){
  const own = it.img && IMG.src(it.img), def = !own && itemArtFor(it);
  return own ? `<img src="${own}" alt="" class="ipic-img" style="${cropStyle(it.crop)}">` : def ? `<img src="${def}" alt="" class="ipic-img">` : '<span class="ipic-ph">(IMAGE)</span>';
}
// upload / reset an item's own picture
document.addEventListener('change', async e => { const id = e.target.dataset && e.target.dataset.itemimg; if (!id) return; const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  if (!/^image\//.test(f.type)){ toast('That file isn\'t an image.', 'warn'); return; }
  const c = APP_cur(), it = c.items.find(i => i.id === id); if (!it) return;
  try { const d = await imageToDataURL(f, 600); if (it.img) IMG.drop(it.img); it.img = IMG.put(d); delete it.crop; if ($('.ipic-big')) closeModal(); markDirty(); renderAll();
    // not square: open Adjust straight away so you can choose what shows, like NPC pictures
    const im = new Image(); im.src = d; await im.decode(); if (Math.abs(im.naturalWidth / im.naturalHeight - 1) > .15) openCropper(it); } catch { toast('That image couldn\'t be read.', 'warn'); } });

// the picture, bigger: Upload / Change / Reset live here
function openItemPic(id){
  const c = APP_cur(), it = c && c.items.find(i => i.id === id); if (!it) return;
  const own = it.img && IMG.src(it.img), r = itemRarity(it);
  const bg = openModal(`<div class="modal narrow" role="dialog" aria-label="Item picture"><div class="mh"><h3 class="row" style="gap:8px">${itemIcon(it, 'md')}${esc(it.n || 'Item')}</h3><button class="btn ghost" data-close>Close</button></div>
    <div class="mform"><div class="ipic-big" style="--rc:${RARITY[r][1]}">${itemPic(it)}</div>
      <div class="row" style="justify-content:center;gap:8px"><label class="btn sm pri" for="iimg-big">${own ? 'Change picture' : itemArtFor(it) ? 'Use your own picture' : 'Upload picture'}</label><input type="file" accept="image/*" hidden id="iimg-big" data-itemimg="${it.id}">
      ${own ? `<button class="btn sm" data-act="itemImgCrop" data-id="${it.id}" title="Choose which part of the picture shows">Adjust</button><button class="btn ghost sm" data-act="itemImgReset" data-id="${it.id}">${itemArtFor(it) ? 'Back to default picture' : 'Remove'}</button>` : ''}</div>
      <p class="hint" style="margin:0;text-align:center">${esc(RARITY[r][0])} · ${esc(ITEM_TYPE_NAMES[itemType(it)])}</p>${getRef('item', it.n) ? `<div class="row" style="justify-content:center">${refA('item', it.n, 'Item details')}</div>` : ''}</div></div>`);
  $$('[data-close]', bg).forEach(b => b.addEventListener('click', closeModal));
}
