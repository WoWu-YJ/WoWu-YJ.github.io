// ===== 커뮤니티 1단계: 로그인, 내 방 공유, 방명록, 신고·차단 =====
// 서버에는 닉네임, 미니미, 방 꾸미기, 오늘의 기분만 올라갑니다. 월급·근무 시간·야근·별사탕은 올라가지 않습니다.

// Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹)에서 복사한 설정을 여기에 넣습니다.
const CFG = {
  apiKey: 'AIzaSyAZMn2E4QSqqYKn5lnnR7C4QhKx4EQ_9lw',
  authDomain: 'pjt-1-15d34.firebaseapp.com',
  projectId: 'pjt-1-15d34',
  storageBucket: 'pjt-1-15d34.firebasestorage.app',
  messagingSenderId: '441217315392',
  appId: '1:441217315392:web:5ad1a9569ff6b83a67a5a5'
};

const SC = window.SC;
if (SC) start();

function start() {
const { $, st, openW, closeW, toast, paint, placeSay, fig, migMini, CW, CH, FURN, COLS, WALLS, FLOORS, WXS, RFX, DIRS, MOODS, GUESTS, OY } = SC;
const Q = new URLSearchParams(location.search);
const EMU = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && Q.has('emu');
const CONF = EMU ? { apiKey: 'demo-key', projectId: 'demo-salary', authDomain: 'localhost' } : CFG;
const ARTIFACT = /claude/.test(location.host);
const LKEY = 'salary-counter-v1-cm';
let LS = {}; try { LS = JSON.parse(localStorage.getItem(LKEY)) || {} } catch (e) {}
const saveLS = () => { try { localStorage.setItem(LKEY, JSON.stringify(LS)) } catch (e) {} };

// ---------- 화면 ----------
document.head.insertAdjacentHTML('beforeend', `<style>
.cmrow{display:flex;gap:6px}
.cmb{display:flex;flex-direction:column;gap:12px;margin-top:14px}
.cmcard{border:2px solid var(--line);border-radius:14px;padding:14px}
.cmcard h3{font:800 16px "Noto Sans KR",sans-serif;margin:0 0 6px}
.cmline{display:flex;align-items:center;justify-content:space-between;gap:10px}
.cmbtn{min-height:44px;padding:0 14px;border-radius:12px;border:2px solid var(--ink);background:var(--bg);color:var(--ink);font:600 15px "Noto Sans KR",sans-serif;cursor:pointer}
.cmbtn.pri{background:var(--red);border-color:var(--red);color:#fff}
.cmbtn.sm{min-height:34px;padding:0 10px;font-size:13px;border-width:1.5px;border-radius:9px}
.cmbtn.ghost{border-color:var(--line);color:var(--mute)}
.cmbtn:disabled{opacity:.5}
.cmbtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.cmsw{position:relative;width:52px;height:30px;flex:none;border-radius:15px;border:2px solid var(--ink);background:var(--bg);cursor:pointer;padding:0}
.cmsw::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:var(--ink);transition:left .15s}
.cmsw[aria-checked=true]{background:var(--red);border-color:var(--red)}.cmsw[aria-checked=true]::after{left:25px;background:#fff}
.gb{display:flex;flex-direction:column;gap:10px;margin-top:8px}
.gbe{display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:start;border-bottom:1px solid var(--line);padding-bottom:10px}
.gbe canvas{width:44px;height:44px;image-rendering:pixelated;background:#fff4e6;border-radius:10px;border:1.5px solid var(--line)}
.gbe .nm{font-weight:700;font-size:14px}.gbe .tm{color:var(--mute);font-size:12px;margin-left:6px;font-weight:500}
.gbe .tx{font-size:15px;margin-top:2px;white-space:pre-wrap;word-break:break-all}
.gbe .tx.hid{color:var(--mute);font-style:italic}
.gbe .act{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}
.gbw textarea{width:100%;min-height:72px;font:500 16px "Noto Sans KR",sans-serif;padding:10px 12px;border:2px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);resize:vertical}
.gbw textarea:focus{border-color:var(--ink);outline:none}
.gbw .cmline{margin-top:6px}
.cmmood{font-size:14px;margin-top:6px}
.vspv{position:relative}
.cmtag{display:inline-flex;align-items:center;min-height:34px;padding:0 12px;border-radius:17px;background:#ffe3ea;color:#e4002b;font-weight:700;font-size:13px}
.pill.cmnew{border-color:var(--red);color:var(--red)}
.gtag{position:absolute;transform:translate(-50%,-100%);pointer-events:none;white-space:nowrap;font:700 11px/1.2 "Noto Sans KR",sans-serif;color:#3b2a2a;background:#fffc;border:1.5px solid #3b2a2a;border-radius:6px;padding:1px 5px;z-index:2;max-width:70%;overflow:hidden;text-overflow:ellipsis}
.gtag.talk{font-size:13px;padding:3px 8px;background:#fff;border-width:2px}
.gtag.mine{border-color:#e4002b;color:#e4002b}
.livebar{display:flex;gap:8px;align-items:center;margin-top:8px}
.livebar input{flex:1;min-height:42px!important;font-size:15px!important}
.livehint{font-size:13px;color:var(--mute);margin-top:6px}
.cmstat{font:700 12px "Archivo","Noto Sans KR",sans-serif;letter-spacing:.04em;color:var(--mute)}
.cmstat b{color:var(--ink);font-size:14px;margin-left:2px}.cmstat .st-t{color:#e4002b}.cmstat .sep{margin:0 8px;color:var(--line)}
.ivhead{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;padding:6px 0}
.ivhead canvas{width:96px;height:96px;image-rendering:pixelated;background:#fff4e6;border-radius:18px;border:2px solid var(--line)}
.ivhead b{font-size:18px}
.cmbtns.col{flex-direction:column}.cmbtns.col>*{width:100%;text-align:center;text-decoration:none;display:flex;align-items:center;justify-content:center}
.cmempty{color:var(--mute);font-size:14px;padding:6px 0}
</style>`);

const btn = document.createElement('button');
btn.className = 'pill'; btn.type = 'button'; btn.id = 'cmBtn'; btn.textContent = '방명록';
{ const om = $('openMini'), box = document.createElement('span'); box.className = 'cmrow'; om.before(box); box.append(btn, om); }

document.body.insertAdjacentHTML('beforeend', `
<div class="wrap" id="ivWrap"><div class="scrim" data-close="iv"></div>
  <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="ivTitle">
    <h2 id="ivTitle">이웃 초대</h2>
    <div class="cmb" id="ivBody"></div>
    <div class="btns one"><button type="button" data-close="iv">닫기</button></div>
  </div></div>
<div class="wrap" id="vsWrap"><div class="scrim" data-close="vs"></div>
  <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="vsTitle">
    <h2 id="vsTitle">미니룸</h2>
    <div class="cmb" id="vsBody"></div>
    <div class="btns one"><button type="button" data-close="vs">닫기</button></div>
  </div></div>
<div class="wrap" id="cmWrap"><div class="scrim" data-close="cm"></div>
  <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="cmTitle">
    <h2 id="cmTitle">내 미니홈</h2>
    <div class="hint">방 꾸미기와 미니미를 다른 사람과 나누고 방명록을 받아요. 월급과 근무 정보는 올라가지 않아요.</div>
    <div class="cmb" id="cmBody"></div>
    <div class="btns one"><button type="button" data-close="cm">닫기</button></div>
  </div></div>`);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeW('vsWrap'); closeW('cmWrap'); closeW('ivWrap') } });

function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const k in props || {}) {
    const v = props[k];
    if (k === 'on') for (const ev in v) el.addEventListener(ev, v[ev]);
    else if (k === 'cls') el.className = v;
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : String(c));
  return el;
}
const B = (text, on, cls = '', extra = {}) => h('button', { type: 'button', cls: 'cmbtn ' + cls, on: { click: on }, ...extra }, text);
const card = (title, ...kids) => h('div', { cls: 'cmcard' }, title ? h('h3', null, title) : null, ...kids);

// ---------- 서버 ----------
let GUESTING = false;
let F = null, auth = null, db = null, user = null, prof = null, ready = null, myBlocks = new Map(), myFriends = new Map(), myReqs = [];
function fb() {
  if (ready) return ready;
  ready = (async () => {
    F = await import('./fb.js');
    const app = F.initializeApp(CONF);
    auth = F.getAuth(app); db = F.getFirestore(app);
    if (EMU) { F.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); F.connectFirestoreEmulator(db, '127.0.0.1', 8080) }
    await new Promise(res => {
      let first = true;
      F.onAuthStateChanged(auth, async u => {
        if (GUESTING && !first) { user = u; return }
        user = u; prof = null; myBlocks = new Map(); myFriends = new Map(); myReqs = [];
        if (u) await loadMe();
        badge(); homeWatch();
        if (first) { first = false; res() } else { renderCm(); if (VS.uid) loadVisit(); if (IV.uid) renderInvite() }
      });
    });
  })();
  ready.catch(() => { ready = null });
  return ready;
}
async function loadMe() {
  try {
    const d = await F.getDoc(F.doc(db, 'users', user.uid));
    prof = d.exists() ? d.data() : null;
    if (prof) {
      const bs = await F.getDocs(F.collection(db, 'blocks', user.uid, 'u'));
      myBlocks = new Map(bs.docs.map(x => [x.id, x.data().name || '']));
      const r = await F.getDoc(F.doc(db, 'rooms', user.uid));
      LS.pub = r.exists() && r.data().pub === true; LS.uid = user.uid; saveLS();
      if (!r.exists()) await pushRoom(false);
      await loadFriends();
    }
  } catch (e) { prof = null }
}

// 이웃과 받은 신청. 이웃 이름·모습은 그 사람 방 문서에서 최신으로 가져옴
async function loadFriends() {
  const [fs, rs] = await Promise.all([F.getDocs(F.collection(db, 'friends', user.uid, 'f')), F.getDocs(F.query(F.collection(db, 'reqs', user.uid, 'r'), F.limit(50)))]);
  const m = new Map(fs.docs.map(d => [d.id, { name: d.data().name || '친구', am: null }]));
  await Promise.all([...m.keys()].slice(0, 100).map(async id => {
    try { const r = await F.getDoc(F.doc(db, 'rooms', id)); if (r.exists()) { const v = r.data(); m.get(id).name = String(v.name || m.get(id).name).slice(0, 12); m.get(id).am = v.mini } } catch (e) {}
  }));
  myFriends = m;
  myReqs = rs.docs.filter(d => !myBlocks.has(d.id)).map(d => ({ id: d.id, ...d.data() }));
  badge();
}
function badge() { const n = user && prof ? myReqs.length : 0; btn.textContent = n ? `방명록 ${n}` : '방명록'; btn.title = n ? `이웃 신청 ${n}건` : ''; btn.classList.toggle('cmnew', n > 0) }
async function sendReq(to) {
  try {
    await F.setDoc(F.doc(db, 'reqs', to, 'r', user.uid), { name: prof.name, am: look(st().mini), at: F.serverTimestamp() });
    toast('이웃 신청을 보냈어요');
  } catch (x) { toast((x.code || '').includes('permission') ? '지금은 이웃 신청을 보낼 수 없어요' : errMsg(x)) }
}
async function cancelReq(to) { try { await F.deleteDoc(F.doc(db, 'reqs', to, 'r', user.uid)); toast('신청을 취소했어요') } catch (x) { toast(errMsg(x)) } }
async function accept(q) {
  try {
    const bt = F.writeBatch(db);
    bt.set(F.doc(db, 'friends', user.uid, 'f', q.id), { name: String(q.name || '친구').slice(0, 12), at: F.serverTimestamp() });
    bt.set(F.doc(db, 'friends', q.id, 'f', user.uid), { name: prof.name, at: F.serverTimestamp() });
    bt.delete(F.doc(db, 'reqs', user.uid, 'r', q.id));
    bt.delete(F.doc(db, 'reqs', q.id, 'r', user.uid));
    await bt.commit(); toast(`${q.name || '친구'}님과 이웃이 됐어요!`);
  } catch (x) { toast(errMsg(x)) }
  await loadFriends().catch(() => {}); renderCm(); if (VS.uid) loadVisit();
}
async function decline(q) { try { await F.deleteDoc(F.doc(db, 'reqs', user.uid, 'r', q.id)); toast('신청을 거절했어요') } catch (x) { toast(errMsg(x)) } await loadFriends().catch(() => {}); renderCm() }
async function unfriend(id) {
  try {
    const bt = F.writeBatch(db);
    bt.delete(F.doc(db, 'friends', user.uid, 'f', id)); bt.delete(F.doc(db, 'friends', id, 'f', user.uid));
    await bt.commit(); myFriends.delete(id); toast('이웃을 끊었어요');
  } catch (x) { toast(errMsg(x)) }
  renderCm(); if (VS.uid) loadVisit();
}

const BAD = ['시발', '씨발', '씨빨', 'ㅅㅂ', 'ㅆㅂ', '병신', 'ㅂㅅ', '븅신', '좆', 'ㅈㄹ', '지랄', '개새', '새끼', '썅', '미친놈', '미친년', '닥쳐', '꺼져', '엠창', '느금', '니애미', '니미', 'fuck', 'shit', 'bitch'];
const isBad = t => { const s = String(t).toLowerCase().replace(/[\s\d._\-~!@#$%^&*()+=|\\/,'"`?<>]/g, ''); return BAD.some(w => s.includes(w)) };
const errMsg = e => {
  const c = (e && e.code) || '';
  if (c.includes('popup-closed') || c.includes('cancelled-popup')) return '로그인 창이 닫혔어요';
  if (c.includes('popup-blocked')) return '팝업이 막혔어요. 다시 눌러 주세요';
  if (c.includes('unauthorized-domain')) return '이 주소는 아직 로그인이 허용되지 않았어요';
  if (c.includes('network') || c.includes('unavailable')) return '인터넷 연결을 확인해 주세요';
  if (c.includes('permission')) return '권한이 없어요';
  return '문제가 생겼어요. 잠시 후 다시 해 주세요';
};

// 서버로 보낼 미니미: 옷·자세·방 꾸미기만
const LOOK = ['skin', 'eyes', 'mouth', 'cheek', 'hair', 'hairC', 'top', 'bottom', 'shoes', 'acc'];
const num = (v, a, b) => { v = Number(v); return Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : a };
function packRoom(r) {
  const o = { v: 2, wall: WALLS[r.wall] ? r.wall : 'cream', floor: FLOORS[r.floor] ? r.floor : 'wood',
    me: { x: num(r.me && r.me.x, 0, 96), y: num(r.me && r.me.y, 0, 96), d: DIRS[r.me && r.me.d] ? r.me.d : 'r' },
    items: (r.items || []).filter(it => it && FURN[it.t]).slice(0, 120).map(it => { const q = { t: it.t, x: num(it.x, 0, 96), y: num(it.y, 0, 96) }; if (COLS[it.c]) q.c = it.c; return q }) };
  if (typeof r.say === 'string' && r.say.trim()) o.say = r.say.trim().slice(0, 20);
  if (WXS[r.wx]) o.wx = r.wx;
  if (RFX[r.rfx]) o.rfx = r.rfx;
  return o;
}
function pack(M) {
  const o = {};
  for (const k of [...LOOK, 'emoW', 'emoA', 'work', 'after']) if (typeof M[k] === 'string') o[k] = M[k];
  o.rooms = { office: packRoom(M.rooms.office), home: packRoom(M.rooms.home) };
  return o;
}
function unpack(m) {
  m = m && typeof m === 'object' ? m : {};
  const r = m.rooms && typeof m.rooms === 'object' ? m.rooms : {};
  const base = migMini(null);
  const rooms = { office: packRoom(r.office && r.office.items ? r.office : base.rooms.office), home: packRoom(r.home && r.home.items ? r.home : base.rooms.home) };
  return migMini({ ...m, rooms });
}
const look = M => { const o = {}; for (const k of LOOK) if (typeof M[k] === 'string') o[k] = M[k]; return o };
const moodNow = () => { const m = SC.mood(); return { e: MOODS[m.e] ? m.e : 'happy', t: String(m.t || '').slice(0, 30) } };
const sig = () => JSON.stringify([prof && prof.name, pack(st().mini), moodNow()]);

async function pushRoom(pub) {
  await F.setDoc(F.doc(db, 'rooms', user.uid), { name: prof.name, pub, mini: pack(st().mini), mood: moodNow(), at: F.serverTimestamp() });
  LS.pub = pub; LS.sig = sig(); LS.uid = user.uid; saveLS();
}
let syncT = 0;
function autoSync(delay = 1500) {
  if (!CONF || ARTIFACT || !LS.uid) return;
  clearTimeout(syncT);
  syncT = setTimeout(async () => {
    if (sig() === LS.sig && prof) return;
    try { await fb(); if (user && prof && user.uid === LS.uid) { if (sig() !== LS.sig) await pushRoom(!!LS.pub) } } catch (e) {}
  }, delay);
}
$('miniForm').addEventListener('submit', () => autoSync());
$('moodForm').addEventListener('submit', () => autoSync());

// ---------- 방명록 ----------
const fmt = ts => { const d = ts && ts.toDate ? ts.toDate() : new Date(); const p = n => String(n).padStart(2, '0'); return `${d.getMonth() + 1}.${d.getDate()} ${p(d.getHours())}:${p(d.getMinutes())}` };
function face(am) {
  const c = h('canvas', { width: 40, height: 40, 'aria-hidden': 'true' });
  try { const M = migMini(am && typeof am === 'object' ? am : {}); c.getContext('2d').drawImage(fig(M, 'stand', 0, 'f'), 0, 3) } catch (e) {}
  return c;
}
async function listGb(owner) {
  const qs = await F.getDocs(F.query(F.collection(db, 'rooms', owner, 'gb'), F.orderBy('at', 'desc'), F.limit(50)));
  return qs.docs.map(d => ({ id: d.id, ...d.data() }));
}
const REASONS = ['욕설·비방', '음란·불쾌', '광고·도배', '개인정보 노출', '기타'];
function entryEl(owner, e, reload) {
  const mine = user && e.uid === user.uid, myRoom = user && owner === user.uid;
  const hidden = e.rc >= 3 && !myRoom && !mine;
  const act = h('div', { cls: 'act' });
  const body = h('div', null,
    h('div', null, h('span', { cls: 'nm' }, e.name || '친구'), h('span', { cls: 'tm' }, fmt(e.at))),
    h('div', { cls: 'tx' + (hidden ? ' hid' : '') }, hidden ? '신고가 많아 가려진 글이에요' : e.text),
    myRoom && e.rc > 0 && !mine ? h('div', { cls: 'hint' }, `신고 ${e.rc}건`) : null, act);
  if (user && prof) {
    if (mine || myRoom) act.append(B('삭제', async ev => {
      ev.target.disabled = true;
      try { await F.deleteDoc(F.doc(db, 'rooms', owner, 'gb', e.id)); if (mine) await F.deleteDoc(F.doc(db, 'users', user.uid, 'posts', e.id)).catch(() => {}); toast('지웠어요'); reload() }
      catch (x) { ev.target.disabled = false; toast(errMsg(x)) }
    }, 'sm ghost'));
    if (!mine) {
      act.append(B('신고', () => {
        act.replaceChildren(h('span', { cls: 'hint' }, '신고 이유:'), ...REASONS.map(w => B(w, async ev => {
          for (const b of act.querySelectorAll('button')) b.disabled = true;
          try {
            const bt = F.writeBatch(db);
            bt.set(F.doc(db, 'rooms', owner, 'gb', e.id, 'rep', user.uid), { why: w, at: F.serverTimestamp() });
            bt.update(F.doc(db, 'rooms', owner, 'gb', e.id), { rc: F.increment(1) });
            await bt.commit(); toast('신고했어요. 확인 후 조치할게요');
          } catch (x) { toast((x.code || '').includes('permission') ? '이미 신고한 글이에요' : errMsg(x)) }
          reload();
        }, 'sm')), B('취소', reload, 'sm ghost'));
      }, 'sm ghost'));
      if (myRoom) act.append(B('차단', async ev => {
        ev.target.disabled = true;
        try {
          const bt = F.writeBatch(db);
          bt.set(F.doc(db, 'blocks', user.uid, 'u', e.uid), { name: String(e.name || '').slice(0, 12), at: F.serverTimestamp() });
          bt.delete(F.doc(db, 'rooms', owner, 'gb', e.id));
          bt.delete(F.doc(db, 'friends', user.uid, 'f', e.uid)); bt.delete(F.doc(db, 'friends', e.uid, 'f', user.uid)); bt.delete(F.doc(db, 'reqs', user.uid, 'r', e.uid));
          await bt.commit(); myBlocks.set(e.uid, e.name || ''); myFriends.delete(e.uid); toast(`${e.name || '이 사람'}님을 차단했어요`); reload(); renderCm();
        } catch (x) { ev.target.disabled = false; toast(errMsg(x)) }
      }, 'sm ghost'));
    }
  }
  return h('div', { cls: 'gbe' }, face(e.am), body);
}
async function gbBox(owner, box) {
  const reload = () => gbBox(owner, box);
  try {
    const list = (await listGb(owner)).filter(e => !(myBlocks.has(e.uid) && !(user && owner === user.uid)));
    box.replaceChildren(...(list.length ? list.map(e => entryEl(owner, e, reload)) : [h('div', { cls: 'cmempty' }, '아직 방명록이 없어요. 첫 글을 남겨 보세요!')]));
  } catch (x) { box.replaceChildren(h('div', { cls: 'cmempty' }, (x.code || '').includes('permission') ? '이 방명록은 볼 수 없어요' : errMsg(x))) }
}
function writeBox(owner, after) {
  if (!user) return h('div', { cls: 'gbw' }, B('게스트로 시작하고 방명록 남기기', login, 'pri'));
  if (!prof) return h('div', { cls: 'gbw' }, B('닉네임 정하고 방명록 남기기', () => openCm(true), 'pri'));
  const ta = h('textarea', { maxlength: '100', placeholder: '따뜻한 한마디를 남겨 주세요 (100자)' });
  const cnt = h('span', { cls: 'hint' }, '0/100');
  ta.addEventListener('input', () => { cnt.textContent = ta.value.length + '/100' });
  const go = B('남기기', async () => {
    const t = ta.value.trim();
    if (!t) return toast('내용을 적어 주세요');
    if (isBad(t)) return toast('고운 말로 남겨 주세요');
    const wait = 15 - Math.floor((Date.now() - (LS.lastPost || 0)) / 1000);
    if (wait > 0) return toast(`${wait}초 뒤에 다시 남길 수 있어요`);
    go.disabled = true;
    try {
      const ref = F.doc(F.collection(db, 'rooms', owner, 'gb'));
      const bt = F.writeBatch(db);
      bt.set(ref, { uid: user.uid, name: prof.name, text: t, am: look(st().mini), at: F.serverTimestamp(), rc: 0 });
      bt.update(F.doc(db, 'users', user.uid), { lastPost: F.serverTimestamp() });
      bt.set(F.doc(db, 'users', user.uid, 'posts', ref.id), { owner });
      await bt.commit();
      LS.lastPost = Date.now(); saveLS(); ta.value = ''; cnt.textContent = '0/100'; toast('방명록을 남겼어요'); after();
    } catch (x) { toast((x.code || '').includes('permission') ? '지금은 이 방명록에 글을 남길 수 없어요' : errMsg(x)) }
    go.disabled = false;
  }, 'pri');
  return h('div', { cls: 'gbw' }, ta, h('div', { cls: 'cmline' }, cnt, go));
}

// ---------- 로그인 ----------
// 로그인 방법: 지금은 Google, 카카오·네이버는 나중에 여기에 추가
const PROVIDERS = [
  { id: 'google', name: 'Google', ready: true, mk: () => new F.GoogleAuthProvider() },
  { id: 'kakao', name: '카카오', ready: false },
  { id: 'naver', name: '네이버', ready: false },
];
const provName = u => { const p = u && u.providerData && u.providerData[0]; return p ? ({ 'google.com': 'Google' }[p.providerId] || p.providerId) : '' };
function authButtons(label) {
  return h('div', { cls: 'cmbtns col' }, ...PROVIDERS.map(p => p.ready
    ? B(`${p.name}로 ${label}`, () => signInWith(p), 'pri')
    : B(`${p.name}로 ${label} (준비 중)`, () => {}, 'ghost', { disabled: true })));
}
const afterAuth = async () => { await loadMe(); homeWatch(); renderCm(); if (VS.uid) loadVisit(); if (IV.uid) renderInvite() };
// 게스트: 처음엔 익명 계정으로 바로 시작(닉네임 자동), 나중에 회원가입하면 같은 계정에 연결돼 방·이웃이 그대로 남음
async function startGuest(quiet) {
  if (!CONF || ARTIFACT) return false;
  try {
    await fb();
    if (user) return true;
    GUESTING = true;
    const name = '손님' + String(Math.floor(1000 + Math.random() * 9000));
    try { await F.signInAnonymously(auth); user = auth.currentUser; await F.setDoc(F.doc(db, 'users', user.uid), { name, at: F.serverTimestamp() }) } finally { GUESTING = false }
    LS.noGuest = false; saveLS();
    await afterAuth();
    if (!quiet) toast(`게스트 '${name}'로 시작했어요`);
    return true;
  } catch (x) {
    const c = (x && x.code) || '';
    toast(c.includes('operation-not-allowed') || c.includes('admin-restricted') ? '게스트로 시작하기가 아직 꺼져 있어요' : errMsg(x));
    return false;
  }
}
async function signInWith(p) {
  if (!CONF) return toast('아직 준비 중이에요');
  try {
    await fb();
    if (user && user.isAnonymous) {
      try { await F.linkWithPopup(user, p.mk()); await user.reload(); user = auth.currentUser; toast(`회원가입했어요! 다음부터 자동으로 로그인돼요`) }
      catch (x) {
        const c = (x && x.code) || '';
        if (!c.includes('credential-already-in-use') && !c.includes('email-already-in-use')) throw x;
        const cred = F.GoogleAuthProvider.credentialFromError(x);
        if (!cred) throw x;
        await F.signInWithCredential(auth, cred); toast('이미 있는 계정이라 그 계정으로 로그인했어요');
      }
    } else { await F.signInWithPopup(auth, p.mk()); toast('로그인했어요. 다음부터 자동으로 로그인돼요') }
    LS.noGuest = false; saveLS();
    await afterAuth();
    if (!prof) openCm(!!VS.uid || !!IV.uid);
  } catch (x) { toast(errMsg(x)) }
}
const login = () => startGuest();
const logout = async () => { LS.noGuest = true; LS.pub = false; delete LS.uid; saveLS(); await F.signOut(auth) };
async function setName(name) {
  name = name.trim();
  if (name.length < 2 || name.length > 12) return toast('닉네임은 2~12자로 정해 주세요');
  if (isBad(name)) return toast('다른 닉네임을 써 주세요');
  try {
    const ref = F.doc(db, 'users', user.uid);
    if (prof) await F.updateDoc(ref, { name }); else await F.setDoc(ref, { name, at: F.serverTimestamp() });
    prof = { ...(prof || {}), name };
    await pushRoom(!!LS.pub); await loadFriends().catch(() => {}); if (!OWN.unsub) homeWatch();
    toast('닉네임을 저장했어요'); renderCm(); if (VS.uid) loadVisit();
    if (cmBack) { cmBack = false; closeW('cmWrap') }
    if (IV.uid) renderInvite();
  } catch (x) { toast(errMsg(x)) }
}
const BASE = location.origin + location.pathname;
const newTok = () => { const a = new Uint8Array(12); crypto.getRandomValues(a); return [...a].map(b => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join('') };
async function inviteLink() {
  if (!LS.tok || LS.tokU !== user.uid) { LS.tok = newTok(); LS.tokU = user.uid; saveLS() }
  await F.setDoc(F.doc(db, 'invites', user.uid, 't', LS.tok), { name: prof.name, am: look(st().mini), at: F.serverTimestamp() });
  return BASE + '?invite=' + user.uid + '.' + LS.tok;
}
async function share() {
  let url;
  try { url = await inviteLink() } catch (x) { return toast(errMsg(x)) }
  const text = `${prof.name}님이 월급미니 이웃 초대를 보냈어요! 링크를 누르면 바로 이웃이 될 수 있어요.`;
  try { if (navigator.share) { await navigator.share({ title: '월급미니 이웃 초대', text, url }); return } } catch (e) { if (e && e.name === 'AbortError') return }
  try { await navigator.clipboard.writeText(url); toast('링크를 복사했어요') } catch (e) { prompt('이 링크를 복사해 보내 주세요', url) }
}
let delStep = 0;
async function delAccount(btnEl) {
  if (!delStep) { delStep = 1; btnEl.textContent = '정말 탈퇴할까요? 한 번 더 누르기'; setTimeout(() => { delStep = 0; renderCm() }, 5000); return }
  btnEl.disabled = true; btnEl.textContent = '지우는 중…';
  const uid = user.uid;
  try {
    const del = async refs => { for (const r of refs) await F.deleteDoc(r).catch(() => {}) };
    await del((await F.getDocs(F.collection(db, 'rooms', uid, 'gb'))).docs.map(d => d.ref));
    const posts = (await F.getDocs(F.collection(db, 'users', uid, 'posts'))).docs;
    await del(posts.map(p => F.doc(db, 'rooms', p.data().owner, 'gb', p.id)));
    await del(posts.map(p => p.ref));
    await del((await F.getDocs(F.collection(db, 'blocks', uid, 'u'))).docs.map(d => d.ref));
    const fr = (await F.getDocs(F.collection(db, 'friends', uid, 'f'))).docs;
    await del(fr.map(d => F.doc(db, 'friends', d.id, 'f', uid)));
    await del(fr.map(d => d.ref));
    await del((await F.getDocs(F.collection(db, 'reqs', uid, 'r'))).docs.map(d => d.ref));
    await del([F.doc(db, 'rooms', uid), F.doc(db, 'users', uid)]);
    try { await F.deleteUser(user) }
    catch (x) { if ((x.code || '').includes('requires-recent-login') && !EMU) { await F.reauthenticateWithPopup(user, new F.GoogleAuthProvider()); await F.deleteUser(user) } else throw x }
    LS = {}; saveLS(); delStep = 0; toast('탈퇴했어요. 올린 방과 글을 모두 지웠어요');
  } catch (x) { delStep = 0; toast(errMsg(x)); renderCm() }
}

// ---------- 내 미니홈 창 ----------
let cmBack = false;
async function openCm(back) {
  cmBack = !!back; openW('cmWrap'); renderCm(true);
  if (!CONF || ARTIFACT) return renderCm();
  try { await fb(); if (!user && !LS.noGuest) await startGuest(); if (user && prof) await loadFriends() } catch (e) {}
  renderCm(); autoSync(0);
}
function renderCm(loading) {
  const box = $('cmBody');
  if (ARTIFACT) return box.replaceChildren(card('앱에서 쓸 수 있어요', h('div', { cls: 'hint' }, '방명록과 방 공유는 설치한 앱(wowu-yj.github.io)에서 쓸 수 있어요.')));
  if (!CONF) return box.replaceChildren(card('곧 열려요', h('div', { cls: 'hint' }, '방명록과 방 공유는 준비 중이에요. 서버 연결이 끝나면 바로 쓸 수 있어요.')));
  if (loading || !F) return box.replaceChildren(h('div', { cls: 'cmempty' }, '불러오는 중…'));
  if (!user) return box.replaceChildren(card('시작하기', h('div', { cls: 'hint' }, '게스트로 바로 시작하거나, 계정으로 로그인하세요. 한 번 로그인하면 다음부터 자동으로 로그인돼요.'),
    h('div', { cls: 'cmbtns col' }, B('게스트로 시작하기', () => startGuest())), authButtons('로그인')));
  if (!prof) {
    const inp = h('input', { type: 'text', maxlength: '12', placeholder: '예: 칼퇴요정', autocomplete: 'off' });
    return box.replaceChildren(card('닉네임 정하기', h('div', { cls: 'hint' }, '방명록과 내 방에 보이는 이름이에요 (2~12자).'), h('div', { cls: 'f' }, inp),
      h('div', { cls: 'cmbtns' }, B('저장', () => setName(inp.value), 'pri'), B('로그아웃', logout, 'ghost'))));
  }
  const nameRow = h('div', { cls: 'cmline' }, h('b', null, prof.name + ' 님'), B('닉네임 바꾸기', () => {
    const inp = h('input', { type: 'text', maxlength: '12', value: prof.name, autocomplete: 'off' });
    nameRow.replaceWith(h('div', null, inp, h('div', { cls: 'cmbtns' }, B('저장', () => setName(inp.value), 'pri sm'), B('취소', () => renderCm(), 'sm ghost'))));
  }, 'sm ghost'));
  const sw = h('button', { type: 'button', cls: 'cmsw', role: 'switch', 'aria-checked': String(!!LS.pub), 'aria-label': '내 방 공개' });
  sw.addEventListener('click', async () => {
    sw.disabled = true;
    try { await pushRoom(!LS.pub); toast(LS.pub ? '내 방을 공개했어요' : '내 방을 비공개로 바꿨어요') } catch (x) { toast(errMsg(x)) }
    renderCm();
  });
  const gb = h('div', { cls: 'gb' }, h('div', { cls: 'cmempty' }, '불러오는 중…'));
  const blocks = [...myBlocks].map(([uid, nm]) => h('div', { cls: 'cmline' }, h('span', null, nm || '친구'), B('차단 풀기', async () => {
    try { await F.deleteDoc(F.doc(db, 'blocks', user.uid, 'u', uid)); myBlocks.delete(uid); renderCm() } catch (x) { toast(errMsg(x)) }
  }, 'sm ghost')));
  const delB = B('탈퇴하기', ev => delAccount(ev.currentTarget), 'sm ghost');
  box.replaceChildren(...[
    card(null, nameRow, h('div', { style: 'margin-top:6px' }, statEl(user.uid))),
    card(null, h('div', { cls: 'cmline' }, h('h3', { style: 'margin:0' }, '내 방 공개'), sw),
      h('div', { cls: 'hint' }, LS.pub ? '링크를 받은 누구나 내 사무실·우리 집과 방명록을 볼 수 있어요.' : '지금은 이웃만 놀러 올 수 있어요. 켜면 링크를 받은 누구나 볼 수 있어요.'),
      h('div', { cls: 'hint' }, '꾸미기를 저장하면 자동으로 반영돼요. 월급·근무 정보는 올라가지 않아요.'),
      h('div', { cls: 'cmbtns' }, B('이웃 초대 링크 보내기', share, 'pri'), B('내 방 보기', () => openVisit(user.uid)))),
    friendsCard(),
    card('내 방명록', gb),
    blocks.length ? card('차단한 사람', h('div', { cls: 'hint' }, '차단한 사람은 내 방명록에 글을 쓸 수 없고, 그 사람 글은 내 화면에서 숨겨져요.'), ...blocks) : null,
    user.isAnonymous ? card('게스트로 이용 중', h('div', { cls: 'hint' }, '회원가입하면 휴대폰을 바꾸거나 앱을 지워도 내 방·이웃·방명록이 그대로 남아요. 지금 쓰던 그대로 이어져요.'), authButtons('회원가입'))
      : h('div', { cls: 'hint' }, `${provName(user)} 계정으로 로그인됨 · 다음부터 자동 로그인`),
    h('div', { cls: 'cmbtns' }, user.isAnonymous ? null : B('로그아웃', logout, 'sm ghost'), delB)].filter(Boolean));
  gbBox(user.uid, gb);
}
btn.addEventListener('click', () => openCm());

// 이웃 카드: 받은 신청 + 이웃 목록
const who = (am, name, ...acts) => h('div', { cls: 'gbe' }, face(am), h('div', null, h('div', { cls: 'nm' }, name), h('div', { cls: 'act' }, ...acts)));
function friendsCard() {
  const reqs = myReqs.map(q => who(q.am, (q.name || '친구') + '님이 이웃을 신청했어요',
    B('수락', ev => { ev.currentTarget.disabled = true; accept(q) }, 'sm pri'), B('방 보기', () => openVisit(q.id), 'sm'), B('거절', () => decline(q), 'sm ghost')));
  const fr = [...myFriends].map(([id, f]) => {
    let step = 0;
    const cut = B('끊기', ev => { if (!step) { step = 1; ev.currentTarget.textContent = '정말 끊을까요?'; return } unfriend(id) }, 'sm ghost');
    return who(f.am, f.name, B('놀러가기', () => openVisit(id), 'sm pri'), cut);
  });
  return card(`내 이웃 ${myFriends.size ? myFriends.size + '명' : ''}`,
    reqs.length ? h('div', { cls: 'gb' }, ...reqs) : null,
    fr.length ? h('div', { cls: 'gb' }, ...fr) : h('div', { cls: 'cmempty' }, '아직 이웃이 없어요. 링크를 보내면 친구가 내 방에서 이웃 신청을 할 수 있어요.'));
}
// 방문한 방의 이웃 상태 줄
async function relRow(uid) {
  const row = h('div', { cls: 'cmbtns', style: 'margin-top:0' });
  if (!user || !prof || user.uid === uid) return null;
  if (myFriends.has(uid)) { row.append(h('span', { cls: 'cmtag' }, '♥ 이웃')); return row }
  const q = myReqs.find(r => r.id === uid);
  if (q) { row.append(B('이웃 수락', () => accept(q), 'sm pri'), h('span', { cls: 'hint' }, '나에게 이웃을 신청했어요')); return row }
  let sent = false;
  try { sent = (await F.getDoc(F.doc(db, 'reqs', uid, 'r', user.uid))).exists() } catch (e) {}
  if (sent) row.append(h('span', { cls: 'hint' }, '이웃 신청을 보냈어요'), B('취소', async () => { await cancelReq(uid); loadVisit() }, 'sm ghost'));
  else row.append(B('이웃 신청', async ev => { ev.currentTarget.disabled = true; await sendReq(uid); loadVisit() }, 'sm pri'));
  return row;
}
function hopRow(cur) {
  const list = [...myFriends].filter(([id]) => id !== cur).slice(0, 30);
  if (!list.length) return null;
  return card('다른 이웃 방으로', h('div', { cls: 'cmbtns' }, ...list.map(([id, f]) => B(f.name, () => openVisit(id), 'sm'))));
}

// ---------- 놀러 간 방 ----------
const VS = { uid: null, M: null, kind: 'home', anim: 0 };
async function openVisit(uid) {
  VS.uid = uid; VS.kind = 'home'; VS.M = null;
  closeW('cmWrap'); openW('vsWrap');
  $('vsTitle').textContent = '미니룸';
  $('vsBody').replaceChildren(h('div', { cls: 'cmempty' }, CONF && !ARTIFACT ? '불러오는 중…' : '방명록과 방 공유는 아직 준비 중이에요.'));
  if (!CONF || ARTIFACT) return;
  try { await fb() } catch (e) { $('vsBody').replaceChildren(h('div', { cls: 'cmempty' }, '인터넷 연결을 확인해 주세요')); return }
  if (!user && !LS.noGuest) await startGuest(true);
  if (user && prof) await loadFriends().catch(() => {});
  loadVisit();
}
async function loadVisit() {
  const uid = VS.uid, body = $('vsBody');
  let d;
  try { d = await F.getDoc(F.doc(db, 'rooms', uid)) } catch (x) { d = null }
  const rel = await relRow(uid);
  if (VS.uid !== uid) return;
  if (!d || !d.exists()) {
    $('vsTitle').textContent = '미니룸';
    body.replaceChildren(...[h('div', { cls: 'cmempty' }, user ? '이웃만 볼 수 있는 방이에요. 이웃 신청을 해 보세요.' : '비공개 방이에요. 로그인하면 이웃 신청을 할 수 있어요.'),
      rel, !user ? h('div', { cls: 'cmbtns' }, B('게스트로 시작하기', login, 'pri')) : null, hopRow(uid)].filter(Boolean));
    return;
  }
  await countVisit(uid);
  if (VS.uid !== uid) return;
  const R = d.data(), M = unpack(R.mini), mood = R.mood && MOODS[R.mood.e] ? R.mood : null;
  VS.M = M;
  $('vsTitle').textContent = `${String(R.name || '친구').slice(0, 12)}님의 미니룸`;
  const cv = h('canvas', { cls: 'scene', width: CW, height: CH, role: 'img', 'aria-label': '이웃의 방 그림' });
  const seg = h('div', { cls: 'seg', role: 'group', 'aria-label': '방 고르기', style: 'grid-template-columns:1fr 1fr' });
  for (const [k, t] of [['home', '우리 집'], ['office', '사무실']]) seg.append(h('button', { type: 'button', 'data-k': k, 'aria-pressed': String(VS.kind === k), on: { click: () => { VS.kind = k; for (const b of seg.children) b.setAttribute('aria-pressed', String(b.dataset.k === k)); if (LIVE.me) { LIVE.me.k = k; liveWrite(true) } } } }, t));
  const gb = h('div', { cls: 'gb' }, h('div', { cls: 'cmempty' }, '불러오는 중…'));
  const after = () => gbBox(uid, gb);
  const canJoin = user && prof && user.uid !== uid;
  if (canJoin) cv.addEventListener('pointerdown', ev => tapMove(cv, ev));
  const say = h('input', { type: 'text', maxlength: '20', placeholder: '말풍선으로 말하기 (20자)', autocomplete: 'off', 'aria-label': '말풍선' });
  const sayGo = () => { const t = say.value.trim(); if (!t) return; if (isBad(t)) return toast('고운 말로 해 주세요'); if (!LIVE.me) return; LIVE.me.say = t; LIVE.me.sayAt = Date.now(); say.value = ''; liveWrite(true) };
  say.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); sayGo() } });
  const live = canJoin ? h('div', null, h('div', { cls: 'livebar' }, say, B('말하기', sayGo, 'sm pri')), h('div', { cls: 'livehint' }, '내 미니미가 이 방에 들어와 있어요. 바닥을 누르면 그쪽으로 걸어가요.'))
    : user && user.uid === uid ? h('div', { cls: 'livehint' }, '지금 놀러 온 이웃의 미니미가 여기에 보여요.')
    : h('div', { cls: 'livehint' }, '로그인하면 내 미니미도 이 방에 들어갈 수 있어요.');
  body.replaceChildren(...[statEl(uid), rel, seg, h('div', { cls: 'vspv' }, cv), live,
    mood ? h('div', { cls: 'cmmood' }, h('b', { style: 'color:#ff6f91' }, 'TODAY IS '), MOODS[mood.e][0] + ' ' + MOODS[mood.e][1] + (mood.t ? ' · ' + String(mood.t).slice(0, 30) : '')) : null,
    card('방명록', writeBox(uid, after), gb), hopRow(uid)].filter(Boolean));
  after();
  clearInterval(VS.anim);
  const draw = () => {
    if (!$('vsWrap').classList.contains('open') || !cv.isConnected) { clearInterval(VS.anim); if (!$('vsWrap').classList.contains('open')) liveLeave(); return }
    const now = new Date(), f = Math.floor(now.getTime() / 500) % 2, gs = liveGuests(VS.kind);
    try { paint(cv.getContext('2d'), VS.kind === 'office' ? 'office' : 'after', now, VS.M, f, { guests: gs }); placeSay(cv, VS.kind, VS.M, true); placeTags(cv, gs) } catch (e) {}
  };
  draw(); VS.anim = setInterval(draw, 125);
  liveJoin(uid, canJoin);
}

// ---------- TODAY·TOTAL 방문자 (계정당 하루 한 번) ----------
const kdayNow = () => { const t = new Date(Date.now() + 9 * 3600e3); return t.getUTCFullYear() * 10000 + (t.getUTCMonth() + 1) * 100 + t.getUTCDate() };
async function countVisit(owner) {
  if (!user || !prof || owner === user.uid) return;
  LS.vis = LS.vis || {};
  if (LS.vis[owner] === kdayNow()) return;
  for (let i = 0; i < 3; i++) {
    try {
      const kd = kdayNow(), vr = F.doc(db, 'rooms', owner, 'visits', user.uid), sr = F.doc(db, 'rooms', owner, 'stat', 'c');
      const v = await F.getDoc(vr);
      if (!(v.exists() && v.data().d === kd)) {
        const st0 = await F.getDoc(sr), o = st0.exists() ? st0.data() : { total: 0, today: 0, day: 0 };
        const bt = F.writeBatch(db);
        bt.set(vr, { d: kd, at: F.serverTimestamp() });
        bt.set(sr, { total: (o.total || 0) + 1, today: o.day === kd ? (o.today || 0) + 1 : 1, day: kd });
        await bt.commit();
      }
      for (const k in LS.vis) if (LS.vis[k] !== kd) delete LS.vis[k];
      LS.vis[owner] = kd; saveLS(); return;
    } catch (e) { if (!(e.code || '').includes('permission') && !(e.code || '').includes('aborted')) return; await new Promise(r => setTimeout(r, 300 + Math.random() * 500)) }
  }
}
function statEl(owner) {
  const t = h('b', { cls: 'st-t' }, '-'), a = h('b', null, '-'), el = h('div', { cls: 'cmstat' }, 'TODAY ', t, h('span', { cls: 'sep' }, '|'), 'TOTAL ', a);
  F.getDoc(F.doc(db, 'rooms', owner, 'stat', 'c')).then(s => { const o = s.exists() ? s.data() : {}; t.textContent = (o.day === kdayNow() ? o.today : 0) || 0; a.textContent = (o.total || 0).toLocaleString('ko-KR') }).catch(() => { t.textContent = a.textContent = '0' });
  return el;
}

// ---------- 실시간: 놀러 가면 내 미니미가 그 방에 들어감 ----------
const STALE = 90e3, SAYMS = 8e3;
const LIVE = { owner: null, unsub: null, list: new Map(), me: null, hb: 0, last: 0, wT: 0, M: null };
const OWN = { unsub: null, list: new Map(), seen: new Set(), t: 0 };
function guestOf(d, old) {
  const v = d.data(), at = v.at && v.at.toMillis ? v.at.toMillis() : Date.now();
  if (Date.now() - at > STALE) return null;
  const q = old || { id: d.id, x: v.x, y: v.y };
  Object.assign(q, { name: String(v.name || '친구').slice(0, 12), M: old && JSON.stringify(old.am) === JSON.stringify(v.am) ? old.M : migMini(v.am || {}), am: v.am, k: v.k, tx: v.x, ty: v.y, d: v.d || 'f', say: v.say || '', sayAt: v.sayAt || 0, at });
  return q;
}
function snapInto(map, qs, onNew) {
  const keep = new Set();
  for (const d of qs.docs) { if (user && d.id === user.uid) continue; if (myBlocks.has(d.id)) continue; const q = guestOf(d, map.get(d.id)); if (!q) continue; if (!map.has(d.id) && onNew) onNew(q); map.set(d.id, q); keep.add(d.id) }
  for (const id of [...map.keys()]) if (!keep.has(id)) map.delete(id);
}
const step = q => { q.x += (q.tx - q.x) * .35; q.y += (q.ty - q.y) * .35; if (Math.abs(q.tx - q.x) < .2) q.x = q.tx; if (Math.abs(q.ty - q.y) < .2) q.y = q.ty };
function liveGuests(kind) {
  const out = [];
  for (const q of LIVE.list.values()) if (q.k === kind && Date.now() - q.at < STALE) { step(q); out.push(q) }
  if (LIVE.me && LIVE.me.k === kind) { const m = LIVE.me; step(m); m.M = LIVE.M; m.name = prof ? prof.name : ''; out.push(m) }
  return out;
}
function placeTags(cv, gs) {
  const pa = cv.parentNode; if (!pa) return;
  cv._tags = cv._tags || new Map();
  const k = cv.offsetWidth / CW, hit = cv._hit || [], now = Date.now(), seen = new Set();
  for (const q of gs) {
    const hb = hit.find(x => x.gu === q.id); if (!hb) continue;
    let el = cv._tags.get(q.id); if (!el) { el = h('div', { cls: 'gtag' }); pa.append(el); cv._tags.set(q.id, el) }
    const talk = q.say && now - q.sayAt < SAYMS;
    el.textContent = talk ? `${q.name}: ${q.say}` : q.name;
    el.className = 'gtag' + (talk ? ' talk' : '') + (q.mine ? ' mine' : '');
    el.style.left = (cv.offsetLeft + (hb.b[0] + hb.b[2]) / 2 * k) + 'px'; el.style.top = (cv.offsetTop + (hb.b[1] - 1) * k) + 'px';
    el.hidden = false; seen.add(q.id);
  }
  for (const [id, el] of cv._tags) if (!seen.has(id)) { el.remove(); cv._tags.delete(id) }
}
function tapMove(cv, ev) {
  if (!LIVE.me) return;
  const r = cv.getBoundingClientRect(), sx = (ev.clientX - r.left) / r.width * CW, sy = (ev.clientY - r.top) / r.height * CH;
  const a = sx - 96, b = 2 * (sy - OY);
  const x = Math.max(6, Math.min(90, (a + b) / 2)), y = Math.max(6, Math.min(90, (b - a) / 2));
  const m = LIVE.me, dx = (x - y) - (m.tx - m.ty), dy = (x + y) - (m.tx + m.ty);
  m.d = Math.abs(dx) > Math.abs(dy) / 2 ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'f' : 'b');
  m.tx = x; m.ty = y; liveWrite();
}
function liveWrite(now) {
  if (!LIVE.me || !LIVE.owner || !user || !prof) return;
  clearTimeout(LIVE.wT);
  const wait = now ? 0 : Math.max(0, 700 - (Date.now() - LIVE.last));
  LIVE.wT = setTimeout(async () => {
    const m = LIVE.me; if (!m) return; LIVE.last = Date.now();
    try {
      await F.setDoc(F.doc(db, 'rooms', LIVE.owner, 'here', user.uid), { name: prof.name, am: look(st().mini), k: m.k, x: Math.round(m.tx * 10) / 10, y: Math.round(m.ty * 10) / 10, d: m.d, say: m.say || '', sayAt: m.sayAt || 0, at: F.serverTimestamp() });
    } catch (x) { if ((x.code || '').includes('permission')) { LIVE.me = null; clearInterval(LIVE.hb) } }
  }, wait);
}
function liveJoin(owner, join) {
  if (LIVE.owner !== owner) liveLeave();
  if (!LIVE.unsub) {
    LIVE.owner = owner;
    LIVE.unsub = F.onSnapshot(F.collection(db, 'rooms', owner, 'here'), qs => snapInto(LIVE.list, qs), () => {});
  }
  if (join && !LIVE.me) {
    const x = 62 + Math.random() * 18, y = 62 + Math.random() * 18;
    LIVE.M = migMini(look(st().mini));
    LIVE.me = { id: user.uid, mine: true, k: VS.kind, x, y, tx: x, ty: y, d: 'f', say: '', sayAt: 0, at: Date.now() };
    liveWrite(true);
    clearInterval(LIVE.hb); LIVE.hb = setInterval(() => liveWrite(true), 20e3);
  }
}
function liveLeave() {
  clearInterval(LIVE.hb); clearTimeout(LIVE.wT);
  if (LIVE.unsub) { try { LIVE.unsub() } catch (e) {} LIVE.unsub = null }
  if (LIVE.me && LIVE.owner && user) F.deleteDoc(F.doc(db, 'rooms', LIVE.owner, 'here', user.uid)).catch(() => {});
  LIVE.me = null; LIVE.owner = null; LIVE.list.clear();
}
// 내 방에 누가 놀러 오면 메인 화면 방에도 그 미니미가 보임
function homeWatch() {
  if (OWN.unsub) { try { OWN.unsub() } catch (e) {} OWN.unsub = null; OWN.list.clear() }
  if (!user || !prof) return;
  let first = true;
  OWN.unsub = F.onSnapshot(F.collection(db, 'rooms', user.uid, 'here'), qs => {
    snapInto(OWN.list, qs, q => { if (!first && !OWN.seen.has(q.id)) toast(`${q.name}님이 놀러 왔어요!`); OWN.seen.add(q.id) });
    first = false;
  }, () => {});
  clearInterval(OWN.t);
  OWN.t = setInterval(() => {
    const now = Date.now();
    for (const k of ['home', 'office']) { GUESTS[k].length = 0; for (const q of OWN.list.values()) if (q.k === k && now - q.at < STALE) { step(q); GUESTS[k].push(q) } }
    const cv = $('scene'); if (cv) placeTags(cv, [...GUESTS.home, ...GUESTS.office]);
  }, 125);
}
addEventListener('pagehide', () => liveLeave());
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (LIVE.owner) { const o = LIVE.owner; liveLeave(); VS.rejoin = o } }
  else if (VS.rejoin && $('vsWrap').classList.contains('open') && VS.uid === VS.rejoin) { VS.rejoin = null; liveJoin(VS.uid, !!(user && prof && user.uid !== VS.uid)) }
});

// ---------- 이웃 초대 받기 ----------
const PKG = 'io.github.wowu_yj.salarycounter', APK = BASE.replace(/[^/]*$/, '') + 'download/wolgeupmini.apk';
const IN_APP = matchMedia('(display-mode: standalone)').matches || document.referrer.startsWith('android-app://');
const ANDROID = /Android/i.test(navigator.userAgent);
const IV = { uid: null, tok: null, name: '', am: null, ok: false, web: false };
async function openInvite(uid, tok) {
  Object.assign(IV, { uid, tok, name: '', am: null, ok: false, web: IN_APP || Q.has('web') });
  LS.inv = { uid, tok, at: Date.now() }; saveLS();
  closeW('vsWrap'); openW('ivWrap');
  $('ivBody').replaceChildren(h('div', { cls: 'cmempty' }, '초대장을 여는 중…'));
  if (!CONF || ARTIFACT) return $('ivBody').replaceChildren(h('div', { cls: 'cmempty' }, '앱에서 열어 주세요.'));
  try { await fb(); const d = await F.getDoc(F.doc(db, 'invites', uid, 't', tok)); if (d.exists()) { IV.ok = true; IV.name = String(d.data().name || '친구').slice(0, 12); IV.am = d.data().am } } catch (e) {}
  if (user && prof) await loadFriends().catch(() => {});
  renderInvite();
}
// 앱에서 닫으면 초대를 잊고, 브라우저에서 닫으면 하루 동안 기억(앱 설치 뒤 처음 열 때 다시 보여 줌)
document.addEventListener('click', e => { if (e.target.closest('[data-close=iv]') && (IN_APP || IV.web)) { delete LS.inv; saveLS(); IV.uid = null } });
function endInvite() { delete LS.inv; saveLS(); IV.uid = null; closeW('ivWrap') }
function renderInvite() {
  const box = $('ivBody'); if (!IV.uid) return;
  if (!IV.ok) { box.replaceChildren(h('div', { cls: 'cmempty' }, '없어졌거나 잘못된 초대 링크예요.'), h('div', { cls: 'cmbtns' }, B('닫기', endInvite, 'ghost'))); return }
  const fc = face(IV.am);
  const head = h('div', { cls: 'ivhead' }, fc, h('b', null, `${IV.name}님이 이웃 초대를 보냈어요`), h('div', { cls: 'hint' }, '이웃이 되면 서로의 집과 사무실에 놀러 가고, 미니미로 같이 있을 수 있어요.'));
  const out = [head];
  if (!IV.web && ANDROID) {
    const path = 'wowu-yj.github.io' + location.pathname + '?invite=' + IV.uid + '.' + IV.tok;
    const fall = BASE + '?invite=' + IV.uid + '.' + IV.tok + '&noapp=1';
    const intent = `intent://${path}#Intent;scheme=https;package=${PKG};S.browser_fallback_url=${encodeURIComponent(fall)};end`;
    if (!Q.has('noapp')) out.push(h('div', { cls: 'cmbtns col' }, h('a', { cls: 'cmbtn pri', href: intent }, '월급미니 앱에서 열기')));
    else out.push(h('div', { cls: 'hint', style: 'text-align:center' }, '휴대폰에 월급미니 앱이 없어요. 앱을 받아 설치한 뒤 이 초대 링크를 다시 눌러 주세요.'));
    out.push(h('div', { cls: 'cmbtns col' }, h('a', { cls: 'cmbtn' + (Q.has('noapp') ? ' pri' : ''), href: APK, download: 'wolgeupmini.apk' }, '월급미니 앱 받기'),
      B('앱 없이 웹에서 바로 수락', () => { IV.web = true; renderInvite() }, 'ghost')));
    box.replaceChildren(...out); return;
  }
  if (!user) out.push(h('div', { cls: 'cmbtns col' }, B('게스트로 바로 수락하기', async () => { if (await startGuest(true)) acceptInvite() }, 'pri')), authButtons('로그인하고 수락'));
  else if (!prof) out.push(h('div', { cls: 'cmbtns col' }, B('닉네임 정하고 수락하기', () => openCm(true), 'pri')));
  else if (user.uid === IV.uid) out.push(h('div', { cls: 'cmempty', style: 'text-align:center' }, '내가 보낸 초대 링크예요. 친구에게 보내 주세요!'), h('div', { cls: 'cmbtns col' }, B('닫기', endInvite, 'ghost')));
  else if (myFriends.has(IV.uid)) out.push(h('div', { cls: 'cmempty', style: 'text-align:center' }, '이미 이웃이에요!'), h('div', { cls: 'cmbtns col' }, B('놀러 가기', () => { const u = IV.uid; endInvite(); openVisit(u) }, 'pri')));
  else out.push(h('div', { cls: 'cmbtns col' }, B('수락하고 이웃 되기', acceptInvite, 'pri'), B('방 먼저 구경하기', () => { closeW('ivWrap'); openVisit(IV.uid) }), B('거절', () => { endInvite(); toast('초대를 거절했어요') }, 'ghost')));
  box.replaceChildren(...out);
}
async function acceptInvite(ev) {
  if (ev && ev.currentTarget) ev.currentTarget.disabled = true;
  try {
    const bt = F.writeBatch(db);
    bt.set(F.doc(db, 'friends', user.uid, 'f', IV.uid), { name: IV.name, at: F.serverTimestamp(), tok: IV.tok });
    bt.set(F.doc(db, 'friends', IV.uid, 'f', user.uid), { name: prof.name, at: F.serverTimestamp(), tok: IV.tok });
    bt.delete(F.doc(db, 'reqs', user.uid, 'r', IV.uid)); bt.delete(F.doc(db, 'reqs', IV.uid, 'r', user.uid));
    await bt.commit();
    const u = IV.uid, nm = IV.name; endInvite(); toast(`${nm}님과 이웃이 됐어요!`);
    await loadFriends().catch(() => {}); openVisit(u);
  } catch (x) { toast((x.code || '').includes('permission') ? '이 초대로는 이웃이 될 수 없어요' : errMsg(x)); renderInvite() }
}

// 링크로 들어왔을 때
const invQ = Q.get('invite'), mInv = invQ && /^([\w-]{6,64})\.([a-z0-9]{10,40})$/.exec(invQ);
if (mInv || Q.get('room')) try { history.replaceState(history.state, '', location.pathname + (EMU ? '?emu' : '')) } catch (e) {}
if (mInv) setTimeout(() => openInvite(mInv[1], mInv[2]), 50);
else if (IN_APP && LS.inv && LS.inv.uid && Date.now() - (LS.inv.at || 0) < 864e5 && !Q.get('room')) setTimeout(() => openInvite(LS.inv.uid, LS.inv.tok), 50);
const roomQ = mInv ? null : Q.get('room');
if (roomQ && /^[\w-]{6,64}$/.test(roomQ)) {
  try { history.replaceState(history.state, '', location.pathname + (EMU ? '?emu' : '')) } catch (e) {}
  setTimeout(() => openVisit(roomQ), 50);
}
autoSync(1500);
window.SCcm = { openVisit, openCm, openInvite };
}
