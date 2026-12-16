/* mangla1 mockup — sample data.
   Styles, model numbers, materials, sizes, packing, WSP and MRP come from the company's Price List 2026-27 (styles.js).
   Everything else (stock, parties, karigars, raw material, costs) is made-up sample data for the mockup. */
'use strict';

function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const R1 = rng(1612);
const TODAY = (() => { const t = new Date(); return `${t.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][t.getMonth()]}`; })();   /* real date (sample rows keep their own dates) */

/* style groups as on the price list */
const GROUPS = [
  { id: 'gents', name: 'Gents Rain Suits', c: '#0B6FB8' },
  { id: 'ladies', name: 'Ladies Suits & Coats', c: '#D7336C' },
  { id: 'kids', name: 'Kids', c: '#F2A900' },
  { id: 'coat', name: 'Gents Long Coats', c: '#13244A' },
  { id: 'pants', name: 'Pants & Bermuda', c: '#6E6E73' },
];
/* every style keeps its own name; a style with no name on the list shows its code */
STYLES.forEach(s => {
  s.label = s.name ? s.name : s.id.replace('MGF-', 'Style ');
  if (!s.colours.length) s.colours = s.grp === 'ladies' ? ['Pink', 'Sky'] : s.grp === 'kids' ? ['Blue', 'Red'] : ['Navy', 'Black'];
  s.colours = s.colours.slice(0, 3);
  s.gst = 5;
});

/* finished goods: one line per style × colour × size, counted in pieces, shown in boxes */
const SKUS = [];
STYLES.forEach(st => st.colours.forEach(col => st.sizes.forEach(sz => {
  const box = st.box;
  let qty = Math.round(R1() * 7) * box + Math.round(R1() * (box / 6)) * 6;
  if (R1() < 0.13) qty = Math.round(R1() * 2) * 6;
  SKUS.push({ id: `${st.id}|${col}|${sz}`, st: st.id, col, size: sz, qty, min: box * 2 });
})));

/* party types: rate = WSP × k (editable in Me → Price lists) */
const VT = [
  { id: 'dist', name: 'Distributor', k: 0.94, icon: 'network', cls: 'c-blue' },
  { id: 'whole', name: 'Wholesaler', k: 1.00, icon: 'store', cls: 'c-indigo' },
  { id: 'retail', name: 'Retailer', k: 1.12, icon: 'bag', cls: 'c-orange' },
  { id: 'inst', name: 'Institutional', k: 1.05, icon: 'inst', cls: 'c-teal' },
];

const SUP = {
  surat: 'Shree Ji Fabrics, Surat', dty: 'Laxmi Synthetics, Surat', pvc: 'Royal PVC Coaters, Delhi', zip: 'YKK Point, Gandhi Nagar',
  trim: 'Bansal Trims, Delhi', thr: 'Vardhman Threads, Ludhiana', pack: 'Mundka Packaging, Delhi', lab: 'Print Tech, Bahadurgarh',
};
const RAWCATS = ['Fabric', 'Trims', 'Thread', 'Labels', 'Packing'];
let RAW = [];
const r = (id, name, cat, qty, unit, min, sup, last, rate) => RAW.push({ id, name, cat, qty, unit, min, sup: SUP[sup], last, rate, receipts: 1 });
r('mc', 'Polyester MC', 'Fabric', 6400, 'm', 3000, 'surat', '9 Dec', 46);
r('dty', 'DTY Rib Polyester', 'Fabric', 2150, 'm', 2500, 'dty', '4 Dec', 58);
r('taf', 'Taffeta 190T PVC coated', 'Fabric', 5200, 'm', 2500, 'pvc', '11 Dec', 39);
r('butter', 'Butter PVC', 'Fabric', 1850, 'm', 1500, 'pvc', '11 Dec', 34);
r('nylon', 'Nylon Hypora', 'Fabric', 640, 'm', 400, 'surat', '28 Nov', 92);
r('print', 'Printed polyester (ladies)', 'Fabric', 920, 'm', 800, 'surat', '2 Dec', 64);
r('lining', 'Mesh lining', 'Fabric', 1300, 'm', 800, 'surat', '2 Dec', 22);
r('zip', 'Nylon zip #5 · 26"', 'Trims', 2600, 'pcs', 3000, 'zip', '7 Dec', 9.5);
r('btn', 'Press button (set)', 'Trims', 18400, 'pcs', 10000, 'trim', '7 Dec', 0.8);
r('velcro', 'Velcro 1"', 'Trims', 620, 'm', 500, 'trim', '30 Nov', 7);
r('elastic', 'Elastic 1"', 'Trims', 2900, 'm', 1500, 'trim', '30 Nov', 4.5);
r('cord', 'Hood drawcord', 'Trims', 3400, 'm', 2000, 'trim', '30 Nov', 2.2);
r('stop', 'Cord stopper', 'Trims', 5200, 'pcs', 3000, 'trim', '30 Nov', 1.1);
r('refl', 'Reflective tape 1"', 'Trims', 980, 'm', 1200, 'trim', '24 Nov', 11);
r('seam', 'Seam sealing tape', 'Trims', 14000, 'm', 8000, 'pvc', '11 Dec', 1.6);
r('thread', 'Thread cone 40/2', 'Thread', 210, 'cones', 150, 'thr', '5 Dec', 68);
r('woven', 'MANGLA woven label', 'Labels', 7400, 'pcs', 5000, 'lab', '1 Dec', 0.9);
r('size', 'Size labels (all sizes)', 'Labels', 9100, 'pcs', 5000, 'lab', '1 Dec', 0.3);
r('tag', 'Hang tag with MRP', 'Labels', 1900, 'pcs', 3000, 'lab', '21 Nov', 1.4);
r('pp', 'PP pouch (printed)', 'Packing', 6200, 'pcs', 4000, 'pack', '8 Dec', 3.2);
r('sf', 'SF pouch (printed)', 'Packing', 1450, 'pcs', 1000, 'pack', '8 Dec', 5.5);
r('poly', 'Poly bag 14×18', 'Packing', 9800, 'pcs', 5000, 'pack', '8 Dec', 0.7);
r('c36', 'Carton · 36 pcs', 'Packing', 160, 'pcs', 120, 'pack', '8 Dec', 38);
r('c48', 'Carton · 48 pcs', 'Packing', 90, 'pcs', 100, 'pack', '8 Dec', 42);
r('c60', 'Carton · 60 pcs', 'Packing', 70, 'pcs', 50, 'pack', '8 Dec', 46);
r('c24', 'Carton · 24 pcs', 'Packing', 40, 'pcs', 30, 'pack', '8 Dec', 34);
r('tape', 'BOPP tape roll', 'Packing', 46, 'rolls', 30, 'pack', '8 Dec', 55);

/* per-piece use of material, by style group (sample — set per style in the Costing Lab) */
const FABRIC_OF = s => /Nylon/i.test(s.mat) ? 'nylon' : /Print/i.test(s.mat) ? 'print' : /Butter/i.test(s.mat) ? 'butter' : /DTY/i.test(s.mat) ? 'dty' : /Taffeta|PVC/i.test(s.mat) && !/MC/.test(s.mat) ? 'taf' : 'mc';
const USE = {
  gents: { fab: 3.2, zip: 1, btn: 4, elastic: 0.9, cord: 1.2, stop: 2, seam: 6, thread: 0.04 },
  ladies: { fab: 3.0, zip: 1, btn: 5, elastic: 0.8, cord: 1.1, stop: 2, seam: 5.5, thread: 0.04 },
  kids: { fab: 1.9, zip: 1, btn: 3, elastic: 0.6, cord: 0.8, stop: 2, seam: 3.5, thread: 0.03 },
  coat: { fab: 2.7, zip: 0, btn: 7, elastic: 0, cord: 1.1, stop: 2, seam: 4.5, thread: 0.03 },
  pants: { fab: 1.4, zip: 0, btn: 1, elastic: 0.9, cord: 0, stop: 0, seam: 2.5, thread: 0.02 },
};

const ALL = ['Production', 'Sales', 'Accounting', 'Digital', 'Costing Lab'];
const STAFF = [
  { id: 'nm', name: 'N Mishra', role: 'CEO', ini: 'NM', c: '#0B6FB8', access: ALL, login: '90506 66063', pw: 'mg@4471', st: 'Active' },
  { id: 'rakesh', name: 'Rakesh', role: 'Production manager', ini: 'RK', c: '#34C759', access: ALL, login: '90506 61120', pw: 'mg@5520', st: 'Active' },
  { id: 'salim', name: 'Salim', role: 'Cutting master', ini: 'SM', c: '#FF9500', access: ALL, login: '90506 61257', pw: 'mg@5939', st: 'Active' },
  { id: 'sonu', name: 'Sonu', role: 'Store keeper', ini: 'SN', c: '#5856D6', access: ALL, login: '90506 61394', pw: 'mg@6358', st: 'Active' },
  { id: 'deepak', name: 'Deepak', role: 'Packing & dispatch', ini: 'DP', c: '#30B0C7', access: ALL, login: '90506 61531', pw: 'mg@6777', st: 'Active' },
  { id: 'amit', name: 'Amit', role: 'Sales · Delhi NCR', ini: 'AK', c: '#FF2D55', access: ALL, login: '90506 61668', pw: 'mg@7196', st: 'Active' },
  { id: 'vivek', name: 'Vivek', role: 'Sales · Punjab & HP', ini: 'VS', c: '#A2845E', access: ALL, login: '90506 61805', pw: 'mg@7615', st: 'Active' },
  { id: 'rahul', name: 'Rahul', role: 'Sales · UP & Uttarakhand', ini: 'RY', c: '#FF6F3C', access: ALL, login: '90506 61942', pw: 'mg@8034', st: 'Active' },
  { id: 'neelam', name: 'Neelam', role: 'Accounts', ini: 'NS', c: '#8E8E93', access: ALL, login: '90506 62079', pw: 'mg@8453', st: 'Active' },
  { id: 'kajal', name: 'Kajal', role: 'Digital', ini: 'KJ', c: '#AF52DE', access: ALL, login: '90506 62216', pw: 'mg@8872', st: 'Active' },
];

/* job-work stitching units (karigar / thekedar) — paid per piece */
let KARIGARS = [
  { id: 'k1', rej: 1.8, name: 'Imran Stitching Unit', who: 'Imran Bhai', area: 'Bahadurgarh', machines: 14, phone: '+91 98120 44871', rate: { gents: 42, ladies: 46, kids: 26, coat: 34, pants: 14 }, paid: '12 Dec' },
  { id: 'k2', rej: 3.6, name: 'Ravi Tailors', who: 'Ravi Kumar', area: 'Mundka', machines: 9, phone: '+91 98990 21456', rate: { gents: 40, ladies: 44, kids: 25, coat: 32, pants: 13 }, paid: '12 Dec' },
  { id: 'k3', rej: 2.4, name: 'Sabir Garments', who: 'Sabir Ali', area: 'Tikri Kalan', machines: 6, phone: '+91 97284 66310', rate: { gents: 41, ladies: 45, kids: 25, coat: 33, pants: 14 }, paid: '5 Dec' },
  { id: 'k4', rej: 1.2, name: 'In-house line', who: 'Rakesh (supervisor)', area: 'Factory', machines: 18, phone: '+91 90506 61120', rate: { gents: 0, ladies: 0, kids: 0, coat: 0, pants: 0 }, paid: '', inhouse: true },
];

/* lots: cut → stitching (karigar) → sealing & checking → packed */
const STAGES = [['cut', 'Cut'], ['stitch', 'Stitching'], ['check', 'Sealing & checking'], ['packed', 'Packed']];
let LOTS = [
  { id: 'LOT-2418', st: 'MGF-141', col: 'Navy', sz: { L: 72, XL: 108, XXL: 72 }, cut: '16 Dec', by: 'salim', fab: 806, stage: 'cut', k: '', out: '', back: 0, rej: 0 },
  { id: 'LOT-2417', st: 'MGF-105', col: 'Black', sz: { L: 108, XL: 144, XXL: 108 }, cut: '15 Dec', by: 'salim', fab: 1152, stage: 'stitch', k: 'k1', out: '15 Dec', back: 120, rej: 0 },
  { id: 'LOT-2416', st: 'MGF-162', col: 'Navy', sz: { L: 48, XL: 96, XXL: 48 }, cut: '14 Dec', by: 'salim', fab: 576, stage: 'stitch', k: 'k2', out: '14 Dec', back: 0, rej: 0 },
  { id: 'LOT-2415', st: 'MGF-123', col: 'Blue', sz: { S: 96, M: 96, L: 96 }, cut: '13 Dec', by: 'salim', fab: 547, stage: 'stitch', k: 'k3', out: '13 Dec', back: 180, rej: 0 },
  { id: 'LOT-2414', st: 'MGF-147', col: 'Navy', sz: { L: 72, XL: 72, XXL: 72 }, cut: '12 Dec', by: 'salim', fab: 691, stage: 'check', k: 'k1', out: '12 Dec', back: 216, rej: 4 },
  { id: 'LOT-2413', st: 'MGF-101', col: 'Navy', sz: { L: 72, XL: 108, XXL: 72 }, cut: '11 Dec', by: 'salim', fab: 806, stage: 'packed', k: 'k4', out: '11 Dec', back: 252, rej: 2 },
  { id: 'LOT-2412', st: 'MGF-150', col: 'Printed', sz: { L: 36, XL: 72, XXL: 36 }, cut: '10 Dec', by: 'salim', fab: 432, stage: 'packed', k: 'k2', out: '10 Dec', back: 144, rej: 0 },
];

/* production plan — what to cut next */
let PLANS = [
  { id: 'PL-118', st: 'MGF-114', col: 'Navy', sz: { L: 72, XL: 108, XXL: 72 }, who: 'salim', due: 'Today', when: 'today', status: 'To do' },
  { id: 'PL-117', st: 'MGF-141', col: 'Navy', sz: { L: 72, XL: 108, XXL: 72 }, who: 'salim', due: 'Today', when: 'today', status: 'Done', lot: 'LOT-2418' },
  { id: 'PL-119', st: 'MGF-157', col: 'Black', sz: { L: 48, XL: 72, XXL: 48 }, who: 'salim', due: 'Thu 17 Dec', when: 'week', status: 'To do' },
  { id: 'PL-120', st: 'MGF-127', col: 'Pink', sz: { 46: 60, 48: 120, 50: 60 }, who: 'salim', due: 'Sat 19 Dec', when: 'week', status: 'To do' },
];

/* daily packing — supervisor enters packed pieces; adds to finished goods and takes packing material out */
let DAILY = [
  { id: 'DP-0331', date: '16 Dec', time: '12:40 PM', lot: 'LOT-2413', st: 'MGF-101', col: 'Navy', sz: { L: 72, XL: 106, XXL: 72 }, who: 'deepak' },
  { id: 'DP-0330', date: '15 Dec', time: '6:10 PM', lot: 'LOT-2412', st: 'MGF-150', col: 'Printed', sz: { L: 36, XL: 72, XXL: 36 }, who: 'deepak' },
  { id: 'DP-0329', date: '15 Dec', time: '11:30 AM', lot: 'LOT-2409', st: 'MGF-142', col: 'Grey', sz: { L: 72, XL: 72, XXL: 72 }, who: 'deepak' },
];

let PARTIES = [];
const v = (id, name, type, area, state, bal, avg, last, next, season, owner, sm) => PARTIES.push({ id, name, type, area, state, bal, avg, last, next, season, owner, sm, phone: '+91 98' + String(110 + PARTIES.length * 41).slice(-3) + ' ' + String(30211 + PARTIES.length * 877).slice(-5) });
v('v1', 'Gupta Rainwear House', 'dist', 'Sadar Bazar, Delhi', 'Delhi', 284000, 24, '14 Dec', '21 Dec', 1250000, 'Raj Gupta', 'amit');
v('v2', 'Bombay Rain Centre', 'dist', 'Dadar, Mumbai', 'Maharashtra', 412000, 38, '2 Dec', '6 Jan', 1840000, 'Kishore Shah', 'amit');
v('v3', 'Assam Traders', 'dist', 'Fancy Bazar, Guwahati', 'Assam', 196000, 52, '20 Nov', '18 Dec', 960000, 'Bikash Das', 'rahul');
v('v4', 'Shiv Shakti Garments', 'whole', 'Gandhi Nagar, Delhi', 'Delhi', 92000, 14, '15 Dec', '22 Dec', 520000, 'Mukesh Jain', 'amit');
v('v5', 'Punjab Rainwear Co.', 'whole', 'Ghumar Mandi, Ludhiana', 'Punjab', 138000, 31, '11 Dec', '18 Dec', 610000, 'Harpreet Singh', 'vivek');
v('v6', 'Doon Raincoat Depot', 'whole', 'Paltan Bazar, Dehradun', 'Uttarakhand', 64000, 47, '28 Nov', '17 Dec', 340000, 'Anil Rawat', 'rahul');
v('v7', 'Lucknow Fashion Hub', 'whole', 'Aminabad, Lucknow', 'UP', 0, 9, '12 Dec', '19 Dec', 280000, 'Faizan Ahmed', 'rahul');
v('v8', 'Himachal Woollens & Rainwear', 'whole', 'Lower Bazar, Shimla', 'HP', 41000, 18, '10 Dec', '17 Dec', 190000, 'Vinod Thakur', 'vivek');
v('v9', 'New Mangal Store', 'retail', 'Bahadurgarh', 'Haryana', 8200, 7, '15 Dec', '22 Dec', 48000, 'Satish Mangal', 'amit');
v('v10', 'Rohtak Raincoat Point', 'retail', 'Rohtak', 'Haryana', 16400, 22, '9 Dec', '17 Dec', 62000, 'Pawan Kumar', 'amit');
v('v11', 'Sharma Cloth House', 'retail', 'Ambala Cantt', 'Haryana', 27000, 61, '18 Nov', '16 Dec', 55000, 'Rajiv Sharma', 'vivek');
v('v12', 'City Bike Accessories', 'retail', 'Karol Bagh, Delhi', 'Delhi', 0, 11, '13 Dec', '20 Dec', 36000, 'Aman Arora', 'amit');
v('v13', 'Delhi Traffic Police (store)', 'inst', 'Todapur, Delhi', 'Delhi', 156000, 72, '25 Nov', '18 Dec', 156000, 'Store officer', 'amit');
v('v14', 'Swiggy Delivery Partners NCR', 'inst', 'Gurugram', 'Haryana', 88000, 34, '6 Dec', '19 Dec', 420000, 'Procurement', 'amit');
v('v15', 'L&T Site Stores, Panipat', 'inst', 'Panipat', 'Haryana', 0, 15, '3 Dec', '21 Dec', 140000, 'Site store', 'vivek');

/* orders — lines are [sku, pcs] or [sku, pcs, rate]; season bookings carry a dispatch month */
let ORDERS = [
  { id: 'SO-2207', v: 'v1', date: '16 Dec', status: 'Booked', book: 'April', items: [['MGF-141|Navy|L', 144], ['MGF-141|Navy|XL', 216], ['MGF-141|Navy|XXL', 144], ['MGF-105|Black|XL', 216]] },
  { id: 'SO-2206', v: 'v4', date: '15 Dec', status: 'Pending', items: [['MGF-101|Navy|L', 36], ['MGF-101|Navy|XL', 72], ['MGF-108|Navy|XL', 72]] },
  { id: 'SO-2205', v: 'v2', date: '14 Dec', status: 'Booked', book: 'May', items: [['MGF-147|Navy|L', 216], ['MGF-147|Navy|XL', 216], ['MGF-162|Navy|XL', 144], ['MGF-150|Printed|XL', 108]] },
  { id: 'SO-2204', v: 'v14', date: '13 Dec', status: 'Packed', items: [['MGF-153|Navy|XL', 240], ['MGF-153|Navy|XXL', 240]] },
  { id: 'SO-2203', v: 'v5', date: '12 Dec', status: 'Pending', items: [['MGF-114|Navy|XL', 72], ['MGF-110|Black|XL', 72], ['MGF-136|Navy|L', 36]] },
  { id: 'SO-2202', v: 'v3', date: '10 Dec', status: 'Booked', book: 'March', items: [['MGF-122|Navy|L', 300], ['MGF-122|Navy|XL', 300], ['MGF-123|Blue|M', 192]] },
  { id: 'SO-2201', v: 'v7', date: '8 Dec', status: 'Dispatched', items: [['MGF-161|Printed|XL', 48], ['MGF-164|Plum|50', 60]] },
  { id: 'SO-2200', v: 'v8', date: '5 Dec', status: 'Delivered', items: [['MGF-157|Black|XL', 48], ['MGF-135|Navy|XL', 72]] },
];

let CHALLANS = [
  { id: 'DC-0412', type: 'sales', v: 'v7', date: '14 Dec', time: '4:20 PM', vehicle: 'HR 63 C 4521', trans: 'Shree Balaji Roadways', lr: 'LR 22781', order: 'SO-2201', items: [['MGF-161|Printed|XL', 48], ['MGF-164|Plum|50', 60]] },
  { id: 'DC-0411', type: 'sales', v: 'v8', date: '9 Dec', time: '11:05 AM', vehicle: 'HR 46 E 1187', trans: 'Himgiri Transport', lr: 'LR 9930', order: 'SO-2200', items: [['MGF-157|Black|XL', 48], ['MGF-135|Navy|XL', 72]] },
  { id: 'JW-0156', type: 'job', k: 'k1', date: '15 Dec', time: '10:30 AM', vehicle: 'Tempo · HR 13 J 2290', lot: 'LOT-2417', items: [] },
  { id: 'JW-0155', type: 'job', k: 'k2', date: '14 Dec', time: '5:15 PM', vehicle: 'Tempo · DL 1L 7764', lot: 'LOT-2416', items: [] },
];

let POS = [
  { id: 'PO-0144', sup: SUP.zip, date: '16 Dec', by: 'sonu', status: 'Awaiting approval', items: [['zip', 6000]], del: '19 Dec' },
  { id: 'PO-0143', sup: SUP.dty, date: '15 Dec', by: 'sonu', status: 'Awaiting approval', items: [['dty', 3000]], del: '21 Dec' },
  { id: 'PO-0142', sup: SUP.lab, date: '12 Dec', by: 'sonu', status: 'Approved', items: [['tag', 5000]], del: '17 Dec' },
  { id: 'PO-0141', sup: SUP.pvc, date: '8 Dec', by: 'rakesh', status: 'Received', items: [['taf', 3000], ['seam', 10000]], del: '11 Dec' },
];

const FIRMS = [
  { id: 'mi', name: 'Mangla Industries', short: 'Mangla', prefix: 'MI/26-27/', addr: '1733, MIE, Part-B, Bahadurgarh – 124507, Haryana', phone: '+91 90506 66063', gst: 'To be added', bank: 'To be added' },
];
let BILLS = [
  { id: 'MI/26-27/0388', firm: 'mi', v: 'v7', date: '14 Dec', status: 'Due', disc: 0, cd: 2, items: [['MGF-161|Printed|XL', 48], ['MGF-164|Plum|50', 60]] },
  { id: 'MI/26-27/0387', firm: 'mi', v: 'v8', date: '9 Dec', status: 'Paid', disc: 0, cd: 0, items: [['MGF-157|Black|XL', 48], ['MGF-135|Navy|XL', 72]] },
  { id: 'MI/26-27/0386', firm: 'mi', v: 'v1', date: '6 Dec', status: 'Due', disc: 3, cd: 0, items: [['MGF-105|Black|XL', 216], ['MGF-142|Grey|XL', 144]] },
  { id: 'MI/26-27/0385', firm: 'mi', v: 'v9', date: '4 Dec', status: 'Paid', disc: 0, cd: 0, items: [['MGF-108|Navy|XL', 12], ['MGF-101|Navy|L', 12]] },
];
let PAYMENTS = [
  { id: 'RC-0521', v: 'v8', date: '15 Dec', amt: 41000, mode: 'Bank', ref: 'NEFT N55102847' },
  { id: 'RC-0520', v: 'v9', date: '15 Dec', amt: 12600, mode: 'UPI', ref: 'UPI 6612 0931 4471' },
  { id: 'RC-0519', v: 'v4', date: '12 Dec', amt: 60000, mode: 'Cheque', ref: 'Chq 118204 · PNB' },
  { id: 'RC-0518', v: 'v12', date: '11 Dec', amt: 8500, mode: 'Cash', ref: '' },
];
/* karigar wage payments (weekly hisaab) */
let WAGES = [
  { id: 'KP-0092', k: 'k1', date: '12 Dec', pcs: 980, amt: 41160, mode: 'Bank' },
  { id: 'KP-0091', k: 'k2', date: '12 Dec', pcs: 620, amt: 24800, mode: 'Cash' },
  { id: 'KP-0090', k: 'k3', date: '5 Dec', pcs: 410, amt: 16810, mode: 'UPI' },
];

let TASKS = [
  { id: 't1', t: 'Approve PO-0144 (zips × 6,000)', who: 'nm', by: 'sonu', due: 'Today', mod: 'Production', done: false },
  { id: 't2', t: 'Approve April booking — Gupta Rainwear House', who: 'nm', by: 'amit', due: 'Today', mod: 'Sales', done: false },
  { id: 't3', t: 'Call Delhi Traffic Police store — ₹1.56 L due 72 days', who: 'nm', by: 'neelam', due: 'Tomorrow', mod: 'Accounting', done: false },
  { id: 't4', t: 'Cut MGF-114 Boss Navy · 252 pcs', who: 'salim', by: 'nm', due: 'Today', mod: 'Production', done: false },
  { id: 't5', t: 'Collect LOT-2415 from Sabir Garments', who: 'deepak', by: 'rakesh', due: 'Today', mod: 'Production', done: false },
  { id: 't6', t: 'Visit Punjab Rainwear — show 2027 catalogue', who: 'vivek', by: 'nm', due: 'Fri 18 Dec', mod: 'Sales', done: false },
  { id: 't7', t: 'Monsoon 2027 teaser reel — script', who: 'kajal', by: 'nm', due: 'Tomorrow', mod: 'Digital', done: false },
  { id: 't8', t: 'Send November GST summary to CA', who: 'neelam', by: 'nm', due: 'Fri 18 Dec', mod: 'Accounting', done: false },
  { id: 't9', t: 'Recount DTY Rib rolls', who: 'sonu', by: 'nm', due: 'Yesterday', mod: 'Production', done: true },
];

const ALERTS = [
  { c: 'b', icon: 'spark', t: 'New lead from IndiaMART', s: 'Shri Ram Footwear & Rainwear, Hisar · Amit', time: '9:20 AM', go: '/s/lead/L-114', day: 'Today' },
  { c: 'r', icon: 'alert', t: 'Nylon zip #5 is low', s: '2,600 left · minimum 3,000', time: '9:12 AM', go: '/p/raw/zip', day: 'Today' },
  { c: 'o', icon: 'clock', t: 'PO-0144 needs your approval', s: 'Sonu · YKK Point · 6,000 zips', time: '9:05 AM', go: '/p/po/PO-0144', day: 'Today' },
  { c: 'b', icon: 'bag', t: 'New April booking · ₹4.4 L', s: 'Gupta Rainwear House · Amit', time: '8:50 AM', go: '/s/orders/SO-2207', day: 'Today' },
  { c: 'g', icon: 'check', t: 'Imran Stitching returned 120 pcs', s: 'LOT-2417 · Baggy Black', time: '6:30 PM', go: '/p/lot/LOT-2417', day: 'Yesterday' },
  { c: 'g', icon: 'wallet', t: '₹41,000 received', s: 'Himachal Woollens & Rainwear · NEFT', time: '1:15 PM', go: '/a/pay', day: 'Yesterday' },
  { c: 'p', icon: 'spark', t: 'Kajal: 2027 catalogue post ready', s: 'Digital · tap to review', time: '11:30 AM', go: '/d/req', day: 'Yesterday' },
];

const PLAT = { IG: '#E1306C', YT: '#FF0000', FB: '#1877F2' };
let POSTS = [
  { d: 3, p: 'IG', t: 'Factory tour — cutting floor', st: 'Posted' },
  { d: 5, p: 'FB', t: 'Dealer wanted — Bihar, Odisha', st: 'Posted' },
  { d: 9, p: 'IG', t: 'Reflective suits for delivery riders', st: 'Posted' },
  { d: 12, p: 'YT', t: 'Short — seam sealing test under a tap', st: 'Posted' },
  { d: 15, p: 'IG', t: 'Ladies floral range', st: 'Posted' },
  { d: 17, p: 'IG', t: '2027 catalogue — first look', st: 'Approved' },
  { d: 17, p: 'FB', t: 'Same post — Facebook', st: 'Approved' },
  { d: 19, p: 'YT', t: 'Short — Boss vs ordinary raincoat', st: 'Draft' },
  { d: 22, p: 'IG', t: 'Season booking open — dealers', st: 'Draft' },
  { d: 25, p: 'IG', t: 'Christmas greeting', st: 'Idea' },
  { d: 29, p: 'FB', t: 'Kids range — school buyers', st: 'Idea' },
  { d: 31, p: 'IG', t: 'New Year — Barish ka Asli Sathi', st: 'Idea' },
];
let REQUESTS = [
  { id: 'q1', t: 'Post for April season booking with rates for dealers', date: '15 Dec', st: 'In progress', who: 'kajal' },
  { id: 'q2', t: 'Reel: water test on the Boss suit', date: '12 Dec', st: 'To do', who: 'kajal' },
  { id: 'q3', t: 'Share the new catalogue PDF on WhatsApp status', date: '11 Dec', st: 'Done', who: 'kajal' },
];
let AGENCY = [
  { id: 'ab1', who: 'Digimonks Media', t: 'December retainer', amt: 30000, due: '20 Dec', st: 'Pending' },
  { id: 'ab2', who: 'Creative Khil Studio', t: 'Catalogue product shoot', amt: 45000, due: '24 Dec', st: 'Pending' },
  { id: 'ab3', who: 'Meta Ads', t: 'Dealer lead ads top-up', amt: 8000, due: '18 Dec', st: 'Pending' },
  { id: 'ab4', who: 'Print Tech', t: 'Catalogue print × 300', amt: 27000, due: '5 Dec', st: 'Paid' },
];

let FIELDS = {
  'Raw material': [['HSN code', 'Text'], ['Roll no.', 'Text']],
  'Cutting lot': [['Lay length (m)', 'Number'], ['Plies', 'Number']],
  'Party': [['GSTIN', 'Text'], ['Credit limit', 'Number'], ['Transport', 'Text']],
  'Dispatch challan': [['E-way bill no.', 'Text'], ['No. of cartons', 'Number']],
  'Bill': [['PO reference', 'Text']],
  'Style': [['HSN code', 'Text']],
};

/* daily sales report — calls, productive calls, order value per salesman (sample) */
const TARGET = { amit: [1500000, 1240000], vivek: [1200000, 610000], rahul: [1000000, 420000] };   /* December: target, achieved */
const DPR = {
  '16 Dec': { amit: [8, 5, 444000], vivek: [6, 3, 96000], rahul: [5, 2, 61000] },
  '15 Dec': { amit: [10, 6, 128000], vivek: [7, 4, 152000], rahul: [6, 3, 88000] },
  '14 Dec': { amit: [9, 4, 92000], vivek: [5, 2, 41000], rahul: [7, 4, 312000] },
};
const PHOTOS = {};

/* leads (LMS) — new dealers / buyers before they become a party */
const LSTAGES = [['new', 'New'], ['talk', 'Contacted'], ['cat', 'Catalogue sent'], ['sample', 'Sample sent'], ['nego', 'Rate talk'], ['won', 'Won'], ['lost', 'Lost']];
const LSRC = ['App', 'IndiaMART', 'Facebook ad', 'Instagram', 'WhatsApp', 'Phone call', 'Reference', 'Trade fair'];
let LEADS = [
  { id: 'L-118', name: 'Patna Rainwear Agency', who2: 'Sunil Prasad', city: 'Patna', state: 'Bihar', phone: '+91 94311 20877', src: 'IndiaMART', type: 'dist', need: 'Wants distributorship for Bihar · 4,000 pcs first season', val: 1800000, stage: 'nego', sm: 'rahul', next: '16 Dec', log: [['12 Dec', 'Enquiry on IndiaMART'], ['12 Dec', 'Call — interested in gents suits'], ['13 Dec', 'Catalogue sent on WhatsApp'], ['15 Dec', 'Asked 6% below distributor rate']] },
  { id: 'L-117', name: 'Kolkata Rain House', who2: 'Arup Sen', city: 'Kolkata', state: 'West Bengal', phone: '+91 98300 44120', src: 'Facebook ad', type: 'whole', need: 'Ladies coats and kids suits', val: 450000, stage: 'sample', sm: 'amit', next: '18 Dec', log: [['9 Dec', 'Lead from Facebook ad'], ['10 Dec', 'Catalogue sent'], ['14 Dec', 'Sample sent: MGF-161, MGF-163 · LR 22790']] },
  { id: 'L-116', name: 'Zomato Fleet Gurugram', who2: 'Fleet manager', city: 'Gurugram', state: 'Haryana', phone: '+91 99100 77231', src: 'Reference', type: 'inst', need: 'Reflective suits for 600 riders', val: 420000, stage: 'cat', sm: 'amit', next: '17 Dec', log: [['14 Dec', 'Reference from Swiggy fleet buyer'], ['15 Dec', 'Catalogue sent']] },
  { id: 'L-115', name: 'Jammu Umbrella & Rainwear', who2: 'Rakesh Gupta', city: 'Jammu', state: 'J&K', phone: '+91 94191 55802', src: 'Phone call', type: 'whole', need: 'Asked rates for PVC suits', val: 220000, stage: 'talk', sm: 'vivek', next: '15 Dec', log: [['15 Dec', 'Called the office']] },
  { id: 'L-114', name: 'Shri Ram Footwear & Rainwear', who2: 'Ram Niwas', city: 'Hisar', state: 'Haryana', phone: '+91 98120 30944', src: 'WhatsApp', type: 'retail', need: 'Small shop — 2 boxes mixed', val: 45000, stage: 'new', sm: 'amit', next: '16 Dec', log: [['16 Dec', 'WhatsApp message from the catalogue status']] },
  { id: 'L-113', name: 'Odisha Traders', who2: 'P. Mohanty', city: 'Cuttack', state: 'Odisha', phone: '+91 94370 11265', src: 'Trade fair', type: 'dist', need: 'Met at Delhi garment fair', val: 900000, stage: 'new', sm: 'rahul', next: '19 Dec', log: [['10 Dec', 'Card from trade fair']] },
  { id: 'L-112', name: 'Chandigarh Bike Gear', who2: 'Simran Kaur', city: 'Chandigarh', state: 'Punjab', phone: '+91 98140 66219', src: 'Instagram', type: 'retail', need: 'Rider suits, black only', val: 60000, stage: 'won', sm: 'vivek', next: '', log: [['2 Dec', 'Instagram DM'], ['5 Dec', 'First order placed']] },
  { id: 'L-111', name: 'Agra Cloth Mart', who2: 'Vinay Jain', city: 'Agra', state: 'UP', phone: '+91 98370 22841', src: 'IndiaMART', type: 'whole', need: 'Wanted cheaper PVC only', val: 150000, stage: 'lost', sm: 'rahul', next: '', lost: 'Rate too high', log: [['1 Dec', 'Enquiry'], ['4 Dec', 'Lost — rate too high']] },
];

/* salesman live location — each phone adds a point while "Share live location" is on, and one at every visit check-in.
   Sample day below (minutes ago from now) so the map is not empty; real points replace it. */
const LOCS = (() => { const m = n => Date.now() - n * 6e4, P = (la, lo, ago, v) => ({ la, lo, t: m(ago), v });
  return {
    amit: { live: true, pts: [P(28.6925, 76.9350, 230, 'v9'), P(28.6750, 77.0400, 190), P(28.6519, 77.1909, 125, 'v4'), P(28.6580, 77.2100, 40, 'v1'), P(28.6562, 77.2300, 2)] },
    vivek: { live: false, pts: [P(30.3782, 76.7767, 200, 'v11'), P(30.6500, 76.4200, 140), P(30.9010, 75.8573, 70, 'v5')] },
    rahul: { live: true, pts: [P(30.3165, 78.0322, 95, 'v6'), P(30.3255, 78.0436, 6)] },
  }; })();

/* attendance + salary — workers without the app (paid by the day or month); staff salary is set in the app (SALDEF = sample) */
let WORKERS = [
  { id: 'w1', name: 'Ramesh', role: 'Helper · packing', pay: 'day', rate: 450 },
  { id: 'w2', name: 'Sunita', role: 'Thread cutting', pay: 'day', rate: 420 },
  { id: 'w3', name: 'Babloo', role: 'Loading', pay: 'day', rate: 500 },
  { id: 'w4', name: 'Mohan Singh', role: 'Guard', pay: 'month', rate: 12000 },
];
let ADV = [];
let SALPAY = [];
/* sample attendance: last month and this month till today (today: half the people marked) */
const ATT = (() => {
  const ids = ['rakesh', 'salim', 'sonu', 'deepak', 'amit', 'vivek', 'rahul', 'neelam', 'kajal', 'w1', 'w2', 'w3', 'w4'], o = {}, t = new Date(); t.setHours(12, 0, 0, 0);
  const k = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  for (let d = new Date(t.getFullYear(), t.getMonth() - 1, 1, 12); d <= t; d.setDate(d.getDate() + 1)) {
    if (d.getDay() === 0) continue;
    const day = {}, n = d.getDate() + d.getMonth() * 31, isT = d.toDateString() === t.toDateString();
    ids.forEach((id, i) => { if (isT && i % 2) return; day[id] = (n * 7 + i * 5) % 29 === 0 ? 'A' : (n * 3 + i * 11) % 31 === 0 ? 'H' : 'P'; });
    o[k(d)] = day;
  }
  const MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], m = k(t).slice(0, 7); if (t.getDate() > 3) { ADV.push({ id: 'AD-012', p: 'amit', m, amt: 3000, d: `3 ${MN[t.getMonth()]}` }); ADV.push({ id: 'AD-013', p: 'w1', m, amt: 1000, d: `${Math.min(10, t.getDate())} ${MN[t.getMonth()]}` }); }
  return o;
})();
