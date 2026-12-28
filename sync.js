/* 두 사람 동기화. 공유 코드를 아는 휴대폰끼리만 방문 완료·즐겨찾기·임시 일정·쓴 돈을 주고받는다.
   서버 함수는 trip_get / trip_put 두 개뿐이고 표는 직접 읽을 수 없다. 못 보낸 변화는 쌓아 두었다가 보낸다 */
(function () {
  const C = window.C, F = window.CFG || {}, KEY = 'fk2:sync', PRE = 'g2/', PARTS = ['done', 'fav', 'temp', 'spend'];
  let st; try { st = JSON.parse(localStorage.getItem(KEY)) || {} } catch (e) { st = {} } st = Object.assign({ room: '', q: [] }, st);
  let since = '1970-01-01T00:00:00Z', busy = 0, first = true, state = st.room ? 'connect' : 'off', lastOk = 0; const subs = [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch (e) { /* 저장 불가 */ } }, enabled = !!(F.url && F.key);
  const set = s => { if (s !== state) { state = s; subs.forEach(f => f(s)) } };
  const rpc = async (fn, body) => { const r = await fetch(F.url + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: F.key, Authorization: 'Bearer ' + F.key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); if (!r.ok) throw Object.assign(new Error('HTTP ' + r.status), { status: r.status }); return r.json() };
  const enq = (part, id, v) => { const k = PRE + part + '/' + id; st.q = st.q.filter(o => o.k !== k || o.busy); st.q.push({ k, v: v === undefined ? null : v }); save() };
  C.on((part, id, v, remote) => { if (!st.room || remote || !PARTS.includes(part)) return; enq(part, id, v); tick() });
  async function tick() {
    if (!st.room || !enabled || busy) return; if (navigator.onLine === false) return set('wait'); busy = 1; const room = st.room;
    try {
      const rows = await rpc('trip_get', { p_room: room, p_since: since }); if (room !== st.room) return;
      const seen = new Set();
      for (const r of rows || []) { if (r.updated_at > since) since = r.updated_at; if (!r.k.startsWith(PRE)) continue; const [part, ...x] = r.k.slice(PRE.length).split('/'), id = x.join('/'); seen.add(part + '/' + id); if (!PARTS.includes(part) || st.q.some(o => o.k === r.k)) continue; if (JSON.stringify(C.S[part][id] ?? null) !== JSON.stringify(r.v)) C.put(part, id, r.v, true) }
      if (first) { first = false; for (const p of PARTS) for (const id in C.S[p]) if (!seen.has(p + '/' + id) && !st.q.some(o => o.k === PRE + p + '/' + id)) enq(p, id, C.S[p][id]) }
      while (st.q.length && room === st.room) { const o = st.q[0]; o.busy = 1; await rpc('trip_put', { p_room: room, p_k: o.k, p_v: o.v }); st.q.splice(st.q.indexOf(o), 1); save() }
      lastOk = Date.now(); set('on');
    } catch (e) { st.q.forEach(o => delete o.busy); save(); set(e.status && e.status < 500 ? 'denied' : 'wait') } finally { busy = 0 }
  }
  const clean = c => String(c || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
  function join(c) { c = clean(c); if (!enabled || c.length < 12 || c.length > 40) return false; st = { room: c, q: [] }; since = '1970-01-01T00:00:00Z'; first = true; save(); set('connect'); tick(); return true }
  function create() { const a = 'abcdefghjkmnpqrstuvwxyz23456789', r = crypto.getRandomValues(new Uint8Array(16)), s = [...r].map(x => a[x % a.length]).join(''); return join(s.replace(/(.{4})(?=.)/g, '$1-')) }
  window.SYNC = { enabled, join, create, tick, on: f => subs.push(f), get room() { return st.room }, get state() { return state }, get wait() { return st.q.length }, leave() { st = { room: '', q: [] }; save(); set('off') },
    link: () => location.origin + location.pathname + '#join=' + st.room,
    label: () => ({ off: '이 휴대폰에만 저장 중', connect: '연결하는 중', on: '두 사람 휴대폰에 함께 저장 중', wait: `연결을 기다리는 중${st.q.length ? `, ${st.q.length}건은 연결되면 보냅니다` : ''}`, denied: '서버가 거절했습니다. 지금은 이 휴대폰에만 저장됩니다' })[state] };
  setInterval(() => { if (!document.hidden) tick() }, 5000); addEventListener('online', tick); document.addEventListener('visibilitychange', () => { if (!document.hidden) tick() }); tick();
})();
