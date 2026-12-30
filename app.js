/* 화면 */
(function () {
  const C = window.C, { T, days, byId, hm, dur, esc, S } = C, $ = s => document.querySelector(s), view = $('#view'), sheet = $('#sheet');
  /* 선 아이콘 한 벌 (24칸, 굵기 1.7) */
  const IC = {
    bowl: 'M4 11h16a8 8 0 01-16 0zM8 4c-1 2 1 2 0 4M12 4c-1 2 1 2 0 4M16 4c-1 2 1 2 0 4', sweet: 'M12 3a5 5 0 00-5 5h10a5 5 0 00-5-5zM7 8l5 13 5-13', cup: 'M5 8h12v5a6 6 0 01-12 0zM17 10h1.5a2.5 2.5 0 010 5H16.5M8 3v2M12 3v2', bag: 'M5 8h14l-1 13H6zM9 10V7a3 3 0 016 0v3', camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 16a3 3 0 100-6 3 3 0 000 6z', temple: 'M3 7c6 0 7-3 9-3s3 3 9 3M6 7v13M18 7v13M4 11h16M4 20h16', glass: 'M6 4h12l-1.5 16h-9zM6.5 9h11', leaf: 'M5 19c0-9 5-14 15-14 0 10-5 15-14 14zM5 19c3-5 6-7 10-9', store: 'M4 10l1-6h14l1 6M5 10v10h14V10M10 20v-5h4v5', pill: 'M9 3h6v4H9zM7 9h10v12H7zM12 12v6M9 15h6', cash: 'M3 7h18v10H3zM12 14.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z', wc: 'M7 7a2 2 0 100-4 2 2 0 000 4zM17 7a2 2 0 100-4 2 2 0 000 4zM5 10h4v11H5zM15 10h4l1 8h-6zM16.500 18v3', bag2: 'M5 8h14v12H5zM9 8V4h6v4M9 8v12M15 8v12',
    map: 'M9 5L4 7v13l5-2 6 2 5-2V5l-5 2zM9 5v13M15 7v13', pin: 'M12 21s7-6.200 7-12a7 7 0 10-14 0c0 5.800 7 12 7 12zM12 11.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5z', ticket: 'M4 7h16v4a2 2 0 000 4v3H4v-3a2 2 0 000-4zM14 7v11', cal: 'M5 5h14v15H5zM5 9.500h14M9 3v4M15 3v4', walk: 'M13 5.500a1.500 1.500 0 100-3 1.500 1.500 0 000 3zM12 8l-3 3v3M12 8l2 4 3 1M12 8l-.500 7 3 3v4M11 15l-2 7', clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2', nav: 'M3 11l18-8-8 18-2-8z', home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', spark: 'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z', list: 'M8 6h12M8 12h12M8 18h12M4 6h.010M4 12h.010M4 18h.010', menu: 'M4 7h16M4 12h16M4 17h16', check: 'M5 12.500l4.500 4.500L19 7.500'
  };
  const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
  const CAT = { food: [ic('bowl'), '식당'], sweet: [ic('sweet'), '간식·디저트'], cafe: [ic('cup'), '카페'], shop: [ic('bag'), '쇼핑'], sight: [ic('camera'), '관광·사진'], culture: [ic('temple'), '문화·체험'], bar: [ic('glass'), '이자카야·주점'], rest: [ic('leaf'), '휴식·산책'], conv: [ic('store'), '편의점'], drug: [ic('pill'), '드럭스토어'], atm: [ic('cash'), 'ATM'], wc: [ic('wc'), '화장실'], lock: [ic('bag2'), '짐 보관함'] };
  /* 사진: Wikimedia Commons 자유 이용 사진. [올린 사람, 라이선스, 파일 이름]. 음식은 「대체 이미지」로 표시 */
  const PIC = {"airport":["Hirho","CC BY 4.0","Fukuoka_Airport_International_Passenger_Term_Bldg_The_WSW_side_Aoki_Hakata-ku_Fukuoka_20250318_162120.jpg"],"yufuin":["そらみみ","CC BY-SA 4.0","Mount_Yufudake_and_Yufuin_Showa_Museum.JPG"],"nakasu":["Hirho","CC BY-SA 4.0","Naka_River_and_Fukuoka_Water_Bus_W_from_Seiry%C5%AB_Park_Haruyoshi_3-ch%C5%8Dme_Nakasu_1-ch%C5%8Dme_Fukuoka_20231128.jpg"],"ashiyu":["G43","CC BY 3.0","Kyudai_Main_Line_Yufuin_Station_Panoramic.jpg"],"ramen":["毒島みるく","CC0","Fufu-ramen_Tonkotsu-ramen.jpg"],"kinrin":["by Reggaeman","CC BY-SA 3.0","Lake_Kinrin.JPG"],"canal":["kajikawa","CC BY 3.0","1_Chome-2_Sumiyoshi,_Hakata-ku,_Fukuoka-shi,_Fukuoka-ken_812-0018,_Japan_-_panoramio.jpg"],"tonkatsu":["ＫｏＺ","CC BY-SA 4.0","%22Amai-Yuwaku%22_Special_Loin_Pork_Cutlet_Set.jpg"],"yakiniku":["mypicture","CC BY-SA 3.0","090906_yakiniku.jpg"],"anpan":["そらみみ","CC BY-SA 4.0","Fukuoka_Asian_Art_Museum_20170623.jpg"],"ohori":["そらみみ (Soramimi)","CC BY-SA 4.0","View_from_Shogetsuhashi_Bridge_of_Ohori_Park_2.JPG"],"tower":["Jakub Hałun","CC BY-SA 4.0","20100718_Fukuoka_2870.jpg"],"suikyo":["そらみみ (Soramimi)","CC BY-SA 4.0","Arakida-Inari_Shrine_in_Suikyo_Temman_Shrine.JPG"],"castle":["そらみみ (Soramimi)","CC BY-SA 4.0","Cherry_trees_on_site_of_Hommaru_of_Fukuoka_Castle.JPG"],"motsunabe":["w:ja:利用者:Hykw-a4","CC BY-SA 3.0","Motsunabe.jpg"],"sushi":["User: (WT-shared) Jpatokal at  wts ウィキボヤージュ","CC BY-SA 4.0","Hebinome_Sushi.JPG"],"kushida":["ぱちょぴ（pacyopi）","CC BY-SA 3.0","Fukuoka_Kushida_kazariyama.jpg"],"kego":["そらみみ (Soramimi)","CC BY-SA 4.0","Haiden_of_Kego_Shrine_2.jpg"],"tenso":["~MVI~","CC BY 2.0","Kinrin-ko_by_~MVI~_in_Yufuin,_Oita.jpg"],"tenjin":["新幹線","CC BY-SA 4.0","Fukuoka-Parco_20180916.jpg"]};
  const SIGHT = [[/호빵맨|アンパンマン/, 'anpan'], [/긴린/, 'kinrin'], [/텐소 신사/, 'tenso'], [/족욕/, 'ashiyu'], [/유노츠보|유후인역 도착/, 'yufuin'], [/캐널시티/, 'canal'], [/오호리 ?공원/, 'ohori'], [/후쿠오카 ?타워(?!에서)/, 'tower'], [/성터|후쿠오카성/, 'castle'], [/쿠시다/, 'kushida'], [/케고/, 'kego'], [/스이쿄/, 'suikyo'], [/나카스 (강|거리)/, 'nakasu'], [/파르코/, 'tenjin'], [/공항|국제선/, 'airport']];
  const FOOD = [[/스시|초밥/, 'sushi'], [/돈카츠|돈까스/, 'tonkatsu'], [/야키니쿠|야끼니쿠/, 'yakiniku'], [/모츠나베/, 'motsunabe'], [/라멘|이치란/, 'ramen']];
  const pick1 = (L, t) => (L.find(x => x[0].test(t)) || [])[1];
  const stepPic = s => { const meal = /^(아침|점심|저녁|카페|커피|간식)/.test(s.n), k = !meal && pick1(SIGHT, s.n); if (k) return [k, false]; const f = meal && pick1(FOOD, s.n); return f ? [f, true] : null };
  const placePic = p => { if (/sight|culture|rest/.test(p.c)) { const k = pick1(SIGHT, p.n); return k ? [k, false] : null } if (!/food|bar/.test(p.c)) return null; const f = pick1(FOOD, [p.n, p.sub, p.food].join(' ')); return f ? [f, true] : null };
  const img = (v, cls) => v ? `<figure class="ph-img ${cls}"><img src="img/${v[0]}.jpg" alt="" loading="lazy" decoding="async">${v[1] ? '<em>대체 이미지</em>' : ''}</figure>` : '';
  const thumb = p => img(placePic(p), 'thumb') || `<span class="ph-img thumb no" aria-hidden="true">${CAT[p.c][0]}</span>`;
  const credits = () => `<details><summary>사진 출처</summary><div class="sm"><p class="mut">Wikimedia Commons의 사진을 화면에 맞게 줄이고 잘라 썼습니다. 「대체 이미지」는 음식 종류를 보여 줄 뿐, 그 가게의 음식이 아닙니다.</p><ul class="credits">${Object.values(PIC).map(([by, lic, f]) => `<li><a href="https://commons.wikimedia.org/wiki/File:${f}" target="_blank" rel="noopener">${esc(by)} · ${esc(lic)}</a></li>`).join('')}</ul></div></details>`;
  const STAY = { food: 45, sweet: 10, cafe: 30, shop: 25, sight: 15, culture: 25, bar: 60, rest: 15, conv: 10, drug: 15, atm: 5, wc: 5, lock: 5 };
  const TAG = { book: ['book', '예약 완료'], need: ['need', '예약 필요'], ok: ['', '영업 공식 확인'], chk: ['chk', '영업 확인 필요'] };
  const TIER = { 1: '꼭 고려할 만한 곳', 2: '시간이 남으면 좋은 곳', 3: '이번엔 제외' };
  const SUB = { ramen: '라멘', japanese: '일식', sushi: '스시', udon: '우동', soba: '소바', noodle: '면 요리', yakiniku: '야키니쿠', barbecue: '고기구이', yakitori: '야키토리', italian: '이탈리안', chinese: '중식', korean: '한식', indian: '인도 요리', french: '프렌치', burger: '햄버거', pizza: '피자', chicken: '닭 요리', curry: '카레', coffee_shop: '커피', tonkatsu: '돈카츠', gyudon: '덮밥', beef_bowl: '덮밥', okonomiyaki: '오코노미야키', gyoza: '교자', seafood: '해산물', bakery: '빵집', confectionery: '과자점', pastry: '디저트', chocolate: '초콜릿', department_store: '백화점', mall: '쇼핑몰', variety_store: '잡화점', gift: '기념품', toys: '장난감', anime: '애니 상품', books: '서점', clothes: '옷', shoes: '신발', supermarket: '슈퍼마켓', cosmetics: '화장품', alcohol: '주류', tea: '차', izakaya: '이자카야', stationery: '문구', electronics: '전자제품', second_hand: '중고', steak: '스테이크', tempura: '튀김', western: '양식', regional: '향토 요리' };
  let gps = null, wxT = '', shown = 8, lastHash = '';
  const N = { src: 'step', step: null, p: null, label: '', cat: 'all', avail: 0, res: null, run: 0 };
  const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2800) };
  const tag = s => TAG[s] ? `<span class="tag ${TAG[s][0]}">${TAG[s][1]}</span>` : '', oTag = o => `<span class="tag ${{ open: '', usual: 'usual', unk: 'unk', closed: 'closed' }[o.s]}">${esc(o.t)}</span>`;
  const ext = 'target="_blank" rel="noopener"', yen = c => c.toLocaleString() + '엔';
  const ref = () => { const x = C.current(); return x.n.live ? { live: true, day: x.n.day, m: x.n.m, step: x.cur || x.next, next: x.cur ? x.next : x.next, cur: x.cur } : { live: false, over: x.n.over, left: x.n.left, day: 0 } };

  /* ───── 장소 찾기 ───── */
  const POOL = []; let OSM = null;
  Object.values(T.places).forEach(p => POOL.push({ ...p, cur: 1 }));
  (window.POI ? POI.res : []).forEach(p => POOL.push({ ...p, stay: STAY[p.c] || 30, res: 1 }));
  // poiko.js: 지도 장소의 한국어 이름과 무엇을 파는 곳인지 [이름, 설명]
  const KO = window.POIKO || {};
  (window.POI ? POI.osm : []).forEach(o => POOL.push({ id: o[0], n: (KO[o[1] || o[2]] || [])[0] || o[2] || o[1] || CAT[o[5]][1], what: (KO[o[1] || o[2]] || [])[1] || SUB[o[6]] || '', jp: o[1], p: [o[3], o[4]], c: o[5], sub: SUB[o[6]] || '', oh: o[7], stay: STAY[o[5]], osm: 1 }));
  const PID = Object.fromEntries(POOL.map(p => [p.id, p]));
  const tierOf = (id, s) => { const r = s && s.rec.find(x => x.id === id); return r ? r.tier : 0 };

  /* ───── 일정 한 칸 ───── */
  function gapNote(s) {
    const g = C.gap(s); if (!g.L.length || g.slack == null) return ''; const f = C.firm(s);
    return g.late ? `<div class="warn bad"><b>${dur(g.late)} 늦어질 수 있습니다.</b> 임시 일정에 ${dur(g.used)}이 필요한데 여유는 ${dur(g.slack)}입니다. 머무는 시간을 줄이거나 임시 일정을 빼세요.${f ? ` 지켜야 할 약속: ${f.t} ${esc(f.n)}` : ''}</div>` : `<div class="warn good">임시 일정을 넣어도 ${g.next.t} 일정에 맞습니다. 남는 여유 ${dur(g.slack - g.used)}.</div>`;
  }
  function tempHtml(id, t) {
    return `<div class="temp"><span class="tag tmp">임시 일정</span><h4>${esc(t.n)}</h4><p class="sm">${CAT[t.c] ? CAT[t.c][1] + ' · ' : ''}걸어서 ${t.walk}분${t.est ? '(추정)' : ''} · ${dur(t.stay)} 머물기${t.wait ? ` · 대기 ${dur(t.wait)}` : ''}</p><div class="row"><button class="btn g s" data-a="pmap" data-id="${esc(t.pid)}" data-s="${t.after}">지도에서 보기</button><button class="btn g s" data-a="tdel" data-id="${esc(id)}">임시 일정 빼기</button></div></div>`;
  }
  /* 후기 블로그 링크: 한국 · 일본 */
  const rvHtml = p => !p ? '' : (p.pick ? `<p class="sm pickwhy">${p.pick}</p>` : '') + (!p.rv ? '' : `<div class="rv">${[['ko', '한국 후기'], ['ja', '일본 후기']].map(([k, t]) => p.rv[k] ? `<a href="${esc(p.rv[k][0])}" target="_blank" rel="noopener"><b>${t}</b><small>${esc(p.rv[k][1])}</small></a>` : k === 'ko' ? `<a class="find" href="https://search.naver.com/search.naver?ssc=tab.blog.all&query=${encodeURIComponent(p.n.replace(/ *·.*$| *\(.*?\)/g, '') + ' 후기')}" target="_blank" rel="noopener"><b>${t}</b><small>네이버 블로그에서 검색</small></a>` : `<span><b>${t}</b><small>못 찾음</small></span>`).join('')}</div>`);
  function recCard(r, s) {
    const p = PID[r.id], m = r.pos === 'b' ? s.m : s.m + s.stay, o = C.open(p, s.day, m), need = r.w * 2 + p.stay, over = s.next ? Math.max(0, need - s.slack) : 0, f = C.firm(s), closed = o.s === 'closed';
    return `<div class="pl"><h4>${esc(p.n)}</h4><p class="meta">${CAT[p.c][1]} · 걸어서 ${r.w}분(${r.m >= 1000 ? (r.m / 1000).toFixed(1) + 'km' : r.m + 'm'}) · ${dur(p.stay)}쯤</p><p>${esc(p.one)}. ${esc(p.why)}${r.x ? ' ' + esc(r.x) + '.' : ''}</p>${rvHtml(p)}<div class="tags row" style="margin-top:8px">${oTag(o)}</div>
    <p class="sm mut" style="margin-top:8px">${r.pos === 'b' ? '이 일정 앞' : '이 일정 뒤'}에 넣기 좋고, ${dur(need)}이 더 필요합니다. ${!s.next ? '하루 마지막이라 다음 일정에 영향이 없습니다.' : over ? `지금 여유가 ${dur(s.slack)}이라 ${s.next.t} 일정이 ${dur(over)} 밀립니다.${f ? ` 다음 약속은 ${f.t} ${esc(f.n)}.` : ''}` : '다음 일정에 영향이 없습니다.'}</p>
    <div class="row"><button class="btn g s" data-a="place" data-id="${r.id}" data-s="${s.id}">상세 정보</button><button class="btn g s" data-a="pmap" data-id="${r.id}" data-s="${s.id}">지도에서 보기</button>${closed ? '' : `<button class="btn g s" data-a="add" data-id="${r.id}" data-s="${s.id}">일정에 추가</button>`}</div></div>`;
  }
  const isClosed = (r, s) => C.open(PID[r.id], s.day, r.pos === 'b' ? s.m : s.m + s.stay).s === 'closed';
  // 저녁은 정해 두지 않고, 음식 종류별로 그날 영업이 확인된 후보만 보여 준다
  const nextName = s => { const n = days[s.day].steps[s.k + 1]; return !n ? '다음 장소' : n.din ? '저녁 식당' : n.n.replace(/\s*\(.*?\)/g, ''); };
  const howLine = s => s.how ? `<span class="how"><b>↓ 다음 장소 「${esc(nextName(s))}」까지 가는 법</b> ${esc(s.how)}</span>` : '';
  const hText = h => h == null || h === '?' ? '시간 확인 필요' : h === 'y' ? '영업 확인 · 시간 확인 필요' : h === 'x' ? '휴무' : h.replace('-', '~');
  function mustList() {
    const L = T.must.find(m => m[1] === N.must)[2].map(id => ({ p: PID[id], w: C.est(N.p, PID[id].p) })).sort((a, b) => a.w.m - b.w.m);
    return L.map(({ p, w }) => `<article class="pl"><h4>${esc(p.n)}</h4><p class="sm mut" lang="ja">${esc(p.jp)}</p><p class="meta">직선거리 어림 · 걸어서 ${w.w}분 · ${w.m}m</p><p>${esc(p.one)}. ${esc(p.why)}.</p><p class="sm" style="margin-top:6px">${days.slice(0, 4).map((d, i) => `${d.d} ${hText(p.h[i])}`).join('<br>')}</p>${p.note ? `<p class="sm mut" style="margin-top:6px">${esc(p.note)}</p>` : ''}<div class="row"><button class="btn g s" data-a="place" data-id="${p.id}">상세 정보</button><button class="btn g s" data-a="pmap" data-id="${p.id}">지도에서 보기</button><a class="btn g s" href="https://tabelog.com/fukuoka/rstLst/?sw=${encodeURIComponent(p.jp)}" ${ext}>타베로그</a></div></article>`).join('');
  }
  function dinnerCard(r, s) {
    const p = PID[r.id], h = p.h[s.day], end = C.mins(h.slice(-5)), tight = s.light ? end - s.m < 45 : end - s.m - r.w < 60;
    return `<div class="pl"><h4>${esc(p.n)}</h4><p class="meta">${hText(h)} · 걸어서 ${r.w}분(추정)</p><p>${esc(p.one)}. ${esc(p.why)}.</p>${p.chk && s.day === 0 ? '<div class="warn">12/31에 여는지는 확인하지 못했습니다. 위 시간은 평소 시간입니다.</div>' : ''}${tight ? `<div class="warn">${s.t}에 가면 빠듯합니다. ${h.slice(-5)}에 끝나니 더 일찍 가세요.</div>` : ''}<p class="sm mut" style="margin-top:6px">${esc(p.note)}</p><div class="row"><button class="btn g s" data-a="place" data-id="${r.id}" data-s="${s.id}">상세 정보</button><button class="btn g s" data-a="pmap" data-id="${r.id}" data-s="${s.id}">지도에서 보기</button></div></div>`;
  }
  function dinner(s) {
    const k = 'n' + s.id, op = ui.has(k);
    let h = `${ui.has('s' + s.id) ? '' : `<p class="sm" style="margin-top:8px">${esc(s.d)}</p>`}<div class="nearby"><button data-a="tog" data-k="${k}" aria-expanded="${op}"><span class="one"><b>저녁 후보 ${s.rec.filter(r => !isClosed(r, s)).length}곳</b></span><span aria-hidden="true">${op ? '접기' : '보기'}</span></button>`;
    if (op) for (const [f, L] of s.groups ? s.groups.map(([n, ids]) => [n, s.rec.filter(r => ids.includes(r.id) && !isClosed(r, s))]) : (s.foods ? s.foods : s.light ? ['우동', '소바'] : ['모츠나베', '돈까스', '스시', '야끼니쿠']).map(n => [n, s.rec.filter(r => PID[r.id].food === n && !isClosed(r, s))])) { h += `<p class="tier t1">${f}</p>${L.map(r => dinnerCard(r, s)).join('') || '<p class="sm mut">영업이 확인된 곳이 없습니다.</p>'}` }
    return h + '</div>';
  }
  // 일정 아래 추천은 두 줄만. 그 시간에 닫힌 곳은 빼고, 「더 보기」를 누르면 자세한 카드
  const mini = (r, s) => { const p = PID[r.id], o = C.open(p, s.day, r.pos === 'b' ? s.m : s.m + s.stay); return `<li><button data-a="place" data-id="${r.id}" data-s="${s.id}"><span class="gr"><b>${esc(p.n)}</b><small>${CAT[p.c][1]} · 걸어서 ${r.w}분 · ${o.s === 'open' ? '영업' : '영업 확인 필요'}</small></span><i aria-hidden="true">›</i></button></li>` };
  function recs(s) {
    if (s.din) return dinner(s);
    const good = s.rec.filter(r => !isClosed(r, s) && r.tier < 3).sort((x, y) => x.tier - y.tier), out = s.rec.filter(r => !isClosed(r, s) && r.tier === 3), k = 'n' + s.id, op = ui.has(k);
    const main = s.groups ? s.rec.filter(r => !isClosed(r, s)) : good;
    if (!main.length) return '';
    let h = '<div class="nearby"><p class="nh">이 근처에 이런 곳도 있어요</p>';
    if (!op) h += `<ul class="mini">${main.slice(0, 2).map(r => mini(r, s)).join('')}</ul>`;
    else if (s.groups) for (const [name, ids] of s.groups) { const L = main.filter(r => ids.includes(r.id)); if (L.length) h += `<p class="tier t1">${name}</p>` + L.map(r => recCard(r, s)).join('') }
    else { let t = 0; for (const r of good) { if (r.tier !== t) { t = r.tier; h += `<p class="tier t${t}">${TIER[t]}</p>` } h += recCard(r, s) } if (out.length) h += `<details><summary class="sm">이번엔 제외한 곳 ${out.length}</summary><div>${out.map(r => recCard(r, s)).join('')}</div></details>` }
    if (op || main.length > 2 || out.length) h += `<button class="moreb" data-a="tog" data-k="${k}" aria-expanded="${op}">${op ? '접기' : `더 보기 (${main.length}곳)`}</button>`;
    return h + '</div>';
  }
  const ui = new Set();
  let justOpen = '', justDone = '';
  // 그날 영업시간 한 줄. 확인 못 한 것은 색을 달리한다
  const hrLine = s => s.hr ? `<p class="hr${s.hr.includes('확인 필요') ? ' q' : ''}"><b>${days[s.day].d}</b> ${esc(s.hr)}</p>` : '';
  // 먹는 게 1순위라 일정표에서 밥과 카페·간식을 눈에 띄게
  const eat = s => /^(아침|점심|저녁)|이치란|수속과 아침/.test(s.n) ? ['meal', '식사'] : /카페|커피|간식|패밀리마트|포장마차|이모야|애플파이|편의점 음식/.test(s.n) ? ['snack', '카페·간식'] : null;
  const isRide = s => /^직행버스|^유후인호|행 버스$|^제주항공/.test(s.n);
  const kind = s => { const e = eat(s); return e ? e[1] : s.at === 'hotel' || /호텔|숙소|체크/.test(s.n) ? '숙소' : isRide(s) || /공항|터미널|버스|지하철|택시/.test(s.n) ? '이동' : /쇼핑|돈키|백화점|드럭|파르코|캐널|KITTE|마루이/.test(s.n) ? '쇼핑' : '구경' };
  function stepHtml(s, on) {
    const k = 's' + s.id, op = ui.has(k), dn = S.done[s.id], g = C.gap(s), e = eat(s);
    const row = (t, v) => v ? `<dt>${t}</dt><dd>${v}</dd>` : '';
    const p = PID[s.rvId], link = s.l && s.l[1] ? [s.l[0], s.l[1]] : p && p.src ? ['관련 홈페이지', p.src] : null;
    const chips = (on ? '<span class="tag need">지금</span>' : '') + tag(s.s === 'ok' ? '' : s.s);
    return `<li class="st ${s.s} ${on ? 'on' : ''} ${dn ? 'dn' : ''} ${e ? e[0] : ''}" id="i${s.id}"><span class="tm num">${s.t}</span><div class="bd"><div class="card"><div class="sh"><button class="nm" data-a="tog" data-k="${k}" aria-expanded="${op}"><span>${esc(s.n)}</span><span class="chev" aria-hidden="true"></span></button><button class="ck${justDone === s.id ? ' pop' : ''}" data-a="done" data-s="${s.id}" aria-pressed="${!!dn}" aria-label="${esc(s.n)} 방문 완료">${ic('check')}</button></div>
    <p class="meta"><span>${kind(s)}</span>${s.stay ? `<span>${dur(s.stay)} 머물기</span>` : ''}</p>${chips ? `<div class="tags">${chips}</div>` : ''}${s.dl ? `<p class="dead">${s.dl}까지 버스 타는 곳에 도착</p>` : ''}
    ${op ? `<div class="open${justOpen === k ? ' in' : ''}">${img(stepPic(s), 'wide')}${hrLine(s)}<dl class="more">${row('어떤 곳 · 추천 이유', esc([s.why, s.d].filter(Boolean).join(' ') || s.goal || ''))}${row('추천 메뉴', esc(s.order || ''))}${row('맥주', esc(s.beer || ''))}${row('분위기', esc(s.vibe || ''))}${row('사진 찍기 좋은 곳', esc(s.photo || ''))}${row('예상 비용', s.c ? `1인 약 ${yen(s.c)}(약 ${(Math.round(s.c * T.rate / 1e4) * 100).toLocaleString()}원)` : '')}${row('주의할 점', esc(s.st || ''))}${row('예약', esc(s.res || ''))}${row('가는 방법', esc(s.mv || ''))}${row('다음 장소까지 가는 법', s.how ? esc(s.how) : '')}${row('주소', s.addr ? `<span lang="ja">${esc(s.addr)}</span> <button class="lk" data-a="copy" data-v="${esc(s.addr)}">복사</button>` : '')}${row('이어서 가기', esc(s.second || ''))}</dl>${rvHtml(p)}${s.warn ? `<div class="warn">${esc(s.warn)} <a href="${T.taxLink}" ${ext}>관광청 안내</a></div>` : ''}
    <div class="acts"><a class="btn" href="${C.gdir(s.p, s.q, s.by && /지하철|버스/.test((s.mv || '')) ? 'transit' : 'walking')}" ${ext}>길찾기</a><button class="btn g" data-a="smap" data-s="${s.id}">지도</button><button class="btn g" data-a="near" data-s="${s.id}">웨이팅·대안</button>${link ? `<a class="btn g" href="${esc(link[1])}" ${ext}>${esc(link[0])}</a>` : ''}${s.tel ? `<a class="btn g" href="tel:${s.tel}">전화</a>` : ''}<button class="btn g" data-a="fav" data-id="${s.id}" aria-pressed="${!!S.fav[s.id]}">${S.fav[s.id] ? '★ 즐겨찾기' : '☆ 즐겨찾기'}</button></div></div>` : ''}
    ${recs(s)}${gapNote(s)}</div></div></li>${g.L.map(([id, t]) => `<li>${tempHtml(id, t)}</li>`).join('')}${s.next && s.go ? `<li class="mv"><span></span><span>${esc(s.by.replace('고속버스 + ', ''))} ${dur(s.go)}${s.slack > 0 ? ` · 여유 ${dur(s.slack)}` : ''}</span></li>` : ''}`;
  }
  const dayTabs = (cur, base) => `<nav class="days daybar" aria-label="날짜">${days.map((d, i) => `<a href="#/${base}/${i + 1}" ${i === cur ? 'aria-current="page"' : ''}><b>${i + 1}일차</b><small>${d.d} ${d.w}</small></a>`).join('')}<a href="#/money" ${cur === 'money' ? 'aria-current="page"' : ''}>공동 경비</a></nav>`;

  /* ───── 공동 경비: 환전한 돈에서 유후인 버스와 직접 적은 지출을 뺀다 ───── */
  const won = (v, r = T.rate) => `${(Math.round(v * r / 1e4) * 100).toLocaleString()}원`;
  const both = (v, r) => `<b class="num">${yen(v)}</b><span class="sm mut">${won(v, r)}</span>`;
  const KINDS = ['저녁', '편의점', '길거리 음식', '입장료', '택시', '기타'];
  function money() {
    const fare = v => +v.fare.match(/2명 ([\d,]+)엔/)[1].replace(/,/g, ''), paid = T.vouchers.reduce((a, v) => a + fare(v), 0), typed = S.spend.cash && +S.spend.cash.y > 0 ? +S.spend.cash.y : 0, cash = typed || Math.floor(T.budget * 100 / T.rate);
    // spend.cash 는 지출이 아니라 직접 적은 환전액. 두 휴대폰에 함께 맞춰진다
    const X = Object.entries(S.spend).filter(([id]) => id !== 'cash').map(([id, x]) => ({ id, d: +x.d, c: x.c, y: +x.y || 0, m: x.m })), sum = L => L.reduce((a, x) => a + x.y, 0), used = sum(X), left = cash - paid - used, rate = T.budget * 100 / cash;
    // 다른 휴대폰에서 값이 들어와 다시 그려져도 입력하던 것은 남긴다
    const old = $('#spf'), today = C.now().day, val = { d: old ? $('#sd').value : String(today >= 0 ? today : 0), c: old ? $('#sc').value : KINDS[0], y: old ? $('#sv').value : '', m: old ? $('#sm').value : '' };
    const opt = (v, t, cur) => `<option value="${v}" ${String(v) === cur ? 'selected' : ''}>${t}</option>`;
    const li = (t, v, sub, r) => `<li><div class="li"><span class="gr">${t}${sub ? `<br><span class="sm mut">${sub}</span>` : ''}</span><span class="amt">${both(v, r)}</span></div></li>`;
    view.innerHTML = dayTabs('money', 'plan') + `<h1>공동 경비</h1><p class="mut" style="margin-top:6px">둘이 합해서 · 100엔 = ${Math.round(rate)}원</p>
    <section class="sumbox"><p>${left < 0 ? '모자라는 돈' : '남은 돈'}</p><strong class="num">${yen(Math.abs(left))}</strong><span class="num">${won(Math.abs(left), rate)}</span>
    <dl><div><dt>${typed ? '환전한 돈' : '환전 예정'} ${T.budget.toLocaleString()}원</dt><dd class="num">${yen(cash)}</dd></div><div><dt>유후인 버스</dt><dd class="num">− ${yen(paid)}</dd></div><div><dt>쓴 돈</dt><dd class="num">− ${yen(used)}</dd></div></dl></section>
    <label class="fld">총 환전 금액 (엔)<input id="scash" type="number" inputmode="numeric" min="1" value="${typed || ''}" placeholder="비우면 ${yen(Math.floor(T.budget * 100 / T.rate))}"></label>
    <h2>쓴 돈 적기</h2><form id="spf" novalidate><label class="fld">날짜<select id="sd">${days.map((d, i) => opt(i, `${d.d} (${d.w})`, val.d)).join('')}</select></label>
    <label class="fld">종류<select id="sc">${KINDS.map(k => opt(k, k, val.c)).join('')}</select></label>
    <label class="fld">금액 (엔)<input id="sv" type="number" inputmode="numeric" min="1" value="${esc(val.y)}"></label>
    <label class="fld">메모 (안 써도 됨)<input id="sm" type="text" maxlength="40" value="${esc(val.m)}"></label>
    <div class="row f"><button class="btn" data-a="sadd">적기</button></div></form>
    <h2>날짜별</h2>${days.map((d, i) => { const L = X.filter(x => x.d === i).sort((a, b) => a.id < b.id ? -1 : 1); return `<section><h3 class="dayline"><span>${d.d} (${d.w})</span><span class="num">${yen(sum(L))}</span><span class="sm mut">${won(sum(L), rate)}</span></h3><ul class="list">${L.map(x => `<li><div class="li"><span class="gr">${esc(x.c)}${x.m ? `<br><span class="sm mut">${esc(x.m)}</span>` : ''}</span><span class="amt">${both(x.y, rate)}</span><button class="btn g s" data-a="sdel" data-id="${esc(x.id)}" aria-label="${esc(x.c)} ${yen(x.y)} 지우기">지우기</button></div></li>`).join('') || '<li><div class="li mut">아직 적은 것이 없습니다.</div></li>'}</ul></section>` }).join('')}
    <h2>유후인 교통편 (결제 완료)</h2><ul class="list">${T.vouchers.map((v, i) => li(i ? '오는 버스' : '가는 버스', fare(v), `1/1 ${v.dep} → ${v.arr} · 2명`, rate)).join('')}${li('<b>왕복</b>', paid, '', rate)}</ul>
    <p class="sm mut" style="margin-top:14px">유후인 버스 값은 남은 돈에서 미리 뺐습니다. ${esc(SYNC.label())}.</p>`;
  }

  /* ───── 첫 화면 ───── */
  async function weather(day) {
    const yf = day === 1, k = yf ? [33.2636, 131.3564] : [33.59, 130.41], iso = days[day].iso, key = 'fk2:wx' + (yf ? 'y' : 'f');
    const W = c => c === 0 ? '맑음' : c < 3 ? '구름 조금' : c === 3 ? '흐림' : c < 50 ? '안개' : c < 70 ? '비' : c < 80 ? '눈' : c < 83 ? '소나기' : c < 87 ? '눈' : '뇌우';
    let j, old = ''; try { const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${k[0]}&longitude=${k[1]}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FTokyo&forecast_days=16`); if (!r.ok) throw 0; j = await r.json(); try { localStorage.setItem(key, JSON.stringify({ at: Date.now(), j })) } catch (e) { /* 무시 */ } } catch (e) { try { const c = JSON.parse(localStorage.getItem(key)); j = c.j; old = new Date(c.at).toLocaleDateString('ko') + ' 받은 예보' } catch (e2) { return '<b>–</b>날씨를 받지 못함' } }
    const i = j.daily.time.indexOf(iso); if (i < 0) return '<b>–</b>예보 전';
    return `<b class="num">${Math.round(j.daily.temperature_2m_max[i])}° / ${Math.round(j.daily.temperature_2m_min[i])}°</b>${yf ? '유후인' : '후쿠오카'} ${W(j.daily.weather_code[i])}${j.daily.precipitation_probability_max[i] != null ? `<br>비·눈 ${j.daily.precipitation_probability_max[i]}%` : ''}${old ? '<br>' + old : ''}`;
  }
  const left = m => m <= 0 ? '지금' : dur(m) + ' 뒤';
  const HERO = ['nakasu', 'yufuin', 'tenjin', 'ohori', 'airport'];
  function home() {
    const r = ref(), d = days[r.day], L = d.steps, now = C.now().m;
    const way = s => C.gdir(s.p, s.q, /지하철|버스/.test(s.mv || '') ? 'transit' : 'walking');
    const go2 = s => `<div class="row f"><a class="btn t big" href="${way(s)}" ${ext}>${ic('nav')}길찾기</a><button class="btn g big" data-a="smap" data-s="${s.id}">${ic('map')}지도</button></div>`;
    const date = x => x.d.replace('/', '.');
    let h = `<header class="hero"><img src="img/${HERO[r.day]}.jpg" alt="" fetchpriority="high"><div class="brand"><span>FUKUOKA TRAVEL</span><span class="num">${date(days[0])} – ${date(days[days.length - 1])}</span></div>
    <div class="title"><div><p class="day">${r.live ? `DAY ${r.day + 1}` : r.over ? '여행 끝' : `D-${r.left} · DAY 1`} · ${d.d} (${d.w})${r.live ? '' : ' 미리보기'}</p><h1>${r.day === 1 ? '유후인' : '후쿠오카'}</h1></div><p class="wx" id="wx">${wxT || '<b>··</b>날씨 받는 중'}</p></div></header>`;
    if (r.live) {
      const c = r.cur, n = r.next, by = n && (c && c.dl ? C.mins(c.dl) : n.m), go = n && c ? c.go : 0, lv = n ? by - go : 0;
      h += `<section class="now">${c ? `<p class="cur"><span>지금</span><a href="#/plan/${r.day + 1}/${c.id}">${esc(c.n)}</a></p>` : ''}${n ? `<p class="lead"><span>다음 일정</span><span>${(c ? lv : n.m) <= now ? '지금 출발할 시간' : `출발까지 ${dur((c ? lv : n.m) - now)}`}</span></p><b class="time num">${n.t}</b><h2>${esc(n.n)}</h2>${tag(n.s === 'ok' ? '' : n.s)}${c ? `<p class="move"><span>${ic('walk')}${c.by ? esc(c.by.replace('고속버스 + ', '')) : '이동'} <b>${dur(go)}</b></span><span>${ic('clock')}<b class="num">${C.hm(lv)}</b>에 출발</span></p>` : ''}${c && c.dl ? `<div class="warn bad"><b>${c.dl}까지</b> 버스 타는 곳에 도착하세요.</div>` : ''}${go2(n)}` : '<p class="lead">오늘 일정이 모두 끝났습니다.</p>'}</section>`;
    } else h += `<section class="now"><p class="lead"><span>${r.over ? '여행이 끝났습니다' : '첫 일정'}</span><span>${r.over ? '' : `${r.left}일 뒤`}</span></p><b class="time num">${L[0].t}</b><h2>${esc(L[0].n)}</h2>${tag(L[0].s === 'ok' ? '' : L[0].s)}<p class="sm mut" style="margin-top:6px">${esc(d.title)}</p>${r.over ? '' : go2(L[0])}</section>`;
    h += `<nav class="quick" aria-label="빠른 메뉴"><a href="#/map/${r.day + 1}">${ic('map')}지도</a><a href="#/map/me">${ic('pin')}내 주변</a><a href="#/info/book">${ic('ticket')}예약</a><a href="#/plan/${r.day + 1}">${ic('cal')}오늘 일정</a></nav>`;
    const rest = L.filter(s => r.live ? s.m > now && s !== r.next : s !== L[0]);
    h += `<div class="sec"><h2>${r.live ? '이어지는 일정' : '첫날 일정'}</h2><a href="#/plan/${r.day + 1}">전체 보기</a></div><ul class="peek">${rest.slice(0, 4).map(s => `<li><a href="#/plan/${r.day + 1}/${s.id}"><span class="tm num">${s.t}</span><i aria-hidden="true"></i><span class="gr">${esc(s.n)}</span>${tag(s.s === 'ok' ? '' : s.s)}</a></li>`).join('') || '<li class="mut">남은 일정이 없습니다.</li>'}</ul>${rest.length > 4 ? `<a class="moreb" href="#/plan/${r.day + 1}">남은 ${rest.length - 4}개 더 보기</a>` : ''}`;
    const fv = Object.keys(S.fav); if (fv.length) h += `<details class="fold"><summary>즐겨찾기 ${fv.length}</summary><ul class="list">${fv.map(id => { const s = byId[id], p = PID[id]; return s ? `<li><a href="#/plan/${s.day + 1}/${id}"><span class="gr">${esc(s.n)}</span><span class="sm mut">${days[s.day].d}</span></a></li>` : p ? `<li><button data-a="place" data-id="${esc(id)}"><span class="gr">${esc(p.n)}</span><span class="sm mut">${CAT[p.c][1]}</span></button></li>` : '' }).join('')}</ul></details>`;
    h += `<details class="fold"><summary>더 보기</summary><ul class="list"><li><a href="#/all"><span class="gr">전체 일정</span></a></li><li><a href="#/info/need"><span class="gr">긴급 연락처·면세·결제</span></a></li><li><a href="#/yufuin"><span class="gr">유후인 하루 안내</span><span class="sm mut">1/1</span></a></li><li><a href="#/review"><span class="gr">명소 점검표</span></a></li><li><a href="#/money"><span class="gr">공동 경비</span></a></li><li><a href="#/share"><span class="gr">둘이 같이 쓰기</span><span class="sm mut">${SYNC.room ? '연결됨' : '설정 전'}</span></a></li></ul></details><p class="sm mut" style="margin-top:16px">${esc(SYNC.label())}</p>`;
    view.innerHTML = h; parallax(); weather(r.day).then(x => { wxT = x; const e = $('#wx'); if (e) e.innerHTML = x });
  }
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const parallax = () => { const e = $('.hero img'); if (e && !calm.matches) e.style.transform = `translateY(${Math.min(scrollY, 400) * .28}px) scale(1.04)` };
  /* 새해맞이 테마: 고르기 + 이유·장단점 */
  const pcBox = (p, c) => `<div class="nypc">${[['p', '장점', p], ['c', '단점', c]].map(([k, t, L]) => `<div class="${k}"><b>${t}</b><ul>${L.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>`;
  const nyInfo = k => { const t = T.ny.themes[k]; return `<p class="sm">${esc(t.why)}</p>${pcBox(t.pros, t.cons)}` };
  const nyOut = () => `<details class="nyout"><summary>뺀 선택지 ${T.ny.out.length}곳과 장단점</summary>${T.ny.out.map(([n, p, c]) => `<div class="nyo"><h4>${esc(n)}</h4>${pcBox([p], [c])}</div>`).join('')}</details>`;
  const nyPickBtn = (k, a, on) => { const t = T.ny.themes[k]; return `<button data-a="${a}" data-v="${k}" aria-pressed="${on === k}"><b>${k === T.ny.order[0] ? '★ ' : ''}${esc(t.name)}</b><small>${t.tag}</small></button>` };
  const nyBox = () => `<li class="nybox"><h3>새해맞이 테마</h3><div class="nyseg">${T.ny.order.map(k => nyPickBtn(k, 'nyset', T.ny.pick)).join('')}</div>${nyInfo(T.ny.pick)}<p class="sm mut">고른 테마로 아래 일정과 지도가 바뀝니다 (이 휴대폰에만 저장).</p>${nyOut()}</li>`;

  function plan(i, id) {
    const d = days[i], r = ref(), sum = d.steps.reduce((a, s) => a + (s.c || s.est || 0), 0);
    if (id && byId[id]) ui.add('s' + id);
    view.innerHTML = dayTabs(i, 'plan') + `<div class="dayhead"><p class="eyebrow">Day ${i + 1} · ${d.d} ${d.w}</p><h1 style="margin-top:6px">${esc(d.title)}</h1><p class="sm mut">1인 예상 ${yen(sum)}</p></div><details class="fold"><summary>오늘 흐름 한눈에</summary><div class="sm">${esc(d.sum)}</div></details><div class="row f"><a class="btn g s" href="#/map/${i + 1}">이날 지도</a>${i === 1 ? '<a class="btn g s" href="#/yufuin">유후인 안내</a>' : ''}</div><ol class="tl">${d.steps.map(s => (T.ny && s.id === '0-9' ? nyBox() : '') + stepHtml(s, r.live && r.cur === s)).join('')}</ol><h2>계획이 틀어지면</h2>${T.alt.filter(a => a[0].startsWith(d.d)).map(a => `<details><summary>${esc(a[0].slice(d.d.length + 1))}</summary><div class="sm">${esc(a[1])}</div></details>`).join('') || '<p class="mut">이날은 따로 준비한 대안이 없습니다.</p>'}<h2>일정안 고르기</h2>${planPick()}`;
    if (id) { const e = $('#i' + id); if (e) e.scrollIntoView({ block: 'start' }) }
  }
  const all = () => { view.innerHTML = `<h1>전체 일정</h1>${days.map((d, i) => `<h2><a href="#/plan/${i + 1}" style="color:inherit;text-decoration:none">${i + 1}일차 · ${d.d} (${d.w})</a></h2><p class="mut sm">${esc(d.title)}</p><ul class="list">${d.steps.map(s => `<li><a href="#/plan/${i + 1}/${s.id}" class="${S.done[s.id] ? 'past' : ''}"><span class="tm num">${s.t}</span><span class="gr">${esc(s.n)}</span>${tag(s.s === 'ok' ? '' : s.s)}</a></li>${C.gap(s).L.map(([, t]) => `<li><div class="li"><span class="tm"></span><span class="gr">${esc(t.n)}</span><span class="tag tmp">임시</span></div></li>`).join('')}`).join('')}</ul>`).join('')}` };

  /* ───── 주변 대안 찾기 ───── */
  function nearInit(id) { const r = ref(); N.step = byId[id] || (r.live ? r.step : N.step || days[0].steps[3]); N.src = 'step'; N.p = N.step.p; N.label = N.step.n; N.res = null; shown = 8 }
  function budget() { // 쓸 수 있는 시간(분)
    if (N.avail) return { m: N.avail, t: `${dur(N.avail)} 기준` }; const r = ref();
    if (r.live && r.cur && r.next) { const by = (r.cur.dl ? C.mins(r.cur.dl) : r.next.m) - r.cur.go, m = Math.max(0, by - r.m); return { m, t: `${r.next.t} ${r.next.n} 전까지 ${dur(m)}`, auto: 1 } }
    if (r.live && !r.next) return { m: 90, t: '오늘 남은 일정이 없어 1시간 30분으로 계산' }; return { m: 60, t: '여행 전이라 1시간으로 계산' };
  }
  const when = () => { const r = ref(); return r.live ? { day: r.day, m: r.m } : { day: N.step.day, m: Math.min(N.step.m + N.step.stay, 1439) } };
  async function search() {
    const run = ++N.run, w = when(), b = budget(); let c = POOL.filter(p => N.cat === 'all' ? !/conv|drug|atm|wc|lock/.test(p.c) : N.cat === 'etc' ? /conv|drug|atm|wc|lock/.test(p.c) : p.c === N.cat).map(p => ({ p, d: C.dist(N.p, p.p) })).filter(x => x.d <= 1000);
    c = c.map(x => { const o = C.open(x.p, w.day, w.m), t = tierOf(x.p.id, N.step), wk = Math.ceil(x.d * 1.35 / 72); return { ...x, o, tier: t, sc: (x.p.cur ? 34 : x.p.res ? 22 : 0) + (t ? 16 - 6 * t : 0) + (o.s === 'open' ? 26 : o.s === 'usual' ? 10 : 0) + (x.p.osm && x.p.n !== x.p.jp ? 3 : 0) - wk * 1.6 - (wk * 2 + x.p.stay > b.m ? 30 : 0) } }).filter(x => x.o.s !== 'closed').sort((a, b) => b.sc - a.sc);
    if (N.cat === 'all') { const k = {}; c = c.filter(x => (k[x.p.c] = (k[x.p.c] || 0) + 1) <= 6) }
    c = c.slice(0, 36); N.res = 'load'; near(); const W = await C.walks(N.p, c.map(x => x.p.p)); if (run !== N.run) return;
    N.est = W.some(x => x.est); N.res = c.map((x, i) => { const v = W[i], tot = v.w * 2 + x.p.stay; return { ...x, w: v, tot, fit: tot <= b.m && (!x.o.left || x.o.left >= v.w + Math.min(x.p.stay, 20)), sc: x.sc - v.w * 0.6 } }).filter(x => x.w.m <= 1000).sort((a, b) => b.fit - a.fit || b.sc - a.sc); near();
  }
  function reason(x) { const p = x.p; if (p.cur) return esc(p.one + '. ' + p.why); if (p.res) return `조사 자료에 있는 가게${p.sub ? `(${esc(p.sub)})` : ''}.${p.menu ? ' ' + esc(p.menu) + '.' : ''}${p.price ? ' ' + esc(p.price) + '.' : ''}`; return `${p.what ? esc(p.what) + '. ' : ''}지도에 등록된 ${esc(p.sub || CAT[p.c][1])}. 평가 정보가 없어 가까운 순서로 보여 드립니다.` }
  function near() {
    if (!N.p) nearInit(); const b = budget(), w = when(), r = ref(), P = (v, t, on, a) => `<button class="chip" data-a="${a}" data-v="${v}" aria-pressed="${on}">${t}</button>`;
    const where = N.src === 'gps' ? '내 위치' : N.src === 'map' ? '지도에서 고른 곳' : esc(N.label);
    let h = `<div class="sticky"><h1>주변 추천</h1><div class="days" role="group" aria-label="종류">${P('all', '전체', N.cat === 'all', 'cat')}${['food', 'cafe', 'sweet', 'shop', 'sight', 'culture', 'bar', 'rest'].map(c => P(c, CAT[c][0] + CAT[c][1], N.cat === c, 'cat')).join('')}${P('etc', ic('store') + '편의점·ATM·화장실', N.cat === 'etc', 'cat')}</div></div><div class="where"><p><span class="sm mut">찾는 기준</span><b>${where}</b></p><button class="btn g s" data-a="gps">${ic('pin')}내 위치</button></div>${N.src === 'gps' ? '' : '<p class="sm mut">위치를 허용하지 않아도 일정 장소 기준으로 볼 수 있습니다.</p>'}
    <div class="row f"><a class="btn g s" href="#/map/me">${ic('map')}지도로 보기</a><button class="btn g s" data-a="waitq">${ic('clock')}웨이팅이 길어요</button></div>${N.wait ? `<div class="warn good">웨이팅 ${N.wait}분 대신 갈 식당이에요. 도보 시간이 ${N.wait}분보다 짧은 곳을 보세요. 원래 일정은 바뀌지 않습니다.</div>` : ''}
    <details class="fold" id="nopt" ${N.opt ? 'open' : ''}><summary data-a="opt">위치·시간·꼭 먹을 음식 바꾸기</summary><div><div class="row"><button class="btn g s" data-a="pick">지도에서 고르기</button></div><label class="fld">일정 장소에서 고르기<select data-a="nstep">${days.map((d, i) => `<optgroup label="${d.d} (${d.w})">${d.steps.map(s => `<option value="${s.id}" ${s === N.step ? 'selected' : ''}>${s.t} ${esc(s.n)}</option>`).join('')}</optgroup>`).join('')}</select></label><p class="fld">쓸 수 있는 시간</p><p class="sm mut">${esc(b.t)} · ${r.live ? '지금' : '미리보기'} ${days[w.day].d} ${hm(w.m)} 영업 기준</p><div class="days wrap">${P(0, '자동', !N.avail, 'av')}${[30, 60, 90, 120].map(m => P(m, dur(m), N.avail === m, 'av')).join('')}</div><p class="fld">꼭 먹어볼 음식</p><div class="days wrap">${T.must.map(([, n]) => P(n, n, N.must === n, 'must')).join('')}</div></div></details>`;
    if (N.must) h += `<p class="sm mut">${esc(N.must)} 후보입니다. 위의 종류를 누르면 주변 검색으로 돌아갑니다.</p>` + mustList();
    else if (N.res === 'load' || !N.res) h += '<p class="sm mut" style="margin-top:16px" role="status">걷는 시간을 계산하는 중입니다.</p>' + '<div class="sk" aria-hidden="true"><i class="bone t"></i><div><i class="bone" style="width:30%"></i><i class="bone" style="width:70%"></i><i class="bone" style="width:90%"></i></div></div>'.repeat(4);
    else if (!N.res.length) h += '<div class="warn">걸어서 1km 안에서 이 시간에 여는 곳을 찾지 못했습니다. 종류를 전체로 바꾸거나 다른 위치에서 찾아 보세요.</div>';
    else { if (N.est) h += '<div class="warn">길찾기 서버에 연결되지 않아 걷는 시간은 직선거리 어림입니다.</div>'; h += N.res.slice(0, shown).map((x, i) => { const p = x.p; return `<article class="rc" style="animation-delay:${Math.min(i % 8, 5) * 30}ms"><button data-a="place" data-id="${esc(p.id)}">${thumb(p)}<span class="txt"><span class="kind">${CAT[p.c][1]}${p.sub ? ' · ' + esc(p.sub) : ''}</span><h4>${esc(p.n)}</h4>${p.jp && p.jp !== p.n ? `<p class="ja" lang="ja">${esc(p.jp)}</p>` : ''}<p class="one1">${esc(p.cur ? p.one : p.what || CAT[p.c][1])}</p></span></button><p class="meta"><b class="num">도보 ${x.w.w}분</b> · ${x.w.m}m${x.w.est ? '(추정)' : ''} · ${dur(p.stay)} 머물기</p><p class="why">${p.cur ? '추천 이유: ' + esc(p.why) : p.res ? '조사 자료에 있는 가게' + (p.menu ? ' · ' + esc(p.menu) : '') : '지도 등록 장소 · 평가 확인 안 함'}</p><div class="tags">${oTag(x.o)}${x.fit ? '' : '<span class="tag need">시간 부족</span>'}</div><p class="why">${days[w.day].d} ${hm(w.m)} 기준</p><div class="row f"><button class="btn g s" data-a="pmap" data-id="${esc(p.id)}">${ic('map')}지도 보기</button><a class="btn g s" href="${C.gdir(p.p, p.cur && p.jp ? p.jp : '')}" ${ext}>${ic('nav')}길찾기</a></div></article>` }).join(''); if (N.res.length > shown) h += `<div class="row"><button class="btn g" data-a="moren" style="flex:1">더 보기 (${N.res.length - shown}곳)</button></div>` }
    h += '<p class="sm mut" style="margin-top:20px">장소를 누르면 길찾기, 대기 시간 계산, 일정에 넣기를 할 수 있어요. 지도 정보 © OpenStreetMap 기여자.</p>'; view.innerHTML = h;
  }
  /* 위치 */
  function locate(cb) { if (!navigator.geolocation) return toast('이 브라우저는 위치를 지원하지 않습니다'); toast('위치를 확인하는 중입니다'); navigator.geolocation.getCurrentPosition(g => { gps = [g.coords.latitude, g.coords.longitude]; cb(gps, g.coords.accuracy) }, e => { cb(null); toast(e.code === 1 ? '위치 권한이 꺼져 있습니다. 지도에서 고르거나 일정 장소를 쓰세요' : '위치를 찾지 못했습니다. 지도에서 고르거나 일정 장소를 쓰세요') }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 }) }

  /* ───── 장소 상세, 대기 계산, 추가 ───── */
  const openSheet = h => { clearTimeout(shut.t); sheet.classList.remove('out'); sheet.style.transform = ''; sheet.innerHTML = `<i class="grab" aria-hidden="true"></i><div class="dl"><button class="dlgx" data-a="close" aria-label="닫기"></button>${h}</div>`; if (!sheet.open) sheet.showModal(); sheet.scrollTop = 0 };
  const shut = () => { if (calm.matches) return sheet.close(); sheet.style.transform = ''; sheet.classList.add('out'); shut.t = setTimeout(() => { sheet.close(); sheet.classList.remove('out') }, 220) };
  async function ctx(p, sid) { const s = byId[sid]; if (s) { const r = s.rec.find(x => x.id === p.id); return { s, from: s.p, w: r ? { w: r.w, m: r.m } : (await C.walks(s.p, [p.p]))[0], day: s.day, m: Math.min(s.m + s.stay, 1439), b: s.next ? s.slack : 180, name: s.n } } if (!N.p) nearInit(); const w = when(), x = Array.isArray(N.res) && N.res.find(x => x.p.id === p.id); return { s: null, from: N.p, w: x ? x.w : (await C.walks(N.p, [p.p]))[0], day: w.day, m: w.m, b: budget().m, name: N.src === 'gps' ? '내 위치' : N.label } }
  async function place(id, sid) {
    const p = PID[id]; if (!p) return; const c = await ctx(p, sid), o = C.open(p, c.day, c.m);
    openSheet(`${img(placePic(p), 'wide')}<p class="sm mut">${CAT[p.c][1]}${p.sub ? ' · ' + esc(p.sub) : ''}</p><h2>${esc(p.n)}</h2>${p.jp ? `<p class="mut" lang="ja">${esc(p.jp)}</p>` : ''}<div class="row">${oTag(o)}</div><p style="margin-top:14px">${reason({ p })}</p>${rvHtml(p)}<dl class="more"><dt>걷는 거리</dt><dd>${esc(c.name)}에서 ${c.w.w}분, ${c.w.m}m${c.w.est ? ' (직선거리로 추정)' : ''}</dd><dt>머무는 시간</dt><dd>${dur(p.stay)}쯤${p.cur ? '' : ' (종류별 보통 시간)'}</dd>${p.photo ? `<dt>사진 찍기 좋은 곳</dt><dd>${esc(p.photo)}</dd>` : ''}${p.note ? `<dt>알아둘 점</dt><dd>${esc(p.note)}</dd>` : ''}${p.how ? `<dt>위치</dt><dd>${esc(p.how)}라 정확한 자리는 구글 지도에서 확인하세요</dd>` : ''}</dl>
    <h3 style="margin-top:22px">지금 가도 될까요?</h3><div class="wait"><label class="fld">현장 대기 시간(분)<input inputmode="numeric" type="number" min="0" max="240" id="wt" value="0"></label><button class="btn" data-a="judge" data-id="${esc(id)}" data-s="${sid || ''}">계산</button></div><div id="jd"></div>
    <div class="row f"><button class="btn t" data-a="add" data-id="${esc(id)}" data-s="${sid || ''}">일정에 임시로 추가</button><button class="btn g" data-a="pmap" data-id="${esc(id)}" data-s="${sid || ''}">지도에서 길 보기</button></div><div class="row f"><a class="btn g s" href="${C.gmap(p.jp ? p.jp + (p.osm ? ' ' + p.p.join(',') : '') : '', p.p)}" ${ext}>구글 지도</a><button class="btn g s" data-a="fav" data-id="${esc(id)}">${S.fav[id] ? '★ 즐겨찾기' : '☆ 즐겨찾기'}</button>${p.src ? `<a class="btn g s" href="${esc(p.src)}" ${ext}>근거 보기</a>` : ''}${p.tel ? `<a class="btn g s" href="tel:${esc(p.tel)}">전화</a>` : ''}</div>`); judge(id, sid);
  }
  async function judge(id, sid) {
    const p = PID[id], c = await ctx(p, sid), wt = Math.max(0, Math.min(240, +($('#wt') || {}).value || 0)), tot = c.w.w * 2 + p.stay + wt, o = C.open(p, c.day, c.m), shut = o.left && o.left < c.w.w + wt + Math.min(p.stay, 20), ok = tot <= c.b && !shut, e = $('#jd'); if (!e) return;
    let h = `<div class="warn ${ok ? 'good' : 'bad'}"><b>${ok ? '갈 수 있습니다.' : shut ? '문 닫기 전에 들어가기 어렵습니다.' : '시간이 모자랍니다.'}</b> 왕복 걷기 ${c.w.w * 2}분 + 머물기 ${p.stay}분${wt ? ` + 대기 ${wt}분` : ''} = ${dur(tot)}. 쓸 수 있는 시간은 ${dur(c.b)}입니다.</div>`;
    if (!ok) { const alt = POOL.filter(q => q.c === p.c && q.id !== id && C.dist(c.from, q.p) < 750).map(q => ({ q, o: C.open(q, c.day, c.m), t: C.est(c.from, q.p).w * 2 + q.stay })).filter(x => x.o.s !== 'closed' && x.t <= c.b).sort((a, b) => (b.q.cur || 0) * 9 + (b.q.res || 0) * 6 + (b.o.s === 'open') * 5 - b.t / 10 - ((a.q.cur || 0) * 9 + (a.q.res || 0) * 6 + (a.o.s === 'open') * 5 - a.t / 10)).slice(0, 3); h += alt.length ? `<p class="fld">대신 갈 만한 가까운 곳</p><ul class="list">${alt.map(x => `<li><button data-a="place" data-id="${esc(x.q.id)}" data-s="${sid || ''}"><span class="gr">${esc(x.q.n)}<br><span class="sm mut">${esc(x.o.t)}</span></span><span class="sm mut">약 ${dur(x.t)}(추정)</span></button></li>`).join('')}</ul>` : '<p class="sm mut" style="margin-top:8px">같은 종류로 시간 안에 갈 만한 곳이 근처에 없습니다.</p>' }
    e.innerHTML = h;
  }
  function add(id, sid) {
    const p = PID[id], r = ref(), wt = +($('#wt') || {}).value || 0, def = byId[sid] || (r.live ? r.step : N.step || days[0].steps[3]), rc = def.rec.find(x => x.id === id), aft = rc && rc.pos === 'b' && def.k ? days[def.day].steps[def.k - 1] : def;
    openSheet(`<span class="tag tmp">임시 일정</span><h2>${esc(p.n)}</h2><p class="mut sm">확정 일정은 바뀌지 않습니다. 사이에 끼워 넣고 언제든 뺄 수 있어요.</p><label class="fld">어느 일정 다음에 넣을까요?<select id="af" data-a="chk">${days.map((d, i) => `<optgroup label="${d.d} (${d.w})">${d.steps.map(s => `<option value="${s.id}" ${s === aft ? 'selected' : ''}>${s.t} ${esc(s.n)}</option>`).join('')}</optgroup>`).join('')}</select></label><div class="wait"><label class="fld">머무는 시간(분)<input id="sy" data-a="chk" type="number" inputmode="numeric" min="5" max="300" value="${p.stay}"></label><label class="fld">대기 시간(분)<input id="wa" data-a="chk" type="number" inputmode="numeric" min="0" max="240" value="${wt}"></label></div><div id="cf"></div><div class="row f"><button class="btn t" id="okadd" data-a="addok" data-id="${esc(id)}">임시로 추가</button><button class="btn g" data-a="close">취소</button></div>`); check(id);
  }
  let pend = null;
  async function check(id) {
    const s = byId[$('#af').value], p = PID[id], st = Math.max(5, +$('#sy').value || 5), wa = Math.max(0, +$('#wa').value || 0), r = s.rec.find(x => x.id === id); pend = null; $('#okadd').disabled = true;
    const w = r ? { w: r.w } : (await C.walks(s.p, [p.p]))[0]; if (!$('#cf') || $('#af').value !== s.id) return;
    const t = { after: s.id, pid: id, n: p.n, c: p.c, p: p.p, stay: st, walk: w.w, wait: wa, est: w.est }, g = C.gap(s, C.need(t)), f = C.firm(s), o = C.open(p, s.day, s.m + s.stay + w.w); pend = t; $('#okadd').disabled = false; $('#okadd').textContent = g.late || o.s === 'closed' ? '그래도 임시로 추가' : '임시로 추가';
    $('#cf').innerHTML = (o.s === 'closed' ? `<div class="warn bad"><b>이 시간에는 닫혀 있습니다.</b> ${esc(o.t)}</div>` : o.s === 'unk' ? '<div class="warn">이날 영업을 확인하지 못한 곳입니다.</div>' : '') + (g.slack == null ? '<div class="warn good">하루 마지막 일정 뒤라 겹치는 일정이 없습니다.</div>' : g.late ? `<div class="warn bad"><b>${g.next.t} ${esc(g.next.n)}에 ${dur(g.late)} 늦습니다.</b> 이 사이 여유는 ${dur(g.slack)}, 필요한 시간은 ${dur(g.used)}입니다.${s.stay - g.late >= 10 && !s.dl ? ` ${esc(s.n)}에서 머무는 시간을 ${dur(g.late)} 줄이면 맞출 수 있습니다.` : ''}${f ? `<br>꼭 지켜야 할 약속: ${f.t} ${esc(f.n)}` : ''}</div>` : `<div class="warn good"><b>다음 일정에 맞습니다.</b> 필요한 시간 ${dur(g.used)}, 여유 ${dur(g.slack)}.</div>`);
  }

  /* ───── 지도 ───── */
  let map, lay, me, M = { d: 0, spots: false };
  const icon = (t, c) => L.divIcon({ html: `<span class="pin ${c || ''}">${t}</span>`, iconSize: null, className: '' });
  const COL = { foot: '#111318', rail: '#2448d8', car: '#c2690c', hwy: '#6a4bbd' };
  const DAYCOL = ['#111318', '#6a4bbd', '#c2690c', '#2448d8', '#6b717d'];
  const planPick = () => { let v = 'B'; try { v = localStorage.getItem('fk2:plan2') || 'B' } catch (e) { } return `<div class="planpick"><button class="main" data-a="plan" data-v="B" aria-pressed="${v === 'B'}">지역별안</button><button class="alt" data-a="plan" data-v="A" aria-pressed="${v === 'A'}">기존안 <small>예비</small></button></div>` };
  const short = n => { const t = n.replace(/\s*\(.*?\)/g, '').replace(/^저녁:\s*/, '저녁 '); return t.length > 10 ? t.slice(0, 9) + '…' : t };
  // 이름표가 핀이나 다른 이름표를 가리면 숨긴다. 확대하면 다시 보인다
  function tidy() {
    const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom, taken = [...document.querySelectorAll('#map .pin')].map(e => e.getBoundingClientRect());
    document.querySelectorAll('#map .pin em').forEach(e => { e.style.visibility = ''; const r = e.getBoundingClientRect(); if (taken.some(t => hit(r, t))) e.style.visibility = 'hidden'; else taken.push(r) });
  }
  function mapOn(mode) {
    const w = $('#mapwrap'); w.hidden = false; w.className = mode === 'half' ? 'half' : ''; if (!window.L) { $('#map').innerHTML = '<p style="padding:90px 20px">지도를 불러오지 못했습니다. 인터넷에 연결한 뒤 다시 열어 주세요.</p>'; return false }
    if (!map) { map = L.map('map', { zoomControl: false, zoomSnap: 0.25 }).setView([33.59, 130.41], 14); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map); lay = L.layerGroup().addTo(map); map.on('moveend zoomend', tidy); map.on('click', e => { if (M.pick) picked([e.latlng.lat, e.latlng.lng]); else if (M.me) myPick([e.latlng.lat, e.latlng.lng]) }) }
    M.me = false; map.invalidateSize(); lay.clearLayers(); if (me && gps) me.addTo(map); return true;
  }
  const card = h => { const o = $('#mapui .mcard'); if (o) o.remove(); if (h) $('#mapui').insertAdjacentHTML('beforeend', `<div class="mcard${o ? '' : ' enter'}"><i class="grab" aria-hidden="true"></i><button class="x" data-a="cardx" aria-label="닫기"></button>${h}</div>`); else select(); const b = $('#mapui .mbtn'); if (b) b.hidden = !!h; const st = $('#mapui .mstrip'); if (st) st.hidden = !!h };
  // 고른 핀을 크게. 자리를 안 주면 모두 원래대로
  function select(p) {
    document.querySelectorAll('#map .pin.sel').forEach(e => e.classList.remove('sel'));
    if (p && lay) lay.eachLayer(m => { const at = m.getLatLng && m.getLatLng(); if (at && Math.abs(at.lat - p[0]) < 1e-6 && Math.abs(at.lng - p[1]) < 1e-6) { const e = m.getElement && m.getElement(); if (e) e.querySelector('.pin')?.classList.add('sel') } });
    // 창이 핀을 가리지 않게, 남은 지도 가운데로 옮긴다
    const c = document.querySelector('#mapui .mcard'); if (p && c && map) { const y = map.latLngToContainerPoint(p).y, want = Math.max(130, (map.getSize().y - c.offsetHeight) / 2 + 40); map.panBy([0, y - want], { animate: false }) }
  }
  const legend = '<div class="lg"><span><i style="border-color:#111318;border-top-style:dotted"></i>걷기</span><span><i style="border-color:#2448d8"></i>지하철</span><span><i style="border-color:#c2690c"></i>버스·택시</span><span><i style="border-color:#6a4bbd"></i>고속버스</span></div>';
  function drawDay(i, only, names, dc) { // dc: 전체 보기에서 쓰는 날짜 색 // only: 유후인만, names: 핀 아래에 시각·이름
    const d = days[i], pts = [], gr = {}, ok = s => !only || s.p[1] > 131; d.steps.filter(ok).forEach(s => { const k = s.p.join(); (gr[k] = gr[k] || []).push(s) });
    const seen = new Set(); d.steps.forEach(s => (s.r || []).forEach(k => { const g = T.legs[k]; if (!g || seen.has(k) || only && g.l.some(p => p[1] < 131.3)) return; seen.add(k); L.polyline(g.l, { color: '#fff', weight: 8, opacity: .85 }).addTo(lay); L.polyline(g.l, { color: dc || COL[g.m], weight: 3.5, dashArray: g.m === 'foot' ? '1 8' : null, lineCap: 'round' }).addTo(lay); if (g.m !== 'hwy') pts.push(...g.l) }));
    const isHotel = x => x.at === 'hotel', H = T.hotel, R = ref();
    // 숙소는 번호 핀 대신 전용 표시 하나로. 그날 숙소 일정이 있으면 누를 때 함께 보여 준다
    if (!only) { const hs = d.steps.filter(isHotel); L.marker([H.lat, H.lon], { icon: icon(ic('home') + '숙소', 'hotel'), title: '숙소 · ' + H.name, zIndexOffset: 800 }).addTo(lay).on('click', () => hs.length ? stepCard(hs) : card(`<h3>${esc(H.name)}</h3><p class="sm mut">${esc(H.note)}</p><p class="sm" lang="ja">${esc(H.addr)}</p>`)); pts.push([H.lat, H.lon]) }
    Object.values(gr).forEach(L0 => { const s = L0[0]; if (isHotel(s)) return; if (!(i === 1 && !only && s.p[1] > 131)) pts.push(s.p); L.marker(s.p, { icon: icon(L0.map(x => only ? x.k - 1 : x.k + 1).join('·') + (names ? `<em>${s.t} ${esc(short(s.n))}</em>` : ''), L0.some(x => R.live && R.next === x) ? 'go next' : L0.some(x => x.s === 'book') ? 'book' : ''), title: s.n, zIndexOffset: 500 }).addTo(lay).on('click', () => stepCard(L0)).getElement()?.querySelector('.pin')?.style.setProperty('background', dc || '') });
    Object.values(S.temp).filter(t => byId[t.after] && byId[t.after].day === i && (!only || t.p[1] > 131)).forEach(t => { pts.push(t.p); L.marker(t.p, { icon: icon('임시', 'tp'), title: t.n }).addTo(lay).on('click', () => place(t.pid, t.after)) });
    if (M.spots || only) { const u = new Map(); d.steps.filter(ok).forEach(s => s.rec.forEach(r => { if (r.tier < 3 && !u.has(r.id)) u.set(r.id, s) })); u.forEach((s, id) => { const p = PID[id]; if (p.p[1] > 131 === !!(s.p[1] > 131)) L.marker(p.p, { icon: icon(CAT[p.c][0], 'sp'), title: p.n }).addTo(lay).on('click', () => place(id, s.id)) }) }
    return pts;
  }
  function stepCard(LL) {
    const s = LL[0], near = s.din ? [] : s.rec.filter(r => !isClosed(r, s) && r.tier < 3).sort((a, b) => a.tier - b.tier).slice(0, 2);
    card(img(stepPic(s), '') + LL.map(s => `<h3>${s.k + 1}. ${s.t} ${esc(s.n)}</h3><p class="sm mut">${esc(s.goal || '')}${s.mv ? ' · ' + esc(s.mv) : ''}</p>${tag(s.s)}${howLine(s)}`).join('<hr style="border:0;border-top:1px solid var(--line);margin:12px 0">') + `<div class="row f"><button class="btn t s" data-a="goto" data-s="${s.id}">여기까지 걷는 길</button><a class="btn g s" href="#/plan/${s.day + 1}/${s.id}">일정 보기</a></div>` + (near.length ? `<p class="nh" style="margin-top:18px">주변 추천</p><ul class="mini">${near.map(r => mini(r, s)).join('')}</ul>` : ''));
    select(s.p);
  }
  const fit = (pts, strip) => { if (pts.length) map.fitBounds(L.latLngBounds(pts), { paddingTopLeft: [50, strip ? 80 : 34], paddingBottomRight: [50, strip ? 150 : 34], maxZoom: 17, animate: false }) };
  /* 새해맞이 후보 지도. 좌표는 대략, 거리는 숙소에서의 직선거리 */
  const kmText = k => k < 1 ? Math.round(k * 100) * 10 + 'm' : k.toFixed(k < 10 ? 1 : 0) + 'km';
  function nyShow(k) {
    if (!mapOn()) return; const t = T.ny.themes[k], H = T.hotel;
    document.querySelectorAll('.nyseg.map button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === k));
    lay.clearLayers(); const pts = [[H.lat, H.lon]];
    L.marker([H.lat, H.lon], { icon: icon(ic('home') + '숙소', 'hotel'), title: '숙소 · ' + H.name, zIndexOffset: 300 }).addTo(lay);
    t.steps.flatMap(s => s.r || []).forEach(key => { const g = T.legs[key]; if (!g) return; L.polyline(g.l, { color: COL[g.m] || '#111318', weight: 6, opacity: .85, dashArray: g.m === 'foot' ? '2 10' : null }).addTo(lay); pts.push(...g.l) });
    t.steps.forEach((s, n) => { pts.push(s.p); L.marker(s.p, { icon: icon(`${n + 1} ${esc(s.n.replace(/ *(새해맞이|카운트다운|\(.*?\)|에서)/g, ''))}`, 'eatrec'), title: s.n, zIndexOffset: 900 + n }).addTo(lay).on('click', () => card(`<h3>${s.t} ${esc(s.n)}</h3><p class="sm">${esc(s.d)}</p>`)) });
    card(`<h3>${k === T.ny.order[0] ? '★ ' : ''}${esc(t.name)} <small>${t.tag}</small></h3>${nyInfo(k)}${k === T.ny.pick ? '<p class="sm mut">지금 일정표에 적용된 테마입니다.</p>' : `<button class="btn" data-a="nyset" data-v="${k}">일정표에 적용</button>`}`);
    const cardH = ($('#mapui .mcard') || {}).offsetHeight || 0; map.fitBounds(L.latLngBounds(pts), { paddingTopLeft: [40, 225], paddingBottomRight: [130, cardH + 40], maxZoom: 16, animate: false });
  }
  /* 뺀 선택지 지도: k = -1이면 전부, 아니면 그 한 곳 */
  const outKm = o => C.dist([T.hotel.lat, T.hotel.lon], o[3][0]) / 1000;
  const outName = n => n.replace(/ *\(.*?\)/g, '');
  function nyOutCard(k) {
    const [n, p, c, P] = T.ny.out[k], H = T.hotel;
    card(`<h3>${k + 1}. ${esc(n)}</h3><p class="sm mut">뺀 선택지 · 숙소에서 직선 ${kmText(outKm(T.ny.out[k]))}</p>${pcBox([p], [c])}<a class="btn g s" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&origin=${H.lat},${H.lon}&destination=${P[0].join()}&travelmode=transit">구글 길찾기</a>`);
  }
  function nyOutShow(k) {
    if (!mapOn()) return; const H = T.hotel, pts = [[H.lat, H.lon]];
    document.querySelectorAll('.nyseg.map button').forEach(b => b.setAttribute('aria-pressed', 'false'));
    lay.clearLayers(); card('');
    L.marker([H.lat, H.lon], { icon: icon(ic('home') + '숙소', 'hotel'), title: '숙소 · ' + H.name, zIndexOffset: 800 }).addTo(lay);
    T.ny.out.forEach((o, i) => o[3].forEach(p => { if (k < 0 || k === i) pts.push(p); L.marker(p, { icon: icon(i + 1, k === i ? 'eatrec' : ''), title: o[0], zIndexOffset: k === i ? 900 : 500 - i }).addTo(lay).on('click', () => nyOutCard(i)) }));
    if (k >= 0) nyOutCard(k);
    const cardH = ($('#mapui .mcard') || {}).offsetHeight || 0; map.fitBounds(L.latLngBounds(pts), { paddingTopLeft: [40, 225], paddingBottomRight: [40, cardH + 150], maxZoom: 14, animate: false });
  }
  function nyView() {
    view.innerHTML = ''; M.pick = false; M.d = 0;
    $('#mapui').innerHTML = `${mapTabs('ny', `<div class="nyseg map">${T.ny.order.map(k => nyPickBtn(k, 'nyth', '')).join('')}</div><div class="days"><button class="chip" data-a="nycmp">장단점 비교</button><button class="chip" data-a="nyp" data-k="-1">뺀 ${T.ny.out.length}곳 지도에</button></div>`)}<ol class="mstrip" aria-label="뺀 선택지">${T.ny.out.map((o, k) => `<li><button data-a="nyp" data-k="${k}"><i>${k + 1}</i><b class="num">${kmText(outKm(o))}</b><span>${esc(outName(o[0]))}</span><small>뺀 곳</small></button></li>`).join('')}</ol>`;
    nyShow(T.ny.pick);
  }
  /* 점심·저녁 후보 지도: 날짜별 식사 일정의 추천·후보를 거리와 함께 */
  const meals = () => days.flatMap((d, i) => d.steps.filter(s => /^(점심|저녁):/.test(s.n)).map(s => ({ d, i, s })));
  const openRank = x => x.o.s === 'closed' ? 2 : x.o.s === 'unk' ? 1 : 0;
  function eatList(s) {
    let prev = days[s.day].steps.filter(x => x.m < s.m).pop(); if (prev && s.rec.every(r => !PID[r.id] || C.dist(prev.p, PID[r.id].p) > 20000)) prev = { p: [33.5911, 130.4190], n: '유후인에서 돌아와 내리는 하카타 버스터미널', t: '16:30 버스 도착 후' }; /* 버스로 돌아온 저녁은 내린 곳 기준 */ const from = prev ? prev.p : [T.hotel.lat, T.hotel.lon];
    const main = new Set(s.groups ? s.groups[0][1] : s.rec.filter(r => r.tier === 1).map(r => r.id));
    return { prev, from, list: s.rec.filter(r => PID[r.id]).map(r => { const p = PID[r.id]; return { p, rec: main.has(r.id), km: C.dist(from, p.p) / 1000, home: C.dist([T.hotel.lat, T.hotel.lon], p.p) / 1000, o: C.open(p, s.day, s.m) } }).sort((a, b) => openRank(a) - openRank(b) || b.rec - a.rec || a.km - b.km) }; /* 영업 확인 → 확인 필요 → 휴무 */
  }
  const eatState = x => x.o.s === 'closed' ? ['bad', '이 시간 휴무'] : x.o.s === 'unk' ? ['unk', '영업 확인 필요'] : ['ok', '영업'];
  const eatCls = x => x.o.s === 'closed' ? 'eatoff' : x.o.s === 'unk' ? 'eatunk' : '';
  function eatCard(s, k) {
    const E = eatList(s), x = E.list[k], p = x.p;
    card(`${img(placePic(p), '')}<h3>${k + 1}. ${esc(p.n)}</h3><p class="sm"><b>${x.rec ? '추천' : '후보'}</b> · ${eatState(x)[1]} · ${esc(x.o.t)}</p><p class="sm">${esc(p.one || '')}</p>${rvHtml(p)}<p class="sm mut">${E.prev ? '이전 일정' : '숙소'}에서 직선 ${kmText(x.km)} · 숙소에서 ${kmText(x.home)}</p>${p.note ? `<p class="sm mut">${esc(p.note)}</p>` : ''}<a class="btn g s" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&origin=${E.from.join()}&destination=${p.p.join()}&travelmode=transit">구글 길찾기</a>`); select(p.p);
  }
  /* ───── 내 주변 지도: 지금 위치에서 가까운 식당·카페·쇼핑 ───── */
  const MY = { cat: 'all', ours: false, at: null, from: 'hotel', seq: 0 };
  const fromName = () => ({ gps: '내 위치', pick: '누른 곳', hotel: '숙소' })[MY.from];
  const MYCAT = [['all', ic('spark') + '전체', /^(food|bar|cafe|sweet|shop|drug|sight|culture|rest)$/, 'おすすめスポット'], ['food', ic('bowl') + '식당', /^(food|bar)$/, 'レストラン'], ['cafe', ic('cup') + '카페', /^(cafe|sweet)$/, 'カフェ'], ['shop', ic('bag') + '쇼핑', /^(shop|drug)$/, 'ショッピングモール'], ['play', ic('camera') + '놀거리', /^(sight|culture|rest)$/, '観光スポット'], ['conv', ic('store') + '편의점·ATM', /^(conv|atm)$/, 'コンビニ'], ['wc', ic('wc') + '화장실·짐', /^(wc|lock)$/, 'トイレ']];
  const myCat = () => MYCAT.find(c => c[0] === MY.cat);
  function myList() {
    const n = C.now();
    return POOL.filter(p => myCat()[2].test(p.c) && (!MY.ours || p.cur)).map(p => ({ p, m: C.dist(MY.at, p.p), o: n.live ? C.open(p, n.day, n.m) : null }))
      .sort((a, b) => (a.o && a.o.s === 'closed' ? 1 : 0) - (b.o && b.o.s === 'closed' ? 1 : 0) || a.m - b.m)
      .filter(function (x) { if (MY.cat !== 'all') return true; const g = /food|bar/.test(x.p.c) ? 'f' : /cafe|sweet/.test(x.p.c) ? 'c' : /shop|drug/.test(x.p.c) ? 's' : 'p'; return (this[g] = (this[g] || 0) + 1) <= (g === 'f' || g === 'c' ? 20 : 6) }, {}).slice(0, MY.cat === 'all' ? 52 : /food|cafe/.test(MY.cat) ? 40 : 20);
  }
  const mText = m => m >= 1000 ? (m / 1000).toFixed(1) + 'km' : Math.round(m) + 'm';
  function myCard(x) {
    const p = x.p, w = C.est(MY.at, p.p), q = p.cur && p.jp ? p.jp : '';
    card(`${img(placePic(p), '')}<h3>${esc(p.n)}</h3>${p.jp && p.jp !== p.n ? `<p class="sm mut" lang="ja">${esc(p.jp)}</p>` : ''}<p class="sm"><b>${p.cur ? '★ 우리 후보' : '지도 등록 장소(평가 확인 안 함)'}</b> · ${CAT[p.c][1]}${p.sub ? ' · ' + esc(p.sub) : ''}</p>${p.cur ? (p.one ? `<p class="sm">${esc(p.one)}</p>` : '') : p.what ? `<p class="sm">${esc(p.what)}</p>` : ''}${x.o ? oTag(x.o) : ''}<p class="sm mut">${fromName()}에서 직선 ${mText(x.m)} · 걸어서 약 ${w.w}분</p><div class="row f"><a class="btn t s" href="${C.gdir(p.p, q)}" ${ext}>구글 길찾기</a><button class="btn g s" data-a="myway" data-id="${esc(p.id)}">여기서 길 보기</button><button class="btn g s" data-a="place" data-id="${esc(p.id)}">상세 정보</button></div>`); select(p.p);
  }
  function myDraw(keep) {
    if (!MY.at) MY.at = [T.hotel.lat, T.hotel.lon];
    const L1 = myList(), P = (a, v, t, on) => `<button class="chip" data-a="${a}" data-v="${v}" aria-pressed="${on}">${t}</button>`;
    const g = `<a class="btn g s" ${ext} href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(myCat()[3])}">구글 지도에서 더 찾기</a>`;
    // 휴대폰에서 지도가 넓게 보이도록 위에는 종류 한 줄만, 나머지 버튼은 오른쪽에
    $('#mapui').innerHTML = `<div class="mtop me"><div class="mrow"><button class="chip back" data-a="md" data-v="${ref().day + 1}" aria-label="일정 지도로 돌아가기">←</button>${MYCAT.map(c => P('mycat', c[0], c[1], MY.cat === c[0])).join('')}</div></div><div class="mtools">${P('myours', '', '★ 후보만', MY.ours)}${P('myloc', '', ic('pin') + '내 위치', MY.from === 'gps')}</div><ol class="mstrip" aria-label="가까운 곳">${L1.map((x, k) => `<li class="${x.p.cur ? 'eatrec' : ''} ${x.o && x.o.s === 'closed' ? 'eatoff' : ''}"><button data-a="myp" data-id="${esc(x.p.id)}"><i>${k + 1}</i><b class="num">${mText(x.m)}</b><span>${x.p.cur ? '★ ' : ''}${esc(x.p.n.replace(/\s*\(.*?\)/g, ''))}</span><small>${x.o && x.o.s === 'closed' ? '지금 닫힘' : esc(x.p.what || CAT[x.p.c][1])}</small></button></li>`).join('')}<li><button data-a="mygm"><b>+</b><span>구글 지도에서 더 찾기</span><small>지도 화면 기준</small></button></li></ol>`;
    if (!mapOn()) return;
    M.me = true; const w = $('#mapwrap'); w.classList.add('s-open'); $('#mapfold .f-s').setAttribute('aria-expanded', 'true');
    if (MY.from === 'gps') setMe(); else L.marker(MY.at, { icon: MY.from === 'pick' ? icon(ic('pin') + '여기', 'go') : icon(ic('home') + '숙소', 'hotel'), title: fromName(), zIndexOffset: 800 }).addTo(lay);
    L1.forEach((x, k) => L.marker(x.p.p, { icon: icon(k + 1, [x.p.cur ? 'eatrec' : '', x.o && x.o.s === 'closed' ? 'eatoff' : ''].join(' ')), title: x.p.n, zIndexOffset: 500 - k }).addTo(lay).on('click', () => myCard(x)));
    if (keep) map.setView(MY.at, Math.max(map.getZoom(), 16), { animate: false }); else fit([MY.at, ...L1.slice(0, 8).map(x => x.p.p)], true);
    if (!L1.length) card(`<h3>목록에 없습니다</h3><p class="sm mut">구글 지도에서 내 주변을 찾아 보세요.</p>${g}`);
    else if (L1[0].m > 1000) card(`<h3>근처에 저장된 곳이 없습니다</h3><p class="sm mut">가장 가까운 곳이 ${mText(L1[0].m)} 떨어져 있습니다. 구글 지도로 찾는 편이 낫습니다.</p>${g}`);
  }
  // 지도를 누른 자리를 기준으로 다시 찾는다
  function myPick(p) { MY.seq++; MY.from = 'pick'; MY.at = p; if (!N.step) nearInit(); N.src = 'map'; N.p = p; N.label = '지도에서 고른 곳'; N.res = null; myDraw(true) }
  function myLocate() {
    const seq = ++MY.seq;
    locate(p => {
      if (location.hash !== '#/map/me' || seq !== MY.seq) return;
      const away = p && C.dist(p, [T.hotel.lat, T.hotel.lon]) > 30000 && C.dist(p, [33.2636, 131.3564]) > 10000;
      MY.from = p && !away ? 'gps' : 'hotel'; MY.at = MY.from === 'gps' ? p : null;
      if (MY.from === 'gps') { if (!N.step) nearInit(); N.src = 'gps'; N.p = p; N.res = null }
      myDraw();
      if (MY.from === 'gps') toast('지도를 누르면 그 자리 주변이 나와요');
      if (away) card('<h3>지금은 후쿠오카 밖이에요</h3><p class="sm mut">숙소 기준으로 보여 드립니다. 지도를 누르면 그 자리 주변을 볼 수 있어요.</p>');
      else if (!p) card('<h3>내 위치를 못 찾았어요</h3><p class="sm mut">지도를 누르면 그 자리 주변을 볼 수 있어요. 내 위치를 쓰려면 휴대폰 설정에서 위치 권한을 켜 주세요.</p>');
    });
  }
  function meView() { view.innerHTML = ''; M.pick = false; M.d = 0; myDraw(); myLocate() }

  /* 지도 상단 탭: cur = 0(전체) | 1~5(일차) | 'ny' | 'eat' */
  function mapTabs(cur, sub = '') {
    const b = (v, t, cls = '', dot = '') => `<button class="mtab ${cls}" data-a="md" data-v="${v}" aria-pressed="${String(cur) === String(v)}">${dot}${t}</button>`;
    const bar = b(0, '전체') + days.map((d, k) => b(k + 1, `${k + 1}일`, 'day', cur === 0 ? `<i class="dot" style="background:${DAYCOL[k]}"></i>` : '')).join('');
    return `<div class="mtop"><nav class="mbar" aria-label="날짜">${bar}</nav><div class="mbar two">${b('me', ic('pin') + '내 주변')}${b('ny', ic('spark') + '새해맞이')}${b('eat', ic('bowl') + '점심·저녁')}</div>${sub}</div>`;
  }
  function mealGrid(list, id) {
    const cell = (d, w) => { const x = list.find(m => m.d === d && m.s.n.startsWith(w)); return x ? `<button class="mcell" data-a="md" data-v="eat/${x.s.id}" aria-pressed="${x.s.id === id}" aria-label="${d.d} ${w}">${w}</button>` : '<span></span>' };
    const ds = days.filter(d => list.some(m => m.d === d));
    return `<div class="mgrid" style="grid-template-columns:repeat(${ds.length},1fr)">${ds.map(d => `<b>${d.d}</b>`).join('')}${['점심', '카페', '저녁'].map(w => ds.map(d => cell(d, w)).join('')).join('')}</div>`;
  }
  /* 카페 지도: 하루의 카페 후보를 한곳에 모음. 거리·영업은 그날 「카페」 일정 기준 */
  const cafeDays = () => days.map(d => {
    const main = d.steps.find(s => /^카페:/.test(s.n)); if (!main) return null;
    const seen = new Set(), rec = [];
    main.rec.forEach(r => { if (PID[r.id] && !seen.has(r.id)) { seen.add(r.id); rec.push(r) } });
    return { d, s: { ...main, id: 'cafe-' + main.id, rec, groups: [['추천', main.groups ? main.groups[0][1] : main.rec.filter(r => r.tier === 1).map(r => r.id)]] } };
  }).filter(Boolean);
  const eatStep = id => byId[id] || cafeDays().find(x => x.s.id === id).s;
  function eatView(id) {
    const M2 = [...meals(), ...cafeDays()], cur = M2.find(x => x.s.id === id) || M2[0], s = cur.s, E = eatList(s);
    view.innerHTML = ''; M.pick = false; M.d = 0; M.eat = s.id;
    $('#mapui').innerHTML = `${mapTabs('eat', mealGrid(M2, s.id))}<ol class="mstrip" aria-label="추천과 후보">${E.list.map((x, k) => `<li class="${x.rec ? 'eatrec' : ''} ${eatCls(x)}"><button data-a="eatp" data-k="${k}"><i>${k + 1}</i><b class="num">${kmText(x.km)}</b><span>${x.rec ? '★ ' : ''}${esc(x.p.n.replace(/\s*\(.*?\)/g, ''))}</span><small>${x.rec ? '추천' : '후보'} · ${eatState(x)[1]}</small></button></li>`).join('')}</ol>`;
    if (!mapOn()) return;
    const H = T.hotel;
    L.marker([H.lat, H.lon], { icon: icon(ic('home') + '숙소', 'hotel'), title: '숙소 · ' + H.name, zIndexOffset: 300 }).addTo(lay);
    if (E.prev && E.prev.at !== 'hotel') L.marker(E.prev.p, { icon: icon('이전 일정', 'sp eatprev'), title: E.prev.n, zIndexOffset: 400 }).addTo(lay).on('click', () => card(`<h3>이전 일정: ${esc(E.prev.n)}</h3><p class="sm mut">${E.prev.t}</p>`));
    E.list.forEach((x, k) => L.marker(x.p.p, { icon: icon(k + 1, [x.rec ? 'eatrec' : '', eatCls(x)].join(' ')), title: x.p.n, zIndexOffset: x.rec ? 900 : 500 - k }).addTo(lay).on('click', () => eatCard(s, k)));
    card(''); fit([E.from, ...E.list.filter(x => x.km < 1.2).map(x => x.p.p)], true);
  }
  function mapView(i, focus) {
    view.innerHTML = ''; M.pick = false; const allD = i < 0; M.d = i;
    $('#mapui').innerHTML = `${mapTabs(allD ? 0 : i + 1, `${planPick()}`)}<div class="mbtn"><button data-a="lg">선 색 안내</button><button data-a="spots" aria-pressed="${M.spots}">추천 장소</button>${i === 1 ? '<button data-a="yfit">유후인만 보기</button>' : ''}<button data-a="mynext">내 위치 → 다음 장소</button></div>`;
    if (!mapOn()) return; let pts = []; (allD ? days.map((_, k) => k) : [i]).forEach(k => pts.push(...drawDay(k, false, !allD, allD ? DAYCOL[k] : '')));
    if (!allD) $('#mapui').insertAdjacentHTML('beforeend', `<ol class="mstrip" aria-label="${i + 1}일차 일정 순서">${days[i].steps.map(x => `<li class="${eat(x) ? eat(x)[0] : ''}"><button data-a="mstep" data-s="${x.id}"><i>${x.k + 1}</i><b class="num">${x.t}</b><span>${esc(x.n.replace(/\s*\(.*?\)/g, ''))}</span>${x.next && x.go ? `<small>다음까지 ${esc(x.by.replace('고속버스 + ', ''))} ${dur(x.go)}</small>` : ''}</button></li>`).join('')}</ol>`);
    const s = byId[focus]; if (s) { map.setView(s.p, 16, { animate: false }); stepCard([s]) } else { const town = days[i] && days[i].steps.map(x => x.p).concat([[T.hotel.lat, T.hotel.lon]]).filter(p => p[1] < 130.432); fit(allD ? pts.filter(p => p[1] < 130.432) : town && town.length ? town : pts, !allD) }
    setTimeout(tidy, 60);
  }
  const setMe = () => { if (!map || !gps) return; if (!me) me = L.marker(gps, { icon: icon('', 'me'), title: '내 위치', zIndexOffset: 900 }); me.setLatLng(gps).addTo(map) };
  async function drawRoute(from, to, name, fromName, q, extra) { // 지도 위에 실제 걷는 길
    card(`<h3>${esc(name)}</h3><p class="sm mut">길을 찾는 중입니다.</p>`); const r = await C.route(from, to); if ($('#mapwrap').hidden || !map) return; if (lay.rt) lay.removeLayer(lay.rt); lay.rt = L.layerGroup([L.polyline(r.l, { color: '#fff', weight: 10 }), L.polyline(r.l, { color: '#c7352b', weight: 5, dashArray: r.est ? '2 10' : null }), L.marker(to, { icon: icon('도착', 'go'), zIndexOffset: 800 })]).addTo(lay); fit(r.l);
    const far = r.m > 2500; card(`<h3>${esc(name)}</h3><p>${esc(fromName)}에서 걸어서 <b>${dur(r.w)}</b>, ${r.m >= 1000 ? (r.m / 1000).toFixed(1) + 'km' : r.m + 'm'}</p>${r.est ? '<p class="sm mut">길찾기 서버에 연결되지 않아 직선거리로 어림한 값입니다.</p>' : ''}${far ? '<p class="sm mut">걷기에는 멉니다. 대중교통 길찾기를 쓰세요.</p>' : ''}<div class="row f"><a class="btn s" href="${C.gdir(to, q, far ? 'transit' : 'walking')}" ${ext}>${far ? '대중교통 길찾기' : '구글 길찾기'}</a>${extra || ''}</div>`);
  }
  function picked(p) { M.pick = false; N.src = 'map'; N.p = p; N.label = '지도에서 고른 곳'; N.res = null; shown = 8; location.hash = '#/near/keep' }

  /* ───── 유후인 ───── */
  function yufuin() {
    const L0 = days[1].steps.filter(s => s.p[1] > 131 && s.s !== 'book'), n = C.now(), live = n.date === days[1].iso, m = 16 * 60 + 10 - n.m, all = [...new Map(L0.flatMap(s => s.rec.filter(r => r.tier < 3).map(r => [r.id, s]))).entries()], G = { sweet: '먹거리와 디저트', cafe: '쉬기 좋은 카페', culture: '문화·체험', sight: '사진 명소' };
    view.innerHTML = `<h1>유후인 하루</h1><p class="mut" style="margin-top:6px">역에서 호수까지 올라갔다가, 같은 길로 천천히 내려와 버스를 탑니다. 편도 걷기 약 20분.</p>${legend}
    <div class="ret"><span class="sm">하카타로 돌아가는 버스</span><b>16:10까지 역 앞 버스센터</b><p>16:30 출발. 15:10에는 역 쪽으로 걷기 시작하세요. 이 버스를 놓치면 19:00 저녁도 늦습니다.</p>${live && m > 0 ? `<p style="margin-top:8px"><b style="font-size:20px">타는 곳 도착까지 ${dur(m)}</b></p>` : ''}</div><div class="row f"><a class="btn" href="${C.gdir([33.262612, 131.355126], '由布院駅前バスセンター')}" ${ext}>버스센터 길찾기</a><button class="btn g" data-a="near" data-s="1-5">주변 대안 찾기</button></div>
    <h2>걷는 순서</h2><ol class="tl">${L0.map((s, i) => `<li class="st ${s.s}"><span class="tm num">${s.t}</span><div class="bd"><b style="font-size:17px">${i + 1}. ${esc(s.n)}</b><p class="sm mut">${dur(s.stay)} 머물기</p>${hrLine(s)}<p style="font-size:15px;margin-top:4px">${esc(s.d)}</p>${s.st ? `<p class="sm mut" style="margin-top:4px">${esc(s.st)}</p>` : ''}</div></li>${i < L0.length - 1 && s.go ? `<li class="mv"><span></span><span>${s.by} ${dur(s.go)}${howLine(s)}</span></li>` : ''}`).join('')}</ol>
    <h2>들를 만한 곳</h2><p class="sm mut">1/1에 여는 것이 공식 확인된 곳은 스누피 차야, 쿠쿠치, COMICO 미술관입니다. 나머지는 열려 있으면 들르세요.</p>${Object.keys(G).map(c => { const X = all.filter(([id]) => PID[id].c === c); return X.length ? `<h3 style="margin-top:20px">${G[c]}</h3>${X.map(([id, s]) => recCard(s.rec.find(r => r.id === id), s)).join('')}` : '' }).join('')}
    <h2>기념품</h2><p>꿀 가게 하나노미치와 간장 가게 쇼유야 본점이 상점회 안내에 연중무휴로 적혀 있습니다. 올해 1/1 영업은 확정이 아닙니다.</p>`;
    $('#mapui').innerHTML = ''; if (mapOn('half')) fit(drawDay(1, true));
  }

  /* ───── 정보 ───── */
  const PH = [['택시', [['ここまでお願いします。', '코코마데 오네가이시마스', '여기까지 부탁합니다 (주소를 보여 주며)'], ['福岡空港の国際線ターミナルまでお願いします。', '후쿠오카쿠코노 코쿠사이센 타미나루마데 오네가이시마스', '후쿠오카 공항 국제선 터미널까지 가 주세요'], ['カードで払えますか？', '카-도데 하라에마스카?', '카드로 낼 수 있나요?']]], ['식당', [['二人です。', '후타리데스', '두 명이에요'], ['どのくらい待ちますか？', '도노쿠라이 마치마스카?', '얼마나 기다려요?'], ['おすすめは何ですか？', '오스스메와 난데스카?', '추천 메뉴가 뭐예요?'], ['生ビールを二つください。', '나마비-루오 후타츠 쿠다사이', '생맥주 두 잔 주세요'], ['お会計お願いします。', '오카이케- 오네가이시마스', '계산해 주세요']]], ['쇼핑', [['免税はできますか？', '멘제-와 데키마스카?', '면세 되나요?'], ['これはどこにありますか？', '코레와 도코니 아리마스카?', '이건 어디 있나요? (사진을 보여 주며)'], ['袋をください。', '후쿠로오 쿠다사이', '봉투 주세요']]], ['길 찾기', [['駅はどこですか？', '에키와 도코데스카?', '역이 어디예요?'], ['トイレはどこですか？', '토이레와 도코데스카?', '화장실이 어디예요?'], ['このバスは福岡タワーに行きますか？', '코노 바스와 후쿠오카 타와-니 이키마스카?', '이 버스 후쿠오카 타워에 가나요?']]], ['예약 확인', [['予約しています。', '요야쿠시테이마스', '예약했어요'], ['今日は営業していますか？', '쿄-와 에-교-시테이마스카?', '오늘 영업하나요?'], ['少し遅れます。', '스코시 오쿠레마스', '조금 늦어요']]], ['급할 때', [['助けてください。', '타스케테 쿠다사이', '도와주세요'], ['救急車を呼んでください。', '큐-큐-샤오 욘데 쿠다사이', '구급차를 불러 주세요'], ['韓国語ができる人はいますか？', '칸코쿠고가 데키루 히토와 이마스카?', '한국어 하는 분 있나요?']]]];
  const SEC = { book: '예약', move: '교통', need: '필수', talk: '회화' };
  function info(k) {
    k = SEC[k] ? k : 'book'; let h = `<div class="sticky"><h1>여행 정보</h1><div class="days">${Object.entries(SEC).map(([a, t]) => `<a href="#/info/${a}" ${a === k ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</div></div>`;
    const D = (t, b, o) => `<details ${o ? 'open' : ''}><summary>${t}</summary><div style="font-size:15px">${b}</div></details>`;
    if (k === 'book') h += `<h2>예약 완료</h2>${T.vouchers.map(v => `<div class="tk"><div class="fr"><b>${esc(v.kind)}</b><span>${esc(v.date)}</span></div><div class="big num"><span>${v.dep}</span><span>${v.arr}</span></div><div class="fr"><span>${esc(v.from)}</span><span style="text-align:right">${esc(v.to)}</span></div><p>${esc(v.fare)}<br>${esc(v.rule)}<br>${esc(v.ticket)}</p><a class="btn s" href="${esc(v.link)}" ${ext}>예약 확인하기</a></div>`).join('')}<ul class="list" style="margin-top:12px"><li><div class="li"><span class="gr"><b>가는 비행기</b><br>${T.fin.airline} ${T.fin.no} · 12/31 ${T.fin.dep} ${T.fin.from} → ${T.fin.time} 후쿠오카</span></div></li><li><div class="li"><span class="gr"><b>오는 비행기</b><br>${T.fout.airline} ${T.fout.no} · 1/4 ${T.fout.time} 후쿠오카 → ${T.fout.arr} ${T.fout.to}<br><span class="sm mut">${T.fout.bag}</span></span></div></li><li><div class="li"><span class="gr"><b>${esc(T.hotel.name)}</b><br>${esc(T.hotel.note)}<br><span class="sm mut" lang="ja">${esc(T.hotel.addr)}</span></span><a class="sm" href="${C.gmap(T.hotel.q)}" ${ext}>지도</a></div></li></ul><p class="sm mut" style="margin-top:12px">예약 번호와 좌석은 이 페이지에 적지 않았습니다. 링크를 아는 누구나 볼 수 있기 때문입니다. 아래 메모는 이 휴대폰에만 저장되고 상대에게 보이지 않습니다.</p><label class="fld">내 메모(예약 번호 등)<textarea id="memo" rows="3" data-a="memo">${esc(S.memo)}</textarea></label>
      <h2>아직 해야 할 예약과 전화</h2>${T.todo.map(t => D(esc(t[0]), `${esc(t[1])}<p style="margin-top:8px" lang="ja"><b>${esc(t[5])}</b></p><div class="row">${t[2] ? `<a class="btn s" href="${esc(t[2])}" ${ext}>${esc(t[3])}</a>` : ''}<a class="btn g s" href="tel:${t[4]}">${t[4]}</a></div>`)).join('')}`;
    if (k === 'move') h += D('공항에서 시내로', '국제선 6·7번 승강장에서 하카타역 직행버스를 탑니다. 카드나 IC 380엔, 현금은 쓸 수 없습니다. 약 15~20분, 치쿠시구치에서 내립니다. 줄이 길면 택시로 2명 약 2,000엔(예상).', 1) + D('지하철', '하카타 → 나카스카와바타 210엔, 하카타 → 텐진미나미(나나쿠마선) 210엔, 하카타 → 오호리공원 260엔. 터치 결제 카드로 찍으면 하루 640엔에서 멈춥니다. 하루 종일 같은 카드 한 장만 쓰세요. 휴대폰과 실물 카드는 따로 계산됩니다.') + D('시내버스', '후쿠오카 타워는 텐진 버스센터 앞 1A에서 W1이나 302번, 돌아올 때는 306이나 312번으로 하카타역까지 갑니다. 시간은 예상값이라 구글 지도에서 한 번 더 확인하세요. 연말연시는 시간표가 다를 수 있습니다.') + D('유후인', '1/1 09:18 하카타 버스터미널 출발, 08:55까지 도착. 돌아올 때 16:30 유후인역 앞 버스센터, 16:10까지 도착. 길에 눈이 오면 버스가 쉴 수 있으니 아침에 운행을 확인하세요.') + D('돌아가는 날', '1/4 06:30 택시로 국제선 터미널. 약 10분, 2명 약 2,000엔(예상). 전날 밤 프런트에 택시를 부탁하세요.') + D('교통카드와 결제', '공항버스와 지하철은 터치 결제가 되는 신용카드로 탈 수 있습니다. 유후인의 작은 가게와 야타이는 현금만 받는 곳이 많으니 1인 1만 엔쯤 준비하세요(권장 금액).');
    if (k === 'need') h += D('결제·환전', '<b>현금이 필요한 곳</b>(검색으로 확인한 것이라 현장에서 다를 수 있음): 유후인역 족욕 200엔, 쿠시다 신사, 시나리 우동(PayPay 또는 현금), 이나바 우동, 야타이, 유노츠보 노점, 후쿠오카 타워행 니시테츠 시내버스.<br><br><b>현금이 안 되는 곳</b>: 아임도넛 하카타역앞점, 하카타역 마루치에큐브 짐 보관함.<br><br><b>ATM</b>: 세븐일레븐의 세븐뱅크 ATM에서 해외 카드로 뽑습니다. 원화 환산을 물으면 <b>엔(JPY)</b>을 고르세요. ATM 기계 수수료가 붙을 수 있습니다.') + D('급할 때 전화', `<ul class="list">${[['경찰', '110'], ['구급차·화재', '119'], ['여행자 도움 전화(한국어 가능, 24시간)', '050-3816-2787'], ['주후쿠오카 총영사관', '092-771-0461'], ['총영사관 긴급(업무 시간 외 사건·사고)', '080-8588-2806'], ['총영사관 긴급(업무 시간 외 여권 분실)', '080-2956-6736'], ['영사안전콜센터(24시간)', '+82-2-3210-0404']].map(x => `<li><a href="tel:${x[1]}"><span class="gr">${x[0]}</span><b class="num">${x[1]}</b></a></li>`).join('')}</ul>`, 1) + D('화장실·편의점·ATM', '지금 있는 곳에서 가까운 순서로 찾아 드립니다. 세븐일레븐 ATM은 해외 카드로 현금을 찾을 수 있습니다.<div class="row"><button class="btn s" data-a="etc">가까운 곳 찾기</button></div>') + D('면세(2026년 11월부터 바뀜)', `이제 가게에서 세금을 빼 주지 않습니다. <b>세금 포함 가격으로 내고, 출국할 때 공항에서 확인받은 뒤 돌려받습니다.</b><br><br>1. 살 때 여권을 보여 주고 환급 방법을 등록합니다. 한 가게에서 세금 빼고 5,000엔 이상.<br>2. 1/4 공항에서 <b>짐을 부치기 전에</b> 단말기에 여권을 대고 확인받습니다.<br>3. 확인을 받지 않으면 돌려받지 못합니다.<br><br>후쿠오카 공항의 단말기 위치는 확인하지 못했습니다. 수속 전에 안내소에 물어보세요.<div class="row"><a class="btn g s" href="${T.taxLink}" ${ext}>관광청 안내(일본어)</a></div>`) + D('짐 보관', '유후인에는 큰 짐을 가져가지 않습니다. 유후인역 앞 짐 보관은 1/1에 쉽니다. 1/3에 산 선물은 하카타역에서 숙소까지 걸어서 11분이니 저녁 전에 두고 가세요.') + D('인터넷이 안 될 때', '이 앱은 한 번 열어 두면 일정, 예약, 회화, 주변 장소 목록이 인터넷 없이도 열립니다. 배경 지도, 날씨, 걷는 길 계산, 두 사람 동기화는 인터넷이 필요합니다. 인터넷이 없으면 지도에 핀과 길 선만 보이고, 걷는 시간은 직선거리로 어림합니다.');
    if (k === 'talk') h += '<p class="mut sm">문장을 누르면 상대에게 보여 줄 수 있게 크게 나옵니다.</p>' + PH.map(([t, a]) => `<h2>${t}</h2><ul class="ph">${a.map(x => `<li><button data-a="say" data-v="${esc(x[0])}" data-t="${esc(x[2])}"><span class="ja" lang="ja">${x[0]}</span><br><span class="kr">${x[1]}</span><br><span class="me">${x[2]}</span></button></li>`).join('')}</ul>`).join('') + `<h2>주소 보여 주기</h2><ul class="ph"><li><button data-a="say" data-v="${esc(T.hotel.addr)} ホテル サードプレイス博多" data-t="숙소"><span class="ja" lang="ja">${esc(T.hotel.addr)}</span><br><span class="me">숙소 주소</span></button></li></ul>`;
    view.innerHTML = h + credits();
  }
  const review = () => { view.innerHTML = `<h1>명소 점검표</h1><p class="mut" style="margin-top:6px">후쿠오카에서 꼭 봐야 할 곳이 빠졌는지 따로 조사해 비교한 결과입니다.</p>${T.review.map(([t, a]) => `<h2>${t}</h2>${[1, 2, 3].map(k => { const X = a.filter(x => x[1] === k); return X.length ? `<p class="tier t${k}">${{ 1: '필수 추천', 2: '일정에 여유가 있으면', 3: '제외 추천' }[k]}</p><ul class="list">${X.map(x => `<li><div class="li"><span class="gr"><b>${esc(x[0])}</b><br><span class="sm mut">${esc(x[2])}</span></span></div></li>`).join('')}</ul>` : '' }).join('')}`).join('')}` };
  function share() {
    const on = !!SYNC.room; view.innerHTML = `<h1>둘이 같이 쓰기</h1><p class="mut" style="margin-top:6px">방문 완료, 즐겨찾기, 임시 일정이 두 휴대폰에 똑같이 보입니다. 확정 일정은 바뀌지 않습니다.</p><div class="warn ${SYNC.state === 'on' ? 'good' : ''}">${esc(SYNC.label())}</div>
    ${!SYNC.enabled ? '<p style="margin-top:14px">동기화 서버가 설정되지 않아 각 휴대폰에만 저장됩니다.</p>' : on ? `<div class="row f"><button class="btn" data-a="slink">상대에게 링크 보내기</button><button class="btn g" data-a="copy" data-v="${esc(SYNC.link())}">링크 복사</button></div><p class="sm mut" style="margin-top:14px">공유 코드</p><p class="num" style="font-size:20px;font-weight:700">${esc(SYNC.room)}</p><p class="sm mut">이 코드를 아는 사람은 누구나 같은 내용을 보고 고칠 수 있으니 둘만 쓰세요.</p><div class="row"><button class="btn g s" data-a="sleave">이 휴대폰에서 연결 끊기</button></div>` : `<div class="row f"><button class="btn" data-a="screate">같이 쓰기 시작</button></div><p class="sm mut" style="margin-top:10px">한 사람만 시작하고, 나온 링크를 카톡으로 보내면 됩니다. 회원가입은 없습니다.</p><label class="fld">받은 공유 코드 넣기<input id="code" autocomplete="off" autocapitalize="none" placeholder="xxxx-xxxx-xxxx-xxxx"></label><div class="row"><button class="btn g" data-a="sjoin">연결하기</button></div>`}
    <h2>일정만 보여 주기</h2><p>일정 링크만 보냅니다. 받은 사람의 체크는 공유되지 않습니다.</p><div class="row"><button class="btn g" data-a="plink">일정 링크 보내기</button></div>
    <h2>홈 화면에 추가</h2><p><b>아이폰</b> 사파리에서 열고 공유 버튼 → 홈 화면에 추가.<br><b>안드로이드</b> 크롬에서 열고 점 세 개 메뉴 → 홈 화면에 추가.</p><p class="sm mut" style="margin-top:8px">아이폰은 홈 화면 앱과 사파리의 저장 공간이 따로입니다. 홈 화면에서 처음 연 뒤 위의 공유 코드를 한 번 더 넣어 주세요.</p>`;
  }
  async function send(url, text) { if (navigator.share) { try { await navigator.share({ title: 'FUKUOKA TRIP', text, url }); return } catch (e) { if (e.name === 'AbortError') return } } copy(url) }
  async function copy(v) { try { await navigator.clipboard.writeText(v); toast('복사했습니다') } catch (e) { openSheet(`<h2>길게 눌러 복사하세요</h2><input class="in" readonly value="${esc(v)}">`) } }

  /* ───── 화면 전환 ───── */
  const I = { home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', plan: '<path d="M5 5h14v15H5zM5 9.5h14M9 3v4M15 3v4"/>', map: '<path d="M9 5L4 7v13l5-2 6 2 5-2V5l-5 2zM9 5v13M15 7v13"/>', near: '<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L20 20"/>', info: '<path d="M4 7h16v4a2 2 0 000 4v3H4v-3a2 2 0 000-4zM14 7v11"/>' };
  let prev = ['', 0];
  function tabs(on, day) {
    const bar = $('#tabs'), L = [['home', '홈', '#/'], ['plan', '일정', `#/plan/${day}`], ['map', '지도', `#/map/${day}`], ['near', '주변 추천', '#/near'], ['info', '여행 정보', '#/info/book']];
    if (!bar.firstChild) bar.innerHTML = L.map(([k, t]) => `<a data-t="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>${t}</a>`).join('') + '<i aria-hidden="true"></i>';
    L.forEach(([k, , h], i) => { const a = bar.children[i]; a.href = h; if (k === on) { a.setAttribute('aria-current', 'page'); bar.lastChild.style.transform = `translateX(${i * 100}%)` } else a.removeAttribute('aria-current') });
  }
  // 화면이 바뀔 때만 짧게 움직인다. 날짜를 넘길 때는 넘기는 방향으로
  function enter(p, day) {
    const cls = p === 'plan' && prev[0] === 'plan' && day !== prev[1] ? (day > prev[1] ? 'from-r' : 'from-l') : p !== prev[0] ? 'enter' : '';
    prev = [p, day]; view.classList.remove('enter', 'from-r', 'from-l'); if (cls) { void view.offsetWidth; view.classList.add(cls) }
  }
  function render(keep) {
    if (/^#join=/.test(location.hash)) { const c = location.hash.slice(6), go = !SYNC.room || SYNC.room === c || confirm('이미 다른 공유 코드에 연결되어 있습니다. 새 코드로 바꿀까요?'); if (go && SYNC.room !== c) toast(SYNC.join(c) ? '둘이 같이 쓰는 일정에 연결합니다' : '공유 코드가 올바르지 않습니다'); history.replaceState(null, '', location.pathname + location.search + '#/share') }
    const [, p, a, b] = (location.hash || '#/').split('/'), r = ref(), y = scrollY; $('#mapwrap').hidden = !(p === 'map' || p === 'yufuin'); if (sheet.open && !keep) sheet.close();
    const kk = /KAKAOTALK/i.test(navigator.userAgent); $('#bar').innerHTML = (C.sim ? `<p>미리보기 시각입니다: ${C.now().date} ${hm(C.now().m)}</p>` : '') + (kk ? `<p>카톡 안에서는 위치와 저장이 막힐 수 있어요. <a href="kakaotalk://web/openExternal?url=${encodeURIComponent(location.origin + location.pathname + (SYNC.room ? '#join=' + SYNC.room : ''))}">브라우저로 열기</a></p>` : '') + (navigator.onLine === false ? '<p>인터넷이 끊겨 저장된 내용을 보여 드립니다.</p>' : ''); document.documentElement.style.setProperty('--barh', $('#bar').offsetHeight + 'px');
    const day = Math.max(0, Math.min(4, (parseInt(a) || r.day + 1) - 1));
    if (p === 'plan') plan(day, keep ? '' : b); else if (p === 'all') all(); else if (p === 'map') a === 'eat' ? eatView(b) : a === 'ny' ? nyView() : a === 'me' ? meView() : mapView(a === '0' ? -1 : day, b); else if (p === 'near') { if (byId[a]) nearInit(a); else if (!N.p) nearInit(); near(); if (!N.res) search() } else if (p === 'yufuin') yufuin(); else if (p === 'info') info(a); else if (p === 'review') review(); else if (p === 'money') money(); else if (p === 'share') share(); else home();
    const T0 = { '': 'home', plan: 'plan', all: 'plan', map: 'map', yufuin: 'map', near: 'near', info: 'info', share: 'info', review: 'info' }[p || ''];
    tabs(T0, r.day + 1); view.classList.toggle('home', T0 === 'home' && !['all'].includes(p)); if (!keep) enter(p || '', day);
    if (keep) scrollTo(0, y); else if (!(p === 'plan' && b)) scrollTo(0, 0); lastHash = location.hash;
  }
  const again = () => { const p = (location.hash || '#/').split('/')[1]; if (p !== 'map' && p !== 'yufuin' && p !== 'near') render(true) };
  const act = {
    tog: e => { const k = e.dataset.k; ui.has(k) ? ui.delete(k) : ui.add(k); justOpen = k; render(true); justOpen = '' }, close: shut, cardx: () => card(''), fold: e => e.setAttribute('aria-expanded', $('#mapwrap').classList.toggle(e.dataset.v)), nyth: e => nyShow(e.dataset.v), nycmp: () => openSheet(`<h2>새해맞이 비교</h2>${T.ny.order.map(k => `<h3>${k === T.ny.order[0] ? '★ ' : ''}${esc(T.ny.themes[k].name)} <small>${T.ny.themes[k].tag}</small></h3>${nyInfo(k)}`).join('')}${nyOut()}`), nyset: e => { try { localStorage.setItem('fk2:ny', e.dataset.v) } catch (x) { } location.hash = '#/plan/1/0-9'; location.reload() }, eatp: e => { const s = eatStep(M.eat), k = +e.dataset.k; if (map) map.setView(eatList(s).list[k].p.p, 16, { animate: false }); eatCard(s, k) }, nyp: e => nyOutShow(+e.dataset.k),
    done: e => { const i = e.dataset.s; justDone = S.done[i] ? '' : i; if (justDone && navigator.vibrate) navigator.vibrate(12); C.put('done', i, S.done[i] ? null : 1); justDone = '' }, fav: e => { const i = e.dataset.id; C.put('fav', i, S.fav[i] ? null : 1); e.textContent = S.fav[i] ? '★ 즐겨찾기' : '☆ 즐겨찾기'; toast(S.fav[i] ? '즐겨찾기에 넣었습니다' : '즐겨찾기에서 뺐습니다') },
    place: e => place(e.dataset.id, e.dataset.s), add: e => add(e.dataset.id, e.dataset.s), judge: e => judge(e.dataset.id, e.dataset.s),
    addok: e => { if (!pend) return; C.put('temp', 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), pend); const s = byId[pend.after]; sheet.close(); toast('임시 일정으로 넣었습니다'); location.hash = `#/plan/${s.day + 1}/${s.id}` },
    sadd: () => { const y = Math.round(+$('#sv').value); if (!(y > 0)) return toast('금액을 엔으로 적어 주세요'); const x = { d: +$('#sd').value, c: $('#sc').value, y, m: $('#sm').value.trim() }; $('#sv').value = ''; $('#sm').value = ''; C.put('spend', 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), x); toast(`${yen(y)} 적었습니다`) },
    sdel: e => { if (confirm('이 지출을 지울까요?')) C.put('spend', e.dataset.id, null) },
    mstep: e => { const s = byId[e.dataset.s]; map.setView(s.p, 16, { animate: false }); stepCard([s]) },
    tdel: e => { C.put('temp', e.dataset.id, null); toast('임시 일정을 뺐습니다') },
    copy: e => copy(e.dataset.v), say: e => openSheet(`<p class="show" lang="ja">${esc(e.dataset.v)}</p><p class="mut">${esc(e.dataset.t)}</p>`),
    near: e => { location.hash = '#/near/' + e.dataset.s }, etc: () => { N.cat = 'etc'; if (!N.p) nearInit(); N.res = null; location.hash = '#/near/keep' },
    gps: () => locate(p => { if (!p) return; N.src = 'gps'; N.p = p; N.res = null; shown = 8; search() }), plan: e => { try { localStorage.setItem('fk2:plan2', e.dataset.v) } catch (x) { } location.reload() }, must: e => { N.must = N.must === e.dataset.v ? '' : e.dataset.v; near() }, cat: e => { N.wait = 0; N.must = ''; N.cat = e.dataset.v; shown = 8; search() }, av: e => { N.avail = +e.dataset.v; search() }, moren: () => { shown += 8; near() }, opt: () => { N.opt = !N.opt; const d = $('#nopt'); if (d) d.open = N.opt }, waitq: () => openSheet('<h2>지금 웨이팅이 몇 분인가요?</h2><div class="row f">' + [20, 30, 40, 60].map(m => '<button class="btn g" data-a="waitgo" data-v="' + m + '">' + m + '분</button>').join('') + '</div><p class="sm mut" style="margin-top:12px">지금 위치를 확인해 걸어서 갈 만한 다른 식당을 찾습니다. 위치를 못 잡으면 일정 장소 기준으로 찾습니다.</p>'), waitgo: e => { N.wait = +e.dataset.v; N.cat = 'food'; N.must = ''; shown = 8; sheet.close(); locate(p => { if (p) { N.src = 'gps'; N.p = p } N.res = null; search() }) },
    pick: () => { location.hash = '#/map/' + (N.step.day + 1); setTimeout(() => { M.pick = true; if (map) map.setView(N.p, 16, { animate: false }); card('<h3>찾을 위치를 지도에서 누르세요</h3><p class="sm mut">누른 곳에서 걸어서 1km 안을 찾습니다.</p>') }, 60) },
    mycat: e => { MY.cat = e.dataset.v; myDraw(MY.from === 'pick') }, myours: () => { MY.ours = !MY.ours; myDraw(MY.from === 'pick') }, myloc: () => myLocate(), mygm: () => open('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(myCat()[3]), '_blank', 'noopener'), myp: e => { const x = myList().find(x => x.p.id === e.dataset.id); if (!x) return; if (map) map.setView(x.p.p, 17, { animate: false }); myCard(x) }, myway: e => { const p = PID[e.dataset.id]; drawRoute(MY.at, p.p, p.n, fromName(), p.cur ? p.jp : '') },
    smap: e => { const s = byId[e.dataset.s]; location.hash = `#/map/${s.day + 1}/${s.id}` }, md: e => { location.hash = '#/map/' + e.dataset.v }, spots: () => { M.spots = !M.spots; mapView(M.d); if (M.spots) toast('추천 장소를 그림으로 표시했습니다') }, lg: () => M.d < 0 ? card(`<h3>날짜별 색</h3>${days.map((d, k) => `<p class="sm" style="display:flex;align-items:center;gap:8px"><i class="dot" style="background:${DAYCOL[k]};width:12px;height:12px;border-radius:50%"></i>${k + 1}일차 · ${d.d} (${d.w})</p>`).join('')}<p class="sm mut">전체 보기에서는 핀과 선이 날짜 색입니다. 점선은 걷는 길입니다.</p>`) : card('<h3>선 색 안내</h3>' + legend + '<p class="sm mut" style="margin-top:8px">걷는 길과 버스·택시는 도로를, 지하철은 노선을 따라 그렸습니다. 버스는 실제 정류장 순서와 다를 수 있습니다.</p>'), yfit: () => { const p = []; days[1].steps.forEach(s => s.p[1] > 131 && p.push(s.p)); fit(p) },
    goto: e => { const s = byId[e.dataset.s]; locate((p, acc) => { if (!p) return; setMe(); drawRoute(p, s.p, s.n, '내 위치', s.q) }) },
    mynext: () => { const r = ref(), s = r.live ? r.next || r.cur : days[Math.max(0, M.d)].steps[0]; if (s) act.goto({ dataset: { s: s.id } }) },
    pmap: async e => { const p = PID[e.dataset.id], s = byId[e.dataset.s]; if (!p) return; const c = await ctx(p, e.dataset.s), d = s ? s.day : c.day; sheet.close(); location.hash = `#/map/${d + 1}`; setTimeout(() => { if (!map) return; if (N.src === 'gps' && !s) setMe(); drawRoute(c.from, p.p, p.n, c.name, p.jp, `<button class="btn t s" data-a="add" data-id="${esc(p.id)}" data-s="${s ? s.id : ''}">일정에 추가</button>`) }, 80) },
    slink: () => send(SYNC.link(), '후쿠오카 일정, 이 링크로 열면 같이 쓸 수 있어'), plink: () => send(location.origin + location.pathname, '후쿠오카 여행 일정'), screate: () => { SYNC.create(); share() }, sjoin: () => { if (!SYNC.join($('#code').value)) toast('공유 코드가 올바르지 않습니다'); share() }, sleave: () => { if (confirm('이 휴대폰의 연결을 끊을까요? 저장된 내용은 남습니다.')) { SYNC.leave(); share() } }
  };
  /* 아래 창: 손잡이를 위로 끌면 펼치고, 아래로 끌면 접거나 닫는다 */
  let pull = null;
  document.addEventListener('pointerdown', e => { const g = e.target.closest('.grab'); if (!g) return; const el = g.parentElement; pull = { el, y: e.clientY, dy: 0 }; el.style.transition = 'none'; if (g.setPointerCapture) g.setPointerCapture(e.pointerId) });
  document.addEventListener('pointermove', e => { if (!pull) return; pull.dy = e.clientY - pull.y; pull.el.style.transform = `translateY(${Math.max(0, pull.dy)}px)` });
  const drop = () => {
    if (!pull) return; const { el, dy } = pull; pull = null; el.style.transition = ''; el.style.transform = '';
    if (el === sheet) { if (dy > 90) shut(); return }
    el.classList.remove('enter'); if (dy < -30) el.classList.add('full'); else if (dy > 70) el.classList.contains('full') ? el.classList.remove('full') : card(''); else if (Math.abs(dy) < 5) el.classList.toggle('full');
  };
  document.addEventListener('pointerup', drop); document.addEventListener('pointercancel', drop);
  /* 일정: 좌우로 밀면 다음 날, 이전 날 */
  let swipe = null;
  view.addEventListener('touchstart', e => { const t = e.touches[0]; swipe = e.touches.length === 1 && /^#\/plan\//.test(location.hash) && !e.target.closest('.days,input,select,textarea') ? [t.clientX, t.clientY, Date.now()] : null }, { passive: true });
  view.addEventListener('touchend', e => {
    if (!swipe) return; const t = e.changedTouches[0], dx = t.clientX - swipe[0], dy = t.clientY - swipe[1], quick = Date.now() - swipe[2] < 600; swipe = null;
    if (!quick || Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * .5) return;
    const now = (+location.hash.split('/')[2] || ref().day + 1), to = now + (dx < 0 ? 1 : -1); if (to >= 1 && to <= days.length) location.hash = '#/plan/' + to;
  }, { passive: true });
  addEventListener('scroll', () => { document.body.classList.toggle('scrolled', scrollY > 4); parallax() }, { passive: true });
  // 지도에서 누른 핀을 크게
  $('#map').addEventListener('click', e => { const el = e.target.closest('.pin'); if (!el) return; document.querySelectorAll('#map .pin.sel').forEach(x => x.classList.remove('sel')); el.classList.add('sel') }, true);
  /* 지도 아래 카드 줄: 마우스로 끌거나 휠을 돌려 넘긴다. 터치는 원래 스크롤 그대로 */
  let drag = null, dragged = false;
  document.addEventListener('pointerdown', e => { dragged = false; const el = e.pointerType === 'mouse' && e.button === 0 && e.target.closest('.mstrip'); if (el) drag = { el, x: e.clientX, left: el.scrollLeft } });
  document.addEventListener('pointermove', e => { if (!drag) return; if (!e.buttons) { drag.el.classList.remove('drag'); drag = null; return } const dx = e.clientX - drag.x; if (Math.abs(dx) > 5) { dragged = true; drag.el.classList.add('drag') } if (dragged) drag.el.scrollLeft = drag.left - dx });
  const dragEnd = () => { if (drag) drag.el.classList.remove('drag'); drag = null };
  document.addEventListener('pointerup', dragEnd); document.addEventListener('pointercancel', dragEnd);
  document.addEventListener('click', e => { if (dragged && e.target.closest('.mstrip')) { e.stopPropagation(); e.preventDefault() } dragged = false }, true);
  document.addEventListener('wheel', e => { const el = e.target.closest('.mstrip'); if (el && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { el.scrollLeft += e.deltaY; e.preventDefault(); e.stopPropagation() } }, { passive: false, capture: true });
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b === null) { if (e.target === sheet) shut(); return } if (/SELECT|INPUT|TEXTAREA/.test(b.tagName)) return; if (b.tagName === 'SUMMARY') e.preventDefault(); act[b.dataset.a](b) });
  document.addEventListener('submit', e => { if (e.target.id === 'spf') e.preventDefault() });
  document.addEventListener('change', e => { if (e.target.id !== 'scash') return; const y = Math.round(+e.target.value); C.put('spend', 'cash', y > 0 ? { y } : null); toast(y > 0 ? `환전 금액을 ${yen(y)}으로 적었습니다` : '환전 금액을 처음 값으로 되돌렸습니다') });
  document.addEventListener('change', e => { const a = e.target.dataset.a; if (a === 'nstep') { nearInit(e.target.value); search() } if (a === 'chk') check($('#okadd').dataset.id) });
  document.addEventListener('input', e => { if (e.target.dataset.a === 'memo') { S.memo = e.target.value; C.save() } });
  C.on(() => again()); SYNC.on(() => { const p = (location.hash || '#/').split('/')[1]; if (p === 'share' || !p) again() });
  addEventListener('hashchange', () => render()); addEventListener('online', again); addEventListener('offline', again);
  setInterval(() => { const p = (location.hash || '#/').split('/')[1]; if (!document.hidden && !p && !sheet.open) render(true) }, 30000); document.addEventListener('visibilitychange', () => { if (!document.hidden) again() });
  render(); if ('serviceWorker' in navigator && (location.protocol === 'https:' || /^(localhost|127\.)/.test(location.hostname))) navigator.serviceWorker.register('sw.js').catch(() => { });
})();
