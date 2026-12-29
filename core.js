/* 계산과 저장: 시각, 영업 여부, 걷는 시간, 일정 여유 */
(function () {
  const T = window.TRIP;
  // 기본은 지역별안(1/2·1/3만 바꿔 끼움). 기존안을 고른 기기만 원래 일정. 선택은 이 기기에만 저장
  let pick = null; try { pick = localStorage.getItem('fk2:plan2') } catch (e) { }
  if (pick !== 'A' && T.planB) Object.entries(T.planB).forEach(([i, d]) => { T.days[i] = d });
  // 12/31 새해맞이 테마(B 추천 · A · C). 고른 값은 이 기기에만 저장
  let nyPick = null; try { nyPick = localStorage.getItem('fk2:ny') } catch (e) { }
  if (T.ny) {
    const th = T.ny.themes[nyPick] || T.ny.themes[T.ny.order[0]], d = T.days[0];
    T.ny.pick = T.ny.themes[nyPick] ? nyPick : T.ny.order[0];
    d.steps = [...d.steps.filter(s => s.id !== '0-9' && s.id !== '0-10'), ...th.steps]; d.title = th.title; d.sum = th.sum;
  }
  const days = T.days, steps = days.flatMap((d, i) => d.steps.map((s, k) => Object.assign(s, { day: i, k })));
  const byId = Object.fromEntries(steps.map(s => [s.id, s])), mins = t => +t.slice(0, 2) * 60 + +t.slice(3);
  const hm = m => { m = Math.round(m); const d = m >= 1440 ? '다음 날 ' : ''; m = (m + 1440) % 1440; return d + String(m / 60 | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0') };
  const dur = m => { m = Math.round(m); return m >= 60 ? `${m / 60 | 0}시간${m % 60 ? ' ' + m % 60 + '분' : ''}` : m + '분' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  steps.forEach(s => { s.m = mins(s.t); s.next = byId[`${s.day}-${s.k + 1}`] });

  /* 시각: 일본 시간 기준. 주소에 ?now=2026-12-31T18:00 을 붙이면 그 시각으로 미리 본다 */
  const sim = new URLSearchParams(location.search).get('now'), t0 = Date.now(), simT = sim && Date.parse(sim + ':00+09:00');
  function now() {
    const d = new Date(simT ? simT + (Date.now() - t0) : Date.now()), j = new Date(d.getTime() + 9 * 36e5), iso = j.toISOString();
    const date = iso.slice(0, 10), day = days.findIndex(x => x.iso === date), left = Math.round((Date.parse(days[0].iso) - Date.parse(date)) / 864e5);
    return { date, day, m: j.getUTCHours() * 60 + j.getUTCMinutes(), dow: j.getUTCDay(), left, live: day >= 0, over: day < 0 && left < 0 };
  }
  function current() { const n = now(); if (!n.live) return { n }; const L = days[n.day].steps; let c = null; for (const s of L) if (s.m <= n.m) c = s; return { n, cur: c, next: c ? c.next : L[0] } }

  /* 저장 */
  const KEY = 'fk2:v1'; let st; try { st = JSON.parse(localStorage.getItem(KEY)) || {} } catch (e) { st = {} }
  const S = Object.assign({ done: {}, fav: {}, temp: {}, spend: {}, memo: '' }, st), subs = [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) { /* 저장이 막힌 브라우저: 켜 둔 동안만 유지 */ } };
  function put(part, id, v, remote) { if (v == null) delete S[part][id]; else S[part][id] = v; save(); subs.forEach(f => f(part, id, v, !!remote)) }

  /* 영업 여부 */
  const ranges = v => [...String(v).matchAll(/(\d{1,2}):(\d\d)\s*[-~]\s*(\d{1,2}):(\d\d)/g)].map(x => [+x[1] * 60 + +x[2], +x[3] * 60 + +x[4]]).map(([a, b]) => [a, b <= a ? b + 1440 : b]);
  function inR(R, m) { for (const [a, b] of R) { if (m >= a && m < b) return b - m; if (m + 1440 >= a && m + 1440 < b) return b - m - 1440 } return 0 }
  function osmH(h, dow, m) { // 지도에 적힌 평소 영업시간. 이해하지 못하는 표기는 null
    if (!h) return null; if (h === '24/7') return { left: 1440, txt: '24시간' };
    const D = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']; let out = null;
    for (const part of h.split(';').map(x => x.trim()).filter(Boolean)) {
      const x = part.match(/^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su|PH)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?,?\s*)*)(off|\d.*)$/); if (!x || /[^\d:,\-\s+]/.test(x[2].replace('off', ''))) return null;
      const ds = x[1].trim().split(',').map(y => y.trim()).filter(y => y && y !== 'PH');
      const hit = !ds.length ? !x[1].trim() : ds.some(r => { const [a, b] = r.split('-').map(y => D.indexOf(y)); return b == null ? a === dow : a <= b ? dow >= a && dow <= b : dow >= a || dow <= b });
      if (hit) out = x[2] === 'off' ? { left: 0, txt: '쉬는 요일' } : { left: inR(ranges(x[2]), m), txt: x[2] };
    }
    return out || { left: 0, txt: '쉬는 요일' };
  }
  /* s: open 그날 확인됨 / usual 평소 기준 / unk 확인 불가 / closed 그 시간에 닫힘 */
  function open(p, day, m) {
    if (p.h) {
      const v = p.h[day]; if (v == null) return { s: day === 4 ? 'unk' : 'unk', t: '확인 불가' };
      if (v === 'o') return { s: 'open', t: '야외, 시간 제한 없음' }; if (v === 'x' || /^휴무/.test(v)) return { s: 'closed', t: '이날 휴무' };
      if (v === 'y') return { s: 'open', t: '영업 공식 확인, 시간은 확인 필요' }; if (v === '?' || /^확인 불가/.test(v)) return { s: 'unk', t: '영업 확인 불가' };
      const by = p.by === '공식' ? '공식' : '정리 글 기준', R = ranges(v); if (!R.length) return { s: 'usual', t: `${/^평소/.test(v) ? '평소대로 영업' : '영업'}(${by}), 시간은 확인 필요` };
      const L = inR(R, m), txt = R.map(r => hm(r[0]).replace('다음 날 ', '') + '~' + hm(r[1])).join(', '); if (R[0][1] - R[0][0] >= 1440) return { s: 'open', t: `24시간 (${by})` };
      return L ? { s: 'open', t: `${txt} (${by})`, left: L } : { s: 'closed', t: `이 시간에는 닫힘 · ${txt}` };
    }
    const dow = day >= 0 ? new Date(days[day].iso + 'T00:00:00Z').getUTCDay() : now().dow, o = osmH(p.oh, dow, m);
    if (!o) return { s: 'unk', t: '영업 확인 불가' };
    return o.left ? { s: 'usual', t: `평소 ${o.txt.replace(/-/g, '~')} · 연말연시는 확인 필요`, left: o.left } : { s: 'closed', t: `평소라면 닫힌 시간 · ${o.txt}` };
  }

  /* 거리와 걷는 시간: 실제 길(Valhalla). 안 되면 직선거리로 어림하고 est 로 표시 */
  const V = 'https://valhalla1.openstreetmap.de/', dist = (a, b) => { const r = Math.PI / 180, x = (b[1] - a[1]) * r * Math.cos((a[0] + b[0]) / 2 * r), y = (b[0] - a[0]) * r; return Math.hypot(x, y) * 6371000 };
  const est = (a, b) => { const m = Math.round(dist(a, b) * 1.35); return { m, w: Math.max(1, Math.ceil(m / 72)), est: 1 } };
  let last = 0, chain = Promise.resolve(); const cache = new Map();
  const call = (path, q) => { const r = chain.then(async () => { const w = last + 1050 - Date.now(); if (w > 0) await new Promise(r => setTimeout(r, w)); last = Date.now(); const x = await fetch(V + path + '?json=' + encodeURIComponent(JSON.stringify(q)), { signal: AbortSignal.timeout ? AbortSignal.timeout(9000) : undefined }); if (!x.ok) throw new Error(x.status); return x.json() }); chain = r.catch(() => { }); return r };
  const ll = p => ({ lat: p[0], lon: p[1] }), ck = (a, b) => a.map(x => x.toFixed(4)) + '>' + b.map(x => x.toFixed(4));
  async function walks(from, to) {
    const need = to.filter(p => !cache.has(ck(from, p)));
    if (need.length) try { const j = await call('sources_to_targets', { sources: [ll(from)], targets: need.map(ll), costing: 'pedestrian' }); j.sources_to_targets[0].forEach((x, i) => { if (x.time != null) cache.set(ck(from, need[i]), { m: Math.round(x.distance * 1000), w: Math.max(1, Math.ceil(x.time / 60)) }) }) } catch (e) { /* 어림값으로 */ }
    return to.map(p => cache.get(ck(from, p)) || est(from, p));
  }
  function dec(s) { let i = 0, a = 0, b = 0; const o = [], n = () => { let r = 0, h = 0, c; do { c = s.charCodeAt(i++) - 63; r |= (c & 31) << h; h += 5 } while (c >= 32); return r & 1 ? ~(r >> 1) : r >> 1 }; while (i < s.length) { a += n(); b += n(); o.push([a / 1e6, b / 1e6]) } return o }
  async function route(a, b) { try { const g = (await call('route', { locations: [ll(a), ll(b)], costing: 'pedestrian', units: 'kilometers' })).trip.legs[0]; return { l: dec(g.shape), m: Math.round(g.summary.length * 1000), w: Math.max(1, Math.ceil(g.summary.time / 60)) } } catch (e) { return Object.assign(est(a, b), { l: [a, b] }) } }

  /* 일정 사이 여유. 임시 일정은 왕복 도보 + 머무는 시간 + 대기로 계산(넉넉한 쪽) */
  const need = t => t.walk * 2 + t.stay + (t.wait || 0);
  function gap(s, extra) {
    const L = Object.entries(S.temp).filter(([, t]) => t.after === s.id), used = L.reduce((a, [, t]) => a + need(t), 0) + (extra || 0);
    if (!s.next) return { slack: null, used, L, late: 0 };
    return { slack: s.slack, used, L, late: Math.max(0, used - s.slack), next: s.next };
  }
  /* 앞으로 지켜야 할 가장 가까운 약속(예약 완료·예약 필요) */
  const firm = s => { for (let x = s.next; x; x = x.next) if (x.s === 'book' || x.s === 'need') return x; return null };
  const gmap = (q, p) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q || p.join(','));
  const gdir = (to, q, mode) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q || to.join(','))}&travelmode=${mode || 'walking'}`;
  window.C = { T, days, steps, byId, mins, hm, dur, esc, now, sim: !!simT, current, S, put, save, on: f => subs.push(f), open, dist, est, walks, route, gap, need, firm, gmap, gdir };
})();
