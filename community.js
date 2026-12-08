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
const { $, st, openW, closeW, toast, paint, placeSay, fig, migMini, CW, CH, FURN, COLS, WALLS, FLOORS, WXS, RFX, DIRS, MOODS } = SC;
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
.cmempty{color:var(--mute);font-size:14px;padding:6px 0}
</style>`);

const btn = document.createElement('button');
btn.className = 'pill'; btn.type = 'button'; btn.id = 'cmBtn'; btn.textContent = '방명록';
{ const om = $('openMini'), box = document.createElement('span'); box.className = 'cmrow'; om.before(box); box.append(btn, om); }

document.body.insertAdjacentHTML('beforeend', `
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
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeW('vsWrap'); closeW('cmWrap') } });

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
        user = u; prof = null; myBlocks = new Map(); myFriends = new Map(); myReqs = [];
        if (u) await loadMe();
        badge();
        if (first) { first = false; res() } else { renderCm(); if (VS.uid) loadVisit() }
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

// 일촌과 받은 신청. 일촌 이름·모습은 그 사람 방 문서에서 최신으로 가져옴
async function loadFriends() {
  const [fs, rs] = await Promise.all([F.getDocs(F.collection(db, 'friends', user.uid, 'f')), F.getDocs(F.query(F.collection(db, 'reqs', user.uid, 'r'), F.limit(50)))]);
  const m = new Map(fs.docs.map(d => [d.id, { name: d.data().name || '일촌', am: null }]));
  await Promise.all([...m.keys()].slice(0, 100).map(async id => {
    try { const r = await F.getDoc(F.doc(db, 'rooms', id)); if (r.exists()) { const v = r.data(); m.get(id).name = String(v.name || m.get(id).name).slice(0, 12); m.get(id).am = v.mini } } catch (e) {}
  }));
  myFriends = m;
  myReqs = rs.docs.filter(d => !myBlocks.has(d.id)).map(d => ({ id: d.id, ...d.data() }));
  badge();
}
function badge() { const n = user && prof ? myReqs.length : 0; btn.textContent = n ? `방명록 ${n}` : '방명록'; btn.title = n ? `일촌 신청 ${n}건` : ''; btn.classList.toggle('cmnew', n > 0) }
async function sendReq(to) {
  try {
    await F.setDoc(F.doc(db, 'reqs', to, 'r', user.uid), { name: prof.name, am: look(st().mini), at: F.serverTimestamp() });
    toast('일촌 신청을 보냈어요');
  } catch (x) { toast((x.code || '').includes('permission') ? '지금은 일촌 신청을 보낼 수 없어요' : errMsg(x)) }
}
async function cancelReq(to) { try { await F.deleteDoc(F.doc(db, 'reqs', to, 'r', user.uid)); toast('신청을 취소했어요') } catch (x) { toast(errMsg(x)) } }
async function accept(q) {
  try {
    const bt = F.writeBatch(db);
    bt.set(F.doc(db, 'friends', user.uid, 'f', q.id), { name: String(q.name || '일촌').slice(0, 12), at: F.serverTimestamp() });
    bt.set(F.doc(db, 'friends', q.id, 'f', user.uid), { name: prof.name, at: F.serverTimestamp() });
    bt.delete(F.doc(db, 'reqs', user.uid, 'r', q.id));
    bt.delete(F.doc(db, 'reqs', q.id, 'r', user.uid));
    await bt.commit(); toast(`${q.name || '이웃'}님과 일촌이 됐어요!`);
  } catch (x) { toast(errMsg(x)) }
  await loadFriends().catch(() => {}); renderCm(); if (VS.uid) loadVisit();
}
async function decline(q) { try { await F.deleteDoc(F.doc(db, 'reqs', user.uid, 'r', q.id)); toast('신청을 거절했어요') } catch (x) { toast(errMsg(x)) } await loadFriends().catch(() => {}); renderCm() }
async function unfriend(id) {
  try {
    const bt = F.writeBatch(db);
    bt.delete(F.doc(db, 'friends', user.uid, 'f', id)); bt.delete(F.doc(db, 'friends', id, 'f', user.uid));
    await bt.commit(); myFriends.delete(id); toast('일촌을 끊었어요');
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
    h('div', null, h('span', { cls: 'nm' }, e.name || '이웃'), h('span', { cls: 'tm' }, fmt(e.at))),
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
  if (!user) return h('div', { cls: 'gbw' }, B('로그인하고 방명록 남기기', login, 'pri'));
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
async function login() {
  if (!CONF) return toast('아직 준비 중이에요');
  try {
    await fb();
    if (EMU) await F.signInAnonymously(auth);
    else await F.signInWithPopup(auth, new F.GoogleAuthProvider());
    await loadMe(); renderCm(); if (VS.uid) loadVisit();
    if (!prof) openCm(!!VS.uid);
  } catch (x) { toast(errMsg(x)) }
}
async function setName(name) {
  name = name.trim();
  if (name.length < 2 || name.length > 12) return toast('닉네임은 2~12자로 정해 주세요');
  if (isBad(name)) return toast('다른 닉네임을 써 주세요');
  try {
    const ref = F.doc(db, 'users', user.uid);
    if (prof) await F.updateDoc(ref, { name }); else await F.setDoc(ref, { name, at: F.serverTimestamp() });
    prof = { ...(prof || {}), name };
    await pushRoom(!!LS.pub); await loadFriends().catch(() => {});
    toast('닉네임을 저장했어요'); renderCm(); if (VS.uid) loadVisit();
    if (cmBack) { cmBack = false; closeW('cmWrap') }
  } catch (x) { toast(errMsg(x)) }
}
const link = uid => location.origin + location.pathname + '?room=' + encodeURIComponent(uid);
async function share() {
  const url = link(user.uid), text = `${prof.name}님의 미니룸에 놀러 오세요!`;
  try { if (navigator.share) { await navigator.share({ title: '나의 미니룸', text, url }); return } } catch (e) { if (e && e.name === 'AbortError') return }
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
  try { await fb(); if (user && prof) await loadFriends() } catch (e) {}
  renderCm(); autoSync(0);
}
function renderCm(loading) {
  const box = $('cmBody');
  if (ARTIFACT) return box.replaceChildren(card('앱에서 쓸 수 있어요', h('div', { cls: 'hint' }, '방명록과 방 공유는 설치한 앱(wowu-yj.github.io)에서 쓸 수 있어요.')));
  if (!CONF) return box.replaceChildren(card('곧 열려요', h('div', { cls: 'hint' }, '방명록과 방 공유는 준비 중이에요. 서버 연결이 끝나면 바로 쓸 수 있어요.')));
  if (loading || !F) return box.replaceChildren(h('div', { cls: 'cmempty' }, '불러오는 중…'));
  if (!user) return box.replaceChildren(card('로그인', h('div', { cls: 'hint' }, 'Google 계정으로 로그인하면 내 방을 공유하고 방명록을 받을 수 있어요. 이메일은 다른 사람에게 보이지 않아요.'),
    h('div', { cls: 'cmbtns' }, B('Google로 로그인', login, 'pri'))));
  if (!prof) {
    const inp = h('input', { type: 'text', maxlength: '12', placeholder: '예: 칼퇴요정', autocomplete: 'off' });
    return box.replaceChildren(card('닉네임 정하기', h('div', { cls: 'hint' }, '방명록과 내 방에 보이는 이름이에요 (2~12자).'), h('div', { cls: 'f' }, inp),
      h('div', { cls: 'cmbtns' }, B('저장', () => setName(inp.value), 'pri'), B('로그아웃', () => F.signOut(auth), 'ghost'))));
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
  const blocks = [...myBlocks].map(([uid, nm]) => h('div', { cls: 'cmline' }, h('span', null, nm || '이웃'), B('차단 풀기', async () => {
    try { await F.deleteDoc(F.doc(db, 'blocks', user.uid, 'u', uid)); myBlocks.delete(uid); renderCm() } catch (x) { toast(errMsg(x)) }
  }, 'sm ghost')));
  const delB = B('탈퇴하기', ev => delAccount(ev.currentTarget), 'sm ghost');
  box.replaceChildren(...[
    card(null, nameRow),
    card(null, h('div', { cls: 'cmline' }, h('h3', { style: 'margin:0' }, '내 방 공개'), sw),
      h('div', { cls: 'hint' }, LS.pub ? '링크를 받은 누구나 내 사무실·우리 집과 방명록을 볼 수 있어요.' : '지금은 일촌만 놀러 올 수 있어요. 켜면 링크를 받은 누구나 볼 수 있어요.'),
      h('div', { cls: 'hint' }, '꾸미기를 저장하면 자동으로 반영돼요. 월급·근무 정보는 올라가지 않아요.'),
      h('div', { cls: 'cmbtns' }, B('링크 보내기', share, 'pri'), B('내 방 보기', () => openVisit(user.uid)))),
    friendsCard(),
    card('내 방명록', gb),
    blocks.length ? card('차단한 사람', h('div', { cls: 'hint' }, '차단한 사람은 내 방명록에 글을 쓸 수 없고, 그 사람 글은 내 화면에서 숨겨져요.'), ...blocks) : null,
    h('div', { cls: 'cmbtns' }, B('로그아웃', () => F.signOut(auth), 'sm ghost'), delB)].filter(Boolean));
  gbBox(user.uid, gb);
}
btn.addEventListener('click', () => openCm());

// 일촌 카드: 받은 신청 + 일촌 목록
const who = (am, name, ...acts) => h('div', { cls: 'gbe' }, face(am), h('div', null, h('div', { cls: 'nm' }, name), h('div', { cls: 'act' }, ...acts)));
function friendsCard() {
  const reqs = myReqs.map(q => who(q.am, (q.name || '이웃') + '님이 일촌을 신청했어요',
    B('수락', ev => { ev.currentTarget.disabled = true; accept(q) }, 'sm pri'), B('방 보기', () => openVisit(q.id), 'sm'), B('거절', () => decline(q), 'sm ghost')));
  const fr = [...myFriends].map(([id, f]) => {
    let step = 0;
    const cut = B('끊기', ev => { if (!step) { step = 1; ev.currentTarget.textContent = '정말 끊을까요?'; return } unfriend(id) }, 'sm ghost');
    return who(f.am, f.name, B('놀러가기', () => openVisit(id), 'sm pri'), cut);
  });
  return card(`내 일촌 ${myFriends.size ? myFriends.size + '명' : ''}`,
    reqs.length ? h('div', { cls: 'gb' }, ...reqs) : null,
    fr.length ? h('div', { cls: 'gb' }, ...fr) : h('div', { cls: 'cmempty' }, '아직 일촌이 없어요. 링크를 보내면 친구가 내 방에서 일촌 신청을 할 수 있어요.'));
}
// 방문한 방의 일촌 상태 줄
async function relRow(uid) {
  const row = h('div', { cls: 'cmbtns', style: 'margin-top:0' });
  if (!user || !prof || user.uid === uid) return null;
  if (myFriends.has(uid)) { row.append(h('span', { cls: 'cmtag' }, '♥ 일촌')); return row }
  const q = myReqs.find(r => r.id === uid);
  if (q) { row.append(B('일촌 수락', () => accept(q), 'sm pri'), h('span', { cls: 'hint' }, '나에게 일촌을 신청했어요')); return row }
  let sent = false;
  try { sent = (await F.getDoc(F.doc(db, 'reqs', uid, 'r', user.uid))).exists() } catch (e) {}
  if (sent) row.append(h('span', { cls: 'hint' }, '일촌 신청을 보냈어요'), B('취소', async () => { await cancelReq(uid); loadVisit() }, 'sm ghost'));
  else row.append(B('일촌 신청', async ev => { ev.currentTarget.disabled = true; await sendReq(uid); loadVisit() }, 'sm pri'));
  return row;
}
function hopRow(cur) {
  const list = [...myFriends].filter(([id]) => id !== cur).slice(0, 30);
  if (!list.length) return null;
  return card('다른 일촌 방으로', h('div', { cls: 'cmbtns' }, ...list.map(([id, f]) => B(f.name, () => openVisit(id), 'sm'))));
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
    body.replaceChildren(...[h('div', { cls: 'cmempty' }, user ? '일촌만 볼 수 있는 방이에요. 일촌 신청을 해 보세요.' : '비공개 방이에요. 로그인하면 일촌 신청을 할 수 있어요.'),
      rel, !user ? h('div', { cls: 'cmbtns' }, B('Google로 로그인', login, 'pri')) : null, hopRow(uid)].filter(Boolean));
    return;
  }
  const R = d.data(), M = unpack(R.mini), mood = R.mood && MOODS[R.mood.e] ? R.mood : null;
  VS.M = M;
  $('vsTitle').textContent = `${String(R.name || '이웃').slice(0, 12)}님의 미니룸`;
  const cv = h('canvas', { cls: 'scene', width: CW, height: CH, role: 'img', 'aria-label': '이웃의 방 그림' });
  const seg = h('div', { cls: 'seg', role: 'group', 'aria-label': '방 고르기', style: 'grid-template-columns:1fr 1fr' });
  for (const [k, t] of [['home', '우리 집'], ['office', '사무실']]) seg.append(h('button', { type: 'button', 'data-k': k, 'aria-pressed': String(VS.kind === k), on: { click: () => { VS.kind = k; for (const b of seg.children) b.setAttribute('aria-pressed', String(b.dataset.k === k)) } } }, t));
  const gb = h('div', { cls: 'gb' }, h('div', { cls: 'cmempty' }, '불러오는 중…'));
  const after = () => gbBox(uid, gb);
  body.replaceChildren(...[rel, seg, h('div', { cls: 'vspv' }, cv),
    mood ? h('div', { cls: 'cmmood' }, h('b', { style: 'color:#ff6f91' }, 'TODAY IS '), MOODS[mood.e][0] + ' ' + MOODS[mood.e][1] + (mood.t ? ' · ' + String(mood.t).slice(0, 30) : '')) : null,
    card('방명록', writeBox(uid, after), gb), hopRow(uid)].filter(Boolean));
  after();
  clearInterval(VS.anim);
  const draw = () => {
    if (!$('vsWrap').classList.contains('open') || !cv.isConnected) { clearInterval(VS.anim); return }
    const now = new Date(), f = Math.floor(now.getTime() / 500) % 2;
    try { paint(cv.getContext('2d'), VS.kind === 'office' ? 'office' : 'after', now, VS.M, f); placeSay(cv, VS.kind, VS.M, true) } catch (e) {}
  };
  draw(); VS.anim = setInterval(draw, 250);
}

// 링크로 들어왔을 때
const roomQ = Q.get('room');
if (roomQ && /^[\w-]{6,64}$/.test(roomQ)) {
  try { history.replaceState(history.state, '', location.pathname + (EMU ? '?emu' : '')) } catch (e) {}
  setTimeout(() => openVisit(roomQ), 50);
}
autoSync(1500);
window.SCcm = { openVisit, openCm };
}
