/* mangla1 — Mangla Industries staff app. Screens. Frame (router, sheets, icons) is in fw.js. */
'use strict';
Object.assign(IC, {
  scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',
  shirt: '<path d="M20.4 6.6 16 4a4 4 0 0 1-8 0L3.6 6.6a1 1 0 0 0-.5 1.2l1.2 3.4a1 1 0 0 0 1.2.6L7 11v9a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-9l1.5.8a1 1 0 0 0 1.2-.6l1.2-3.4a1 1 0 0 0-.5-1.2Z"/>',
  drop: '<path d="M12 2.7S5 10.2 5 14.6a7 7 0 0 0 14 0C19 10.2 12 2.7 12 2.7Z"/>',
  needle: '<path d="M3 21 14.5 9.5M17 3l4 4-6.5 6.5-4-4z"/><path d="M5 15c2-1 3.5-.5 4 1"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  hand: '<path d="M7 11V6a2 2 0 0 1 4 0v4M11 9V4a2 2 0 0 1 4 0v6M15 8a2 2 0 0 1 4 0v6a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3.4l-2.6-4.4a2 2 0 0 1 3.4-2L7 14"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
});

/* ================= lookups ================= */
const inrS = n => n >= 1e5 ? '₹' + (n / 1e5).toFixed(2).replace(/\.?0+$/, '') + ' L' : n >= 1e3 ? '₹' + (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'k' : inr(n);
const STY = id => STYLES.find(s => s.id === id) || STYLES[0];
const V = id => PARTIES.find(p => p.id === id);
const VTt = id => VT.find(t => t.id === id);
const RW = id => RAW.find(r => r.id === id);
const KG = id => KARIGARS.find(k => k.id === id) || { id, name: '—', who: '', rate: {}, area: '' };
const LOT = id => LOTS.find(l => l.id === id);
const ST = id => STAFF.find(s => s.id === id) || { id, name: '—', ini: '?', c: '#8E8E93', role: '', access: [], st: 'Left' };
const SK = id => SKUS.find(s => s.id === id) || mkSku(id);
const mkSku = id => { const [st, col, size] = id.split('|'); const s = { id, st, col, size, qty: 0, min: STY(st).box * 2 }; SKUS.push(s); return s; };
const F = id => FIRMS.find(f => f.id === id) || FIRMS[0];
const ME = 'nm';
const BIO = window.BIO || 'Face ID';
const isCEO = () => ST(ME).role === 'CEO';
const dueTxt = d => !d ? '' : d === today() ? 'Today' : d === today(1) ? 'Tomorrow' : d;   /* tasks are saved with a real date; old ones say Today/Tomorrow */
const taskLate = t => !t.done && isDate(t.due) && TD() - dkDate(t.due) > 12 * 36e5;
const taskWa = t => { const p = ST(t.who), msg = `*Task from ${ST(t.by).name}*\n${t.t}\nDue: ${dueTxt(t.due) || t.due} · ${t.mod}\n— Mangla`; openUrl(`https://wa.me/${waPhone(p)}?text=${encodeURIComponent(msg)}`); };
const postDate = p => new Date(p.y || 2026, p.m === undefined ? 11 : p.m, p.d, 12);   /* old posts are December 2026 */
const postLate = p => p.st !== 'Posted' && TD() - postDate(p) > 12 * 36e5;   /* date gone, not posted → Pending */
const postSt = p => postLate(p) ? 'Pending' : p.st;
const postPill = p => { const st = postSt(p); return pill(st === 'Pending' ? 'r' : st === 'Posted' ? 'g' : st === 'Approved' ? 'b' : st === 'Draft' ? 'o' : 'n', st); };
const beatDays = () => { const l = []; for (let i = 0; l.length < 7; i++) { if (TD(i).getDay() !== 0) l.push(today(i)); } return l; };   /* next 7 working days, Sunday off */
const firstStaff = () => STAFF.find(s => s.id !== ME && s.st !== 'Left').id;
const S = { rawCat: 'all', fgG: 'all', vSort: 'signal', ordTab: 'open', billTab: 'all', taskTab: 'mine', agTab: 'Pending', lotTab: 'open', calDay: new Date().getDate(), calM: new Date().getMonth(), calY: new Date().getFullYear(), pin: '', costOpen: false, cart: {}, cat: 'all', bkM: 'all' };

const stName = id => STY(id).label;
const skuName = id => { const s = SK(id); return `${stName(s.st)} · ${s.col} · ${s.size}`; };
const bxs = (q, box) => { const b = Math.floor(q / box), l = q % box; return b ? `${b} box${b > 1 ? 'es' : ''}${l ? ` + ${l}` : ''}` : `${l} pcs`; };
const szTot = sz => Object.values(sz).reduce((a, b) => a + b, 0);
const szLine = sz => Object.entries(sz).map(([k, v]) => `${k} ${v}`).join(' · ');
const rate = (sku, type) => { const s = STY(SK(sku).st); return Math.round(s.wsp * (type ? VTt(type).k : 1)); };
const lineRate = (it, type) => it[2] != null ? it[2] : rate(it[0], type);
const orderTotal = (items, type) => items.reduce((a, it) => a + lineRate(it, type) * it[1], 0);
const orderPcs = items => items.reduce((a, it) => a + it[1], 0);
const thumb = (stId, cls = '') => { const s = STY(stId), g = GROUPS.find(x => x.id === s.grp); return s.ph ? `<span class="thumb ${cls}"><img src="assets/p/${s.ph}.webp" alt=""></span>` : `<span class="thumb ph ${cls}" style="--c:${g.c}">${ic('shirt')}</span>`; };
const rawSig = r => r.qty < r.min ? 'r' : r.qty < r.min * 1.5 ? 'y' : 'g';
const venSig = v => v.avg <= 15 ? 'g' : v.avg <= 45 ? 'y' : 'r';
const skuSig = s => s.qty < s.min ? 'r' : s.qty < s.min * 1.6 ? 'y' : 'g';
const stStock = id => SKUS.filter(s => s.st === id);
const stQty = id => stStock(id).reduce((a, s) => a + s.qty, 0);
const stSig = id => { const l = stStock(id); return l.some(s => skuSig(s) === 'r') ? (l.filter(s => skuSig(s) === 'r').length > l.length / 2 ? 'r' : 'y') : 'g'; };
const sigOrder = { r: 0, y: 1, g: 2 };
const worst = arr => arr.reduce((w, n) => sigOrder[n.s] < sigOrder[w] ? n.s : w, 'g');
const lotQty = l => szTot(l.sz);
const lotPend = l => l.stage === 'stitch' ? lotQty(l) - l.back : 0;
const stageName = k => STAGES.find(x => x[0] === k)[1];
const kPend = k => LOTS.filter(l => l.k === k && l.stage === 'stitch').reduce((a, l) => a + lotPend(l), 0);
const kUnpaid = k => LOTS.filter(l => l.k === k && !l.wpaid && l.back).reduce((a, l) => a + l.back * (KG(k).rate[STY(l.st).grp] || 0), 0);
const kUnpaidPcs = k => LOTS.filter(l => l.k === k && !l.wpaid && l.back).reduce((a, l) => a + l.back, 0);
const lowCount = () => RAW.filter(r => rawSig(r) === 'r').length + STYLES.filter(s => stSig(s.id) === 'r').length;
const udhari = () => PARTIES.reduce((a, v) => a + v.bal, 0);
const atKarigar = () => LOTS.reduce((a, l) => a + lotPend(l), 0);
const CARTON = { 24: 'c24', 36: 'c36', 48: 'c48', 60: 'c60' };

/* material needed to make n pieces of a style (cutting takes fabric; karigar issue takes trims; packing takes pouch, bag, carton) */
function needs(stId, n) {
  const s = STY(stId), u = USE[s.grp], out = [];
  const add = (rid, need) => { if (!need) return; const r = RW(rid); if (!r) return; const after = r.qty - need; out.push({ name: r.name, need: Math.ceil(need * 100) / 100, have: r.qty, unit: r.unit, rid, s: after < 0 ? 'r' : after < r.min ? 'y' : 'g' }); };
  add(FABRIC_OF(s), n * u.fab);
  ['zip', 'btn', 'elastic', 'cord', 'stop', 'seam'].forEach(k => add(k, n * u[k]));
  if (/R\/S|Double|PVC/i.test(s.cat + s.mat)) add('refl', 0);
  add('thread', n * u.thread); add('woven', n); add('size', n); add('tag', n);
  add(s.pouch === 'SF Pouch' ? 'sf' : 'pp', n); add('poly', n);
  add(CARTON[s.box] || 'c36', Math.ceil(n / s.box));
  return out;
}
const needRow = x => row({ lead: tl(x.s), ind: 44, t: x.name, s: `Need ${num(x.need)} · have ${num(x.have)} ${x.unit}`, v: x.s === 'r' ? `<span style="color:var(--r);font-weight:600">−${num(x.need - x.have)}</span>` : '', go: x.s !== 'g' ? '/p/raw/' + x.rid : undefined });

/* costing (Costing Lab) — sample numbers per piece */
function costOf(stId) {
  const s = STY(stId), u = USE[s.grp], fab = RW(FABRIC_OF(s));
  const L = [
    ['Fabric · ' + fab.name, u.fab * fab.rate, `${u.fab} m × ₹${fab.rate}`],
    ['Zip, buttons, elastic, cord', u.zip * RW('zip').rate + u.btn * RW('btn').rate + u.elastic * RW('elastic').rate + u.cord * RW('cord').rate + u.stop * RW('stop').rate, 'trims'],
    ['Seam sealing tape', u.seam * RW('seam').rate, `${u.seam} m × ₹${RW('seam').rate}`],
    ['Thread', u.thread * RW('thread').rate, ''],
    ['Stitching (karigar)', KARIGARS[0].rate[s.grp], 'per piece'],
    ['Sealing & checking labour', 6, 'in-house'],
    ['Labels & hang tag', RW('woven').rate + RW('size').rate + RW('tag').rate, ''],
    ['Pouch, poly bag, carton', RW(s.pouch === 'SF Pouch' ? 'sf' : 'pp').rate + RW('poly').rate + (RW(CARTON[s.box] || 'c36').rate / s.box), ''],
  ];
  const direct = L.reduce((a, x) => a + x[1], 0), oh = direct * 0.08;
  L.push(['Overheads 8%', oh, 'power, rent, staff']);
  const cost = direct + oh;
  return { L, cost, margin: s.wsp - cost, pct: (s.wsp - cost) / s.wsp * 100 };
}

/* ================= actions ================= */
let PKCB = () => { }, RATECB = () => { }, DCB = () => { }, STCB = () => { };
const ACT = {
  back: a => { const t = HIST[HIST.length - 1]; BACKNAV = true; nav(t ? t.p : a.dataset.def); },
  set: a => { S[a.dataset.k] = isNaN(a.dataset.v) || a.dataset.v === '' ? a.dataset.v : +a.dataset.v; refresh(); },
  togS: a => { S[a.dataset.k] = !S[a.dataset.k]; refresh(); },
  closeOv: () => closeOv(),
  export: a => actionSheet('Export', [['PDF', () => nav('/doc/report/' + a.dataset.key), '', 'pdf'], ['Excel (.xlsx)', () => hud('Excel saved<br><small style="font-weight:400;color:var(--l2)">with Mangla logo, date & time</small>', 'table'), '', 'table']]),
  share: a => actionSheet(a.dataset.t || 'Share', [['WhatsApp', () => ACT.waDoc(), '', 'msg'], ['Save PDF', () => hud('PDF saved', 'pdf'), '', 'pdf'], ['Print', () => hud('Sent to printer', 'file'), '', 'file']]),
  waDoc: () => hud('Opening WhatsApp<br><small style="font-weight:400;color:var(--l2)">PDF attached</small>', 'msg'),
  pdfSave: () => hud('PDF saved', 'pdf'),
  call: () => hud('Calling…', 'phone'), wa: () => hud('Opening WhatsApp', 'msg'), map: () => hud('Opening Maps', 'pin'),
  signout: () => { if (GEO || localStorage.getItem('mangla1.live')) stopLive(); localStorage.removeItem('mangla1.in'); nav('/login'); },
  login: () => { localStorage.setItem('mangla1.in', '1'); nav('/'); setTimeout(() => hud('Welcome back'), 450); },
  bio: () => ACT.login(),
  person: a => { $$('.person', a.parentNode).forEach(p => p.classList.remove('on')); a.classList.add('on'); S[a.dataset.k || 'who'] = a.dataset.id; },
  tog: a => { a.classList.toggle('on'); const { uid, m } = a.dataset; if (uid) { const u = ST(uid); u.access = a.classList.contains('on') ? [...new Set([...u.access, m])] : u.access.filter(x => x !== m); } },
  doneTask: a => { const t = TASKS.find(x => x.id === a.dataset.id); t.done = !t.done; a.classList.toggle('on', t.done); setTimeout(refresh, 350); if (t.done) hud('Done'); },
  key: a => {
    const k = a.dataset.k;
    if (k === 'del') S.pin = S.pin.slice(0, -1); else if (S.pin.length < 4) S.pin += k;
    $$('.pdots i').forEach((d, i) => d.classList.toggle('f', i < S.pin.length));
    if (S.pin.length === 4) setTimeout(() => { S.costOpen = true; S.pin = ''; navR('/p/cost/list'); hud('Unlocked', 'unlock'); }, 250);
  },
  lockCost: () => { S.costOpen = false; nav('/p'); hud('Locked', 'lock'); },
  /* purchase orders */
  approve: a => { const po = POS.find(p => p.id === a.dataset.id); po.status = 'Approved'; TASKS.forEach(t => { if (t.t.includes(po.id)) t.done = true; }); refresh(); banner('Purchase order approved', `${po.id} · share the PDF with ${po.sup.split(',')[0]} on WhatsApp`); },
  reject: a => { const po = POS.find(p => p.id === a.dataset.id); po.status = 'Rejected'; refresh(); hud('Rejected', 'x'); },
  poRecv: a => { const po = POS.find(p => p.id === a.dataset.id); po.status = 'Received'; po.items.forEach(([rid, q]) => { RW(rid).qty += q; RW(rid).last = TODAY; hist(RW(rid), q, 'Received · ' + po.id); }); refresh(); hud('Stock added'); },
  poSent: a => { const po = POS.find(p => p.id === a.dataset.id); po.status = 'Sent'; refresh(); hud('Marked sent'); },
  poMenu: a => { const po = POS.find(p => p.id === a.dataset.hid); if (!po) return; actionSheet(po.id, [...(po.status !== 'Received' ? [['Revise PO', () => nav(`/p/po/new?item=${po.items[0][0]}&rev=${po.id}`), '', 'edit']] : []), ['Delete PO', () => ACT.poDelete({ dataset: { id: po.id } }), 'red', 'trash']]); },
  poDelete: a => { const po = POS.find(p => p.id === a.dataset.id); if (!po) return; delSheet(`Delete ${po.id}?${po.status === 'Received' ? ' The stock it added stays.' : ''}`, () => { POS.splice(POS.indexOf(po), 1); if (/^\/p\/po\/[\w-]+$/.test(curPath)) navR('/p/po'); else refresh(); hud('Deleted', 'trash'); }); },
  savePO: () => {
    const rid = S.poItem, q = +S.poQty || 0; if (!q) return hud('Enter quantity', 'alert');
    const rv = POS.find(p => p.id === S.poRev);
    if (rv) { rv.items[0] = [rid, q]; rv.sup = S.poSup || rv.sup; rv.del = S.poDel || rv.del; rv.status = 'Awaiting approval'; rv.rev = (rv.rev || 0) + 1; navR('/p/po/' + rv.id); return setTimeout(() => banner('Revised PO sent for approval', `${rv.id} · ${RW(rid).name} × ${num(q)} ${RW(rid).unit}`), 600); }
    const id = nextNo(POS, 'PO-'), rr = RW(rid);
    POS.unshift({ id, sup: S.poSup || rr.sup, date: TODAY, by: ME, status: 'Awaiting approval', items: [[rid, q]], del: S.poDel || today(3) });
    navR('/p/po/' + id); setTimeout(() => banner('Sent for approval', `${id} · ${rr.name} × ${num(q)} ${rr.unit}`), 600);
  },
  receipt: () => photoSheet('Add bill / receipt photo', src => { const r = RW(curPath.split('/').pop()); r.receipts++; if (src) (PHOTOS['rc:' + r.id] = PHOTOS['rc:' + r.id] || []).push({ src, date: TODAY }); refresh(); hud('Receipt saved', 'camera'); }),
  addStock: a => { const r = RW(a.dataset.id); sheet(`<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>Stock received</b><a data-act="addStockOk" data-id="${r.id}" style="background:var(--tint);color:#fff">${ic('check')}</a></div><div class="sec-h">${r.name}</div>${group([`<div class="row"><span class="lbl">Quantity</span><input id="as-q" inputmode="decimal" placeholder="0"><span style="color:var(--l2)">${r.unit}</span></div>`, `<div class="row"><span class="lbl">Supplier</span><input id="as-s" value="${esc(r.sup.split(',')[0])}"></div>`, `<div class="row"><span class="lbl">Bill no.</span><input id="as-b" placeholder="Optional"></div>`])}<div class="sec-f">Take a photo of the supplier’s bill after saving.</div>`); setTimeout(() => $('#as-q') && $('#as-q').focus(), 420); },
  addStockOk: a => { const r = RW(a.dataset.id), q = parseFloat($('#as-q').value) || 0, sup = ($('#as-s') || {}).value || '', bill = ($('#as-b') || {}).value || ''; closeOv(); if (!q) return; r.qty += q; r.last = TODAY; hist(r, q, ['Received', sup, bill].filter(Boolean).join(' · ')); refresh(); hud(`${num(q)} ${r.unit} added`); },
  useStock: a => { const r = RW(a.dataset.id); sheet(`<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>Correct stock</b><a data-act="useStockOk" data-id="${r.id}" style="background:var(--tint);color:#fff">${ic('check')}</a></div><div class="sec-h">${r.name} · now ${num(r.qty)} ${r.unit}</div>${group([`<div class="row"><span class="lbl">Actual stock</span><input id="us-q" inputmode="decimal" value="${r.qty}"><span style="color:var(--l2)">${r.unit}</span></div>`, `<div class="row"><span class="lbl">Reason</span><input id="us-r" placeholder="e.g. counted, damaged"></div>`])}`); setTimeout(() => $('#us-q') && $('#us-q').select(), 420); },
  useStockOk: a => { const r = RW(a.dataset.id), q = parseFloat($('#us-q').value), why = $('#us-r').value.trim(); closeOv(); if (isNaN(q) || q === r.qty) return; hist(r, q - r.qty, why || 'Stock corrected'); r.qty = Math.max(0, q); refresh(); hud('Stock corrected'); },
  /* style picker */
  pickStyle: a => openStylePicker(v => { S[a.dataset.k] = v; const s = STY(v); S[a.dataset.ck || 'xc'] = s.colours[0]; refresh(); }),
  stPick: a => { closeOv(); setTimeout(() => STCB(a.dataset.id), 60); },
  stG: a => { S.spG = a.dataset.v; setSheet(stylePickerHTML()); },
  /* size steppers */
  sz: a => { const o = S[a.dataset.o]; const k = a.dataset.s, st = +a.dataset.st || 6; o[k] = Math.max(0, (o[k] || 0) + (+a.dataset.d) * st); const el = a.parentNode.querySelector('input'); el.value = o[k]; const t = $('#' + a.dataset.o + '-tot'); if (t) t.textContent = num(szTot(o)) + ' pcs'; if (LIVE[a.dataset.live]) LIVE[a.dataset.live](); },
  /* cutting */
  saveCut: () => {
    const n = szTot(S.cutSz); if (!n) return hud('Enter pieces', 'alert');
    const s = STY(S.cutSt), fab = RW(FABRIC_OF(s)), used = +S.cutFab || Math.round(n * USE[s.grp].fab);
    const id = 'LOT-2' + (419 + LOTS.length - 7);
    LOTS.unshift({ id, st: s.id, col: S.cutCol, sz: { ...S.cutSz }, cut: TODAY, by: S.who || 'salim', fab: used, stage: 'cut', k: '', out: '', back: 0, rej: 0 });
    fab.qty = Math.max(0, fab.qty - used);
    if (S.cutPlan) { const pl = PLANS.find(p => p.id === S.cutPlan); if (pl) { pl.status = 'Done'; pl.lot = id; } }
    navR('/p/lot/' + id); setTimeout(() => banner('Lot cut', `${id} · ${s.label} ${S.cutCol} · ${num(n)} pcs · ${num(used)} m ${fab.name} taken out`), 600);
  },
  issue: a => { const l = LOT(a.dataset.id); sheet(`<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>Issue to karigar</b><span></span></div><div class="sec-h">${l.id} · ${stName(l.st)} ${l.col} · ${num(lotQty(l))} pcs</div>${group(KARIGARS.map(k => row({ icon: k.inhouse ? 'factory' : 'needle', cls: k.inhouse ? 'c-gray' : 'c-indigo', t: k.name, s: `${k.inhouse ? 'Own machines' : `₹${k.rate[STY(l.st).grp]}/pc`} · ${num(kPend(k.id))} pcs with them now`, act: 'issueTo', data: `data-id="${l.id}" data-k="${k.id}"` })))}<div class="sec-f">A job-work challan is made and zips, buttons, elastic and cord for the lot are taken out of the store.</div>`); },
  issueTo: a => {
    const l = LOT(a.dataset.id); l.k = a.dataset.k; l.stage = 'stitch'; l.out = TODAY; closeOv();
    needs(l.st, lotQty(l)).filter(x => ['zip', 'btn', 'elastic', 'cord', 'stop', 'thread'].includes(x.rid)).forEach(x => { RW(x.rid).qty = Math.max(0, RW(x.rid).qty - x.need); });
    const id = 'JW-0' + (157 + CHALLANS.filter(c => c.type === 'job').length - 2);
    CHALLANS.unshift({ id, type: 'job', k: l.k, date: TODAY, time: nowTime(), vehicle: 'Tempo', lot: l.id, items: [] });
    refresh(); banner(`Issued to ${KG(l.k).name}`, `${l.id} · ${num(lotQty(l))} pcs · job-work challan ${id}`);
  },
  recv: a => { const l = LOT(a.dataset.id); S.rv = Math.min(lotPend(l), 36); sheet(recvSheet(l)); },
  rvQ: a => { const l = LOT(a.dataset.id); S.rv = Math.max(0, Math.min(lotPend(l), S.rv + (+a.dataset.d) * 6)); setSheet(recvSheet(l)); },
  rvAll: a => { const l = LOT(a.dataset.id); S.rv = lotPend(l); setSheet(recvSheet(l)); },
  rvOk: a => { const l = LOT(a.dataset.id); l.back += S.rv; closeOv(); if (lotPend(l) === 0) l.stage = 'check'; refresh(); hud(`${S.rv} pcs received`); },
  checkDone: a => { const l = LOT(a.dataset.id); S.rj = l.rej || 0; sheet(checkSheet(l)); },
  rjQ: a => { S.rj = Math.max(0, S.rj + (+a.dataset.d)); setSheet(checkSheet(LOT(a.dataset.id))); },
  packLot: a => {
    const l = LOT(a.dataset.id); l.rej = S.rj || 0; closeOv(); l.stage = 'packed';
    const good = lotQty(l) - l.rej, sz = { ...l.sz }; let cut = l.rej; for (const k of Object.keys(sz).reverse()) { const t = Math.min(cut, sz[k]); sz[k] -= t; cut -= t; }
    Object.entries(sz).forEach(([k, q]) => { SK(`${l.st}|${l.col}|${k}`).qty += q; });
    needs(l.st, good).filter(x => ['woven', 'size', 'tag', 'pp', 'sf', 'poly', 'c24', 'c36', 'c48', 'c60'].includes(x.rid)).forEach(x => { RW(x.rid).qty = Math.max(0, RW(x.rid).qty - x.need); });
    DAILY.unshift({ id: nextNo(DAILY, 'DP-'), date: TODAY, time: nowTime(), lot: l.id, st: l.st, col: l.col, sz, who: ME });
    refresh(); banner('Packed into finished goods', `${l.id} · ${num(good)} pcs (${bxs(good, STY(l.st).box)})${l.rej ? ` · ${l.rej} rejected` : ''}`);
  },
  /* plans */
  savePlan: () => {
    const n = szTot(S.plSz); if (!n) return hud('Enter pieces', 'alert');
    const id = 'PL-' + (121 + PLANS.length - 4), who = S.who || 'salim', due = S.plD || 'Today';
    PLANS.unshift({ id, st: S.plSt, col: S.plCol, sz: { ...S.plSz }, who, due, when: due === 'Today' ? 'today' : 'week', status: 'To do' });
    TASKS.unshift({ id: 't' + Date.now(), t: `Cut ${stName(S.plSt)} ${S.plCol} · ${num(n)} pcs`, who, by: ME, due, mod: 'Production', done: false });
    navR('/p/plan'); setTimeout(() => banner(`Task sent to ${ST(who).name}`, `${stName(S.plSt)} ${S.plCol} · ${szLine(S.plSz)} · ${due}`), 600);
  },
  plDate: () => pickDate(null, d => { S.plD = d === TODAY ? 'Today' : d === today(1) ? 'Tomorrow' : d; refresh(); }, 'Plan date'),
  dpM: () => { S.dpm = S.dpm === 11 ? 0 : 11; setSheet(dateSheet()); },
  dpPick: a => { closeOv(); setTimeout(() => DCB(a.dataset.v), 50); },
  /* orders */
  addStyle: a => { const vid = a.dataset.v; openStylePicker(st => { S.ol = { st, col: STY(st).colours[0], sz: Object.fromEntries(STY(st).sizes.map(x => [x, 0])), v: vid, rate: null }; sheet(lineSheet()); }); },
  olCol: a => { S.ol.col = a.dataset.v; setSheet(lineSheet()); },
  olSz: a => { const k = a.dataset.s; S.ol.sz[k] = Math.max(0, S.ol.sz[k] + (+a.dataset.d) * 6); setSheet(lineSheet()); },
  olBox: a => { const b = STY(S.ol.st).box; Object.keys(S.ol.sz).forEach(k => { S.ol.sz[k] += b; }); setSheet(lineSheet()); },
  olAdd: () => { const o = S.ol; if (!szTot(o.sz)) return hud('Add pieces', 'alert'); closeOv(); const c = (S.cart[o.v] = S.cart[o.v] || []); Object.entries(o.sz).forEach(([k, q]) => { if (q) c.push(o.rate != null ? [`${o.st}|${o.col}|${k}`, q, o.rate] : [`${o.st}|${o.col}|${k}`, q]); }); refresh(); hud('Added'); },
  rmLine: a => { S.cart[a.dataset.v].splice(+a.dataset.i, 1); refresh(); },
  editRate: a => { const it = S.cart[a.dataset.v][+a.dataset.i], vt = V(a.dataset.v).type; sheet(`<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>Rate</b><a data-act="rateOk" style="background:var(--tint);color:#fff">${ic('check')}</a></div><div class="sec-h">${skuName(it[0])}</div>${group([`<div class="row"><span class="lbl">Rate per pc</span><span style="color:var(--l2)">₹</span><input id="rate-in" inputmode="decimal" value="${lineRate(it, vt)}"></div>`])}<div class="sec-f">${VTt(vt).name} rate ${inr(rate(it[0], vt))} · WSP ${inr(STY(SK(it[0]).st).wsp)}</div>`); RATECB = v => { if (v === rate(it[0], vt)) it.length = 2; else it[2] = v; refresh(); }; setTimeout(() => { const i = $('#rate-in'); i && (i.focus(), i.select()); }, 420); },
  rateOk: () => { const v = parseFloat($('#rate-in').value) || 0; closeOv(); RATECB(v); hud('Rate changed'); },
  saveOrder: a => {
    const vid = a.dataset.v, c = S.cart[vid] || []; if (!c.length) return hud('Add a style', 'alert');
    const id = nextNo(ORDERS, 'SO-'), book = S.oBook && S.oBook !== 'now' ? S.oBook : null;
    ORDERS.unshift({ id, v: vid, date: TODAY, status: book ? 'Booked' : 'Pending', book, items: c.map(x => x.slice()) });
    S.cart[vid] = []; navR('/doc/order/' + id); setTimeout(() => banner(book ? `${book} booking saved` : 'Order saved', `${V(vid).name} · ${num(orderPcs(ORDERS[0].items))} pcs · ${inr(orderTotal(ORDERS[0].items, V(vid).type))}`), 600);
  },
  orderStatus: a => { const o = ORDERS.find(x => x.id === a.dataset.id); o.status = a.dataset.s; refresh(); hud(o.status); },
  /* challan + bill */
  saveChallan: () => {
    const o = ORDERS.find(x => x.id === S.chOrder); if (!o) return hud('Choose an order', 'alert');
    const short = o.items.filter(([sid, q]) => SK(sid).qty < q);
    if (short.length) return actionSheet(`Not enough stock for ${short.length} line${short.length > 1 ? 's' : ''}: ${short.slice(0, 3).map(([sid, q]) => `${skuName(sid)} (need ${q}, have ${SK(sid).qty})`).join(', ')}${short.length > 3 ? '…' : ''}. Pack these first.`, [['Plan cutting', () => nav('/p/plan/new?st=' + SK(short[0][0]).st), '', 'layers']]);
    const id = nextNo(CHALLANS, 'DC-');
    CHALLANS.unshift({ id, type: 'sales', v: o.v, date: TODAY, time: nowTime(), vehicle: S.chVeh || 'HR 63 C 4521', trans: S.chTr || 'Shree Balaji Roadways', lr: S.chLr || '—', order: o.id, items: o.items.map(x => x.slice(0, 2)) });
    o.items.forEach(([sid, q]) => { const s = SK(sid); s.qty = Math.max(0, s.qty - q); }); o.status = 'Dispatched';
    navR('/doc/challan/' + id); setTimeout(() => banner('Mishra ji notified', `Dispatch challan ${id} · ${V(o.v).name} · ${CHALLANS[0].vehicle}`), 650);
  },
  saveBill: () => {
    const o = ORDERS.find(x => x.id === S.blOrder); if (!o) return hud('Choose an order', 'alert');
    const id = nextNo(BILLS, F('mi').prefix);
    BILLS.unshift({ id, firm: 'mi', v: o.v, date: TODAY, status: 'Due', disc: +S.blDisc || 0, cd: +S.blCd || 0, items: o.items.map(x => x.slice()) });
    V(o.v).bal += billCalc(BILLS[0]).total; navR('/doc/bill/' + encodeURIComponent(id)); setTimeout(() => hud('Bill saved'), 500);
  },
  savePay: () => {
    const v = V(S.payV), amt = +S.payAmt || 0; if (!v || !amt) return hud('Choose party and amount', 'alert');
    const id = nextNo(PAYMENTS, 'RC-');
    PAYMENTS.unshift({ id, v: v.id, date: TODAY, amt, mode: S.payMode || 'UPI', ref: S.payRef || '' }); v.bal = Math.max(0, v.bal - amt);
    navR('/doc/receipt/' + id); setTimeout(() => hud('Payment saved'), 500);
  },
  payWages: a => {
    const k = KG(a.dataset.k), amt = kUnpaid(k.id), pcs = kUnpaidPcs(k.id); if (!amt) return hud('Nothing due', 'alert');
    const id = nextNo(WAGES, 'KP-');
    WAGES.unshift({ id, k: k.id, date: TODAY, pcs, amt, mode: S.wMode || 'Bank' });
    LOTS.forEach(l => { if (l.k === k.id && l.back) l.wpaid = true; }); k.paid = TODAY;
    navR('/doc/wages/' + id); setTimeout(() => hud(`${inr(amt)} paid`), 500);
  },
  visitPhoto: () => photoSheet('Shop photo', src => { S.vPhoto = src || true; refresh(); }),
  saveVisit: a => { const v = V(a.dataset.v); geoOnce().then(c => { if (c) addPt(ME, c.latitude, c.longitude, v.id); }); v.last = TODAY; v.next = S.vNext || today(7); S.vPhoto = null; navR('/s/party/' + v.id); setTimeout(() => hud('Visit saved'), 450); },
  waStyle: a => { const s = STY(a.dataset.id); hud(`Opening WhatsApp<br><small style="font-weight:400;color:var(--l2)">${s.label} · photo + rates attached</small>`, 'msg'); },
  waCat: () => hud('Opening WhatsApp<br><small style="font-weight:400;color:var(--l2)">Catalogue PDF attached</small>', 'msg'),
  /* tasks, digital, settings */
  saveTask: () => { const t = $('#task-t').value.trim(), who = S.who || firstStaff(), due = S.td === 'Today' ? today() : S.td === 'Tomorrow' ? today(1) : S.td || today(); if (!t) return hud('Write the task', 'alert');
    const ed = TASKS.find(x => x.id === S.tEdit); if (ed) { Object.assign(ed, { t, who, due, mod: S.tm || ed.mod }); navR('/tasks'); return setTimeout(() => hud('Task changed'), 450); }
    TASKS.unshift({ id: 't' + Date.now(), t, who, by: ME, due, mod: S.tm || 'Production', done: false }); S.taskTab = 'team'; navR('/tasks'); setTimeout(() => banner(`${ST(who).name} will get a notification`, t), 550); },
  taskMenu: a => { const t = TASKS.find(x => x.id === a.dataset.hid); if (!t) return; actionSheet(t.t, [['Edit', () => nav('/tasks/new?edit=' + t.id), '', 'edit'], ['Send on WhatsApp', () => taskWa(t), '', 'msg'], ['Delete', () => ACT.taskDel({ dataset: { id: t.id } }), 'red', 'trash']]); },
  taskDel: a => { const t = TASKS.find(x => x.id === a.dataset.id); if (!t) return; delSheet('Delete this task?', () => { TASKS.splice(TASKS.indexOf(t), 1); refresh(); hud('Deleted', 'trash'); }); },
  tdPick: () => pickDate(isDate(S.td) ? S.td : null, d => { S.td = d; refresh(); }, 'Due date'),
  agPaid: a => { AGENCY.find(x => x.id === a.dataset.id).st = 'Paid'; refresh(); hud('Marked paid'); },
  newReq: () => sheet(`<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>New request</b><span></span></div>${group([`<div class="row col"><textarea id="req-t" placeholder="What do you need? e.g. Reel on the kids range"></textarea></div>`])}<div class="btns"><button class="btn p" data-act="saveReq">Send to Kajal</button></div>`),
  saveReq: () => { const t = $('#req-t').value.trim() || 'New post idea'; REQUESTS.unshift({ id: 'q' + Date.now(), t, date: TODAY, st: 'To do', who: 'kajal' }); closeOv(); refresh(); banner('Request sent to Kajal', t); },
  newPost: () => sheet(`<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>New post · ${S.calDay} ${MON[S.calM]}</b><span></span></div>${group([`<div class="row"><input id="post-t" style="text-align:left" placeholder="Title"></div>`])}<div class="sec-h">Platform</div><div class="chips">${Object.keys(PLAT).map(p => `<button class="chip ${p === 'IG' ? 'on' : ''}" onclick="S.postP='${p}';[...this.parentNode.children].forEach(b=>b.classList.toggle('on',b===this))">${{ IG: 'Instagram', YT: 'YouTube', FB: 'Facebook' }[p]}</button>`).join('')}</div><div class="btns"><button class="btn p" data-act="savePost">Add</button></div>`),
  savePost: () => { POSTS.push({ d: S.calDay, m: S.calM, y: S.calY, p: S.postP || 'IG', t: $('#post-t').value.trim() || 'New post', st: 'Draft' }); closeOv(); refresh(); hud('Added'); },
  calM: a => { let m = S.calM + +a.dataset.d, y = S.calY; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } S.calM = m; S.calY = y; S.calDay = 1; refresh(); },
  postMenu: a => { const p = POSTS[+a.dataset.hid]; if (!p) return; actionSheet(p.t, [...['Idea', 'Draft', 'Approved', 'Posted'].filter(x => x !== p.st).map(x => [x === 'Posted' ? 'Mark posted' : 'Move to ' + x, () => { p.st = x; refresh(); hud(x); }, '', x === 'Posted' ? 'check' : '']), ['Delete', () => delSheet('Delete this post?', () => { POSTS.splice(POSTS.indexOf(p), 1); refresh(); hud('Deleted', 'trash'); }), 'red', 'trash']]); },
  addField: a => { S.fieldArea = a.dataset.area; sheet(`<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>New field</b><span></span></div><div class="sec-h">${S.fieldArea}</div>${group([`<div class="row"><input id="f-name" style="text-align:left" placeholder="Field name, e.g. Roll width"></div>`])}<div class="btns"><button class="btn p" data-act="saveField">Add field</button></div>`); setTimeout(() => $('#f-name') && $('#f-name').focus(), 420); },
  saveField: () => { const n = $('#f-name').value.trim(); if (!n) return; FIELDS[S.fieldArea].push([n, 'Text']); closeOv(); refresh(); hud('Field added'); },
  photo: () => photoSheet('Profile photo', src => { if (src) S.photo = src; refresh(); hud('Photo updated', 'camera'); }),
  staffLeft: a => actionSheet(`${ST(a.dataset.id).name} has left?`, [['Sign out his phone and block login', () => { ST(a.dataset.id).st = 'Left'; refresh(); hud('Signed out', 'out'); }, 'red', 'out']]),
};
document.addEventListener('click', e => {
  const a = e.target.closest('[data-act]');
  if (a && a.closest('#phone')) { e.preventDefault(); const f = ACT[a.dataset.act]; f && f(a, e); return; }
  const g = e.target.closest('[data-go]');
  if (g) { e.preventDefault(); if (g.closest('.tab') || !g.closest('#phone')) CLEAR = true; nav(g.dataset.go); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.spq !== undefined) { S.spQ = t.value; $('#splist').innerHTML = styleGrid(); return; }
  if (t.dataset.k && t.closest('.scroll')) { S[t.dataset.k] = t.type === 'number' ? +t.value : t.value; if (t.dataset.live) LIVE[t.dataset.live](); else if (!t.dataset.quiet) refresh(); }
});
const LIVE = {
  cut: () => { const el = $('#cutcheck'); if (el) el.innerHTML = cutCheckHTML(); },
  plan: () => { const el = $('#plancheck'); if (el) el.innerHTML = group(needs(S.plSt, szTot(S.plSz)).map(needRow), 'Material check'); },
};
window.addEventListener('hashchange', go);

/* ================= sheets ================= */
const styleGrid = () => {
  const q = (S.spQ || '').toLowerCase(), l = STYLES.filter(s => (S.spG === 'all' || s.grp === S.spG) && (!q || (s.label + ' ' + s.id + ' ' + s.mat).toLowerCase().includes(q)));
  return l.length ? `<div class="pgrid sg">${l.map(s => `<div class="pt" data-act="stPick" data-id="${s.id}">${thumb(s.id, 'lg')}<span>${s.label}</span><small>${s.id}</small></div>`).join('')}</div>` : `<div class="empty">No style found</div>`;
};
const stylePickerHTML = () => `<div class="sheet-h"><span></span><b>Choose style</b><a data-act="closeOv">${ic('x')}</a></div><label class="search">${ic('search')}<input data-spq placeholder="Name, code or fabric" autocomplete="off" value="${esc(S.spQ || '')}"></label>
  <div class="chips">${[['all', 'All'], ...GROUPS.map(g => [g.id, g.name.split(' ')[0]])].map(([v, l]) => `<button class="chip ${S.spG === v ? 'on' : ''}" data-act="stG" data-v="${v}">${l}</button>`).join('')}</div><div id="splist">${styleGrid()}</div>`;
function openStylePicker(cb) { STCB = cb; S.spG = 'all'; S.spQ = ''; sheet(stylePickerHTML()); }
function lineSheet() {
  const o = S.ol, s = STY(o.st), vt = V(o.v).type, r = Math.round(s.wsp * VTt(vt).k), n = szTot(o.sz);
  return `<div class="sheet-h"><span></span><b>${s.label}</b><a data-act="closeOv">${ic('x')}</a></div>
  <div class="stcard">${thumb(s.id, 'xl')}<div><b>${s.id}</b><span>${s.cat}<br>${s.mat}</span><span>WSP ${inr(s.wsp)}${s.mrp ? ' · MRP ' + inr(s.mrp) : ''}</span></div></div>
  <div class="sec-h">Colour</div><div class="chips">${s.colours.map(c => `<button class="chip ${c === o.col ? 'on' : ''}" data-act="olCol" data-v="${c}">${c}</button>`).join('')}</div>
  <div class="sec-h">Pieces by size<span style="text-transform:none">1 bundle = ${s.bundle} pcs</span></div>
  ${group(Object.keys(o.sz).map(k => `<div class="row"><div class="t"><b>${k}</b><small>${num(SK(`${s.id}|${o.col}|${k}`).qty)} pcs in stock</small></div><div class="step"><button data-act="olSz" data-s="${k}" data-d="-1">−</button><input value="${o.sz[k]}" readonly><button data-act="olSz" data-s="${k}" data-d="1">+</button></div></div>`).concat([`<div class="row center" data-act="olBox">${ic('plusc')} Add a full box (${s.box} pcs) of each size</div>`, row({ t: `<b>${num(n)} pcs</b><small>${VTt(vt).name} rate ${inr(r)} per pc</small>`, v: `<b style="color:var(--label)">${inr(r * n)}</b>` })]))}
  <div class="btns"><button class="btn p" data-act="olAdd">${ic('plus')}Add to order</button></div>`;
}
const recvSheet = l => `<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>Pieces back</b><span></span></div><div class="sec-h">${l.id} · ${KG(l.k).name}</div>
  ${group([`<div class="row"><div class="t">Stitched pieces received<small>${num(lotPend(l))} still with the karigar</small></div><div class="step"><button data-act="rvQ" data-id="${l.id}" data-d="-1">−</button><input value="${S.rv}" readonly><button data-act="rvQ" data-id="${l.id}" data-d="1">+</button></div></div>`, `<div class="row center" data-act="rvAll" data-id="${l.id}">All ${num(lotPend(l))} pcs</div>`])}
  <div class="sec-f">Wages for these pieces are added to the karigar’s hisaab.</div><div class="btns"><button class="btn p" data-act="rvOk" data-id="${l.id}">Save</button></div>`;
const checkSheet = l => `<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>Sealing & checking</b><span></span></div><div class="sec-h">${l.id} · ${num(lotQty(l))} pcs</div>
  ${group([`<div class="row"><div class="t">Rejected / for alteration<small>Seam leak, stain, wrong size</small></div><div class="step"><button data-act="rjQ" data-id="${l.id}" data-d="-1">−</button><input value="${S.rj}" readonly><button data-act="rjQ" data-id="${l.id}" data-d="1">+</button></div></div>`, row({ t: '<b>Good pieces to pack</b>', v: `<b style="color:var(--label)">${num(lotQty(l) - S.rj)}</b>` })])}
  <div class="sec-f">Packing adds the good pieces to finished goods by size and takes out pouches, poly bags, labels and cartons.</div><div class="btns"><button class="btn p" data-act="packLot" data-id="${l.id}">${ic('box')}Pack into stock</button></div>`;
function pickDate(cur, cb, title = 'Choose date') { DCB = cb; S.dpSel = cur; S.dpT = title; S.dpm = 11; sheet(dateSheet()); }
function dateSheet() {
  const m = S.dpm, y = m === 0 ? 2027 : 2026, first = new Date(y, m, 1).getDay() || 7, n = new Date(y, m + 1, 0).getDate(), cells = [];
  for (let i = 1; i < first; i++) cells.push('<div></div>');
  for (let d = 1; d <= n; d++) { const k = `${d} ${MON[m]}`; cells.push(`<div class="cd ${k === TODAY ? 'today' : ''} ${k === S.dpSel ? 'sel' : ''} ${m === 11 && d < 16 ? 'past' : ''}" data-act="dpPick" data-v="${k}"><span>${d}</span></div>`); }
  return `<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>${S.dpT}</b><span></span></div><div class="dp-m"><a data-act="dpM">${ic('chevL')}</a><b>${m === 0 ? 'January 2027' : 'December 2026'}</b><a data-act="dpM">${ic('chevR')}</a></div>
  <div class="calh">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<span>${d}</span>`).join('')}</div><div class="cal">${cells.join('')}</div><div style="height:18px"></div>`;
}
const szSteppers = (o, sizes, step, live) => group(sizes.map(k => `<div class="row"><div class="t"><b>${k}</b></div><div class="step"><button data-act="sz" data-o="${o}" data-s="${k}" data-d="-1" data-st="${step}" data-live="${live || ''}">−</button><input value="${S[o][k] || 0}" readonly><button data-act="sz" data-o="${o}" data-s="${k}" data-d="1" data-st="${step}" data-live="${live || ''}">+</button></div></div>`).concat([row({ t: '<b>Total</b>', v: `<b id="${o}-tot" style="color:var(--label)">${num(szTot(S[o]))} pcs</b>` })]));
const stylePickRow = (k, ck) => { const s = STY(S[k]); return `<div class="row" data-act="pickStyle" data-k="${k}" data-ck="${ck}">${thumb(s.id)}<div class="t">${s.label}<small>${s.id} · ${s.mat}</small></div><span class="chev">${ic('chevR')}</span></div>`; };

/* ================= screens ================= */
const MODS = [
  { go: '/p', name: 'Production', icon: 'factory', cls: 'c-blue', sub: () => `${LOTS.filter(l => l.stage !== 'packed').length} lots running` },
  { go: '/s', name: 'Sales', icon: 'store', cls: 'c-indigo', sub: () => `${ORDERS.filter(o => !['Delivered', 'Dispatched'].includes(o.status)).length} open orders` },
  { go: '/a', name: 'Accounting', icon: 'rupee', cls: 'c-orange', sub: () => `${inrS(udhari())} udhari` },
  { go: '/d', name: 'Digital', icon: 'mega', cls: 'c-purple', sub: () => `${POSTS.filter(p => p.d >= 16 && p.d <= 22).length} posts this week` },
];
const meAv = (cls = '') => S.photo && typeof S.photo === 'string' ? `<span class="avatar photo ${cls}" style="background-image:url('${photoSrc(S.photo)}')"></span>` : `<span class="avatar ${cls}">NM</span>`;
const QUICK = [['scissors', 'Cutting', '/p/cut/new'], ['needle', 'Karigar', '/p/karigar'], ['bag', 'Order', '/s/pick'], ['truck', 'Challan', '/s/challan/new'], ['receipt', 'Bill', '/a/bills/new'], ['wallet', 'Payment', '/a/pay/new']];
const quickHTML = () => `<div class="quick g3">${QUICK.map(([i, l, g]) => `<div class="qa" data-go="${g}"><span>${ic(i)}</span><span>${l}</span></div>`).join('')}</div>`;

route(/^\/login$/, () => ({
  noNav: true, noTabs: true, cls: 'white', title: 'Welcome',
  note: ['Start', 'The first screen has two doors. Shops, dealers and companies tap “Enter the store”: select a style, get a sample, place the order — no account, no prices. The Mangla team taps “Sign in”.'],
  body: `<div class="welcome"><img class="mlogo" src="assets/logo-stack.png" alt="MANGLA Industries"><p>Rainwear · Bahadurgarh</p>
  <div class="wpics">${['58', '01', '57'].map(x => `<span><img src="assets/p/${x}.webp" alt=""></span>`).join('')}</div>
  ${STEPS3('w')}
  <div class="wbtns"><div class="wbtn p" data-go="/shop"><span class="wic">${ic('bag')}</span><div><b>Enter the store</b><small>Select · get a sample · place order</small></div>${ic('chevR', 'chev')}</div>
  <div class="wbtn" data-go="/signin"><span class="wic">${ic('lock')}</span><div><b>Sign in</b><small>For Mangla team</small></div>${ic('chevR', 'chev')}</div></div>
  <div class="langsw notr" style="width:100%;margin:16px 0 0"><div class="${LANG === 'en' ? 'on' : ''}" data-act="lang" data-l="en">English</div><div class="${LANG === 'hi' ? 'on' : ''}" data-act="lang" data-l="hi">हिंदी</div></div></div>`,
}));
route(/^\/signin$/, () => ({
  noTabs: true, cls: 'white', title: 'Sign in', back: ['Welcome', '/login'], large: false,
  note: ['Sign in', 'Staff sign in with the user ID and password the company gives them (N Mishra keeps these under Me → Users). After the first time, Face ID or fingerprint opens the app. When someone leaves, the CEO signs his phone out from his own phone.'],
  body: `<div class="login"><img class="mlogo" src="assets/logo-stack.png" alt="MANGLA Industries"><p>Staff app</p>
  <div class="langsw notr" style="width:100%;margin:22px 0 0"><div class="${LANG === 'en' ? 'on' : ''}" data-act="lang" data-l="en">English</div><div class="${LANG === 'hi' ? 'on' : ''}" data-act="lang" data-l="hi">हिंदी</div></div>
  <div class="sec-h" style="width:100%;margin-top:18px">Sign in</div>
  ${group([`<div class="row"><span class="lbl">User ID</span><input value="90506 66063" inputmode="tel"></div>`, `<div class="row"><span class="lbl">Password</span><input type="password" value="${window.NATIVE ? '' : 'mg@4471'}" placeholder="Password"></div>`])}
  <div class="sec-f" style="width:100%">ID and password are given by Mangla Industries. Forgot? Ask Mishra ji.</div>
  <div class="btns"><button class="btn p" data-act="login">Sign in</button><button class="btn w" data-act="bio">${ic('faceid')}Use ${BIO}</button></div></div>`,
}));

route(/^\/$/, () => {
  const att = (c, icon, n, l, g) => `<div class="att" data-go="${g}"><span class="ai bg-${c}">${ic(icon)}</span><div><b>${n}</b><span>${l}</span></div></div>`;
  return {
    noNav: true, tab: 'home', title: 'Home', cls: 'homea',
    note: ['Home', 'Opens on a rain photo with the MG logo and your photo. Below: what needs action today — low stock (raw material and finished goods), purchase orders to approve, open orders, pieces lying with karigars, and udhari. Then the four sections and quick shortcuts. Every number opens the same list.'],
    body: `<div class="hero-photo" data-go="/p/fg"><img src="assets/hero.jpg" alt="MANGLA rain suit"><div class="hp-top"><span class="plate"><img src="assets/icon.png" alt="MG"></span><span data-go="/me">${meAv()}</span></div><div class="hp-cap">Barish ka Asli Sathi</div></div>
    <div class="home-h"><div class="date">${LDAY[TD().getDay()]}, ${TD().getDate()} ${LMON[TD().getMonth()]}</div><h1>${greet()}, Mishra ji</h1></div>
    <div class="hs">${att('r', 'alert', lowCount(), 'Low stock', '/low')}${att('o', 'clock', POS.filter(p => p.status === 'Awaiting approval').length, 'To approve', '/p/po')}${att('b', 'bag', ORDERS.filter(o => ['Pending', 'Packed', 'Booked'].includes(o.status)).length, 'Open orders', '/s/orders')}${att('p', 'needle', num(atKarigar()), 'With karigar', '/p/karigar')}${att('y', 'book', inrS(udhari()), 'Udhari', '/a/udhari')}${att('g', 'users', `${attCount(dkey(TD())).P + attCount(dkey(TD())).H}/${attCount(dkey(TD())).all}`, 'Present today', '/att')}</div>
    <div class="mods">${MODS.map(m => `<div class="mod" data-go="${m.go}"><span class="ico md ${m.cls}">${ic(m.icon)}</span><div><b>${m.name}</b><small>${m.sub()}</small></div></div>`).join('')}</div>
    <div class="sec-h2">Quick</div>${quickHTML()}`,
  };
});
route(/^\/low$/, () => {
  const raw = RAW.filter(r => rawSig(r) === 'r'), fg = STYLES.filter(s => stSig(s.id) === 'r');
  return {
    title: 'Low stock', back: ['Home', '/'], tab: 'home', right: exportBtn('low'),
    note: ['Low stock', 'Everything below its minimum in one list — raw material (tap to make a purchase order) and finished goods styles where most sizes are below 2 boxes (tap to plan cutting).'],
    body: `<div class="kv two" style="margin-bottom:6px"><div><b style="color:var(--r)">${raw.length}</b><span>Raw material</span></div><div><b style="color:var(--r)">${fg.length}</b><span>Styles</span></div></div>
    ${group(raw.map(r => row({ lead: tl('r'), ind: 44, t: r.name, s: `Minimum ${num(r.min)} · ${r.sup.split(',')[0]}`, v: `${num(r.qty)} <small>${r.unit}</small>`, vk: 1, go: '/p/raw/' + r.id })), 'Raw material', 'Tap an item to make a purchase order.')}
    ${group(fg.map(s => row({ lead: thumb(s.id), ind: 64, t: s.label, s: `${s.id} · ${num(stQty(s.id))} pcs in all sizes`, v: tl('r'), go: '/p/fg/' + s.id })), 'Finished goods', 'Tap a style to see sizes and plan cutting.')}`,
  };
});

/* ---------- production ---------- */
route(/^\/p$/, () => {
  const sigs = RAW.map(rawSig), c = s => sigs.filter(x => x === s).length, run = LOTS.filter(l => l.stage !== 'packed');
  return {
    title: 'Production', back: ['Home', '/'], tab: 'home',
    note: ['Production', 'Follows the factory floor: raw material → production plan → cutting (a lot) → stitching with karigars (job work) → seam sealing & checking → packing into finished goods. Costing Lab is locked with a PIN.'],
    body: `<div class="grid">${appI('/p/raw', 'layers', 'c-teal', 'Raw Material', c('r'))}${appI('/p/plan', 'clip', 'c-orange', 'Production Plan', PLANS.filter(p => p.when === 'today' && p.status !== 'Done').length)}${appI('/p/cut/new', 'scissors', 'c-red', 'Cutting')}${appI('/p/lots', 'grid', 'c-indigo', 'Lots')}${appI('/p/karigar', 'needle', 'c-purple', 'Karigar Job Work')}${appI('/p/daily', 'chart', 'c-green', 'Daily Packing')}${appI('/p/fg', 'box', 'c-blue', 'Finished Goods')}${appI('/p/po', 'file', 'c-brown', 'Purchase Orders', POS.filter(p => p.status === 'Awaiting approval').length)}${appI('/p/cost', 'rupee', 'c-dark', 'Costing Lab', 0, true)}</div>
    <div class="sec-h">Raw material signal</div>
    <div class="card" data-go="/p/raw" style="cursor:pointer"><div class="stackbar"><i style="flex:${c('g')};background:var(--g)"></i><i style="flex:${c('y')};background:var(--y)"></i><i style="flex:${c('r')};background:var(--r)"></i></div>
    <div class="sigsum"><div>${tl('g')} ${c('g')} <span>good</span></div><div>${tl('y')} ${c('y')} <span>watch</span></div><div>${tl('r')} ${c('r')} <span>low</span></div></div></div>
    ${group(run.map(lotRow), 'Lots on the floor', 'Cut → Stitching → Sealing & checking → Packed')}`,
  };
});
const stageBar = l => `<span class="stbar">${STAGES.map(([k], i) => `<i class="${STAGES.findIndex(x => x[0] === l.stage) >= i ? 'on' : ''}"></i>`).join('')}</span>`;
const lotRow = l => row({ lead: thumb(l.st), ind: 64, t: `${stName(l.st)} · ${l.col}`, s: `${l.id} · ${stageName(l.stage)}${l.k && l.stage === 'stitch' ? ' · ' + KG(l.k).name : ''}<br>${stageBar(l)}`, v: `${num(lotQty(l))} <small>pcs</small>`, vk: 1, go: '/p/lot/' + l.id });

route(/^\/p\/raw$/, () => {
  const q = (S.rq || '').toLowerCase(), l = RAW.filter(r => (S.rawCat === 'all' || r.cat === S.rawCat) && (!q || r.name.toLowerCase().includes(q))).sort((a, b) => sigOrder[rawSig(a)] - sigOrder[rawSig(b)]);
  return {
    title: 'Raw Material', back: ['Production', '/p'], tab: 'home', right: exportBtn('raw'),
    note: ['Raw material', 'Fabric in metres, trims, thread, labels and packing. Red = below minimum, yellow = near it. Cutting takes fabric out automatically, issuing a lot to a karigar takes trims out, and packing takes pouches, bags, labels and cartons out.'],
    body: `${search('rq', 'Search material')}${chips('rawCat', [['all', 'All'], ...RAWCATS.map(c => [c, c])])}
    ${group(l.map(r => row({ lead: tl(rawSig(r)), ind: 44, t: r.name, s: `${r.cat} · minimum ${num(r.min)} ${r.unit}`, v: `${num(r.qty)} <small>${r.unit}</small>`, vk: 1, go: '/p/raw/' + r.id })))}`,
  };
});
route(/^\/p\/raw\/(\w+)$/, id => {
  const r = RW(id) || RAW[0], s = rawSig(r), pos = POS.filter(p => p.items.some(x => x[0] === r.id));
  return {
    title: r.name, back: ['Raw Material', '/p/raw'], tab: 'home', large: false,
    note: ['Raw material item', 'Stock, minimum level (anyone can change it for now), supplier, rate and purchase history. "Stock received" adds what came in; attach the supplier’s bill photo. "Make purchase order" sends it for approval.'],
    body: `<div class="hero" style="padding-top:12px"><span class="tl big ${s}"><i></i><i></i><i></i></span><div><h2>${num(r.qty)} ${r.unit}</h2><p>${{ g: 'Enough stock', y: 'Near minimum', r: 'Below minimum — order now' }[s]}</p></div></div>
    ${group([row({ t: 'Minimum level', v: `${num(r.min)} ${r.unit}` }), row({ t: 'Supplier', v: r.sup.split(',')[0] }), row({ t: 'Last received', v: r.last }), row({ t: 'Rate', v: `₹${r.rate} / ${r.unit.replace(/s$/, '')}` }), row({ t: 'Category', v: r.cat })])}
    <div class="btns"><button class="btn p" data-go="/p/po/new?item=${r.id}">${ic('file')}Make purchase order</button><button class="btn s" data-act="addStock" data-id="${r.id}">${ic('plus')}Stock received</button><button class="btn w" data-act="receipt">${ic('camera')}Add bill photo (${r.receipts})</button><button class="btn w" data-act="useStock" data-id="${r.id}">Correct stock</button></div>
    ${(r.h || []).length ? group(r.h.slice(0, 12).map(h => row({ t: h.t || (h.q > 0 ? 'Added' : 'Taken out'), s: h.d, v: `<span style="color:var(--${h.q > 0 ? 'g' : 'r'});font-weight:600">${h.q > 0 ? '+' : '−'}${num(Math.abs(h.q))}</span> <small>${r.unit}</small>` })), 'Stock history') : ''}
    ${pos.length ? group(pos.map(p => row({ t: p.id, s: `${p.date} · ${p.status}`, v: `${num(p.items.find(x => x[0] === r.id)[1])} ${r.unit}`, go: '/p/po/' + p.id })), 'Purchase orders') : ''}`,
  };
});
route(/^\/p\/po$/, () => ({
  title: 'Purchase Orders', back: ['Production', '/p'], tab: 'home', right: nb('plus', 'data-go="/p/po/new"'),
  note: ['Purchase orders', 'Store makes a PO when something is low; it goes to N Mishra for approval, then the PDF goes to the supplier on WhatsApp. When the material arrives, "Received" adds it to stock.'],
  body: group(POS.map(p => row({ sw: 'poDelete', swid: p.id, hold: 'poMenu', hid: p.id, icon: 'file', cls: p.status === 'Awaiting approval' ? 'c-orange' : p.status === 'Received' ? 'c-green' : p.status === 'Rejected' ? 'c-red' : 'c-blue', t: p.sup.split(',')[0], s: `${p.id} · ${p.date} · ${p.items.map(([rid, q]) => `${RW(rid).name} × ${num(q)}`).join(', ')}`, v: pill(p.status === 'Awaiting approval' ? 'o' : p.status === 'Received' ? 'g' : p.status === 'Rejected' ? 'r' : 'b', p.status === 'Awaiting approval' ? 'Approve' : p.status), go: '/p/po/' + p.id }))),
}));
route(/^\/p\/po\/new$/, () => {
  if (FRESH) { S.poItem = Q.get('item') || 'zip'; const r = RW(S.poItem); S.poQty = Math.max(r.min * 2 - r.qty, r.min); S.poSup = r.sup; S.poDel = today(3); S.poRev = Q.get('rev') || '';
    const rv = POS.find(p => p.id === S.poRev); if (rv) { S.poItem = rv.items[0][0]; S.poQty = rv.items[0][1]; S.poSup = rv.sup; S.poDel = rv.del; } }
  const r = RW(S.poItem);
  return {
    title: S.poRev ? 'Revise ' + S.poRev : 'New PO', back: ['Cancel', S.poRev ? '/p/po/' + S.poRev : '/p/po'], noTabs: true, large: false,
    note: ['New purchase order', 'Choose the material, quantity and delivery date. Quantity only — rates are agreed with the supplier. It goes to N Mishra for approval.'],
    body: `<h1 class="large">Purchase order</h1>${group([`<div class="row"><span class="lbl">Item</span><select data-k="poItem" onchange="S.poItem=this.value;const r=RW(this.value);S.poQty=Math.max(r.min*2-r.qty,r.min);S.poSup=r.sup;refresh()">${RAW.map(x => `<option value="${x.id}" ${x.id === r.id ? 'selected' : ''}>${x.name}</option>`).join('')}</select></div>`, `<div class="row"><span class="lbl">Quantity</span><input type="number" data-k="poQty" data-quiet="1" value="${S.poQty}"><span style="color:var(--l2)">${r.unit}</span></div>`, `<div class="row"><span class="lbl">Supplier</span><input data-k="poSup" data-quiet="1" value="${esc(S.poSup)}"></div>`, `<div class="row"><span class="lbl">Delivery by</span><input data-k="poDel" data-quiet="1" value="${S.poDel}"></div>`])}
    <div class="sec-f">In stock ${num(r.qty)} ${r.unit} · minimum ${num(r.min)} ${r.unit}</div><div class="btns"><button class="btn p" data-act="savePO">Send for approval</button></div>`,
  };
});
route(/^\/p\/po\/([\w-]+)$/, id => {
  const p = POS.find(x => x.id === id) || POS[0];
  return {
    title: p.id, back: ['Purchase Orders', '/p/po'], tab: 'home', large: false, right: nb('more', `data-act="poMenu" data-hid="${p.id}"`),
    note: ['PO approval', 'What N Mishra sees: who asked, what, how much and by when. Approve or reject; after approval share the PDF on WhatsApp.'],
    body: `<div class="hero" style="padding-top:12px"><span class="ico md ${p.status === 'Awaiting approval' ? 'c-orange' : 'c-blue'}">${ic('file')}</span><div><h2>${p.sup.split(',')[0]}</h2><p>${p.status} · asked by ${ST(p.by).name} · ${p.date}</p></div></div>
    ${group(p.items.map(([rid, q]) => row({ t: RW(rid).name, s: `In stock ${num(RW(rid).qty)} · minimum ${num(RW(rid).min)}`, v: `${num(q)} ${RW(rid).unit}`, vk: 1 })).concat([row({ t: 'Delivery by', v: p.del })]), 'Items')}
    <div class="btns">${p.status === 'Awaiting approval' ? `<button class="btn p" data-act="approve" data-id="${p.id}">${ic('check')}Approve</button><button class="btn w red" data-act="reject" data-id="${p.id}">Reject</button>` : p.status === 'Approved' ? `<button class="btn p" data-go="/doc/po/${p.id}">${ic('pdf')}PDF for supplier</button><button class="btn s" data-act="poSent" data-id="${p.id}">${ic('out')}Mark sent</button><button class="btn w" data-act="poRecv" data-id="${p.id}">${ic('box')}Material received</button>` : p.status === 'Sent' ? `<button class="btn p" data-act="poRecv" data-id="${p.id}">${ic('box')}Mark received</button><button class="btn s" data-go="/doc/po/${p.id}">${ic('pdf')}Open PDF</button>` : `<button class="btn s" data-go="/doc/po/${p.id}">${ic('pdf')}Open PDF</button>`}</div>`,
  };
});

/* production plan */
const planRow = pl => { const n = szTot(pl.sz), w = worst(needs(pl.st, n)); return row({ lead: thumb(pl.st), ind: 64, t: `${stName(pl.st)} · ${pl.col}`, s: `${szLine(pl.sz)}<br>${ST(pl.who).name} · ${pl.due}`, v: pl.status === 'Done' ? pill('g', 'Cut') : `${tl(w)}`, go: pl.status === 'Done' && pl.lot ? '/p/lot/' + pl.lot : '/p/cut/new?plan=' + pl.id }); };
route(/^\/p\/plan$/, () => {
  S.plTab = S.plTab || 'today';
  const l = PLANS.filter(p => S.plTab === 'done' ? p.status === 'Done' : p.when === S.plTab && p.status !== 'Done');
  return {
    title: 'Production Plan', back: ['Production', '/p'], tab: 'home', right: nb('plus', 'data-go="/p/plan/new"'),
    note: ['Production plan', 'What to cut next: style, colour and pieces per size, given as a task to the cutting master with a date. The traffic light checks fabric, trims and packing for the whole quantity. Tap a plan to open the cutting entry already filled in.'],
    body: `${seg('plTab', [['today', 'Today'], ['week', 'Upcoming'], ['done', 'Done']])}${l.length ? group(l.map(planRow)) : `<div class="empty">${ic('clip')}<br>No plans</div>`}
    <div class="sec-h">Season need</div>${group([row({ icon: 'cal', cls: 'c-blue', t: 'Booked for the season vs stock', s: 'Plan from dealers’ advance bookings', go: '/s/booking' })])}`,
  };
});
route(/^\/p\/plan\/new$/, () => {
  if (FRESH) { S.plSt = Q.get('st') || 'MGF-114'; const s = STY(S.plSt); S.plCol = s.colours[0]; S.plSz = Object.fromEntries(s.sizes.map(k => [k, s.box])); S.who = 'salim'; S.plD = 'Today'; }
  const s = STY(S.plSt); if (!s.colours.includes(S.plCol)) S.plCol = s.colours[0]; if (Object.keys(S.plSz).join() !== s.sizes.join()) S.plSz = Object.fromEntries(s.sizes.map(k => [k, s.box]));
  return {
    title: 'New plan', back: ['Cancel', '/p/plan'], noTabs: true, large: false,
    note: ['New production plan', 'Pick the style (photo grid), colour and pieces per size. Steps are in bundles of 6. Give it to the cutting master for today, tomorrow or any date; he gets a notification. The material check updates as you change pieces.'],
    body: `<h1 class="large">Production plan</h1><div class="sec-h">Style</div>${group([stylePickRow('plSt', 'plCol')])}
    <div class="sec-h">Colour</div>${chips('plCol', s.colours.map(c => [c, c]))}
    <div class="sec-h">Pieces by size</div>${szSteppers('plSz', s.sizes, 6, 'plan')}<div class="sec-f">1 box = ${s.box} pcs · 1 bundle = ${s.bundle} pcs</div>
    <div class="sec-h">Give task to</div><div class="people">${STAFF.filter(x => ['salim', 'rakesh'].includes(x.id)).map(x => personBtn(x, S.who)).join('')}</div>
    <div class="sec-h">When</div><div class="chips">${['Today', 'Tomorrow'].map(x => `<button class="chip ${S.plD === x ? 'on' : ''}" data-act="set" data-k="plD" data-v="${x}">${x}</button>`).join('')}<button class="chip ${!['Today', 'Tomorrow'].includes(S.plD) ? 'on' : ''}" data-act="plDate">${ic('cal')} ${['Today', 'Tomorrow'].includes(S.plD) ? 'Date' : S.plD}</button></div>
    <div id="plancheck">${group(needs(S.plSt, szTot(S.plSz)).map(needRow), 'Material check')}</div>
    <div class="btns"><button class="btn p" data-act="savePlan">Give task</button></div>`,
  };
});

/* cutting */
const cutCheckHTML = () => { const s = STY(S.cutSt), n = szTot(S.cutSz), fab = RW(FABRIC_OF(s)), need = Math.round(n * USE[s.grp].fab); return group([row({ lead: tl(fab.qty < need ? 'r' : fab.qty - need < fab.min ? 'y' : 'g'), ind: 44, t: fab.name, s: `About ${num(need)} m for ${num(n)} pcs (${USE[s.grp].fab} m per pc)`, v: `${num(fab.qty)} m` })], 'Fabric'); };
route(/^\/p\/cut\/new$/, () => {
  if (FRESH) { const pl = PLANS.find(p => p.id === Q.get('plan')); S.cutPlan = pl ? pl.id : null; S.cutSt = pl ? pl.st : 'MGF-114'; const s = STY(S.cutSt); S.cutCol = pl ? pl.col : s.colours[0]; S.cutSz = pl ? { ...pl.sz } : Object.fromEntries(s.sizes.map(k => [k, s.box])); S.who = 'salim'; S.cutFab = ''; }
  const s = STY(S.cutSt); if (!s.colours.includes(S.cutCol)) S.cutCol = s.colours[0]; if (Object.keys(S.cutSz).join() !== s.sizes.join()) S.cutSz = Object.fromEntries(s.sizes.map(k => [k, s.box]));
  return {
    title: 'Cutting', back: ['Cancel', '/p'], noTabs: true, large: false,
    note: ['Cutting entry', 'The cutting master enters what he cut: style, colour, pieces per size and the fabric used (filled from the standard, editable). Saving makes a numbered LOT that follows the pieces through stitching, checking and packing, and takes the fabric out of stock.'],
    body: `<h1 class="large">New lot</h1>${S.cutPlan ? `<div class="sec-f" style="margin-top:-4px">From plan ${S.cutPlan}</div>` : ''}<div class="sec-h">Style</div>${group([stylePickRow('cutSt', 'cutCol')])}
    <div class="sec-h">Colour</div>${chips('cutCol', s.colours.map(c => [c, c]))}
    <div class="sec-h">Pieces cut</div>${szSteppers('cutSz', s.sizes, 6, 'cut')}
    <div id="cutcheck">${cutCheckHTML()}</div>
    ${group([`<div class="row"><span class="lbl">Fabric used</span><input type="number" data-k="cutFab" data-quiet="1" placeholder="${Math.round(szTot(S.cutSz) * USE[s.grp].fab)}" value="${S.cutFab}"><span style="color:var(--l2)">m</span></div>`, ...FIELDS['Cutting lot'].map(([f]) => `<div class="row"><span class="lbl">${f}</span><input placeholder="Optional"></div>`)])}
    <div class="sec-h">Cut by</div><div class="people">${STAFF.filter(x => ['salim', 'rakesh'].includes(x.id)).map(x => personBtn(x, S.who)).join('')}</div>
    <div class="btns"><button class="btn p" data-act="saveCut">${ic('scissors')}Save lot</button></div>`,
  };
});
route(/^\/p\/lots$/, () => {
  const l = LOTS.filter(x => S.lotTab === 'open' ? x.stage !== 'packed' : x.stage === 'packed');
  return {
    title: 'Lots', back: ['Production', '/p'], tab: 'home', right: nb('plus', 'data-go="/p/cut/new"'),
    note: ['Lots', 'Every cutting lot with its stage. A lot is one style and colour; it shows pieces per size, which karigar has it, how many came back and rejects.'],
    body: `${seg('lotTab', [['open', 'On the floor'], ['packed', 'Packed']])}${l.length ? group(l.map(lotRow)) : `<div class="empty">No lots</div>`}`,
  };
});
route(/^\/p\/lot\/([\w-]+)$/, id => {
  const l = LOT(id) || LOTS[0], s = STY(l.st), si = STAGES.findIndex(x => x[0] === l.stage), k = KG(l.k);
  const step = (i, t, sub) => `<div class="tstep ${si > i ? 'done' : si === i ? 'now' : ''}"><i>${si > i ? ic('check') : i + 1}</i><div><b>${t}</b><span>${sub}</span></div></div>`;
  return {
    title: l.id, back: ['Lots', '/p/lots'], tab: 'home', large: false, right: nb('pdf', `data-go="/doc/lot/${l.id}"`),
    note: ['Lot tracker', 'One screen per lot: the four stages with dates and people. The next step is one button — issue to a karigar (makes a job-work challan), record pieces coming back, then sealing & checking with rejects, and pack into stock. The PDF is the job card / cutting slip.'],
    body: `<div class="stcard big">${thumb(s.id, 'xl')}<div><b>${s.label} · ${l.col}</b><span>${s.id} · ${s.mat}</span><span>${szLine(l.sz)} = <b>${num(lotQty(l))} pcs</b></span></div></div>
    <div class="track">${step(0, 'Cut', `${l.cut} · ${ST(l.by).name} · ${num(l.fab)} m fabric`)}${step(1, 'Stitching', l.k ? `${k.name} · out ${l.out} · back ${num(l.back)} of ${num(lotQty(l))}` : 'Not issued yet')}${step(2, 'Seam sealing & checking', si >= 2 ? `In-house${l.rej ? ` · ${l.rej} rejected` : ''}` : 'Waiting')}${step(3, 'Packed', si >= 3 ? `${num(lotQty(l) - l.rej)} pcs into finished goods` : 'Waiting')}</div>
    <div class="btns">${l.stage === 'cut' ? `<button class="btn p" data-act="issue" data-id="${l.id}">${ic('needle')}Issue to karigar</button>` : l.stage === 'stitch' ? `<button class="btn p" data-act="recv" data-id="${l.id}">${ic('undo')}Pieces back from ${k.name.split(' ')[0]}</button><button class="btn w" data-act="call">${ic('phone')}Call ${k.who.split(' ')[0]}</button>` : l.stage === 'check' ? `<button class="btn p" data-act="checkDone" data-id="${l.id}">${ic('check')}Checking done — pack</button>` : `<button class="btn s" data-go="/p/fg/${l.st}">${ic('box')}See stock of this style</button>`}</div>
    ${l.stage === 'stitch' ? `<div class="kv two"><div><b>${num(l.back)}</b><span>Back</span></div><div><b style="color:var(--o)">${num(lotPend(l))}</b><span>With karigar</span></div></div>` : ''}`,
  };
});

/* karigar job work */
route(/^\/p\/karigar$/, () => ({
  title: 'Karigar Job Work', back: ['Production', '/p'], tab: 'home',
  note: ['Karigar job work', 'Outside stitching units paid per piece, plus the in-house line. For each: pieces with them now, and wages due for pieces already returned. Tap one for their lots, rates and hisaab.'],
  body: `<div class="kv two"><div><b style="color:var(--o)">${num(atKarigar())}</b><span>Pieces out</span></div><div><b>${inrS(KARIGARS.reduce((a, k) => a + kUnpaid(k.id), 0))}</b><span>Wages due</span></div></div>
  ${group(KARIGARS.map(k => row({ icon: k.inhouse ? 'factory' : 'needle', cls: k.inhouse ? 'c-gray' : 'c-purple', t: k.name, s: `${k.who} · ${k.machines} machines · <span style="color:var(--${k.rej > 3 ? 'r' : k.rej > 2 ? 'o' : 'g'})">${k.rej}% rejects</span>`, v: `${num(kPend(k.id))} <small>pcs</small>`, vk: 1, go: '/p/karigar/' + k.id })), 'Units', 'Pieces with them now.')}`,
}));
route(/^\/p\/karigar\/(\w+)$/, id => {
  const k = KG(id), lots = LOTS.filter(l => l.k === id);
  return {
    title: k.name, back: ['Karigar', '/p/karigar'], tab: 'home', large: false,
    note: ['Karigar profile', 'Lots with this unit, pieces back, piece rates by style group (editable), and wages due. "Pay wages" makes a payment slip PDF and clears the hisaab.'],
    body: `<div class="hero" style="padding-top:12px"><span class="ico md ${k.inhouse ? 'c-gray' : 'c-purple'}">${ic('needle')}</span><div><h2>${k.name}</h2><p>${k.who} · ${k.area}</p></div></div>
    <div class="kv three"><div><b style="color:var(--o)">${num(kPend(id))}</b><span>With them</span></div><div><b>${num(kUnpaidPcs(id))}</b><span>Unpaid pcs</span></div><div><b>${inrS(kUnpaid(id))}</b><span>Wages due</span></div></div>
    <div class="actions"><div data-act="call">${ic('phone')}<span>Call</span></div><div data-act="wa">${ic('msg')}<span>WhatsApp</span></div><div data-go="/doc/wagesk/${id}">${ic('pdf')}<span>Hisaab</span></div></div>
    ${group([row({ icon: 'check', cls: k.rej > 3 ? 'c-red' : k.rej > 2 ? 'c-orange' : 'c-green', t: 'Rejects at checking', s: 'Last 3 months · ' + (k.rej > 3 ? 'give fewer lots / talk to unit' : k.rej > 2 ? 'watch' : 'good work'), v: `<b>${k.rej}%</b>` })], 'Quality')}
    ${group(lots.map(lotRow), 'Lots')}
    ${k.inhouse ? '' : group(GROUPS.map(g => row({ t: g.name, v: `₹${k.rate[g.id]} / pc` })), 'Piece rates', 'Rates can be changed any time.')}
    ${!k.inhouse && kUnpaid(id) ? `<div class="sec-h">Pay by</div>${chips('wMode', [['Bank', 'Bank'], ['UPI', 'UPI'], ['Cash', 'Cash']])}<div class="btns"><button class="btn p" data-act="payWages" data-k="${id}">${ic('wallet')}Pay wages ${inr(kUnpaid(id))}</button></div>` : ''}`,
  };
});
route(/^\/p\/daily$/, () => ({
  title: 'Daily Packing', back: ['Production', '/p'], tab: 'home', right: exportBtn('daily'),
  note: ['Daily packing', 'Pieces packed each day, by lot and size. Packing is done from the lot screen ("Checking done — pack"); it adds to finished goods and takes packing material out.'],
  body: [...new Set([today(), today(-1), ...DAILY.map(x => x.date)])].slice(0, 4).map(d => { const l = DAILY.filter(x => x.date === d); return l.length ? group(l.map(x => row({ lead: thumb(x.st), ind: 64, t: `${stName(x.st)} · ${x.col}`, s: `${x.time} · ${x.lot} · ${szLine(x.sz)}`, v: `${num(szTot(x.sz))} <small>pcs</small>`, vk: 1, go: '/p/lot/' + (LOT(x.lot) ? x.lot : LOTS[5].id) })), d === TODAY ? 'Today' : 'Yesterday', `${num(l.reduce((a, x) => a + szTot(x.sz), 0))} pcs packed`) : ''; }).join('') + `<div class="btns"><button class="btn s" data-go="/p/lots">${ic('grid')}Lots ready to pack</button></div>`,
}));
route(/^\/p\/fg$/, () => {
  const q = (S.fq || '').toLowerCase(), l = STYLES.filter(s => (S.fgG === 'all' || s.grp === S.fgG) && (!q || (s.label + s.id).toLowerCase().includes(q)));
  return {
    title: 'Finished Goods', back: ['Production', '/p'], tab: 'home', right: exportBtn('fg'),
    note: ['Finished goods', 'Packed stock of every style from the 2026-27 price list (59 models). Shown in boxes with the pieces per box from the list. Tap a style for colour × size stock.'],
    body: `${search('fq', 'Name or MGF code')}${chips('fgG', [['all', 'All'], ...GROUPS.map(g => [g.id, g.name])])}
    ${group(l.map(s => row({ lead: thumb(s.id), ind: 64, t: s.label, s: `${s.id} · ${s.sizes.join('/')} · ${s.box}/box`, v: `${tl(stSig(s.id))}<br><small>${bxs(stQty(s.id), s.box)}</small>`, go: '/p/fg/' + s.id })))}`,
  };
});
route(/^\/p\/fg\/([\w-]+)$/, id => {
  const s = STY(id), cols = s.colours;
  return {
    title: s.label, back: ['Finished Goods', '/p/fg'], tab: 'home', large: false,
    note: ['Style stock', 'Stock by colour and size in pieces (red = below 2 boxes). Rates are from the price list: WSP and MRP. Plan cutting straight from here, or send the photo and rate to a party on WhatsApp.'],
    body: `<div class="stcard big">${thumb(s.id, 'xl')}<div><b>${s.id}</b><span>${s.cat}<br>${s.mat}${s.pat ? ' · ' + s.pat : ''}</span><span>WSP <b>${inr(s.wsp)}</b>${s.mrp ? ` · MRP <b>${inr(s.mrp)}</b>` : ' · MRP —'}</span></div></div>
    <div class="sec-h">Stock in pieces</div><div class="szgrid"><table><tr><th></th>${s.sizes.map(z => `<th>${z}</th>`).join('')}<th>Total</th></tr>${cols.map(c => `<tr><td>${c}</td>${s.sizes.map(z => { const k = SK(`${id}|${c}|${z}`); return `<td class="${skuSig(k)}">${num(k.qty)}</td>`; }).join('')}<td><b>${num(s.sizes.reduce((a, z) => a + SK(`${id}|${c}|${z}`).qty, 0))}</b></td></tr>`).join('')}</table></div>
    <div class="sec-f">${s.box} pcs per box · ${s.bundle} per bundle · ${s.pouch} · ${num(stQty(id))} pcs = ${bxs(stQty(id), s.box)}</div>
    <div class="btns"><button class="btn p" data-go="/p/plan/new?st=${id}">${ic('clip')}Plan production</button><button class="btn w" data-act="waStyle" data-id="${id}">${ic('msg')}Send photo & rate</button></div>`,
  };
});

/* costing lab (PIN) */
const costList = () => ({
  title: 'Costing Lab', back: ['Production', '/p'], tab: 'home', right: nb('lock', 'data-act="lockCost"'),
  note: ['Costing Lab (unlocked)', 'Cost per piece of every style against its WSP — fabric, trims, karigar rate, sealing, labels, packing and overheads — with the margin. Red = margin under 15%. Locked again with the lock button or when the app closes.'],
  body: GROUPS.map(g => { const l = STYLES.filter(s => s.grp === g.id); return l.length ? group(l.map(s => { const c = costOf(s.id); return row({ lead: thumb(s.id), ind: 64, t: s.label, s: `Cost ${inr(c.cost)} · WSP ${inr(s.wsp)}`, v: `<span style="color:var(--${c.pct < 15 ? 'r' : c.pct < 25 ? 'o' : 'g'});font-weight:600">${Math.round(c.pct)}%</span>`, go: '/p/cost/s/' + s.id }); }), g.name) : ''; }).join(''),
});
route(/^\/p\/cost$/, () => S.costOpen ? costList() : ({
  title: 'Costing Lab', back: ['Production', '/p'], tab: 'home', noTabs: true, large: false,
  note: ['Costing Lab — locked', 'Costs and margins are private, so this section has its own 4-digit PIN (any 4 digits work in this mockup).'],
  body: `<div class="pin"><span class="ico lg c-dark">${ic('lock')}</span><h2>Costing Lab</h2><p>Enter PIN</p><div class="pdots">${'<i></i>'.repeat(4)}</div><div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'del'].map(k => k === '' ? '<span></span>' : `<button class="key" data-act="key" data-k="${k}">${k === 'del' ? ic('del') : k}</button>`).join('')}</div></div>`,
}));
route(/^\/p\/cost\/list$/, () => S.costOpen ? costList() : (setTimeout(() => nav('/p/cost'), 0), costList()));
route(/^\/p\/cost\/s\/([\w-]+)$/, id => {
  const s = STY(id), c = costOf(id);
  return {
    title: s.label, back: ['Costing Lab', '/p/cost/list'], tab: 'home', large: false,
    note: ['Style costing', 'Cost sheet for one piece. Material rates come from raw material, stitching from the karigar rate. Change the use per piece or the overhead and the margin updates.'],
    body: `<div class="stcard">${thumb(s.id, 'xl')}<div><b>${s.id}</b><span>${s.cat}<br>${s.mat}</span></div></div>
    ${group(c.L.map(([t, v, sub]) => row({ t, s: sub, v: inr(v) })).concat([row({ t: '<b>Cost per piece</b>', v: `<b style="color:var(--label)">${inr(c.cost)}</b>` })]), 'Cost sheet')}
    <div class="kv three"><div><b>${inr(s.wsp)}</b><span>WSP</span></div><div><b style="color:var(--${c.pct < 15 ? 'r' : 'g'})">${inr(c.margin)}</b><span>Margin / pc</span></div><div><b>${Math.round(c.pct)}%</b><span>Margin</span></div></div>
    <div class="sec-f">Sample numbers — real use per piece and rates are entered once per style.</div>`,
  };
});

/* ---------- sales ---------- */
route(/^\/s$/, () => ({
  title: 'Sales', back: ['Home', '/'], tab: 'home',
  note: ['Sales', 'Parties by type, orders and season bookings, the photo catalogue to show dealers, visits with GPS and photo, beat plan, daily sales report and dispatch challans.'],
  body: `<div class="grid">${VT.map(t => appI('/s/parties/' + t.id, t.icon, t.cls, t.name + 's')).join('')}${appI('/s/leads', 'spark', 'c-teal', 'Leads', LEADS.filter(leadDue).length)}${appI('/s/orders', 'bag', 'c-pink', 'Orders', ORDERS.filter(o => o.status === 'Pending').length)}${appI('/s/booking', 'cal', 'c-blue', 'Season Booking')}${appI('/s/cat', 'image', 'c-teal', 'Catalogue')}${appI('/s/track', 'gps', 'c-green', 'Live Map', SALES_TEAM().filter(isLive).length)}${appI('/s/beat', 'pin', 'c-yellow', 'Beat Plan')}${appI('/s/dpr', 'chart', 'c-gray', 'Daily Report')}${appI('/s/challan', 'truck', 'c-orange', 'Dispatch Challan')}</div>
  ${group(ORDERS.filter(o => o.status === 'Pending' || o.status === 'Booked').slice(0, 4).map(orderRow), 'Latest orders')}`,
}));
const orderRow = o => row({ icon: o.book ? 'cal' : 'bag', cls: o.book ? 'c-blue' : 'c-pink', t: V(o.v).name, s: `${o.id} · ${o.date} · ${num(orderPcs(o.items))} pcs${o.book ? ' · for ' + o.book : ''}`, v: pill({ Pending: 'o', Booked: 'b', Packed: 'p', Dispatched: 'g', Delivered: 'g' }[o.status], o.status), go: '/s/orders/' + o.id });
const partyRow = v => row({ lead: tl(venSig(v)), ind: 44, t: v.name, s: `${v.area} · pays in ${v.avg} days${v.rem ? ' · reminded ' + (v.rem === TODAY ? 'today' : v.rem) : ''}`, v: v.bal ? inrS(v.bal) : '—', go: '/s/party/' + v.id });
route(/^\/s\/parties\/(\w+)$/, type => {
  const t = VTt(type) || VT[0], l = PARTIES.filter(v => v.type === t.id).sort((a, b) => sigOrder[venSig(a)] - sigOrder[venSig(b)]);
  return {
    title: t.name + 's', back: ['Sales', '/s'], tab: 'home', right: exportBtn('party'),
    note: ['Party list', 'Traffic light by average payment days: green up to 15, yellow 16–45, red over 45. Right side = udhari (balance due). Each type has its own rate (WSP × factor) from Me → Price lists.'],
    body: `${search('pq', 'Search party, city or mobile')}${group(l.filter(v => !S.pq || (v.name + v.area).toLowerCase().includes(S.pq.toLowerCase())).map(partyRow), `${l.length} parties`, `${VTt(type).name} rate = WSP × ${VTt(type).k}`)}`,
  };
});
route(/^\/s\/pick$/, () => ({
  title: 'New order', back: ['Home', '/'], tab: 'home', large: false,
  note: ['Choose party', 'Pick the party to take an order for.'],
  body: group([row({ icon: 'plus', cls: 'c-blue', t: '<span style="color:var(--tint);font-weight:600">New party</span>', s: 'Name, type, area and mobile — then take the order', act: 'newParty' })]) + VT.map(t => group(PARTIES.filter(v => v.type === t.id).map(v => row({ lead: tl(venSig(v)), ind: 44, t: v.name, s: v.area, go: '/s/order/' + v.id })), t.name + 's')).join(''),
}));
route(/^\/s\/party\/(\w+)$/, id => {
  const v = V(id) || PARTIES[0], os = ORDERS.filter(o => o.v === id), sig = venSig(v);
  return {
    title: v.name, back: ['Back', '/s/parties/' + v.type], tab: 'home', large: false,
    note: ['Party profile', 'Balance, payment habit and this season’s business. Call, WhatsApp, directions, take an order or a season booking, record a visit with GPS and photo, or receive a payment.'],
    body: `<div class="hero" style="padding-top:12px"><span class="tl big ${sig}"><i></i><i></i><i></i></span><div><h2>${v.name}</h2><p>${VTt(v.type).name} · ${v.area} · ${v.owner}</p></div></div>
    <div class="kv three"><div><b>${inrS(v.bal)}</b><span>Udhari</span></div><div><b>${v.avg} d</b><span>Avg. pay</span></div><div><b>${inrS(v.season)}</b><span>This season</span></div></div>
    <div class="actions"><div data-act="call">${ic('phone')}<span>Call</span></div><div data-act="wa">${ic('msg')}<span>WhatsApp</span></div><div data-act="map">${ic('pin')}<span>Map</span></div><div data-go="/s/visit/${v.id}">${ic('gps')}<span>Visit</span></div></div>
    <div class="btns"><button class="btn p" data-go="/s/order/${v.id}">${ic('bag')}Take order / booking</button><button class="btn s" data-go="/a/pay/new?party=${v.id}">${ic('wallet')}Receive payment</button>${v.bal ? `<button class="btn w" data-act="remind" data-v="${v.id}">${ic('msg')}${v.rem === TODAY ? 'Reminder sent today ✓' : 'Send payment reminder'}</button>` : ''}</div>
    ${group([row({ t: 'Mobile', v: v.phone }), row({ t: 'State', v: v.state }), row({ t: 'Salesman', v: ST(v.sm).name }), row({ t: 'Last visit', v: v.last }), row({ t: 'Next visit', v: v.next })])}
    ${os.length ? group(os.map(orderRow), 'Orders') : ''}`,
  };
});
route(/^\/s\/visit\/(\w+)$/, id => {
  const v = V(id);
  return {
    title: 'Visit', back: ['Cancel', '/s/party/' + id], noTabs: true, large: false,
    note: ['Visit check-in', 'The salesman checks in at the shop: GPS location is saved automatically with a shop photo, a note and the next visit date.'],
    body: `<h1 class="large">${v.name}</h1><div class="map">${ic('pin')}<span>${v.area} · GPS 28.69°N 76.93°E · ±12 m</span></div>
    <div class="btns"><button class="btn ${S.vPhoto ? 's' : 'w'}" data-act="visitPhoto">${ic('camera')}${S.vPhoto ? 'Photo added ✓' : 'Shop photo'}</button></div>
    ${group([`<div class="row col"><textarea placeholder="Note — e.g. wants 2027 catalogue, will book in January"></textarea></div>`])}
    <div class="sec-h">Next visit</div>${chips('vNext', [[today(7), today(7)], [today(14), today(14)], [today(21), today(21)]])}
    <div class="btns"><button class="btn p" data-act="saveVisit" data-v="${id}">Check in</button></div>`,
  };
});
route(/^\/s\/order\/(\w+)$/, id => {
  const v = V(id), c = S.cart[id] || [], vt = v.type; S.oBook = S.oBook || 'now';
  return {
    title: 'Order', back: ['Cancel', '/s/party/' + id], noTabs: true, large: false,
    note: ['Take order', 'Add styles from the photo catalogue; for each, choose colour and pieces per size (in bundles of 6, or a full box per size). Rates are the party’s type rate and can be changed per line. Choose "Now" for a ready-stock order, or a month for a season booking.'],
    body: `<h1 class="large">${v.name}</h1><div class="sub-large">${VTt(vt).name} rate · WSP × ${VTt(vt).k}</div>
    <div class="sec-h">Order type</div>${chips('oBook', [['now', 'Ready stock'], ['March', 'Book · March'], ['April', 'Book · April'], ['May', 'Book · May'], ['June', 'Book · June']])}
    ${c.length ? group(c.map((it, i) => row({ lead: thumb(SK(it[0]).st), ind: 64, t: skuName(it[0]), s: `${it[1]} pcs × <a data-act="editRate" data-v="${id}" data-i="${i}" style="color:var(--tint)">${inr(lineRate(it, vt))}${it[2] != null ? ' ✎' : ''}</a>`, v: `${inr(lineRate(it, vt) * it[1])} <a data-act="rmLine" data-v="${id}" data-i="${i}" style="color:var(--r);margin-left:6px">${ic('x')}</a>` })).concat([row({ t: `<b>${num(orderPcs(c))} pcs</b>`, v: `<b style="color:var(--label)">${inr(orderTotal(c, vt))}</b>` })]), 'Items') : `<div class="empty">${ic('bag')}<br>No styles yet</div>`}
    <div class="btns"><button class="btn s" data-act="addStyle" data-v="${id}">${ic('plus')}Add style</button>${c.length ? `<button class="btn p" data-act="saveOrder" data-v="${id}">${S.oBook === 'now' ? 'Save order' : 'Save ' + S.oBook + ' booking'}</button>` : ''}</div>`,
  };
});
route(/^\/s\/orders$/, () => {
  const l = ORDERS.filter(o => S.ordTab === 'open' ? ['Pending', 'Packed'].includes(o.status) : S.ordTab === 'book' ? o.status === 'Booked' : ['Dispatched', 'Delivered'].includes(o.status));
  return {
    title: 'Orders', back: ['Sales', '/s'], tab: 'home', right: exportBtn('orders'),
    note: ['Orders', 'Ready-stock orders (open), season bookings for the coming months, and completed ones. Tap for the size breakdown, stock check, challan and bill.'],
    body: `${seg('ordTab', [['open', 'Open'], ['book', 'Bookings'], ['done', 'Done']])}${l.length ? group(l.map(orderRow)) : `<div class="empty">No orders</div>`}`,
  };
});
route(/^\/s\/orders\/([\w-]+)$/, id => {
  const o = ORDERS.find(x => x.id === id) || ORDERS[0], v = V(o.v);
  return {
    title: o.id, back: ['Orders', '/s/orders'], tab: 'home', large: false, right: nb('pdf', `data-go="/doc/order/${o.id}"`),
    note: ['Order detail', 'Each line shows the stock signal for that colour and size. Move the order along: Pending → Packed → Dispatched (makes a dispatch challan) → Delivered. A bill is made from the order in one tap.'],
    body: `<div class="hero" style="padding-top:12px"><span class="ico md ${o.book ? 'c-blue' : 'c-pink'}">${ic(o.book ? 'cal' : 'bag')}</span><div><h2>${v.name}</h2><p>${o.date} · ${o.status}${o.book ? ' · dispatch in ' + o.book : ''}</p></div></div>
    ${group(o.items.map(it => { const s = SK(it[0]); return row({ lead: tl(s.qty >= it[1] ? 'g' : s.qty > 0 ? 'y' : 'r'), ind: 44, t: skuName(it[0]), s: `${it[1]} pcs · ${num(s.qty)} in stock`, v: inr(lineRate(it, v.type) * it[1]) }); }).concat([row({ t: `<b>${num(orderPcs(o.items))} pcs</b>`, v: `<b style="color:var(--label)">${inr(orderTotal(o.items, v.type))}</b>` })]), 'Items')}
    <div class="btns">${o.status === 'Pending' || o.status === 'Booked' ? `<button class="btn p" data-act="orderStatus" data-id="${o.id}" data-s="Packed">${ic('box')}Mark packed</button>` : ''}${o.status === 'Packed' ? `<button class="btn p" data-go="/s/challan/new?order=${o.id}">${ic('truck')}Make dispatch challan</button>` : ''}${o.status === 'Dispatched' ? `<button class="btn p" data-act="orderStatus" data-id="${o.id}" data-s="Delivered">${ic('check')}Delivered</button>` : ''}<button class="btn s" data-go="/a/bills/new?order=${o.id}">${ic('receipt')}Make bill</button></div>`,
  };
});
route(/^\/s\/booking$/, () => {
  const bk = ORDERS.filter(o => o.status === 'Booked' && (S.bkM === 'all' || o.book === S.bkM)), need = {};
  bk.forEach(o => o.items.forEach(([sid, q]) => { const s = SK(sid); need[s.st] = (need[s.st] || 0) + q; }));
  const rows = Object.entries(need).sort((a, b) => b[1] - a[1]).map(([st, q]) => { const have = stQty(st), short = Math.max(0, q - have); return row({ lead: thumb(st), ind: 64, t: stName(st), s: `Booked ${num(q)} · in stock ${num(have)}`, v: short ? `<span style="color:var(--r);font-weight:600">make ${num(short)}</span>` : pill('g', 'Ready'), go: short ? '/p/plan/new?st=' + st : '/p/fg/' + st }); });
  return {
    title: 'Season Booking', back: ['Sales', '/s'], tab: 'home', right: exportBtn('booking'),
    note: ['Season booking', 'Rainwear sells in the monsoon, so dealers book in winter for dispatch from March to June. This adds up all bookings by style against stock and shows how many pieces still have to be made — tap a red one to plan it.'],
    body: `${chips('bkM', [['all', 'All months'], ['March', 'March'], ['April', 'April'], ['May', 'May'], ['June', 'June']])}
    <div class="kv three"><div><b>${bk.length}</b><span>Bookings</span></div><div><b>${num(bk.reduce((a, o) => a + orderPcs(o.items), 0))}</b><span>Pieces</span></div><div><b>${inrS(bk.reduce((a, o) => a + orderTotal(o.items, V(o.v).type), 0))}</b><span>Value</span></div></div>
    ${rows.length ? group(rows, 'To make for the season') : ''}${group(bk.map(orderRow), 'Bookings')}`,
  };
});
route(/^\/s\/cat$/, () => {
  const l = STYLES.filter(s => S.cat === 'all' || s.grp === S.cat);
  return {
    title: 'Catalogue', back: ['Sales', '/s'], tab: 'home', right: nb('share', 'data-act="waCat"'),
    note: ['Catalogue', 'The salesman shows styles on the phone: photo, WSP, MRP, sizes and packing from the price list. One tap sends a style’s photo and rate on WhatsApp; the share button sends the full catalogue PDF.'],
    body: `${chips('cat', [['all', 'All'], ...GROUPS.map(g => [g.id, g.name])])}<div class="btns" style="margin-top:0"><button class="btn w" data-act="rateList">${ic('pdf')}Send rate list</button></div><div class="pgrid sg cat">${l.map(s => `<div class="pt" data-go="/s/cat/${s.id}">${thumb(s.id, 'lg')}<span>${s.label}</span><small>${s.id} · ${inr(s.wsp)}</small></div>`).join('')}</div>`,
  };
});
route(/^\/s\/cat\/([\w-]+)$/, id => {
  const s = STY(id);
  return {
    title: s.label, back: ['Catalogue', '/s/cat'], tab: 'home', large: false,
    note: ['Style card', 'What the dealer sees: big photo, code, fabric, sizes, packing and rates. Send it on WhatsApp or take an order.'],
    body: `<div class="bigph">${s.ph ? `<img src="assets/p/${s.ph}.webp" alt="">` : `<span style="--c:${GROUPS.find(g => g.id === s.grp).c}">${ic('shirt')}</span>`}</div>
    ${group([row({ t: 'Model', v: s.id }), row({ t: 'Type', v: s.cat }), row({ t: 'Fabric', v: s.mat }), row({ t: 'Sizes', v: s.sizes.join(' / ') }), row({ t: 'Colours', v: s.colours.join(', ') }), row({ t: 'Packing', v: `${s.pouch} · ${s.bundle}/bundle · ${s.box}/box` }), row({ t: 'WSP', v: `<b style="color:var(--label)">${inr(s.wsp)}</b>` }), row({ t: 'MRP', v: s.mrp ? inr(s.mrp) : '—' })])}
    <div class="btns"><button class="btn p" data-act="waStyle" data-id="${id}">${ic('msg')}Send on WhatsApp</button><button class="btn s" data-go="/p/fg/${id}">${ic('box')}See stock</button></div>`,
  };
});

/* salesman live map — real map (OpenStreetMap / CARTO tiles via Leaflet), real phone GPS.
   Each salesman's phone shares its location while "Share live location" is on (and at every visit check-in).
   The CEO sees everyone's last place, today's route and who is live. Phones see each other once the server is connected (step 2): window.LIVE_SYNC */
const FACTORY = [28.6920, 76.9240];
const SALES_TEAM = () => STAFF.filter(x => /sales/i.test(x.role) && x.st !== 'Left').map(x => x.id);
const locOf = id => LOCS[id] || (LOCS[id] = { live: false, pts: [] });
const lastPt = id => { const p = locOf(id).pts; return p[p.length - 1]; };
const agoTxt = t => { const m = Math.round((Date.now() - t) / 6e4); return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.floor(m / 60)} h ${m % 60} min ago` : 'yesterday or earlier'; };
const isLive = id => { const l = locOf(id), p = lastPt(id); return l.live && p && Date.now() - p.t < 15 * 6e4; };
const todayPts = id => locOf(id).pts.filter(p => new Date(p.t).toDateString() === new Date().toDateString());
const kmOf = pts => { let k = 0; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], r = Math.PI / 180, x = (b.lo - a.lo) * r * Math.cos((a.la + b.la) * r / 2), y = (b.la - a.la) * r; k += Math.sqrt(x * x + y * y) * 6371; } return Math.round(k * 1.25); };   /* road ≈ 1.25 × straight line */
const tm = t => { const d = new Date(t), h = d.getHours(); return `${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
let LMAP = null, LMK = {}, GEO = null;
function drawMap() {
  const el = $('#lmap'); if (!el || !window.L) return;
  if (LMAP) { LMAP.remove(); LMAP = null; }
  const sel = S.trk || 'all', ids = (sel === 'all' ? [...SALES_TEAM(), ...(GEO ? [ME] : [])] : [sel]).filter((x, i, a) => a.indexOf(x) === i);
  LMAP = L.map(el, { zoomControl: false, attributionControl: true }).setView(FACTORY, 7);
  const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(LMAP);
  let fell = false; osm.on('tileerror', () => { if (fell) return; fell = true; LMAP.removeLayer(osm); L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: '© Esri' }).addTo(LMAP); });   /* second map source if the first is down */
  L.marker(FACTORY, { icon: L.divIcon({ className: '', html: `<span class="lfac">${ic('factory')}</span>`, iconSize: [28, 28], iconAnchor: [14, 14] }) }).addTo(LMAP).bindPopup('<b>Factory</b><br>Bahadurgarh');
  const bounds = [FACTORY]; LMK = {};
  ids.forEach(id => {
    const pts = todayPts(id), p = lastPt(id), c = ST(id).c; if (!p) return;
    if (pts.length > 1) L.polyline(pts.map(x => [x.la, x.lo]), { color: c, weight: 3.5, opacity: .75, dashArray: '6 6' }).addTo(LMAP);
    pts.filter(x => x.v).forEach(x => L.circleMarker([x.la, x.lo], { radius: 5, color: '#fff', weight: 2, fillColor: c, fillOpacity: 1 }).addTo(LMAP).bindPopup(`<b>${esc(V(x.v).name)}</b><br>${ST(id).name} · visit ${tm(x.t)}`));
    LMK[id] = L.marker([p.la, p.lo], { icon: L.divIcon({ className: '', html: `<span class="lpin ${isLive(id) ? 'live' : ''}" style="--c:${c}"><b>${ST(id).ini}</b></span>`, iconSize: [36, 36], iconAnchor: [18, 18] }), zIndexOffset: 500 }).addTo(LMAP)
      .bindPopup(`<b>${ST(id).name}</b><br>${isLive(id) ? 'Live · ' : 'Last seen '}${agoTxt(p.t)}<br><a href="https://www.google.com/maps/dir/?api=1&destination=${p.la},${p.lo}" target="_blank">Directions</a>`);
    bounds.push([p.la, p.lo]); pts.forEach(x => bounds.push([x.la, x.lo]));
  });
  if (sel !== 'all' && lastPt(sel)) LMAP.setView([lastPt(sel).la, lastPt(sel).lo], 13); else if (bounds.length > 1) LMAP.fitBounds(bounds, { padding: [30, 30], maxZoom: 13 });
  setTimeout(() => LMAP && LMAP.invalidateSize(), 250);
}
/* this phone's GPS: Capacitor Geolocation in the app, the browser's in the mockup */
const geoApi = () => window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.Geolocation;
function addPt(id, la, lo, v) {
  const l = locOf(id), p = l.pts[l.pts.length - 1], now = Date.now();
  if (!v && p && now - p.t < 60e3 && Math.abs(p.la - la) + Math.abs(p.lo - lo) < 0.0005) return;   /* skip tiny moves under a minute (~50 m) */
  l.pts.push({ la: +la.toFixed(5), lo: +lo.toFixed(5), t: now, ...(v ? { v } : {}) }); if (l.pts.length > 600) l.pts.splice(0, l.pts.length - 600);
  if (window.LIVE_SYNC) window.LIVE_SYNC(id, l.pts[l.pts.length - 1]);
  if (window.ehnSave) window.ehnSave();
  if (LMK[id] && LMAP) { LMK[id].setLatLng([la, lo]); } else if (curPath === '/s/track') drawMap();
  const st = $('#mylive'); if (st) st.textContent = `Live · ${la.toFixed(4)}, ${lo.toFixed(4)} · ${tm(now)}`;
}
const geoErr = e => { stopLive(); hud(e && e.code === 1 ? 'Location permission is off<br><small style="font-weight:400;color:var(--l2)">Allow location for Mangla in phone Settings</small>' : 'Could not get location', 'alert'); };
async function startLive() {
  const g = geoApi();
  try {
    if (g) { const perm = await g.requestPermissions().catch(() => null); if (perm && perm.location === 'denied') return geoErr({ code: 1 });
      GEO = { cap: await g.watchPosition({ enableHighAccuracy: true, timeout: 20000, maximumAge: 15000 }, (pos, err) => { if (err) return geoErr(err); if (pos) addPt(ME, pos.coords.latitude, pos.coords.longitude); }) }; }
    else if (navigator.geolocation) GEO = { web: navigator.geolocation.watchPosition(pos => addPt(ME, pos.coords.latitude, pos.coords.longitude), geoErr, { enableHighAccuracy: true, maximumAge: 15000, timeout: 20000 }) };
    else return hud('This phone has no GPS', 'alert');
  } catch (e) { return geoErr(e); }
  locOf(ME).live = true; localStorage.setItem('mangla1.live', '1'); refresh(); hud('Sharing live location', 'gps');
}
function stopLive() {
  const g = geoApi(); if (GEO) { if (GEO.cap != null && g) g.clearWatch({ id: GEO.cap }); if (GEO.web != null) navigator.geolocation.clearWatch(GEO.web); }
  GEO = null; locOf(ME).live = false; localStorage.removeItem('mangla1.live'); if (window.ehnSave) window.ehnSave();
}
/* one fix now (visit check-in) */
const geoOnce = () => new Promise(res => { const g = geoApi(); if (g) g.getCurrentPosition({ enableHighAccuracy: true, timeout: 15000 }).then(p => res(p.coords), () => res(null)); else if (navigator.geolocation) navigator.geolocation.getCurrentPosition(p => res(p.coords), () => res(null), { enableHighAccuracy: true, timeout: 15000 }); else res(null); });
Object.assign(ACT, {
  liveOn: () => startLive(),
  liveOff: () => { stopLive(); refresh(); hud('Stopped sharing', 'gps'); },
  mapAll: () => { S.trk = 'all'; refresh(); },
});
if (localStorage.getItem('mangla1.live') && (!window.NATIVE || localStorage.getItem('mangla1.in'))) setTimeout(startLive, 1500);   /* keep sharing after the app restarts */
route(/^\/s\/track$/, () => {
  const sel = S.trk || 'all', team = SALES_TEAM(), live = team.filter(isLive).length;
  setTimeout(drawMap, 30);
  const card = id => { const p = lastPt(id), pts = todayPts(id), vis = pts.filter(x => x.v); return group([row({ lead: `<span class="avatar sm ${isLive(id) ? 'livering' : ''}" style="background:${ST(id).c}">${ST(id).ini}</span>`, ind: 54, t: ST(id).name, s: p ? `${isLive(id) ? '<span style="color:var(--g);font-weight:600">● Live</span> · ' : 'Last seen '}${agoTxt(p.t)} · ${vis.length} visit${vis.length === 1 ? '' : 's'} · ~${kmOf(pts)} km today` : 'No location yet — share live location on his phone', act: 'set', data: `data-k="trk" data-v="${id}"` }),
    ...(sel === id ? vis.map(x => row({ lead: `<span class="mdot" style="background:${ST(id).c}"></span>`, ind: 38, t: V(x.v).name, s: `Visit at ${tm(x.t)}`, go: '/s/party/' + x.v })) : [])]); };
  return {
    title: 'Live Map', back: ['Sales', '/s'], tab: 'home',
    note: ['Salesman live map', 'A real map. Each salesman turns on "Share live location" on his phone once in the morning; his dot moves while the app is open and every visit check-in drops a pin, joined as today’s route. Green ring = live (updated in the last 15 minutes). Tap a salesman to follow only him, tap a dot for directions. The CEO sees all phones once the server is connected.'],
    body: `${chips('trk', [['all', `All · ${live} live`], ...team.map(id => [id, ST(id).name])])}
    <div class="lmapw"><div id="lmap"></div>${sel !== 'all' ? `<button class="lmback" data-act="mapAll">${ic('users')}All</button>` : ''}</div>
    ${(sel === 'all' ? team : [sel]).map(card).join('')}
    ${group([GEO ? row({ icon: 'gps', cls: 'c-green', t: 'Sharing my live location', s: `<span id="mylive">${lastPt(ME) && locOf(ME).live ? `Live · ${agoTxt(lastPt(ME).t)}` : 'Waiting for GPS…'}</span>`, v: `<button class="minib" data-act="liveOff">Stop</button>` }) : row({ icon: 'gps', cls: 'c-blue', t: 'Share live location', s: 'For salesmen: turn on in the morning, your dot moves on the map', v: `<button class="minib" data-act="liveOn">Start</button>` })], 'This phone')}`,
  };
});
const BEAT_DAYS = beatDays();
route(/^\/s\/beat$/, () => ({
  title: 'Beat Plan', back: ['Sales', '/s'], tab: 'home', right: exportBtn('beat'),
  note: ['Beat plan', 'Which party each salesman visits on which day, from the next-visit dates. Red parties are slow payers — collect on the visit.'],
  body: BEAT_DAYS.map(d => { const l = PARTIES.filter(v => v.next === d); return l.length ? group(l.map(v => row({ lead: tl(venSig(v)), ind: 44, t: v.name, s: `${v.area} · ${ST(v.sm).name}`, v: v.bal ? inrS(v.bal) : '', go: '/s/party/' + v.id })), d === TODAY ? 'Today' : d) : ''; }).join(''),
}));
route(/^\/s\/dpr$/, () => {
  S.dprD = S.dprD || TODAY; const d = DPR[S.dprD] || {};
  return {
    title: 'Daily Sales Report', back: ['Sales', '/s'], tab: 'home', right: exportBtn('dpr'),
    note: ['Daily sales report (DPR)', 'Per salesman: shops visited, productive calls (orders) and order value, for any day.'],
    body: `${group(['amit', 'vivek', 'rahul'].map(id => { const t = TARGET[id], p = Math.min(100, Math.round(t[1] / t[0] * 100)); return row({ lead: `<span class="avatar sm" style="background:${ST(id).c}">${ST(id).ini}</span>`, ind: 54, t: ST(id).name, s: `<span class="tbar"><i style="width:${p}%;background:var(--${p >= 80 ? 'g' : p >= 50 ? 'o' : 'r'})"></i></span>${inrS(t[1])} / ${inrS(t[0])} · incentive ${inr(Math.round(t[1] * 0.01))}`, v: `<b>${p}%</b>` }); }), 'December target', 'Incentive = 1% of order value (sample).')}${chips('dprD', Object.keys(DPR).map(k => [k, k === TODAY ? 'Today' : k]))}${group(['amit', 'vivek', 'rahul'].map(id => { const b = d[id] || [0, 0, 0]; return row({ lead: `<span class="avatar sm" style="background:${ST(id).c}">${ST(id).ini}</span>`, ind: 54, t: ST(id).name, s: `${b[0]} visits · ${b[1]} orders`, v: inrS(b[2]) }); }))}`,
  };
});
route(/^\/s\/challan$/, () => ({
  title: 'Dispatch Challans', back: ['Sales', '/s'], tab: 'home', right: nb('plus', 'data-go="/s/challan/new"'),
  note: ['Challans', 'Sales dispatch challans (goods to a party, with transport and LR number) and job-work challans (cut pieces sent to a karigar). Every challan notifies N Mishra.'],
  body: `${group(CHALLANS.filter(c => c.type === 'sales').map(c => row({ ...(isCEO() ? { sw: 'chDel', swid: c.id, hold: 'chMenu', hid: c.id } : {}), icon: 'truck', cls: 'c-orange', t: V(c.v).name, s: `${c.id} · ${c.date} · ${c.trans} · ${c.lr}`, go: '/doc/challan/' + c.id })), 'Sales dispatch')}
  ${group(CHALLANS.filter(c => c.type === 'job').map(c => row({ icon: 'needle', cls: 'c-purple', t: KG(c.k).name, s: `${c.id} · ${c.date} · ${c.lot}`, go: '/doc/challan/' + c.id })), 'Job work (to karigar)')}`,
}));
route(/^\/s\/challan\/new$/, () => {
  if (FRESH) { S.chOrder = Q.get('order') || (ORDERS.find(o => o.status === 'Packed') || {}).id; }
  const ready = ORDERS.filter(o => ['Packed', 'Pending'].includes(o.status)), o = ORDERS.find(x => x.id === S.chOrder);
  return {
    title: 'Dispatch Challan', back: ['Cancel', '/s/challan'], noTabs: true, large: false,
    note: ['New dispatch challan', 'Made from a packed order: items come from the order, add vehicle, transport and LR number. Saving takes the pieces out of finished goods and marks the order dispatched.'],
    body: `<h1 class="large">Dispatch challan</h1><div class="sec-h">Order</div>${group(ready.map(x => row({ lead: `<span class="radio ${x.id === S.chOrder ? 'on' : ''}"></span>`, ind: 44, t: V(x.v).name, s: `${x.id} · ${num(orderPcs(x.items))} pcs · ${x.status}`, act: 'set', data: `data-k="chOrder" data-v="${x.id}"` })))}
    ${o ? group(o.items.map(it => { const have = SK(it[0]).qty; return row({ lead: tl(have >= it[1] ? 'g' : have > 0 ? 'y' : 'r'), ind: 44, t: skuName(it[0]), s: have >= it[1] ? `${num(have)} in stock` : `<span style="color:var(--r)">only ${num(have)} in stock — short ${num(it[1] - have)}</span>`, v: `${it[1]} pcs` }); }), 'Items') : ''}
    ${group([`<div class="row"><span class="lbl">Vehicle</span><input data-k="chVeh" data-quiet="1" placeholder="HR 63 C 4521"></div>`, `<div class="row"><span class="lbl">Transport</span><input data-k="chTr" data-quiet="1" placeholder="Shree Balaji Roadways"></div>`, `<div class="row"><span class="lbl">LR no.</span><input data-k="chLr" data-quiet="1" placeholder="LR 22790"></div>`, ...FIELDS['Dispatch challan'].map(([f]) => `<div class="row"><span class="lbl">${f}</span><input placeholder="Optional"></div>`)], 'Transport')}
    <div class="btns"><button class="btn p" data-act="saveChallan">${ic('truck')}Save challan</button></div>`,
  };
});


/* ---------- leads (LMS) ---------- */
const LS = k => LSTAGES.find(x => x[0] === k) || LSTAGES[0];
const leadDue = l => l.next && isDate(l.next) && dkDate(l.next) <= TD() && !['won', 'lost'].includes(l.stage);
const leadLate = l => l.next && isDate(l.next) && dkDate(l.next) < TD(-0.5) && !['won', 'lost'].includes(l.stage);
const leadRow = l => row({ icon: 'spark', cls: l.stage === 'won' ? 'c-green' : l.stage === 'lost' ? 'c-gray' : leadLate(l) ? 'c-red' : 'c-teal', t: l.name, s: `${l.city} · ${l.src} · ${ST(l.sm).name}${l.next && !['won', 'lost'].includes(l.stage) ? ` · follow-up ${l.next === TODAY ? 'today' : l.next}` : ''}`, v: `${pill(l.stage === 'won' ? 'g' : l.stage === 'lost' ? 'r' : l.stage === 'nego' ? 'o' : 'b', LS(l.stage)[1])}<br><small>${l.val ? inrS(l.val) : l.kind === 'sample' ? 'Sample' : l.kind === 'order' ? 'Order' : '—'}</small>`, go: '/s/lead/' + l.id });
route(/^\/s\/leads$/, () => {
  S.ldSt = S.ldSt || 'open';
  const open = LEADS.filter(l => !['won', 'lost'].includes(l.stage)), due = open.filter(leadDue);
  const l = LEADS.filter(x => S.ldSt === 'open' ? !['won', 'lost'].includes(x.stage) : x.stage === S.ldSt);
  const funnel = LSTAGES.slice(0, 5).map(([k, n]) => { const c = LEADS.filter(x => x.stage === k).length; return `<div data-act="set" data-k="ldSt" data-v="${k}" class="${S.ldSt === k ? 'on' : ''}"><b>${c}</b><span>${n}</span></div>`; }).join('');
  return {
    title: 'Leads', back: ['Sales', '/s'], tab: 'home', right: nb('plus', 'data-go="/s/lead/new"'),
    note: ['Leads (LMS)', 'Every new enquiry — IndiaMART, Facebook / Instagram ads, WhatsApp, calls, references, trade fairs — is a lead with a salesman and a follow-up date. It moves New → Contacted → Catalogue sent → Sample sent → Rate talk → Won / Lost. Follow-ups due today are on top (red = missed). "Won" turns the lead into a party and opens an order.'],
    body: `<div class="funnel">${funnel}</div>
    <div class="kv three"><div><b>${open.length}</b><span>Open leads</span></div><div><b>${inrS(open.reduce((a, x) => a + x.val, 0))}</b><span>Possible business</span></div><div><b style="color:var(--g)">${Math.round(LEADS.filter(x => x.stage === 'won').length / LEADS.filter(x => ['won', 'lost'].includes(x.stage)).length * 100)}%</b><span>Won</span></div></div>
    ${due.length ? group(due.map(leadRow), 'Follow up today') : ''}
    ${chips('ldSt', [['open', 'All open'], ...LSTAGES.map(([k, n]) => [k, n])])}
    ${l.length ? group(l.map(leadRow)) : `<div class="empty">No leads</div>`}
    <div class="btns"><button class="btn w" data-go="/s/leads/src">${ic('chart')}Where leads come from</button></div>`,
  };
});
route(/^\/s\/leads\/src$/, () => ({
  title: 'Lead sources', back: ['Leads', '/s/leads'], tab: 'home',
  note: ['Lead sources', 'Which source brings leads and how many become parties — shows where to spend on ads.'],
  body: group(LSRC.map(src => { const l = LEADS.filter(x => x.src === src), w = l.filter(x => x.stage === 'won').length; return row({ icon: 'spark', cls: 'c-teal', t: src, s: `${l.length} leads · ${w} won`, v: inrS(l.reduce((a, x) => a + x.val, 0)) }); })),
}));
route(/^\/s\/lead\/new$/, () => {
  if (FRESH) { S.nlSrc = 'IndiaMART'; S.nlType = 'dist'; S.who = 'amit'; S.nlNext = 'Tomorrow'; }
  return {
    title: 'New lead', back: ['Cancel', '/s/leads'], noTabs: true, large: false,
    note: ['New lead', 'Name, mobile, city, where the lead came from, what kind of buyer, what he needs, which salesman follows it up and when. The salesman gets a notification and a reminder on the follow-up day.'],
    body: `<h1 class="large">New lead</h1>${group([`<div class="row"><span class="lbl">Firm name</span><input id="nl-n" placeholder="e.g. Patna Rainwear Agency"></div>`, `<div class="row"><span class="lbl">Contact</span><input placeholder="Person’s name"></div>`, `<div class="row"><span class="lbl">Mobile</span><input inputmode="tel" placeholder="+91"></div>`, `<div class="row"><span class="lbl">City</span><input id="nl-c" placeholder="City, state"></div>`])}
    <div class="sec-h">Source</div>${chips('nlSrc', LSRC.map(x => [x, x]))}
    <div class="sec-h">Buyer type</div>${chips('nlType', VT.map(t => [t.id, t.name]))}
    ${group([`<div class="row col"><textarea id="nl-need" placeholder="What does he need? e.g. 2,000 gents suits for Bihar"></textarea></div>`])}
    <div class="sec-h">Follow-up by</div><div class="people">${['amit', 'vivek', 'rahul', 'nm'].map(id => personBtn(ST(id), S.who)).join('')}</div>
    <div class="sec-h">Next follow-up</div>${chips('nlNext', [['Today', 'Today'], ['Tomorrow', 'Tomorrow'], [today(2), `${dayName(today(2))} ${today(2)}`], [today(5), `${dayName(today(5))} ${today(5)}`]])}
    <div class="btns"><button class="btn p" data-act="saveLead">Save lead</button></div>`,
  };
});
route(/^\/s\/lead\/([\w-]+)$/, id => {
  const l = LEADS.find(x => x.id === id) || LEADS[0], si = LSTAGES.findIndex(x => x[0] === l.stage), shut = ['won', 'lost'].includes(l.stage);
  return {
    title: l.id, back: ['Leads', '/s/leads'], tab: 'home', large: false,
    note: ['Lead', 'Contact, need, value and the full history. Tap a stage to move the lead; every step is logged with the date. Call or send the catalogue on WhatsApp in one tap, set the next follow-up, or close it as Won (becomes a party) or Lost (with the reason).'],
    body: `<div class="hero" style="padding-top:12px"><span class="ico md ${l.stage === 'won' ? 'c-green' : l.stage === 'lost' ? 'c-gray' : 'c-teal'}">${ic('spark')}</span><div><h2>${l.name}</h2><p>${l.who2} · ${l.city}, ${l.state}</p></div></div>
    <div class="kv three"><div><b>${inrS(l.val)}</b><span>Possible</span></div><div><b style="font-size:16px">${l.src}</b><span>Source</span></div><div><b style="font-size:16px;color:var(--${leadLate(l) ? 'r' : 'label'})">${shut ? '—' : l.next === TODAY ? 'Today' : l.next}</b><span>Follow-up</span></div></div>
    <div class="actions"><div data-act="call">${ic('phone')}<span>Call</span></div><div data-act="waCat">${ic('msg')}<span>Catalogue</span></div><div data-act="leadNote" data-id="${l.id}">${ic('edit')}<span>Note</span></div><div data-act="leadNext" data-id="${l.id}">${ic('cal')}<span>Follow-up</span></div></div>
    <div class="sec-h">Stage</div><div class="lstages">${LSTAGES.slice(0, 5).map(([k, n], i) => `<div class="${i < si && !shut || l.stage === 'won' ? 'done' : ''} ${k === l.stage ? 'now' : ''}" ${shut ? '' : `data-act="leadStage" data-id="${l.id}" data-s="${k}"`}><i></i><span>${n}</span></div>`).join('')}</div>
    ${group([row({ t: 'Needs', s: l.need }), row({ t: 'Buyer type', v: VTt(l.type).name }), row({ t: 'Mobile', v: l.phone }), row({ t: 'Salesman', v: ST(l.sm).name }), ...(l.lost ? [row({ t: 'Lost because', v: l.lost })] : [])])}
    ${shut ? (l.stage === 'won' ? `<div class="btns"><button class="btn s" data-go="/s/party/${l.party || 'v12'}">${ic('store')}Open party</button></div>` : '') : `<div class="btns"><button class="btn p" data-act="leadWon" data-id="${l.id}">${ic('check')}Won — make party & order</button><button class="btn w red" data-act="leadLost" data-id="${l.id}">Lost</button></div>`}
    ${group(l.log.slice().reverse().map(([d, t]) => row({ lead: '<span class="mdot" style="background:var(--tint)"></span>', ind: 38, t, s: d })), 'History')}`,
  };
});
const remindMsg = v => `Namaste ${v.owner || ''} ji, Mangla Industries se. Aapka ${inr(v.bal)} payment ${v.avg} din se pending hai. Bills ki PDF saath mein hai. Kripya jaldi payment kar dein. Dhanyavaad 🙏`;
Object.assign(ACT, {
  lang: a => setLang(a.dataset.l),
  remind: a => { const v = V(a.dataset.v); sheet(`<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>Payment reminder</b><span></span></div><div class="sec-h">WhatsApp to ${v.name}</div><div class="card notr" style="font-size:15px;line-height:1.45">${remindMsg(v)}<div style="margin-top:8px;color:var(--l2);font-size:13px">📎 Pending bills · PDF</div></div><div class="btns"><button class="btn p" data-act="remindOk" data-v="${v.id}">${ic('msg')}Send on WhatsApp</button></div>`); },
  remindOk: a => { const v = V(a.dataset.v); v.rem = TODAY; closeOv(); refresh(); hud('Reminder sent'); },
  remindAll: () => { const l = PARTIES.filter(v => v.bal > 0 && venSig(v) === 'r' && v.rem !== TODAY); sheet(`<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>Send reminders</b><span></span></div><div class="sec-h">Message (name and amount change per party)</div><div class="card notr" style="font-size:15px;line-height:1.45">${remindMsg(l[0])}</div>${group(l.map(v => row({ t: v.name, s: v.avg + ' days', v: inrS(v.bal) })), l.length + ' parties')}<div class="btns"><button class="btn p" data-act="remindAllOk">${ic('msg')}Send to ${l.length} parties</button></div>`); },
  remindAllOk: () => { const l = PARTIES.filter(v => v.bal > 0 && venSig(v) === 'r' && v.rem !== TODAY); l.forEach(v => v.rem = TODAY); closeOv(); refresh(); hud(`Sent to ${l.length} parties`); },
  rateList: () => actionSheet('Send which rate list?', VT.map(t => [t.name + ' rates', () => nav('/doc/rates/' + t.id)])),
  /* CEO: change or delete a bill, receipt or challan — balances and stock follow */
  billMenu: a => { const b = BILLS.find(x => x.id === a.dataset.hid); if (!b) return; actionSheet(b.id, [[b.status === 'Paid' ? 'Mark due' : 'Mark paid', () => { b.status = b.status === 'Paid' ? 'Due' : 'Paid'; refresh(); hud(b.status); }, '', 'check'], ['Delete bill', () => ACT.billDel({ dataset: { id: b.id } }), 'red', 'trash']]); },
  billDel: a => { const b = BILLS.find(x => x.id === a.dataset.id); if (!b) return; delSheet(`Delete ${b.id}? ${inr(billCalc(b).total)} comes off ${V(b.v).name}’s udhari.`, () => { const v = V(b.v); if (b.status !== 'Paid') v.bal = Math.max(0, v.bal - billCalc(b).total); BILLS.splice(BILLS.indexOf(b), 1); if (/^\/doc\//.test(curPath)) navR('/a/bills'); else refresh(); hud('Bill deleted', 'trash'); }); },
  payMenu: a => { const p = PAYMENTS.find(x => x.id === a.dataset.hid); if (!p) return; actionSheet(p.id, [['Change amount', () => { sheet(`<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>Change amount</b><a data-act="payAmtOk" data-id="${p.id}" style="background:var(--tint);color:#fff">${ic('check')}</a></div><div class="sec-h">${V(p.v).name} · ${p.id}</div>${group([`<div class="row"><span class="lbl">Amount</span><span style="color:var(--l2)">₹</span><input id="pa-a" inputmode="decimal" value="${p.amt}"></div>`])}`); setTimeout(() => $('#pa-a') && $('#pa-a').select(), 420); }, '', 'edit'], ['Delete receipt', () => ACT.payDel({ dataset: { id: p.id } }), 'red', 'trash']]); },
  payAmtOk: a => { const p = PAYMENTS.find(x => x.id === a.dataset.id), n = parseFloat($('#pa-a').value) || 0; closeOv(); if (!p || !n || n === p.amt) return; V(p.v).bal = Math.max(0, V(p.v).bal + p.amt - n); p.amt = n; refresh(); hud('Amount changed'); },
  payDel: a => { const p = PAYMENTS.find(x => x.id === a.dataset.id); if (!p) return; delSheet(`Delete ${p.id}? ${inr(p.amt)} goes back on ${V(p.v).name}’s udhari.`, () => { V(p.v).bal += p.amt; PAYMENTS.splice(PAYMENTS.indexOf(p), 1); if (/^\/doc\//.test(curPath)) navR('/a/pay'); else refresh(); hud('Receipt deleted', 'trash'); }); },
  chMenu: a => { const c = CHALLANS.find(x => x.id === a.dataset.hid); if (!c) return; actionSheet(c.id, [['Delete challan', () => ACT.chDel({ dataset: { id: c.id } }), 'red', 'trash']]); },
  chDel: a => { const c = CHALLANS.find(x => x.id === a.dataset.id); if (!c) return; delSheet(`Delete ${c.id}?${c.type === 'sales' ? ' The pieces go back into finished goods and the order goes back to Packed.' : ''}`, () => {
    if (c.type === 'sales') { c.items.forEach(([sid, q]) => { SK(sid).qty += q; }); const o = ORDERS.find(x => x.id === c.order); if (o && o.status === 'Dispatched') o.status = 'Packed'; }
    CHALLANS.splice(CHALLANS.indexOf(c), 1); if (/^\/doc\//.test(curPath)) navR('/s/challan'); else refresh(); hud('Challan deleted', 'trash'); }); },
  newParty: () => { S.npT = S.npT || 'retail'; sheet(`<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>New party</b><a data-act="newPartyOk" style="background:var(--tint);color:#fff">${ic('check')}</a></div>${group([`<div class="row"><span class="lbl">Name</span><input id="np-n" placeholder="Shop / firm name"></div>`, `<div class="row"><span class="lbl">Owner</span><input id="np-o" placeholder="Optional"></div>`, `<div class="row"><span class="lbl">Area</span><input id="np-a" placeholder="e.g. Sadar Bazar, Delhi"></div>`, `<div class="row"><span class="lbl">Mobile</span><input id="np-p" inputmode="tel" placeholder="10-digit number"></div>`])}<div class="sec-h">Type</div><div class="chips">${VT.map(t => `<button class="chip ${t.id === S.npT ? 'on' : ''}" onclick="S.npT='${t.id}';[...this.parentNode.children].forEach(b=>b.classList.toggle('on',b===this))">${t.name}</button>`).join('')}</div><div style="height:16px"></div>`); setTimeout(() => $('#np-n') && $('#np-n').focus(), 420); },
  newPartyOk: () => { const n = $('#np-n').value.trim(); if (!n) return hud('Write the party name', 'alert'); const area = $('#np-a').value.trim() || '—', id = 'v' + (Math.max(0, ...PARTIES.map(v => +String(v.id).slice(1) || 0)) + 1);
    PARTIES.push({ id, name: n, type: S.npT || 'retail', area, state: (area.split(',').pop() || '').trim(), bal: 0, avg: 0, last: TODAY, next: today(7), season: 0, owner: $('#np-o').value.trim() || '—', sm: 'amit', phone: $('#np-p').value.trim() || '—' }); if (typeof NAMES_RE !== 'undefined') NAMES_RE = null;
    closeOv(); nav('/s/order/' + id); setTimeout(() => hud('Party added'), 450); },
  saveLead: () => { const n = $('#nl-n').value.trim() || 'New lead', c = $('#nl-c').value.trim() || 'Delhi', next = S.nlNext === 'Today' ? TODAY : S.nlNext === 'Tomorrow' ? today(1) : S.nlNext; const id = 'L-' + (119 + LEADS.length - 8); NAMES_RE = null; LEADS.unshift({ id, name: n, who2: '—', city: c, state: '', phone: '+91', src: S.nlSrc, type: S.nlType, need: $('#nl-need').value.trim() || '—', val: 100000, stage: 'new', sm: S.who || 'amit', next, log: [[TODAY, 'Lead added · ' + S.nlSrc]] }); navR('/s/lead/' + id); setTimeout(() => banner(`${ST(S.who || 'amit').name} will follow up`, `${n} · ${next === TODAY ? 'today' : next}`), 550); },
  leadStage: a => { const l = LEADS.find(x => x.id === a.dataset.id); if (l.stage === a.dataset.s) return; l.stage = a.dataset.s; l.log.push([TODAY, 'Moved to ' + LS(l.stage)[1]]); refresh(); hud(LS(l.stage)[1]); },
  leadNote: a => { const l = LEADS.find(x => x.id === a.dataset.id); sheet(`<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>Add note</b><span></span></div>${group([`<div class="row col"><textarea id="ln-t" placeholder="e.g. Called — will visit factory on Saturday"></textarea></div>`])}<div class="btns"><button class="btn p" data-act="leadNoteOk" data-id="${l.id}">Save</button></div>`); setTimeout(() => $('#ln-t') && $('#ln-t').focus(), 420); },
  leadNoteOk: a => { const l = LEADS.find(x => x.id === a.dataset.id), t = $('#ln-t').value.trim(); closeOv(); if (t) { l.log.push([TODAY, t]); refresh(); hud('Note saved'); } },
  leadNext: a => { const l = LEADS.find(x => x.id === a.dataset.id); pickDate(l.next, d => { l.next = d; l.log.push([TODAY, 'Follow-up set for ' + d]); refresh(); hud('Reminder set', 'bell'); }, 'Next follow-up'); },
  leadWon: a => { const l = LEADS.find(x => x.id === a.dataset.id), vid = 'v' + (PARTIES.length + 1); l.stage = 'won'; l.party = vid; l.log.push([TODAY, 'Won — made a party']); PARTIES.push({ id: vid, name: l.name, type: l.type, area: l.city, state: l.state, bal: 0, avg: 0, last: TODAY, next: '23 Dec', season: 0, owner: l.who2, sm: l.sm, phone: l.phone }); navR('/s/order/' + vid); setTimeout(() => banner('Lead won 🎉', `${l.name} is now a ${VTt(l.type).name.toLowerCase()} party · take the first order`), 600); },
  leadLost: a => { const l = LEADS.find(x => x.id === a.dataset.id); actionSheet('Why was it lost?', ['Rate too high', 'Bought from another company', 'No reply', 'Wrong lead'].map(r => [r, () => { l.stage = 'lost'; l.lost = r; l.log.push([TODAY, 'Lost — ' + r]); refresh(); hud('Marked lost', 'x'); }])); },
});

/* ---------- accounting ---------- */
const billCalc = b => { const v = V(b.v), gross = orderTotal(b.items, v.type), disc = gross * (b.disc || 0) / 100, cd = (gross - disc) * (b.cd || 0) / 100, taxable = gross - disc - cd, gst = taxable * 0.05; return { gross, disc, cd, taxable, gst, total: Math.round(taxable + gst) }; };
route(/^\/a$/, () => ({
  title: 'Accounting', back: ['Home', '/'], tab: 'home',
  note: ['Accounting', 'GST bills, payment receipts, udhari (money to collect), karigar wages, staff attendance and salary, reports with PDF / Excel export, and one directory of every document.'],
  body: `<div class="grid">${appI('/a/bills', 'receipt', 'c-orange', 'Bills')}${appI('/a/pay', 'wallet', 'c-green', 'Receipts')}${appI('/a/udhari', 'book', 'c-yellow', 'Udhari')}${appI('/a/wages', 'needle', 'c-purple', 'Karigar Wages')}${appI('/att', 'checksq', 'c-teal', 'Attendance', attCount(dkey(TD())).N || 0)}${appI('/att/pay', 'users', 'c-indigo', 'Staff Salary')}${appI('/a/reports', 'chart', 'c-blue', 'Reports')}${appI('/docs', 'file', 'c-gray', 'Documents')}</div>
  <div class="kv three"><div><b>${inrS(udhari())}</b><span>To collect</span></div><div><b>${inrS(PAYMENTS.reduce((a, p) => a + p.amt, 0))}</b><span>Received · ${MON[TD().getMonth()]}</span></div><div><b>${inrS(KARIGARS.reduce((a, k) => a + kUnpaid(k.id), 0))}</b><span>Wages due</span></div></div>
  ${group(BILLS.slice(0, 3).map(billRow), 'Latest bills')}`,
}));
const billRow = b => row({ ...(isCEO() ? { sw: 'billDel', swid: b.id, hold: 'billMenu', hid: b.id } : {}), icon: 'receipt', cls: b.status === 'Paid' ? 'c-green' : 'c-orange', t: V(b.v).name, s: `${b.id} · ${b.date}`, v: `${inr(billCalc(b).total)}<br>${pill(b.status === 'Paid' ? 'g' : 'o', b.status)}`, go: '/doc/bill/' + encodeURIComponent(b.id) });
route(/^\/a\/bills$/, () => ({
  title: 'Bills', back: ['Accounting', '/a'], tab: 'home', right: nb('plus', 'data-go="/a/bills/new"'),
  note: ['Bills', 'Tax invoices of Mangla Industries with GST, discount % and cash discount %. Made from an order in one tap. Mishra ji can press and hold a bill to mark it paid or delete it (swipe left also deletes); the party’s udhari follows.'],
  body: `${seg('billTab', [['all', 'All'], ['Due', 'Due'], ['Paid', 'Paid']])}${group(BILLS.filter(b => S.billTab === 'all' || b.status === S.billTab).map(billRow))}`,
}));
route(/^\/a\/bills\/new$/, () => {
  if (FRESH) { S.blOrder = Q.get('order') || ORDERS[1].id; S.blDisc = 0; S.blCd = 0; }
  const o = ORDERS.find(x => x.id === S.blOrder), b = o && billCalc({ v: o.v, items: o.items, disc: +S.blDisc, cd: +S.blCd });
  return {
    title: 'New bill', back: ['Cancel', '/a/bills'], noTabs: true, large: false,
    note: ['New bill', 'Pick the order; lines and rates come from it. Add trade discount % and cash discount %; GST is added (sample 5% — set per style). Saving adds the amount to the party’s udhari and opens the A4 invoice.'],
    body: `<h1 class="large">Tax invoice</h1>${group([row({ t: 'Firm', v: 'Mangla Industries' }), `<div class="row"><span class="lbl">Order</span><select onchange="S.blOrder=this.value;refresh()">${ORDERS.map(x => `<option value="${x.id}" ${x.id === S.blOrder ? 'selected' : ''}>${x.id} · ${V(x.v).name}</option>`).join('')}</select></div>`])}
    ${o ? group(o.items.map(it => row({ t: skuName(it[0]), s: `${it[1]} pcs × ${inr(lineRate(it, V(o.v).type))}`, v: inr(lineRate(it, V(o.v).type) * it[1]) })), 'Items') : ''}
    ${group([`<div class="row"><span class="lbl">Discount</span><input type="number" data-k="blDisc" value="${S.blDisc}"><span style="color:var(--l2)">%</span></div>`, `<div class="row"><span class="lbl">Cash disc.</span><input type="number" data-k="blCd" value="${S.blCd}"><span style="color:var(--l2)">%</span></div>`, row({ t: 'Taxable', v: inr(b.taxable) }), row({ t: 'GST 5%', v: inr(b.gst) }), row({ t: '<b>Total</b>', v: `<b style="color:var(--label)">${inr(b.total)}</b>` })])}
    <div class="btns"><button class="btn p" data-act="saveBill">Save bill</button></div>`,
  };
});
route(/^\/a\/pay$/, () => ({
  title: 'Receipts', back: ['Accounting', '/a'], tab: 'home', right: nb('plus', 'data-go="/a/pay/new"'),
  note: ['Payment receipts', 'Money received from parties by cash, UPI, cheque or bank. Each makes a receipt PDF to share.'],
  body: group(PAYMENTS.map(p => row({ ...(isCEO() ? { sw: 'payDel', swid: p.id, hold: 'payMenu', hid: p.id } : {}), icon: 'wallet', cls: 'c-green', t: V(p.v).name, s: `${p.id} · ${p.date} · ${p.mode}`, v: inr(p.amt), go: '/doc/receipt/' + p.id }))),
}));
route(/^\/a\/pay\/new$/, () => {
  if (FRESH) { S.payV = Q.get('party') || 'v1'; S.payAmt = ''; S.payMode = 'UPI'; S.payRef = ''; }
  const v = V(S.payV);
  return {
    title: 'Receive payment', back: ['Cancel', '/a/pay'], noTabs: true, large: false,
    note: ['Receive payment', 'Party, amount, mode (cash, UPI, cheque, bank) and reference. Saving reduces the party’s udhari and opens the receipt.'],
    body: `<h1 class="large">Payment</h1>${group([`<div class="row"><span class="lbl">Party</span><select onchange="S.payV=this.value;refresh()">${PARTIES.map(x => `<option value="${x.id}" ${x.id === S.payV ? 'selected' : ''}>${x.name}</option>`).join('')}</select></div>`, row({ t: 'Udhari', v: inr(v.bal) }), `<div class="row"><span class="lbl">Amount</span><span style="color:var(--l2)">₹</span><input type="number" data-k="payAmt" data-quiet="1" placeholder="0" value="${S.payAmt}"></div>`])}
    <div class="sec-h">Mode</div>${chips('payMode', [['Cash', 'Cash'], ['UPI', 'UPI'], ['Cheque', 'Cheque'], ['Bank', 'Bank']])}
    ${group([`<div class="row"><span class="lbl">Reference</span><input data-k="payRef" data-quiet="1" placeholder="UTR / cheque no."></div>`])}
    <div class="btns"><button class="btn p" data-act="savePay">Save payment</button></div>`,
  };
});
route(/^\/a\/udhari$/, () => {
  const l = PARTIES.filter(v => v.bal > 0).sort((a, b) => b.avg - a.avg);
  return {
    title: 'Udhari', back: ['Accounting', '/a'], tab: 'home', right: exportBtn('udhari'),
    note: ['Udhari', 'Every party with money due, slowest payers first. "Send reminders" sends a polite WhatsApp message with the pending bills PDF to every party over 45 days — you see the message first. One party: open it and tap Remind.'],
    body: `${l.filter(v => venSig(v) === 'r' && v.rem !== TODAY).length ? `<div class="btns" style="margin-top:0"><button class="btn p" data-act="remindAll">${ic('msg')}Send reminders · ${l.filter(v => venSig(v) === 'r' && v.rem !== TODAY).length} parties over 45 days</button></div>` : `<div class="sec-f" style="margin:0 16px 10px">✓ Reminders sent today</div>`}<div class="kv two"><div><b>${inrS(udhari())}</b><span>Total due</span></div><div><b style="color:var(--r)">${inrS(l.filter(v => venSig(v) === 'r').reduce((a, v) => a + v.bal, 0))}</b><span>Over 45 days</span></div></div>${group(l.map(partyRow))}`,
  };
});
route(/^\/a\/wages$/, () => ({
  title: 'Karigar Wages', back: ['Accounting', '/a'], tab: 'home', right: exportBtn('wages'),
  note: ['Karigar wages', 'Wages due per stitching unit (pieces returned × piece rate) and past payments with slips.'],
  body: `${group(KARIGARS.filter(k => !k.inhouse).map(k => row({ icon: 'needle', cls: 'c-purple', t: k.name, s: `${num(kUnpaidPcs(k.id))} pcs unpaid · last paid ${k.paid || '—'}`, v: inr(kUnpaid(k.id)), go: '/p/karigar/' + k.id })), 'Due')}
  ${group(WAGES.map(w => row({ icon: 'wallet', cls: 'c-green', t: KG(w.k).name, s: `${w.id} · ${w.date} · ${num(w.pcs)} pcs · ${w.mode}`, v: inr(w.amt), go: '/doc/wages/' + w.id })), 'Paid')}`,
}));
route(/^\/a\/reports$/, () => ({
  title: 'Reports', back: ['Accounting', '/a'], tab: 'home',
  note: ['Reports & export', 'Every register as PDF or Excel with the Mangla logo, date and time.'],
  body: group([['sales', 'Sales register', 'chart'], ['gst', 'GST summary', 'receipt'], ['payments', 'Payment register', 'wallet'], ['udhari', 'Udhari list', 'book'], ['fg', 'Finished goods stock', 'box'], ['raw', 'Raw material stock', 'layers'], ['booking', 'Season booking', 'cal'], ['wages', 'Karigar wages', 'needle'], ['salary', 'Staff salary', 'users'], ['party', 'Party list', 'users']].map(([k, t, i]) => row({ icon: i, cls: 'c-blue', t, go: '/doc/report/' + k }))),
}));
const DOCK = {
  bills: ['Bills', 'receipt', 'c-orange', () => BILLS.map(b => ({ t: V(b.v).name, s: `${b.id} · ${b.date}`, v: inr(billCalc(b).total), go: '/doc/bill/' + encodeURIComponent(b.id) }))],
  rcpt: ['Payment Receipts', 'wallet', 'c-green', () => PAYMENTS.map(p => ({ t: V(p.v).name, s: `${p.id} · ${p.date} · ${p.mode}`, v: inr(p.amt), go: '/doc/receipt/' + p.id }))],
  order: ['Orders & Bookings', 'bag', 'c-pink', () => ORDERS.map(o => ({ t: V(o.v).name, s: `${o.id} · ${o.date}`, v: inr(orderTotal(o.items, V(o.v).type)), go: '/doc/order/' + o.id }))],
  dc: ['Dispatch Challans', 'truck', 'c-teal', () => CHALLANS.filter(c => c.type === 'sales').map(c => ({ t: V(c.v).name, s: `${c.id} · ${c.date}`, v: '', go: '/doc/challan/' + c.id }))],
  jw: ['Job-work Challans', 'needle', 'c-purple', () => CHALLANS.filter(c => c.type === 'job').map(c => ({ t: KG(c.k).name, s: `${c.id} · ${c.date} · ${c.lot}`, v: '', go: '/doc/challan/' + c.id }))],
  lot: ['Lot Cards', 'scissors', 'c-red', () => LOTS.map(l => ({ t: `${stName(l.st)} · ${l.col}`, s: `${l.id} · ${l.cut}`, v: `${lotQty(l)} pcs`, go: '/doc/lot/' + l.id }))],
  po: ['Purchase Orders', 'file', 'c-brown', () => POS.map(p => ({ t: p.sup.split(',')[0], s: `${p.id} · ${p.date} · ${p.status}`, v: '', go: '/doc/po/' + p.id }))],
  sl: ['Salary Slips', 'users', 'c-teal', () => SALPAY.map(x => ({ t: PP(x.p).name, s: `${x.id} · ${x.d} · ${mName(x.m)}`, v: inr(x.amt), go: '/doc/slip/' + x.id }))],
  wg: ['Wage Slips', 'wallet', 'c-indigo', () => WAGES.map(w => ({ t: KG(w.k).name, s: `${w.id} · ${w.date}`, v: inr(w.amt), go: '/doc/wages/' + w.id }))],
};
const docRow = (x, k) => row({ icon: DOCK[k][1], cls: DOCK[k][2], t: x.t, s: x.s, v: x.v, go: x.go });
route(/^\/docs$/, () => {
  const q = (S.dq || '').toLowerCase().trim(), hits = q ? Object.keys(DOCK).flatMap(k => DOCK[k][3]().filter(x => (x.t + ' ' + x.s).toLowerCase().includes(q)).map(x => docRow(x, k))) : [];
  return {
    title: 'Documents', back: ['Back', '/a'], tab: 'home',
    note: ['Documents', 'One directory of everything made in the app — bills, receipts, orders, dispatch and job-work challans, lot cards, POs and wage slips — saved on the server, so nothing is lost when a phone is lost or a staff member leaves.'],
    body: `${search('dq', 'Search party, bill no., challan, lot…')}${q ? (hits.length ? group(hits, hits.length + ' found') : `<div class="empty">Nothing found</div>`) : group(Object.keys(DOCK).map(k => row({ icon: DOCK[k][1], cls: DOCK[k][2], t: DOCK[k][0], v: DOCK[k][3]().length, go: '/docs/' + k })), 'Folders', 'Saved on the server')}`,
  };
});
route(/^\/docs\/(\w+)$/, k => { const D = DOCK[k] || DOCK.bills; return { title: D[0], back: ['Documents', '/docs'], tab: 'home', note: ['Documents · ' + D[0], 'Newest first. Tap to open the PDF and share it.'], body: group(D[3]().map(x => docRow(x, k))) }; });

/* ---------- digital ---------- */
route(/^\/d$/, () => ({
  title: 'Digital', back: ['Home', '/'], tab: 'home',
  note: ['Digital', 'Social media calendar, requests from Mishra ji to the digital team, and pending agency bills (shoots, prints, ads).'],
  body: `<div class="grid">${appI('/d/cal', 'cal', 'c-red', 'SMM Calendar')}${appI('/d/req', 'bulb', 'c-yellow', 'CEO Requests', REQUESTS.filter(r => r.st !== 'Done').length)}${appI('/d/bills', 'file', 'c-blue', 'Agency Bills', AGENCY.filter(a => a.st === 'Pending').length)}</div>
  ${POSTS.some(postLate) ? group(POSTS.filter(postLate).map(postRow), 'Pending') : ''}${group(POSTS.filter(p => { const x = postDate(p) - TD(); return x >= -12 * 36e5 && x < 7 * 864e5; }).map(postRow), 'This week')}`,
}));
const postRow = p => row({ lead: `<span class="dot" style="background:${PLAT[p.p]};width:10px;height:10px"></span>`, ind: 38, t: p.t, s: `${postLate(p) ? `<span style="color:var(--r)">${p.d} ${MON[postDate(p).getMonth()]}</span>` : p.d + ' ' + MON[postDate(p).getMonth()]} · ${{ IG: 'Instagram', YT: 'YouTube', FB: 'Facebook' }[p.p]}`, v: postPill(p), act: 'postMenu', data: `data-hid="${POSTS.indexOf(p)}"`, hold: 'postMenu', hid: POSTS.indexOf(p) });
route(/^\/d\/cal$/, () => {
  const y = S.calY, m = S.calM, first = new Date(y, m, 1).getDay() || 7, n = new Date(y, m + 1, 0).getDate(), t = TD(), cells = [];
  for (let i = 1; i < first; i++) cells.push('<div></div>');
  const on = d => POSTS.filter(p => { const x = postDate(p); return x.getFullYear() === y && x.getMonth() === m && p.d === d; });
  for (let d = 1; d <= n; d++) { const ps = on(d), isT = y === t.getFullYear() && m === t.getMonth() && d === t.getDate(), past = new Date(y, m, d, 12) < t && !isT; cells.push(`<div class="cd ${isT ? 'today' : ''} ${d === S.calDay ? 'sel' : ''} ${past ? 'past' : ''}" data-act="set" data-k="calDay" data-v="${d}"><span>${d}</span><em>${ps.slice(0, 3).map(p => `<i style="background:${postLate(p) ? 'var(--r)' : PLAT[p.p]}"></i>`).join('')}</em></div>`); }
  const sel = on(S.calDay), late = POSTS.filter(postLate);
  return {
    title: LMON[m], back: ['Digital', '/d'], tab: 'home', right: nb('plus', 'data-act="newPost"'),
    note: ['SMM calendar', 'Month view with a dot per post (pink Instagram, red YouTube, blue Facebook). A post whose date has gone and is not posted turns red: Pending. Tap a post to change its status or delete it; + adds one. Idea → Draft → Approved → Posted.'],
    body: `<div class="dp-m"><a data-act="calM" data-d="-1">${ic('chevL')}</a><b>${LMON[m]} ${y}</b><a data-act="calM" data-d="1">${ic('chevR')}</a></div><div class="calh">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<span>${d}</span>`).join('')}</div><div class="cal">${cells.join('')}</div>${late.length ? group(late.map(postRow), `Pending · ${late.length}`) : ''}${sel.length ? group(sel.map(postRow), `${S.calDay} ${LMON[m]}`) : `<div class="empty">Nothing on ${S.calDay} ${MON[m]}</div>`}`,
  };
});
route(/^\/d\/req$/, () => ({
  title: 'CEO Requests', back: ['Digital', '/d'], tab: 'home', right: nb('plus', 'data-act="newReq"'),
  note: ['CEO requests', 'Mishra ji asks the digital team for a post, reel or catalogue share; Kajal gets a notification and moves it along.'],
  body: group(REQUESTS.map(r => row({ icon: 'bulb', cls: 'c-yellow', t: r.t, s: `${r.date} · ${ST(r.who).name}`, v: pill(r.st === 'Done' ? 'g' : r.st === 'In progress' ? 'b' : 'o', r.st) }))),
}));
route(/^\/d\/bills$/, () => ({
  title: 'Agency Bills', back: ['Digital', '/d'], tab: 'home',
  note: ['Agency bills', 'Bills from the agency, photographers, printers and ads — mark paid when done.'],
  body: `${seg('agTab', [['Pending', 'Pending'], ['Paid', 'Paid']])}${group(AGENCY.filter(a => a.st === S.agTab).map(a => row({ icon: 'file', cls: 'c-blue', t: a.who, s: `${a.t} · due ${a.due}`, v: `${inr(a.amt)}${a.st === 'Pending' ? `<br><a data-act="agPaid" data-id="${a.id}" style="color:var(--tint);font-size:14px">Mark paid</a>` : ''}` })))}`,
}));

/* ---------- everyone ---------- */
const taskRow = (t, done) => { const late = taskLate(t), r = `<div class="row ${done ? 'done' : ''}" data-hold="taskMenu" data-hid="${t.id}"><span class="check ${t.done ? 'on' : ''}" data-act="doneTask" data-id="${t.id}">${ic('check')}</span><div class="t">${esc(t.t)}<small>${late ? `<span style="color:var(--r);font-weight:600">Pending · ${t.due}</span>` : dueTxt(t.due) || t.due}${done ? '' : ` · ${t.mod} · ${S.taskTab === 'mine' ? 'from ' + ST(t.by).name : ST(t.who).name}`}</small></div></div>`;
  return `<div class="swr">${r}<button class="swdel" data-act="taskDel" data-id="${t.id}">${ic('trash')}Delete</button></div>`; };
route(/^\/tasks$/, () => {
  const l = TASKS.filter(t => S.taskTab === 'mine' ? t.who === ME : t.who !== ME);
  return {
    title: 'Tasks', tab: 'tasks', right: nb('plus', 'data-go="/tasks/new"'),
    note: ['Tasks', 'Your tasks and the team’s. Every new task sends a notification to that person. Tick to finish.'],
    body: `${seg('taskTab', [['mine', 'Mine'], ['team', 'Team']])}${group(l.filter(t => !t.done).sort((a, b) => taskLate(b) - taskLate(a)).map(t => taskRow(t)))}${l.some(t => t.done) ? group(l.filter(t => t.done).map(t => taskRow(t, true)), 'Done') : ''}<div class="sec-f">Press and hold a task to edit, send on WhatsApp or delete. Swipe left to delete.</div>`,
  };
});
route(/^\/tasks\/new$/, () => {
  if (FRESH) { S.who = firstStaff(); S.td = 'Today'; S.tm = 'Production'; S.tEdit = Q.get('edit') || ''; const ed = TASKS.find(x => x.id === S.tEdit); if (ed) { S.who = ed.who; S.tm = ed.mod; S.td = ed.due === today() ? 'Today' : ed.due === today(1) ? 'Tomorrow' : ed.due; } }
  const ed = TASKS.find(x => x.id === S.tEdit);
  return {
    title: ed ? 'Edit task' : 'New task', back: ['Cancel', '/tasks'], noTabs: true, large: false,
    note: ['New task', 'Write the task, choose the person, section and day. He gets a push notification.'],
    body: `<h1 class="large">${ed ? "Edit task" : "New task"}</h1>${group([`<div class="row col"><textarea id="task-t" placeholder="e.g. Collect LOT-2416 from Ravi Tailors">${ed ? esc(ed.t) : ''}</textarea></div>`])}
    <div class="sec-h">Give to</div><div class="people">${STAFF.filter(s => s.id !== ME && s.st !== 'Left').map(s => personBtn(s, S.who)).join('')}</div>
    <div class="sec-h">Section</div>${chips('tm', ['Production', 'Sales', 'Accounting', 'Digital'].map(m => [m, m]))}<div class="sec-h">When</div>${chips('td', [['Today', 'Today'], ['Tomorrow', 'Tomorrow'], ...(isDate(S.td) ? [[S.td, `${dayName(S.td)} ${S.td}`]] : [])])}<div class="btns" style="margin-top:-6px"><button class="btn w" data-act="tdPick">${ic('cal')}Other date</button></div>${''}
    <div class="btns"><button class="btn p" data-act="saveTask">${ed ? 'Save changes' : 'Give task'}</button></div>`,
  };
});
route(/^\/alerts$/, () => ({
  title: 'Alerts', tab: 'alerts',
  note: ['Alerts', 'Push notifications collected in one place — low stock, approvals, new bookings, pieces back from karigars, payments, digital work.'],
  body: ['Today', 'Yesterday'].map(d => group(ALERTS.filter(a => a.day === d).map(a => row({ icon: a.icon, cls: { r: 'c-red', o: 'c-orange', b: 'c-blue', g: 'c-green', p: 'c-purple' }[a.c], t: a.t, s: a.s, v: `<small>${a.time}</small>`, go: a.go })), d)).join(''),
}));
route(/^\/me$/, () => ({
  title: 'Me', tab: 'me',
  note: ['Me & settings', 'Profile photo, users and their access, styles and price list, party-type rates, custom fields, firm details and sign out.'],
  body: `<div class="card mecard"><span class="avwrap" data-act="photo">${meAv('lg')}<i>${ic('camera')}</i></span><div style="flex:1;min-width:0"><b style="font-size:20px;display:block">N Mishra</b><div style="color:var(--l2);font-size:15px">CEO · Mangla Industries</div><div style="font-size:15px;margin-top:4px"><span class="blue" data-act="photo" style="cursor:pointer">${S.photo ? 'Change photo' : 'Upload photo'}</span></div></div></div>
  ${group([row({ icon: 'users', cls: 'c-blue', t: 'Users & access', v: STAFF.filter(s => s.st !== 'Left').length, go: '/me/users' }), row({ icon: 'checksq', cls: 'c-teal', t: 'Attendance & salary', go: '/att' }), row({ icon: 'shirt', cls: 'c-indigo', t: 'Styles & price list', v: STYLES.length, go: '/me/styles' }), row({ icon: 'tag', cls: 'c-orange', t: 'Party-type rates', go: '/me/prices' }), row({ icon: 'sliders', cls: 'c-gray', t: 'Custom fields', go: '/me/fields' }), row({ icon: 'building', cls: 'c-teal', t: 'Firm details', go: '/me/company' })])}
  <div class="sec-h">Language</div><div class="langsw notr"><div class="${LANG === 'en' ? 'on' : ''}" data-act="lang" data-l="en">English</div><div class="${LANG === 'hi' ? 'on' : ''}" data-act="lang" data-l="hi">हिंदी</div></div>
  ${group([row({ icon: 'out', cls: 'c-red', t: 'Sign out', act: 'signout' })])}`,
}));
route(/^\/me\/users$/, () => ({
  title: 'Users', back: ['Me', '/me'], tab: 'me',
  note: ['Users & access', 'Every staff login. For now every user sees every section (role limits come later). Tap one for login ID, password and "Staff left".'],
  body: group(STAFF.map(s => row({ lead: `<span class="avatar sm" style="background:${s.c}">${s.ini}</span>`, ind: 54, t: s.name, s: `${s.role}${s.st === 'Left' ? ' · left' : ''}`, go: '/me/users/' + s.id }))),
}));
route(/^\/me\/users\/(\w+)$/, id => {
  const u = ST(id);
  return {
    title: u.name, back: ['Users', '/me/users'], tab: 'me', large: false,
    note: ['User', 'Login ID and password kept by the company, section access, and "Staff left" which signs the phone out and keeps all data.'],
    body: `<div class="card mecard"><span class="avatar lg" style="background:${u.c}">${u.ini}</span><div style="flex:1;min-width:0"><b style="font-size:20px;display:block">${u.name}</b><div style="color:var(--l2);font-size:15px">${u.role}</div></div></div>
    ${group([row({ t: 'User ID', v: u.login }), row({ t: 'Password', v: u.pw }), row({ t: 'Status', v: u.st })], 'Login')}
    ${group(ALL.map(m => `<div class="row"><div class="t">${m}</div><span class="sw ${u.access.includes(m) ? 'on' : ''}" data-act="tog" data-uid="${u.id}" data-m="${m}"></span></div>`), 'Access')}
    ${id !== ME && u.st !== 'Left' ? `<div class="btns"><button class="btn w red" data-act="staffLeft" data-id="${u.id}">${ic('out')}Staff left</button></div>` : ''}`,
  };
});
route(/^\/me\/styles$/, () => ({
  title: 'Styles', back: ['Me', '/me'], tab: 'me',
  note: ['Styles & price list', 'All 59 models from the company’s Price List 2026-27 with code, fabric, sizes, packing, WSP and MRP. Anyone can add or edit a style for now.'],
  body: GROUPS.map(g => group(STYLES.filter(s => s.grp === g.id).map(s => row({ lead: thumb(s.id), ind: 64, t: s.label, s: `${s.id} · ${s.sizes.join('/')} · ${s.box}/box`, v: `${inr(s.wsp)}<br><small>${s.mrp ? 'MRP ' + inr(s.mrp) : 'MRP —'}</small>`, go: '/s/cat/' + s.id })), g.name)).join(''),
}));
route(/^\/me\/prices$/, () => ({
  title: 'Party-type rates', back: ['Me', '/me'], tab: 'me',
  note: ['Party-type rates', 'Each party type pays WSP × a factor (sample numbers). A line rate can still be changed on any order.'],
  body: group(VT.map(t => row({ icon: t.icon, cls: t.cls, t: t.name, s: `e.g. Boss MGF-114 → ${inr(Math.round(STY('MGF-114').wsp * t.k))}`, v: `WSP × ${t.k}` })), '', 'Price list 2026-27 · WSP from the company sheet') + group(VT.map(t => row({ icon: 'pdf', cls: 'c-red', t: t.name + ' rate list', s: 'PDF · all 59 styles · share on WhatsApp', go: '/doc/rates/' + t.id })), 'Rate lists to send'),
}));
route(/^\/me\/fields$/, () => ({
  title: 'Custom fields', back: ['Me', '/me'], tab: 'me',
  note: ['Custom fields', 'Add your own fields anywhere — e.g. roll number on fabric, plies on a cutting lot, e-way bill on a challan.'],
  body: Object.keys(FIELDS).map(k => group(FIELDS[k].map(([n, t]) => row({ t: n, v: t })).concat([`<div class="row center" data-act="addField" data-area="${k}">${ic('plusc')} Add field</div>`]), k)).join(''),
}));
route(/^\/me\/company$/, () => ({
  title: 'Firm details', back: ['Me', '/me'], tab: 'me',
  note: ['Firm details', 'Printed on every bill, challan and PDF. GSTIN and bank details to be added when received.'],
  body: `<div class="card" style="text-align:center"><img src="assets/logo-stack.png" alt="MANGLA" style="width:78%"></div>${group(Object.entries({ Name: FIRMS[0].name, Address: FIRMS[0].addr, Phone: FIRMS[0].phone, GSTIN: FIRMS[0].gst, Bank: FIRMS[0].bank, 'Bill prefix': FIRMS[0].prefix }).map(([k, v]) => row({ t: k, v: `<span style="white-space:normal">${v}</span>` })))}`,
}));

/* ---------- PDF documents ---------- */
/* amount in words, Indian system — "Rupees Twelve Thousand Four Hundred Only" */
function inWords(n) {
  const a = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'], t = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const two = x => x < 20 ? a[x] : t[Math.floor(x / 10)] + (x % 10 ? ' ' + a[x % 10] : ''), three = x => (x >= 100 ? a[Math.floor(x / 100)] + ' Hundred' + (x % 100 ? ' ' : '') : '') + (x % 100 ? two(x % 100) : '');
  let r = Math.floor(Math.abs(n)), ps = Math.round((Math.abs(n) - r) * 100), w = [];
  const cr = Math.floor(r / 1e7); r %= 1e7; const lk = Math.floor(r / 1e5); r %= 1e5; const th = Math.floor(r / 1e3); r %= 1e3;
  if (cr) w.push(three(cr) + ' Crore'); if (lk) w.push(two(lk) + ' Lakh'); if (th) w.push(two(th) + ' Thousand'); if (r) w.push(three(r));
  return 'Rupees ' + (w.length ? w.join(' ') : 'Zero') + (ps ? ' and ' + two(ps) + ' Paise' : '') + ' Only';
}
const realVal = v => v && !/to be added/i.test(v);
route(/^\/doc\/(\w+)\/(.+)$/, (kind, rawId) => {
  const id = decodeURIComponent(rawId);
  let report = false, title = '', meta = [], head = [], rows = [], tot = null, back = ['Back', '/'], extra = '', sum = null, grand = null, words = '', note = '', to = null;
  const line = (it, type) => [skuName(it[0]), it[1], inr(lineRate(it, type)), inr(lineRate(it, type) * it[1])];
  if (kind === 'bill') {
    const b = BILLS.find(x => x.id === id) || BILLS[0], v = V(b.v), c = billCalc(b); title = 'TAX INVOICE'; back = ['Bills', '/a/bills'];
    meta = [['Bill no.', b.id], ['Date', b.date + ' 2026'], ['Bill to', v.name], ['Place', v.area]]; head = ['Item', 'Pcs', 'Rate', 'Amount'];
    rows = b.items.map(it => line(it, v.type));
    sum = [['Total pieces', num(orderPcs(b.items))], ['Gross', inr(c.gross)], ...(c.disc ? [[`Discount ${b.disc}%`, '− ' + inr(c.disc)]] : []), ...(c.cd ? [[`Cash discount ${b.cd}%`, '− ' + inr(c.cd)]] : []), ['Taxable value', inr(c.taxable)], ['CGST 2.5%', inr(c.gst / 2)], ['SGST 2.5%', inr(c.gst / 2)]];
    grand = ['Total', inr(c.total)]; words = inWords(c.total);
  } else if (kind === 'order') {
    const o = ORDERS.find(x => x.id === id) || ORDERS[0], v = V(o.v); title = o.book ? 'SEASON BOOKING' : 'ORDER'; back = ['Order', '/s/orders/' + o.id];
    meta = [['Order', o.id], ['Date', o.date], ['Party', v.name], [o.book ? 'Dispatch' : 'Status', o.book || o.status]]; head = ['Item', 'Pcs', 'Rate', 'Amount']; rows = o.items.map(it => line(it, v.type)); tot = ['Total', orderPcs(o.items), '', inr(orderTotal(o.items, v.type))]; words = inWords(orderTotal(o.items, v.type));
  } else if (kind === 'challan') {
    const c = CHALLANS.find(x => x.id === id) || CHALLANS[0]; back = ['Challans', '/s/challan'];
    if (c.type === 'job') { const l = LOT(c.lot) || LOTS[1]; title = 'JOB WORK CHALLAN'; meta = [['Challan', c.id], ['Date', `${c.date}, ${c.time}`], ['To', KG(c.k).name], ['Lot', l.id]]; head = ['Cut pieces', 'Size', 'Pcs']; rows = Object.entries(l.sz).map(([k, q]) => [`${stName(l.st)} · ${l.col}`, k, q]); tot = ['Total', '', lotQty(l)]; note = 'Pieces are sent for stitching only and remain the property of Mangla Industries.'; }
    else { title = 'DELIVERY CHALLAN'; meta = [['Challan', c.id], ['Date', `${c.date}, ${c.time}`], ['Party', V(c.v).name], ['Vehicle', c.vehicle], ['Transport', c.trans], ['LR no.', c.lr]]; head = ['Item', 'Pcs', 'Boxes']; rows = c.items.map(([sid, q]) => [skuName(sid), q, bxs(q, STY(SK(sid).st).box)]); sum = [['Lines', c.items.length]]; grand = ['Total pieces', num(c.items.reduce((a, x) => a + x[1], 0))]; note = 'Received the above goods in good condition.'; }
  } else if (kind === 'po') {
    const p = POS.find(x => x.id === id) || POS[0]; title = 'PURCHASE ORDER'; back = ['PO', '/p/po/' + p.id];
    meta = [['PO', p.id], ['Date', p.date], ['Supplier', p.sup], ['Deliver by', p.del]]; head = ['Item', 'Quantity']; rows = p.items.map(([rid, q]) => [RW(rid).name, `${num(q)} ${RW(rid).unit}`]);
  } else if (kind === 'receipt') {
    const p = PAYMENTS.find(x => x.id === id) || PAYMENTS[0]; title = 'PAYMENT RECEIPT'; back = ['Receipts', '/a/pay'];
    meta = [['Receipt', p.id], ['Date', p.date], ['From', V(p.v).name], ['Mode', p.mode]]; head = ['Particulars', 'Amount']; rows = [['Received with thanks' + (p.ref ? ' · ' + p.ref : ''), inr(p.amt)]]; tot = ['Total', inr(p.amt)]; words = inWords(p.amt);
  } else if (kind === 'wages' || kind === 'wagesk') {
    const w = kind === 'wages' ? (WAGES.find(x => x.id === id) || WAGES[0]) : null, k = KG(w ? w.k : id); title = w ? 'WAGE PAYMENT SLIP' : 'KARIGAR HISAAB'; back = ['Karigar', '/p/karigar/' + k.id];
    const ls = LOTS.filter(l => l.k === k.id && l.back);
    meta = [['To', k.name], ['Date', w ? w.date : TODAY], ['Slip', w ? w.id : '—'], ['Mode', w ? w.mode : '—']]; head = ['Lot', 'Style', 'Pcs', 'Rate', 'Amount'];
    rows = w ? [['Pieces stitched (see lots)', '', num(w.pcs), '', inr(w.amt)]] : ls.map(l => [l.id, stName(l.st), l.back, '₹' + k.rate[STY(l.st).grp], inr(l.back * (k.rate[STY(l.st).grp] || 0))]);
    tot = ['Total', '', w ? num(w.pcs) : num(kUnpaidPcs(k.id)), '', inr(w ? w.amt : kUnpaid(k.id))];
  } else if (kind === 'slip') {
    const x = SALPAY.find(y => y.id === id) || SALPAY[0], p = PP(x.p); title = 'SALARY SLIP'; back = ['Salary', '/att/p/' + x.p];
    meta = [['Slip', x.id], ['Date', x.d], ['To', p.name], ['Work', p.role || '—'], ['Month', mName(x.m)], ['Paid by', x.mode]]; head = ['Particulars', 'Amount'];
    rows = [[x.pay === 'day' ? `Wages · ${num(x.days)} days × ${inr(x.rate)} (${x.P} present, ${x.H} half day)` : `Salary · ${num(x.days)} paid days of ${new Date(+x.m.slice(0, 4), +x.m.slice(5), 0).getDate()} (${x.P} present, ${x.H} half day, ${x.sun} Sundays) on ${inr(x.rate)}/month`, inr(x.gross)], ...(x.adv ? [['Less: advance taken', '− ' + inr(x.adv)]] : [])];
    sum = [['Salary', inr(x.gross)], ...(x.adv ? [['Advance', '− ' + inr(x.adv)]] : [])]; grand = ['Net paid', inr(x.amt)]; words = inWords(x.amt); note = 'Received the above amount in full.';
  } else if (kind === 'rates') {
    const t = VTt(id) || VT[0]; title = 'RATE LIST 2026-27 · ' + t.name.toUpperCase(); back = ['Back', '/me/prices'];
    meta = [['List', '2026-27'], ['For', t.name + 's'], ['Valid from', '1 Jan 2027'], ['GST', '5% extra'], ['Packing', 'as per list']]; head = ['Code', 'Style', 'Sizes', 'MRP', 'Rate'];
    rows = STYLES.map(s => [s.id, s.label, s.sizes.join(' '), inr(s.mrp), inr(Math.round(s.wsp * t.k))]);
  } else if (kind === 'lot') {
    const l = LOT(id) || LOTS[0]; title = 'LOT CARD · JOB CARD'; back = ['Lot', '/p/lot/' + l.id];
    meta = [['Lot', l.id], ['Cut on', l.cut], ['Style', `${STY(l.st).id} ${stName(l.st)}`], ['Colour', l.col], ['Fabric', `${num(l.fab)} m`], ['Karigar', l.k ? KG(l.k).name : '—']]; head = ['Size', 'Pcs cut']; rows = Object.entries(l.sz); tot = ['Total', lotQty(l)];
  } else {
    const R = {
      sales: ['SALES REGISTER', ['#', 'Bill', 'Party', 'Amount'], BILLS.map((b, i) => [i + 1, b.id, V(b.v).name, inr(billCalc(b).total)])],
      gst: ['GST SUMMARY', ['#', 'Bill', 'Taxable', 'GST'], BILLS.map((b, i) => [i + 1, b.id, inr(billCalc(b).taxable), inr(billCalc(b).gst)])],
      payments: ['PAYMENT REGISTER', ['#', 'Receipt', 'Party', 'Amount'], PAYMENTS.map((p, i) => [i + 1, p.id, V(p.v).name, inr(p.amt)])],
      udhari: ['UDHARI LIST', ['#', 'Party', 'Days', 'Due'], PARTIES.filter(v => v.bal).map((v, i) => [i + 1, v.name, v.avg, inr(v.bal)])],
      fg: ['FINISHED GOODS STOCK', ['#', 'Code', 'Style', 'Pcs'], STYLES.map((s, i) => [i + 1, s.id, s.label, num(stQty(s.id))])],
      raw: ['RAW MATERIAL STOCK', ['#', 'Item', 'Min', 'Stock'], RAW.map((r, i) => [i + 1, r.name, num(r.min), `${num(r.qty)} ${r.unit}`])],
      low: ['LOW STOCK', ['#', 'Item', 'Stock'], RAW.filter(r => rawSig(r) === 'r').map((r, i) => [i + 1, r.name, `${num(r.qty)} ${r.unit}`])],
      booking: ['SEASON BOOKING', ['#', 'Order', 'Party', 'Month', 'Pcs'], ORDERS.filter(o => o.book).map((o, i) => [i + 1, o.id, V(o.v).name, o.book, num(orderPcs(o.items))])],
      orders: ['ORDER REGISTER', ['#', 'Order', 'Party', 'Status'], ORDERS.map((o, i) => [i + 1, o.id, V(o.v).name, o.status])],
      wages: ['KARIGAR WAGES', ['#', 'Unit', 'Unpaid pcs', 'Due'], KARIGARS.filter(k => !k.inhouse).map((k, i) => [i + 1, k.name, num(kUnpaidPcs(k.id)), inr(kUnpaid(k.id))])],
      salary: ['STAFF SALARY · ' + mName(S.payM || mkey(TD())).toUpperCase(), ['#', 'Name', 'Paid days', 'Advance', 'Net'], PEOPLE().map((p, i) => { const x = payOf(p.id, S.payM || mkey(TD())); return [i + 1, p.name, num(x.paidDays), x.adv ? inr(x.adv) : '—', inr(x.paid ? x.paid.amt : x.net)]; })],
      party: ['PARTY LIST', ['#', 'Party', 'Type', 'Balance'], PARTIES.map((v, i) => [i + 1, v.name, VTt(v.type).name, inr(v.bal)])],
      beat: ['BEAT PLAN', ['#', 'Date', 'Party', 'Salesman'], BEAT_DAYS.flatMap(d => PARTIES.filter(v => v.next === d).map(v => [d, v.name, ST(v.sm).name])).map((x, i) => [i + 1, ...x])],
      dpr: ['DAILY SALES REPORT', ['#', 'Salesman', 'Visits', 'Orders', 'Value'], ['amit', 'vivek', 'rahul'].map((s, i) => { const b = (DPR[S.dprD || TODAY] || {})[s] || [0, 0, 0]; return [i + 1, ST(s).name, b[0], b[1], inr(b[2])]; })],
      daily: ['DAILY PACKING', ['#', 'Lot', 'Style', 'Pcs'], DAILY.map((d, i) => [i + 1, d.lot, stName(d.st), szTot(d.sz)])],
    }[id] || ['REPORT', ['#'], []];
    title = R[0]; report = true; head = R[1]; rows = R[2]; meta = [['Period', LMON[TD().getMonth()] + ' ' + YR()], ['Date', `${today()} ${YR()}`]]; back = ['Reports', '/a/reports'];
  }
  const f = FIRMS[0];
  /* lay the old meta / tot out the EHN 1.6 way: number + date top right, the party in a bill-to block, the rest as small facts, totals in a box */
  const PK = ['Bill to', 'Party', 'To', 'From', 'Supplier'], m = meta.filter(([k]) => k !== 'Date' && !PK.includes(k));
  const pm = meta.find(([k]) => PK.includes(k)), no = report ? meta[0][1] : (m.shift() || ['', id])[1], dt = (meta.find(([k]) => k === 'Date') || ['', ''])[1];
  if (pm) { const pv = PARTIES.find(v => v.name === pm[1]); to = { label: { 'Bill to': 'Bill to', Party: 'Party', To: kind === 'challan' ? 'Sent to' : 'Pay to', From: 'Received from', Supplier: 'Supplier' }[pm[0]], name: pm[1], lines: pv ? [pv.area, pv.phone && pv.phone.length > 5 ? 'Mobile ' + pv.phone : '', pv.gst ? 'GSTIN ' + pv.gst : ''].filter(Boolean) : [] }; }
  if (tot && !grand) { const last = tot.length - 1; sum = tot.slice(1, last).map((c, i) => c !== '' && c != null ? ['Total ' + String(head[i + 1]).toLowerCase(), typeof c === 'number' ? num(c) : c] : null).filter(Boolean); grand = [tot[0], typeof tot[last] === 'number' ? num(tot[last]) : tot[last]]; }
  const dated = /\d{4}/.test(dt) ? dt : dt.replace(/^(\d{1,2} [A-Z][a-z]{2})/, d => fmtDate(d)), al = i => i === head.length - 1 ? 'r' : '';
  return {
    title: report ? 'Report' : id, back, noTabs: true, large: false,
    note: ['PDF preview', 'Every document carries the MANGLA logo, the firm’s details, the party block, a clean item table, totals with the amount in words, bank details and a signature line. Saved on the server (see Documents). Share on WhatsApp, save as PDF or print. A4 portrait.'],
    body: `<div class="paper pv2">
    <div class="ph"><div class="brand"><img class="mg" src="assets/logo-stack.png" alt="MANGLA"><div class="co"><b>${esc(f.name)}</b>${realVal(f.addr) ? `<span>${esc(f.addr)}</span>` : ''}${realVal(f.phone) ? `<span>${esc(f.phone)}</span>` : ''}${realVal(f.gst) ? `<span>GSTIN ${esc(f.gst)}</span>` : ''}</div></div>
      <div class="dt"><h4>${title}</h4><div><span>${report ? 'Period' : 'No.'}</span><b>${no}</b></div>${dated ? `<div><span>Date</span><b>${dated}</b></div>` : ''}</div></div>
    ${to || m.length ? `<div class="pty">${to ? `<div class="to"><span class="lab">${to.label}</span><b>${esc(to.name)}</b>${to.lines.map(l => `<span>${esc(l)}</span>`).join('')}</div>` : '<div></div>'}${m.length && !report ? `<div class="inf">${m.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>` : ''}</div>` : ''}
    <table><thead><tr>${head.map((h, i) => `<th class="${al(i)}">${h}</th>`).join('')}</tr></thead><tbody>${rows.length ? rows.map(r => `<tr>${r.map((c, i) => `<td class="${al(i)}">${c}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${head.length}" class="c" style="color:#8a8a8e;padding:14px">Nothing to show</td></tr>`}</tbody></table>
    ${(sum && sum.length) || grand ? `<div class="sum">${words ? `<div class="words"><span class="lab">Amount in words</span>${words}</div>` : '<div></div>'}<div class="tots">${(sum || []).map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('')}${grand ? `<div class="grand"><span>${grand[0]}</span><b>${grand[1]}</b></div>` : ''}</div></div>` : ''}
    <div class="pf">${!report ? `<div class="bank">${realVal(f.bank) ? `<span class="lab">Bank details</span>${esc(f.bank)}` : ''}${note ? `<i>${note}</i>` : ''}</div><div class="sig"><span>For ${esc(f.name)}</span><em></em><span>Authorised signatory</span></div>` : '<div></div>'}</div>
    <div class="gen">MANGLA · ${esc(f.name)} · generated by the Mangla app on ${today()} ${YR()}, ${nowTime()}</div></div><div style="height:90px"></div>`,
    right: (() => { const mm = { challan: [CHALLANS, 'chMenu'], bill: [BILLS, 'billMenu'], receipt: [PAYMENTS, 'payMenu'] }[kind]; return mm && mm[0].some(y => y.id === id) && isCEO() ? nb('more', `data-act="${mm[1]}" data-hid="${esc(id)}"`) : ''; })(),
    float: `<div class="toolbar"><button data-act="pdfSave">${ic('pdf')}PDF</button><button data-act="waDoc">${ic('msg')}WhatsApp</button><button class="p" data-act="share" data-t="${esc(title)}">${ic('share')}Share</button></div>`,
  };
});


/* ================= 1.2: attendance + salary (monthly staff and daily-wage workers) ================= */
/* Karigars are paid per piece (Karigar Wages). This is for people paid by the month or by the day.
   ATT = { 'YYYY-MM-DD': { personId: 'P' | 'H' | 'A' } } · P present, H half day, A absent. Sundays are paid holidays for monthly staff. */
const SALDEF = { rakesh: 32000, salim: 26000, sonu: 18000, deepak: 16000, amit: 28000, vivek: 26000, rahul: 25000, neelam: 22000, kajal: 20000 };
const dkey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const kDate = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const mkey = d => dkey(d).slice(0, 7);
const mName = mk => { const [y, m] = mk.split('-').map(Number); return `${LMON[m - 1]} ${y}`; };
const PEOPLE = () => [
  ...STAFF.filter(s => s.role !== 'CEO' && s.st !== 'Left').map(s => ({ id: s.id, name: s.name, role: s.role, ini: s.ini, c: s.c, pay: s.pay || 'month', rate: s.sal != null ? s.sal : (SALDEF[s.id] || 0), staff: true })),
  ...WORKERS.filter(w => !w.left).map(w => ({ id: w.id, name: w.name, role: w.role, ini: w.name.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase(), c: '#8E8E93', pay: w.pay, rate: w.rate })),
];
const PP = id => PEOPLE().find(p => p.id === id) || (WORKERS.find(w => w.id === id) ? { ...WORKERS.find(w => w.id === id), ini: '?', c: '#8E8E93' } : { id, name: ST(id).name, role: ST(id).role, ini: ST(id).ini, c: ST(id).c, pay: 'month', rate: 0 });
const attOf = (k, pid) => (ATT[k] || {})[pid] || '';
const ATTN = { P: 'Present', H: 'Half day', A: 'Absent' };
/* one person's month: counts, paid days and salary (till today for the running month) */
function payOf(pid, mk) {
  const p = PP(pid), [y, m] = mk.split('-').map(Number), days = new Date(y, m, 0).getDate(), cur = mk === mkey(TD()), upto = cur ? TD().getDate() : days;
  let P = 0, H = 0, A = 0, sun = 0, nm = 0;
  for (let d = 1; d <= upto; d++) { const dt = new Date(y, m - 1, d, 12), v = attOf(dkey(dt), pid); if (dt.getDay() === 0) { sun++; if (v === 'P') P++; else if (v === 'H') H++; continue; } if (v === 'P') P++; else if (v === 'H') H++; else if (v === 'A') A++; else if (!(cur && d === upto)) nm++; }
  const paidDays = p.pay === 'day' ? P + H / 2 : P + H / 2 + sun, gross = Math.round(p.pay === 'day' ? p.rate * paidDays : p.rate / days * paidDays);
  const adv = ADV.filter(a => a.p === pid && a.m === mk).reduce((s, a) => s + a.amt, 0), paid = SALPAY.find(s => s.p === pid && s.m === mk);
  return { p, days, upto, cur, P, H, A, sun, nm, paidDays, gross, adv, net: Math.max(0, gross - adv), paid };
}
const attCount = k => { const ids = PEOPLE().map(p => p.id), a = ATT[k] || {}; return { P: ids.filter(i => a[i] === 'P').length, H: ids.filter(i => a[i] === 'H').length, A: ids.filter(i => a[i] === 'A').length, N: ids.filter(i => !a[i]).length, all: ids.length }; };
const pAv = p => `<span class="avatar" style="background:${p.c};width:34px;height:34px;font-size:13px">${esc(p.ini)}</span>`;
const attSel = (k, p) => { const v = attOf(k, p.id); return `<div class="attsel notr">${[['P', 'P'], ['H', '½'], ['A', 'A']].map(([c, l]) => `<button class="${v === c ? 'on ' + c : ''}" data-act="attSet" data-p="${p.id}" data-v="${c}" aria-label="${ATTN[c]}">${l}</button>`).join('')}</div>`; };

route(/^\/att$/, () => {
  if (!S.attD) S.attD = dkey(TD());
  const k = S.attD, dt = kDate(k), c = attCount(k), sun = dt.getDay() === 0, ppl = PEOPLE();
  const dl = k === dkey(TD()) ? 'Today' : k === dkey(TD(-1)) ? 'Yesterday' : `${dt.getDate()} ${MON[dt.getMonth()]}`;
  return {
    title: 'Attendance', back: ['Home', '/'], tab: 'home', right: nb('plus', 'data-act="addWorker"'),
    note: ['Attendance', 'The supervisor marks everyone once a day: P present, ½ half day, A absent. “Mark all present” fills everyone not marked yet, then change only the few who are absent. Staff with a login and workers without a phone (helpers, packers, guard) are both here. Salary for the month is worked out from this.'],
    body: `<div class="chips">${[[dkey(TD()), 'Today'], [dkey(TD(-1)), 'Yesterday']].map(([v, l]) => `<button class="chip ${k === v ? 'on' : ''}" data-act="set" data-k="attD" data-v="${v}">${l}</button>`).join('')}<button class="chip ${![dkey(TD()), dkey(TD(-1))].includes(k) ? 'on' : ''}" data-act="attDate">${![dkey(TD()), dkey(TD(-1))].includes(k) ? dl : 'Other date'}</button></div>
    <div class="sec-h" style="margin-top:2px">${LDAY[dt.getDay()]}, ${dt.getDate()} ${LMON[dt.getMonth()]}${sun ? ' · Sunday holiday' : ''}</div>
    <div class="kv four"><div><b style="color:var(--g)">${c.P}</b><span>Present</span></div><div><b style="color:var(--o)">${c.H}</b><span>Half day</span></div><div><b style="color:var(--r)">${c.A}</b><span>Absent</span></div><div><b style="color:var(--l2)">${c.N}</b><span>Not marked</span></div></div>
    ${c.N ? `<div class="btns" style="margin-top:4px"><button class="btn s" data-act="attAll">${ic('check')}Mark all present</button></div>` : ''}
    ${group(ppl.filter(p => p.staff).map(p => row({ lead: pAv(p), ind: 62, t: p.name, s: p.role, v: attSel(k, p) })), 'Staff')}
    ${group(ppl.filter(p => !p.staff).map(p => row({ lead: pAv(p), ind: 62, t: p.name, s: `${p.role} · ${p.pay === 'day' ? 'daily wage' : 'monthly'}`, v: attSel(k, p) })).concat([row({ icon: 'plus', cls: 'c-gray', t: '<span class="blue">Add worker</span>', act: 'addWorker' })]), 'Workers', 'Workers don’t need the app — only their attendance and pay are kept.')}
    <div class="btns"><button class="btn w" data-go="/att/pay">${ic('wallet')}Salary for ${LMON[dt.getMonth()]}</button></div>`,
  };
});
route(/^\/att\/pay$/, () => {
  const cm = mkey(TD()), pm = mkey(new Date(TD().getFullYear(), TD().getMonth() - 1, 15)); if (!S.payM) S.payM = cm;
  const mk = S.payM, list = PEOPLE().map(p => payOf(p.id, mk)), tot = list.reduce((a, x) => a + x.gross, 0), adv = list.reduce((a, x) => a + x.adv, 0), due = list.filter(x => !x.paid).reduce((a, x) => a + x.net, 0);
  return {
    title: 'Salary', back: ['Attendance', '/att'], tab: 'home', right: exportBtn('salary'),
    note: ['Salary', 'Worked out from attendance. Monthly staff: salary ÷ days in the month × paid days (Sundays are paid). Daily-wage workers: wage × days present (half day = ½). Advances given in the month are taken off. Tap a person to see the calendar, give an advance or mark the salary paid and send the slip.'],
    body: `${chips('payM', [[pm, mName(pm)], [cm, mName(cm) + ' · so far']])}
    <div class="kv three"><div><b>${inrS(tot)}</b><span>Salary</span></div><div><b>${inrS(adv)}</b><span>Advance</span></div><div><b style="color:var(--o)">${inrS(due)}</b><span>To pay</span></div></div>
    ${group(list.map(x => row({ lead: pAv(x.p), ind: 62, t: x.p.name, s: `${num(x.paidDays)} paid days${x.A ? ` · ${x.A} absent` : ''}${x.adv ? ` · advance ${inr(x.adv)}` : ''}`, v: `${inr(x.paid ? x.paid.amt : x.net)}<br>${x.paid ? pill('g', 'Paid') : pill('o', 'Due')}`, go: '/att/p/' + x.p.id })))}`,
  };
});
route(/^\/att\/p\/(\w+)$/, id => {
  if (!S.payM) S.payM = mkey(TD());
  const mk = S.payM, x = payOf(id, mk), p = x.p, [y, m] = mk.split('-').map(Number), first = (new Date(y, m - 1, 1).getDay() + 6) % 7, cells = [];
  for (let i = 0; i < first; i++) cells.push('<i></i>');
  for (let d = 1; d <= x.days; d++) { const dt = new Date(y, m - 1, d, 12), v = attOf(dkey(dt), id), fut = x.cur && d > x.upto; cells.push(`<i class="${v || (dt.getDay() === 0 ? 'S' : '')} ${fut ? 'f' : ''}" ${fut ? '' : `data-act="attDay" data-p="${id}" data-k="${dkey(dt)}"`}>${d}</i>`); }
  const advs = ADV.filter(a => a.p === id && a.m === mk);
  return {
    title: p.name, back: ['Salary', '/att/pay'], tab: 'home', large: false,
    note: ['Person · attendance & salary', 'The month at a glance (green present, orange half day, red absent, grey Sunday). Tap a day to change it. Below: how the salary is worked out, advances, and “Mark paid” which makes the salary slip PDF to send on WhatsApp.'],
    body: `<div class="hero" style="padding-top:12px">${pAv(p).replace('34px;height:34px;font-size:13px', '56px;height:56px;font-size:20px')}<div><h2>${esc(p.name)}</h2><p>${esc(p.role)} · ${mName(mk)}</p></div></div>
    <div class="card"><div class="acal notr">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<b>${d}</b>`).join('')}${cells.join('')}</div>
    <div class="aleg"><span><i class="P"></i>${x.P} present</span><span><i class="H"></i>${x.H} half</span><span><i class="A"></i>${x.A} absent</span><span><i class="S"></i>${x.sun} Sun</span></div></div>
    ${group([row({ t: p.pay === 'day' ? 'Daily wage' : 'Monthly salary', v: inr(p.rate), act: 'salRate', data: `data-p="${id}"` }), row({ t: 'Paid days', s: p.pay === 'day' ? 'Present + ½ for half days' : `Present + ½ for half days + ${x.sun} Sundays`, v: num(x.paidDays) }), row({ t: 'Salary' + (x.cur ? ' so far' : ''), s: p.pay === 'day' ? `${inr(p.rate)} × ${num(x.paidDays)}` : `${inr(p.rate)} ÷ ${x.days} × ${num(x.paidDays)}`, v: inr(x.gross) }), row({ t: 'Advance taken', v: x.adv ? '− ' + inr(x.adv) : '—' }), row({ t: '<b>To pay</b>', v: `<b style="color:var(--label)">${inr(x.net)}</b>` })], 'Salary · ' + mName(mk))}
    ${advs.length ? group(advs.map(a => row({ icon: 'wallet', cls: 'c-orange', t: 'Advance', s: a.d, v: inr(a.amt) })), 'Advances') : ''}
    <div class="btns">${x.paid ? `<button class="btn p" data-go="/doc/slip/${x.paid.id}">${ic('pdf')}Salary slip</button>` : `<button class="btn p" data-act="salPaid" data-p="${id}">${ic('check')}Mark paid · ${inr(x.net)}</button>`}<button class="btn w" data-act="advGive" data-p="${id}">${ic('plus')}Give advance</button>${p.staff ? '' : `<button class="btn w red" data-act="workerDel" data-p="${id}">Remove worker</button>`}</div>`,
  };
});
Object.assign(ACT, {
  attSet: a => { const k = S.attD || dkey(TD()), p = a.dataset.p, v = a.dataset.v; ATT[k] = ATT[k] || {}; if (ATT[k][p] === v) delete ATT[k][p]; else ATT[k][p] = v; refresh(); },
  attAll: () => { const k = S.attD || dkey(TD()); ATT[k] = ATT[k] || {}; let n = 0; PEOPLE().forEach(p => { if (!ATT[k][p.id]) { ATT[k][p.id] = 'P'; n++; } }); refresh(); hud(`${n} marked present`); },
  attDate: () => { const d = kDate(S.attD || dkey(TD())); pickDate(`${d.getDate()} ${MON[d.getMonth()]}`, v => { const t = dkDate(v); if (t > TD()) { hud('Can’t mark a future day', 'alert'); return; } S.attD = dkey(t); refresh(); }, 'Attendance for'); },
  attDay: a => { const p = a.dataset.p, k = a.dataset.k, d = kDate(k); actionSheet(`${PP(p).name} · ${d.getDate()} ${MON[d.getMonth()]}`, [['P', 'Present'], ['H', 'Half day'], ['A', 'Absent'], ['', 'Clear']].map(([v, l]) => [l, () => { ATT[k] = ATT[k] || {}; if (v) ATT[k][p] = v; else delete ATT[k][p]; refresh(); }])); },
  addWorker: () => { S.wkPay = 'day'; sheet(`<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>Add worker</b><a data-act="addWorkerOk" style="background:var(--tint);color:#fff">${ic('check')}</a></div>${group([`<div class="row"><span class="lbl">Name</span><input id="wk-n" placeholder="e.g. Ramesh"></div>`, `<div class="row"><span class="lbl">Work</span><input id="wk-r" placeholder="e.g. Helper · packing"></div>`])}<div class="sec-h">Paid</div><div class="chips">${[['day', 'Daily wage'], ['month', 'Monthly']].map(([v, l]) => `<button class="chip ${v === S.wkPay ? 'on' : ''}" onclick="S.wkPay='${v}';[...this.parentNode.children].forEach(b=>b.classList.toggle('on',b===this))">${l}</button>`).join('')}</div>${group([`<div class="row"><span class="lbl">Amount ₹</span><input id="wk-a" inputmode="numeric" placeholder="per day or per month"></div>`])}<div style="height:16px"></div>`); setTimeout(() => $('#wk-n') && $('#wk-n').focus(), 420); },
  addWorkerOk: () => { const n = $('#wk-n').value.trim(); if (!n) { hud('Enter the name', 'alert'); return; } WORKERS.push({ id: 'w' + Date.now().toString(36), name: n, role: $('#wk-r').value.trim() || 'Worker', pay: S.wkPay || 'day', rate: +$('#wk-a').value.replace(/\D/g, '') || 0 }); closeOv(); refresh(); hud('Worker added'); },
  workerDel: a => { const w = WORKERS.find(x => x.id === a.dataset.p); actionSheet(`Remove ${w.name}?`, [['Remove worker', () => { w.left = true; navR('/att/pay'); hud('Removed'); }, 'red']]); },
  salRate: a => { const p = PP(a.dataset.p); sheet(`<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>${p.pay === 'day' ? 'Daily wage' : 'Monthly salary'}</b><a data-act="salRateOk" data-p="${p.id}" style="background:var(--tint);color:#fff">${ic('check')}</a></div>${group([`<div class="row"><span class="lbl">${esc(p.name)} ₹</span><input id="sr-a" inputmode="numeric" value="${p.rate}"></div>`])}<div class="sec-f">Changes this month’s and later salary.</div><div style="height:16px"></div>`); setTimeout(() => $('#sr-a') && $('#sr-a').select(), 420); },
  salRateOk: a => { const id = a.dataset.p, v = +$('#sr-a').value.replace(/\D/g, '') || 0, s = STAFF.find(x => x.id === id), w = WORKERS.find(x => x.id === id); if (s) s.sal = v; if (w) w.rate = v; closeOv(); refresh(); hud('Saved'); },
  advGive: a => { const p = PP(a.dataset.p); sheet(`<div class="sheet-h"><a data-act="closeOv">${ic('x')}</a><b>Advance to ${esc(p.name)}</b><a data-act="advOk" data-p="${p.id}" style="background:var(--tint);color:#fff">${ic('check')}</a></div>${group([`<div class="row"><span class="lbl">Amount ₹</span><input id="ad-a" inputmode="numeric" placeholder="e.g. 2000"></div>`])}<div class="sec-f">Taken off from this month’s salary.</div><div style="height:16px"></div>`); setTimeout(() => $('#ad-a') && $('#ad-a').focus(), 420); },
  advOk: a => { const v = +$('#ad-a').value.replace(/\D/g, '') || 0; if (!v) { hud('Enter the amount', 'alert'); return; } ADV.unshift({ id: nextNo(ADV, 'AD-', 3), p: a.dataset.p, m: mkey(TD()), amt: v, d: TODAY }); closeOv(); S.payM = mkey(TD()); refresh(); hud('Advance saved'); },
  salPaid: a => { const id = a.dataset.p, mk = S.payM || mkey(TD()); actionSheet('Paid by', ['Cash', 'Bank', 'UPI'].map(m => [m, () => { const x = payOf(id, mk), sid = nextNo(SALPAY, 'SL-', 4); SALPAY.unshift({ id: sid, p: id, m: mk, amt: x.net, gross: x.gross, adv: x.adv, days: x.paidDays, P: x.P, H: x.H, A: x.A, sun: x.sun, rate: x.p.rate, pay: x.p.pay, d: TODAY, mode: m }); navR('/doc/slip/' + sid); setTimeout(() => hud('Salary paid'), 450); }])); },
});

/* ================= 1.2: store — anyone can look at the styles and ask for a sample or place an order (no account, no prices) ================= */
const STEPS3 = (cls = '') => `<div class="steps3 ${cls}"><div><i>1</i><b>Select</b><span>Pick a style</span></div><div><i>2</i><b>Get sample</b><span>Check it in hand</span></div><div><i>3</i><b>Place order</b><span>We make &amp; send</span></div></div>`;
const shopVis = () => STYLES.slice().sort((a, b) => (b.ph ? 1 : 0) - (a.ph ? 1 : 0));
const scard = s => `<div class="pcard" data-go="/shop/p/${s.id}"><div class="pim">${s.ph ? `<img src="assets/p/${s.ph}.webp" alt="">` : `<span style="color:${GROUPS.find(g => g.id === s.grp).c}">${ic('shirt')}</span>`}</div><b class="notr">${esc(s.label)}</b><span>${s.id} · ${esc(s.cat)}</span></div>`;
const MG_WA = () => (FIRMS[0].phone || '').replace(/\D/g, '');
const shopHelp = () => group([row({ icon: 'phone', cls: 'c-green', t: 'Call Mangla', s: FIRMS[0].phone, act: 'shopCall' }), row({ icon: 'msg', cls: 'c-green', t: 'WhatsApp us', s: 'Photos, colours, bulk orders', act: 'shopWa' }), row({ icon: 'bag', cls: 'c-blue', t: 'Need something else?', s: 'Tell us what you need', go: '/shop/ask/any' })], 'Talk to us');
route(/^\/shop$/, () => {
  const q = (S.shopQ || '').trim().toLowerCase(), vis = shopVis(); if (!S.shopG) S.shopG = 'all';
  const res = q ? vis.filter(s => `${s.label} ${s.id} ${s.cat} ${s.mat} ${(s.colours || []).join(' ')}`.toLowerCase().includes(q)) : null, list = vis.filter(s => S.shopG === 'all' || s.grp === S.shopG);
  return {
    title: 'Store', noTabs: true, cls: 'shop', back: ['Welcome', '/login'],
    note: ['Store (no sign-in)', `What shops, dealers and companies see: all ${vis.length} styles from the price list with photos, but no prices. Three easy steps: select, get a sample, place order. Every request comes into Sales → Leads (source: App) with an alert for Mishra ji.`],
    body: `${STEPS3()}${search('shopQ', 'Search: rain suit, ladies coat, kids…')}
    ${res ? `<div class="sec-h">${res.length} found</div><div class="mgrid">${res.map(scard).join('')}</div>` : `
    <div class="chips" style="flex-wrap:nowrap;overflow-x:auto">${[['all', 'All']].concat(GROUPS.map(g => [g.id, g.name])).map(([k, l]) => `<button class="chip ${S.shopG === k ? 'on' : ''}" data-act="set" data-k="shopG" data-v="${k}">${l}</button>`).join('')}</div>
    <div class="mgrid">${list.map(scard).join('')}</div>`}
    ${shopHelp()}<div class="sec-f" style="text-align:center;padding:6px 30px 40px">${esc(FIRMS[0].addr)}</div>`,
  };
});
route(/^\/shop\/p\/([\w-]+)$/, id => {
  const s = STY(id);
  return {
    title: s.label, back: ['Store', '/shop'], noTabs: true, large: false,
    note: ['Store · style', 'Big photo, model, fabric, sizes, colours and packing. Two big buttons: Get sample (one piece to check) and Place order. WhatsApp opens a chat with Mangla. No prices — Mangla calls back with the rate for the buyer type.'],
    body: `<div class="bigph">${s.ph ? `<img src="assets/p/${s.ph}.webp" alt="">` : `<span style="--c:${GROUPS.find(g => g.id === s.grp).c}">${ic('shirt')}</span>`}</div>
    <div class="edh"><h2 class="notr">${esc(s.label)}</h2><div>${s.id} · ${esc(s.cat)}</div></div>
    ${group([row({ t: 'Fabric', v: esc(s.mat) }), row({ t: 'Sizes', v: s.sizes.join(' / ') }), row({ t: 'Colours', v: (s.colours || []).length ? s.colours.join(', ') : 'On request' }), row({ t: 'Packing', v: `${s.pouch} · ${s.box} pcs/box` }), row({ t: 'Minimum order', v: `1 box (${s.box} pcs)` }), row({ t: 'Sample', v: '1 piece · 3–5 days' })])}
    <div style="height:110px"></div>`,
    float: `<div class="shopbar s3"><button class="btn w" data-act="shopWa" data-s="${s.id}" aria-label="WhatsApp">${ic('msg')}</button><button class="btn w" data-go="/shop/ask/${s.id}?k=sample">Get sample</button><button class="btn p" data-go="/shop/ask/${s.id}?k=order">Place order</button></div>`,
  };
});
route(/^\/shop\/ask\/([\w-]+)$/, id => {
  const s = id === 'any' ? null : STY(id), k = Q.get('k') || 'ask'; if (FRESH) S.shopKind = S.shopKind || 'retail';
  const T = { sample: ['Get a sample', 'Send sample request', 'Colour and size you want, where to send…'], order: ['Place order', 'Send order', 'Colours, sizes, boxes, need by…'], ask: ['Send enquiry', 'Send enquiry', 'What do you need? Style, quantity, colour…'] }[k] || [];
  return {
    title: T[0], back: ['Back', s ? '/shop/p/' + id : '/shop'], noTabs: true, large: false,
    note: ['Store · ' + T[0].toLowerCase(), 'Short form, no account. Sending makes a New lead in Sales → Leads (source: App, marked Sample or Order) and an alert for Mishra ji. Until the server is connected, the phone also sends it to Mangla on WhatsApp.'],
    body: `${s ? `<div class="card" style="display:flex;gap:12px;align-items:center">${thumb(s.id)}<div><b class="notr">${esc(s.label)}</b><div style="color:var(--l2);font-size:14px">${s.id} · ${esc(s.cat)}</div></div></div>` : ''}
    <div class="sec-h">I am a</div>${seg('shopKind', [['retail', 'Shop'], ['dist', 'Dealer'], ['inst', 'Company']])}
    ${group([`<div class="row"><span class="lbl">Firm</span><input id="sa-co" placeholder="Shop / company name"></div>`, `<div class="row"><span class="lbl">Your name</span><input id="sa-who"></div>`, `<div class="row"><span class="lbl">Mobile</span><input id="sa-ph" inputmode="tel" placeholder="10-digit mobile"></div>`, `<div class="row"><span class="lbl">City</span><input id="sa-city"></div>`])}
    ${group([k === 'sample' ? '' : `<div class="row"><span class="lbl">Quantity</span><input id="sa-qty" inputmode="numeric" placeholder="e.g. 5 boxes"></div>`, `<div class="row col"><textarea id="sa-msg" placeholder="${T[2]}"></textarea></div>`].filter(Boolean), k === 'sample' ? 'Your sample' : 'What you need')}
    <div class="btns"><button class="btn p" data-act="shopSend" data-s="${s ? s.id : ''}" data-k="${k}">${T[1]}</button></div><div class="sec-f" style="text-align:center">${k === 'sample' ? 'Mangla will call to confirm the address. The sample reaches you in 3–5 days.' : 'Mangla will call you within one working day.'}</div><div style="height:30px"></div>`,
  };
});
route(/^\/shop\/sent$/, () => {
  const l = LEADS.find(x => x.id === Q.get('l')) || LEADS[0], k = l.kind;
  return {
    title: 'Sent', noTabs: true, noNav: true,
    note: ['Store · sent', 'The buyer sees this. In Mishra ji’s app it is already a New lead under Sales → Leads, with an alert.'],
    body: `<div class="sent"><span>${ic('check')}</span><h2>${k === 'sample' ? 'Sample request sent' : k === 'order' ? 'Order sent' : 'Enquiry sent'}</h2><p>Thank you${l.who2 && l.who2 !== '—' ? ', ' + esc(l.who2) : ''}. Mangla will call you on ${esc(l.phone)} within one working day${k === 'sample' ? ' to confirm where to send the sample' : k === 'order' ? ' with the rate and dispatch date' : ''}.</p>
    <div class="btns" style="width:100%"><button class="btn p" data-go="/shop">See more styles</button>${window.NATIVE ? '' : `<button class="btn w" data-go="/s/lead/${l.id}">Mockup: see it in Mishra ji’s app</button>`}</div></div>`,
  };
});
Object.assign(ACT, {
  shopCall: () => openUrl('tel:+' + MG_WA()),
  shopWa: a => { const s = a && a.dataset && a.dataset.s ? STY(a.dataset.s) : null; openUrl(`https://wa.me/${MG_WA()}?text=${encodeURIComponent(s ? `Hello Mangla, I want to know about ${s.label} (${s.id}).` : 'Hello Mangla, I want to know about your rainwear.')}`); },
  shopSend: a => {
    const v = id => (($('#' + id) || {}).value || '').trim(), ph = v('sa-ph').replace(/\D/g, ''), who = v('sa-who'), co = v('sa-co'), city = v('sa-city'), k = a.dataset.k, s = a.dataset.s ? STY(a.dataset.s) : null;
    if (!who && !co) { hud('Enter your name', 'alert'); return; }
    if (ph.length < 10) { hud('Enter a 10-digit mobile', 'alert'); return; }
    const lab = k === 'sample' ? 'Sample request' : k === 'order' ? 'Order' : 'Enquiry', qty = v('sa-qty'), msg = v('sa-msg');
    const need = `${lab}${s ? ': ' + s.label + ' (' + s.id + ')' : ''}${qty ? ' · ' + qty : ''}${msg ? ' · ' + msg : ''}`, id = nextNo(LEADS, 'L-', 3);
    const sm = (PARTIES.find(p => p.area && city && p.area.toLowerCase().includes(city.toLowerCase())) || {}).sm || 'amit';
    NAMES_RE = null;
    LEADS.unshift({ id, name: co || who, who2: who || '—', city: city || '—', state: '', phone: '+91 ' + ph.slice(-10), src: 'App', type: S.shopKind || 'retail', need, val: k === 'order' && s ? s.wsp * s.box * (parseInt(qty) || 1) : 0, stage: 'new', sm, next: TODAY, kind: k, log: [[TODAY, `${lab} from the app`]] });
    ALERTS.unshift({ c: 'b', icon: k === 'order' ? 'bag' : 'spark', t: k === 'sample' ? 'Sample request from app' : k === 'order' ? 'New order from app' : 'New enquiry from app', s: `${co || who}${city ? ', ' + city : ''}${s ? ' · ' + s.label : ''}`, time: nowTime(), go: '/s/lead/' + id, day: 'Today' });
    if (window.INQ_SYNC) window.INQ_SYNC(LEADS[0]);
    else if (window.NATIVE) openUrl(`https://wa.me/${MG_WA()}?text=${encodeURIComponent(`*${lab} from the Mangla app*\n${s ? `${s.label} (${s.id})\n` : ''}${qty ? 'Quantity: ' + qty + '\n' : ''}${msg ? msg + '\n' : ''}— ${who}${co ? ', ' + co : ''}${city ? ', ' + city : ''}\nMobile ${ph}`)}`);   /* until the server: the request also reaches Mangla on WhatsApp */
    window.ehnSave && window.ehnSave();
    navR('/shop/sent?l=' + id);
  },
  signin: () => nav('/signin'),
});
/* sample: last month's salary already paid on the 1st (only when nothing is saved yet) */
if (!SALPAY.length) { const pm = mkey(new Date(TD().getFullYear(), TD().getMonth() - 1, 15)); PEOPLE().forEach((p, i) => { const x = payOf(p.id, pm); SALPAY.push({ id: 'SL-' + String(29 + i).padStart(4, '0'), p: p.id, m: pm, amt: x.net, gross: x.gross, adv: x.adv, days: x.paidDays, P: x.P, H: x.H, A: x.A, sun: x.sun, rate: p.rate, pay: p.pay, d: `1 ${MON[TD().getMonth()]}`, mode: p.pay === 'day' ? 'Cash' : 'Bank' }); }); SALPAY.reverse(); }

/* ================= chrome: tab bar, index, notes ================= */
function updateBadges() {
  const a = $('#tb-alerts'), t = $('#tb-tasks');
  if (a) { const n = ALERTS.filter(x => x.day === 'Today').length; a.textContent = n; a.style.display = n ? '' : 'none'; }
  if (t) { const n = TASKS.filter(x => x.who === ME && !x.done).length; t.textContent = n; t.style.display = n ? '' : 'none'; }
}
$('#tabbar').innerHTML = [['home', 'home', 'Home', '/'], ['tasks', 'tasks', 'Tasks', '/tasks'], ['alerts', 'bell', 'Alerts', '/alerts'], ['me', 'user', 'Me', '/me']].map(([k, i, l, g]) => `<div class="tab" data-tab="${k}" data-go="${g}">${ic(i)}${l}${k === 'alerts' ? '<span class="tbadge" id="tb-alerts"></span>' : k === 'tasks' ? '<span class="tbadge" id="tb-tasks"></span>' : ''}</div>`).join('');
updateBadges();
const INDEX = [
  ['Start', [['Welcome', '/login'], ['Sign in', '/signin'], ['Home', '/'], ['Low stock', '/low']]],
  ['Store (no sign-in)', [['Store', '/shop'], ['Style', '/shop/p/MGF-101'], ['Get sample', '/shop/ask/MGF-101?k=sample'], ['Place order', '/shop/ask/MGF-101?k=order']]],
  ['Attendance & salary', [['Attendance', '/att'], ['Salary', '/att/pay'], ['Person', '/att/p/amit'], ['Salary slip', '/doc/slip/SL-0041']]],
  ['Production', [['Production', '/p'], ['Raw material', '/p/raw'], ['Raw material item', '/p/raw/zip'], ['Purchase orders', '/p/po'], ['PO approval', '/p/po/PO-0144'], ['New PO', '/p/po/new?item=dty'], ['Production plan', '/p/plan'], ['New plan', '/p/plan/new'], ['Cutting (new lot)', '/p/cut/new'], ['Lots', '/p/lots'], ['Lot tracker', '/p/lot/LOT-2417'], ['Karigar job work', '/p/karigar'], ['Karigar profile', '/p/karigar/k1'], ['Daily packing', '/p/daily'], ['Finished goods', '/p/fg'], ['Style stock', '/p/fg/MGF-141'], ['Costing Lab (PIN)', '/p/cost']]],
  ['Sales', [['Sales', '/s'], ['Leads (LMS)', '/s/leads'], ['Lead detail', '/s/lead/L-118'], ['New lead', '/s/lead/new'], ['Distributors', '/s/parties/dist'], ['Party profile', '/s/party/v1'], ['Visit check-in', '/s/visit/v5'], ['Take order', '/s/order/v4'], ['Orders', '/s/orders'], ['Order detail', '/s/orders/SO-2206'], ['Season booking', '/s/booking'], ['Catalogue', '/s/cat'], ['Style card', '/s/cat/MGF-114'], ['Salesman map', '/s/track'], ['Beat plan', '/s/beat'], ['Daily sales report', '/s/dpr'], ['Challans', '/s/challan'], ['New dispatch challan', '/s/challan/new?order=SO-2204']]],
  ['Accounting', [['Accounting', '/a'], ['Bills', '/a/bills'], ['New bill', '/a/bills/new?order=SO-2206'], ['Bill PDF', '/doc/bill/MI%2F26-27%2F0386'], ['Receipts', '/a/pay'], ['Receive payment', '/a/pay/new?party=v2'], ['Udhari', '/a/udhari'], ['Karigar wages', '/a/wages'], ['Reports', '/a/reports'], ['Documents', '/docs']]],
  ['Digital', [['Digital', '/d'], ['SMM calendar', '/d/cal'], ['CEO requests', '/d/req'], ['Agency bills', '/d/bills']]],
  ['Everyone', [['Tasks', '/tasks'], ['New task', '/tasks/new'], ['Alerts', '/alerts'], ['Me & settings', '/me'], ['Users & access', '/me/users'], ['User login', '/me/users/amit'], ['Styles & price list', '/me/styles'], ['Party-type rates', '/me/prices'], ['Custom fields', '/me/fields'], ['Firm details', '/me/company']]],
];
$('#index').innerHTML = INDEX.map(([h, l]) => `<h4>${h}</h4>${l.map(([t, g]) => `<a data-go="${g}" data-path="${g}">${t}</a>`).join('')}`).join('') + `<p class="hint">Tip: click inside the phone like a real app. Back arrows, tabs and buttons all work.</p>`;
document.body.classList.add('theme-a');
function setNotes(s, p) {
  const [t, b] = s.note || [s.title || 'Screen', ''];
  $('#n-title').textContent = t; $('#n-body').innerHTML = `<p>${b}</p>`; $('#mininote').innerHTML = `<b>${t}</b><br>${b}`;
  const full = location.hash.slice(1) || '/';
  $$('#index a').forEach(a => a.classList.toggle('on', a.dataset.path === full || (a.dataset.path === p && !$$('#index a').some(x => x.dataset.path === full))));
  document.title = `mangla1 — ${t}`;
}
function fit() {
  const d = $('#device'), w = $('#devwrap');
  if (innerWidth <= 600) { d.style.transform = ''; w.style.width = ''; w.style.height = ''; return; }
  const sc = Math.min(1, (innerHeight - 48) / 874);
  d.style.transform = `scale(${sc})`; w.style.width = 415 * sc + 'px'; w.style.height = 874 * sc + 'px';
}
addEventListener('resize', fit); fit();
go();
