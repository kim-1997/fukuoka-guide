import json, math, sys, html

ROOT = sys.argv[1]
s = open(ROOT + '/data.js', encoding='utf-8').read().strip()
T = json.loads(s[len('window.TRIP='):-1])
DAYS = [T['planB'].get(str(i)) or T['days'][i] for i in range(5)]
e = html.escape

# ───── 직접 그린 그림 (64x64) ─────
def ic(body, bg):
    return f'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="{bg}"/>{body}</svg>'
W = 'fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"'
ICON = {
 'plane': ic(f'<path {W} d="M32 12v40M32 26L12 38v4l20-6M32 26l20 12v4l-20-6M32 46l-8 6M32 46l8 6"/>', '#3b7ea1'),
 'bus': ic(f'<g {W}><rect x="15" y="14" width="34" height="32" rx="7"/><path d="M15 30h34M22 46v6M42 46v6"/></g><circle cx="23" cy="38" r="3" fill="#fff"/><circle cx="41" cy="38" r="3" fill="#fff"/>', '#3b7ea1'),
 'hotel': ic(f'<path {W} d="M12 30L32 13l20 17M17 27v24h30V27M27 51V38h10v13"/>', '#c7361f'),
 'ramen': ic(f'<path {W} d="M12 32h40c0 12-9 20-20 20S12 44 12 32zM24 24c-4-5 4-7 0-12M34 24c-4-5 4-7 0-12M44 24l10-12"/>', '#c7361f'),
 'night': ic(f'<path {W} d="M10 46q6-5 11 0t11 0 11 0 11 0M14 36V20h9v16M28 36V14h10v22M43 36V24h8v12"/><circle cx="50" cy="13" r="4" fill="#ffe27a"/>', '#2d3561'),
 'yatai': ic(f'<path {W} d="M10 24l6-10h32l6 10zM16 24v26M48 24v26M16 38h32"/><circle cx="32" cy="31" r="4" fill="#ffb347"/>', '#b55b00'),
 'sushi': ic('<ellipse cx="32" cy="41" rx="21" ry="10" fill="#fff"/><path d="M11 37q4-17 22-17t21 15q-10 7-22 6t-21-4z" fill="#ffb19a"/><path d="M20 32q8-8 17-9M28 37q8-9 18-10" stroke="#fff" stroke-width="2.5" fill="none"/>', '#c7361f'),
 'store': ic(f'<path {W} d="M14 26h36v26H14zM11 26l5-12h32l5 12M26 52V38h12v14"/>', '#2b8a5e'),
 'lake': ic(f'<path {W} d="M8 30l16-16 10 11 7-7 15 14M10 40q6-5 11 0t11 0 11 0 11 0M14 49q6-5 11 0t11 0 11 0"/>', '#2b7a78'),
 'street': ic(f'<path {W} d="M10 22l8-8h28l8 8M12 22v30M52 22v30M20 30h8v10h-8zM36 30h8v10h-8z"/>', '#8a5a2b'),
 'foot': ic(f'<path {W} d="M24 12v24q0 6 8 8l8 2M38 12v20l8 8M10 48q6-5 11 0t11 0 11 0 11 0"/>', '#d9822b'),
 'cafe': ic(f'<path {W} d="M16 26h28v14q0 12-14 12T16 40zM44 30h4q6 0 6 6t-10 6M24 18q-3-4 0-8M34 18q-3-4 0-8"/>', '#a86400'),
 'sweet': ic('<path d="M16 46L38 12l7 4-21 35z" fill="#ffd36b"/><path d="M27 49l18-30 7 5-18 28z" fill="#ffc04d"/><path d="M10 40l15-22 7 5-15 22z" fill="#ffe08f"/>', '#a86400'),
 'tonkatsu': ic('<ellipse cx="32" cy="36" rx="22" ry="15" fill="#e0a04a"/><path d="M22 24l-3 24M31 21v30M41 23l3 25" stroke="#fff3d6" stroke-width="3"/>', '#c7361f'),
 'meat': ic(f'<path {W} d="M10 40h44M16 40l4 12M48 40l-4 12M18 48h28"/><ellipse cx="24" cy="30" rx="10" ry="7" fill="#ff9d86"/><ellipse cx="42" cy="31" rx="10" ry="7" fill="#ffc1b0"/><path {W} d="M28 18q-4-4 0-8M40 18q-4-4 0-8"/>', '#c7361f'),
 'nabe': ic(f'<path {W} d="M10 30h44l-5 18q-2 4-7 4H22q-5 0-7-4zM8 30h48"/><circle cx="23" cy="25" r="5" fill="#9bd66b"/><circle cx="34" cy="23" r="6" fill="#fff"/><circle cx="45" cy="25" r="5" fill="#ff9d86"/>', '#c7361f'),
 'show': ic('<circle cx="32" cy="24" r="4" fill="#ffe27a"/>' + ''.join(f'<path d="M32 24L{32+17*math.cos(a*math.pi/4):.0f} {24+17*math.sin(a*math.pi/4):.0f}" stroke="#ffe27a" stroke-width="2.5" stroke-dasharray="4 5"/>' for a in range(8)) + f'<path {W} d="M16 52q4-16 6 0M29 52q3-20 6 0M42 52q4-16 6 0"/>', '#2d3561'),
 'bag': ic(f'<path {W} d="M16 24h32l3 28H13zM24 28v-8a8 8 0 0 1 16 0v8"/>', '#7a3d9a'),
 'museum': ic(f'<g {W}><circle cx="32" cy="30" r="16"/><circle cx="20" cy="16" r="6"/><circle cx="44" cy="16" r="6"/><path d="M25 36q7 6 14 0"/></g><circle cx="26" cy="28" r="2.5" fill="#fff"/><circle cx="38" cy="28" r="2.5" fill="#fff"/>', '#d9822b'),
 'park': ic(f'<path {W} d="M32 52V34M22 52h20"/><circle cx="32" cy="24" r="14" fill="#a7dd7a"/>', '#2b8a5e'),
 'beach': ic(f'<circle cx="46" cy="18" r="8" fill="#ffe27a"/><path {W} d="M8 38q6-5 11 0t11 0 11 0 11 0M14 48q6-5 11 0t11 0 11 0"/>', '#2d8fc4'),
 'tower': ic(f'<path {W} d="M32 8v8M24 52l5-36h6l5 36M27 30h10M25 42h14M14 52h36"/>', '#2d3561'),
 'taxi': ic(f'<g {W}><path d="M12 42V32l7-12h26l7 12v10zM26 14h12v6M18 42v7M46 42v7"/></g><circle cx="21" cy="35" r="3" fill="#fff"/><circle cx="43" cy="35" r="3" fill="#fff"/>', '#b55b00'),
}

# ───── 처음 가는 사람을 위한 쉬운 설명: (그림, 여긴 뭐 하는 곳, 뭘 하나·먹나) ─────
X = {
 0: [('plane','일본에 도착하는 후쿠오카의 공항. 시내와 아주 가깝습니다.','입국 심사를 받고 짐을 찾습니다.'),
     ('bus','공항에서 시내의 중심 기차역(하카타역)까지 한 번에 가는 버스.','현금 불가. 카드나 교통카드(IC)로 냅니다.'),
     ('hotel','4박 동안 지낼 우리 숙소.','짐을 두고 30분 쉽니다.'),
     ('ramen','돼지뼈를 우린 뽀얀 국물 라멘(돈코츠)으로 유명한 가게의 본점. 24시간 엽니다.','라멘 + 생맥주 한 잔씩.'),
     ('night','나카스는 강 가운데의 번화가. 밤이면 네온사인이 강물에 비칩니다.','다리 위에서 야경 사진.'),
     ('yatai','야타이 = 길 위에 천막을 치고 하는 작은 포장마차. 후쿠오카의 명물입니다.','구경하고 꼬치 한두 개만 맛보기.'),
     ('sushi','하카타역 지하 식당가의 초밥(스시)집.','저녁으로 스시. 20:00에 닫으니 일찍 갑니다.'),
     ('store','패밀리마트 = 일본 편의점. 도시락·디저트가 잘 나옵니다.','맥주·안주와 다음 날 아침거리.'),
     ('hotel','숙소.','편의점 음식으로 한 해 마무리.')],
 1: [('bus','시외버스를 타는 큰 터미널. 하카타역 바로 옆입니다.','수건과 아침거리를 챙겨 옵니다.'),
     ('bus','온천 마을 유후인까지 가는 고속버스. 약 2시간.','버스에서 아침.'),
     ('lake','유후인 = 산(유후다케)에 둘러싸인 시골 온천 마을.','역 앞에서 산을 배경으로 사진.'),
     ('street','유노츠보 거리 = 역에서 호수까지 이어지는 먹거리·기념품 골목. 플로랄 빌리지는 유럽 시골처럼 꾸민 작은 상점 마을.','걸으면서 구경.'),
     ('lake','긴린코 = 마을 끝의 작은 호수. 유후인의 대표 풍경.','호수 한 바퀴.'),
     ('cafe','강아지 만화 캐릭터를 주제로 한 일본풍 찻집 겸 식당.','점심.'),
     ('sweet','다시 유노츠보 거리.','간식과 선물.'),
     ('cafe','도라야키(팥소를 넣은 둥근 팬케이크 과자)로 알려진 카페.','갓 구운 도라야키.'),
     ('foot','족욕 = 발만 담그는 온천. 기차역 승강장에 있습니다.','발 담그고 쉬기. 수건 챙기기.'),
     ('bus','하카타로 돌아가는 버스.','16:10까지 버스센터에.'),
     ('tonkatsu','돈카츠 = 두툼한 일본식 돼지고기 튀김. 큰 쇼핑몰 캐널시티 안의 가게.','저녁.'),
     ('show','캐널시티 = 건물 한가운데 물길과 분수가 있는 쇼핑몰.','21:00 분수와 영상이 함께하는 무료 쇼.'),
     ('hotel','숙소.','휴식.')],
 2: [('bag','이와타야·파르코 = 후쿠오카 최대 번화가 텐진의 백화점과 쇼핑몰.','사지 않아도 됩니다. 슥 둘러보기.'),
     ('nabe','미즈타키 = 닭을 푹 고아 만든 뽀얀 국물 전골. 후쿠오카 대표 음식.','점심 정식. 영업 전화 확인.'),
     ('sweet','텐진 지하상가 = 비를 안 맞고 걷는 긴 지하 거리. 이모야 킨지로는 고구마 과자 가게, 링고는 애플파이 가게.','고구마스틱과 애플파이.'),
     ('cafe','1966년부터 이어진 후쿠오카의 오래된 커피집. 사이펀(유리 기구)으로 내립니다.','커피와 케이크.'),
     ('museum','일본 어린이 만화 「호빵맨」을 주제로 한 놀이형 박물관.','16:00 전에 들어갑니다. 지하철 한 정거장.'),
     ('meat','야키니쿠 = 테이블 불판에 직접 구워 먹는 일본식 고기구이.','저녁. 노포 리카엔은 전화 확인, 안 되면 조조엔.'),
     ('cafe','지하상가에 있는 오래된 작은 카페.','간식 「치롤도그」(크림이나 치즈를 넣어 구운 빵).'),
     ('bag','돈키호테 = 과자·화장품·약·잡화를 다 파는 대형 할인 매장.','선물거리 구경. 여권 챙기면 면세.'),
     ('hotel','숙소.','휴식.')],
 3: [('cafe','오호리 공원 옆의 커피집.','아침 커피와 가벼운 빵.'),
     ('park','큰 호수를 한가운데 둔 도심 공원. 호수 둘레를 산책합니다.','호수 반 바퀴.'),
     ('cafe','호숫가 보트 선착장 건물의 카페.','호수를 보며 커피.'),
     ('bag','마크이즈 = 바닷가 동네 모모치의 큰 쇼핑몰.','식당가나 푸드코트에서 점심.'),
     ('beach','모모치 해변 = 도시 안에 만든 모래 해변. 바로 뒤에 타워가 있습니다.','바다 보며 산책.'),
     ('cafe','쇼핑몰 안 카페에서 쉬어 가기.','타워 전에 한숨 돌리기.'),
     ('tower','후쿠오카 타워 = 바닷가에 선 234m 전망 탑.','해질 무렵 올라가 노을과 야경.'),
     ('nabe','모츠나베 = 소 곱창과 양배추·부추를 끓여 먹는 후쿠오카 대표 전골.','저녁. 마지막에 면이나 죽.'),
     ('hotel','숙소.','짐 싸기.')],
 4: [('taxi','숙소에서 공항까지는 택시로 10분쯤.','전날 프런트에 부탁.'),
     ('store','공항 국제선 터미널.','수속하고 아침(편의점 빵 준비).'),
     ('plane','부산으로 돌아가는 비행기.','10:00 부산 도착.')],
}

META = [
 ('#c7361f', '첫날: 도착해서 후쿠오카 맛보기', '하카타 · 나카스', '숙소가 있는 동네 근처에서만 움직입니다. 비행기에서 내려 피곤한 날이라 가까운 곳에서 라멘 → 야경 → 포장마차 → 스시, 마무리는 편의점.', ['night','ramen','sushi']),
 ('#2b7a78', '둘째 날: 온천 마을 소풍', '유후인 (버스 2시간)', '시내를 벗어나 산속 온천 마을에 다녀옵니다. 1월 1일은 시내 가게가 많이 쉬어서, 관광지인 유후인에 가기 좋은 날입니다. 버스 시간은 고정입니다.', ['lake','foot','bus']),
 ('#b55b00', '셋째 날: 텐진 먹방 + 호빵맨', '텐진 (호빵맨만 지하철 1정거장)', '한 동네에서만 놉니다. 점심 → 간식 → 카페 → 호빵맨 → 고기 → 디저트. 쇼핑은 눈으로만.', ['meat','sweet','museum']),
 ('#1f6fb2', '넷째 날: 호수와 바다, 타워 노을', '오호리 · 모모치 (시내 서쪽)', '공원과 바다가 있는 서쪽에서 천천히 보냅니다. 오전엔 호수, 낮엔 바다, 해 질 때 타워. 저녁 전골만 숙소 동네로 돌아와 먹습니다.', ['park','beach','tower']),
 ('#6b6b6b', '마지막 날: 집으로', '공항', '아침 비행기라 공항만 갑니다.', ['taxi','plane','hotel']),
]

HOTEL = [33.59543, 130.42076]

def mapsvg(steps, color, yufu=False):
    pts = []
    for n, x in enumerate(steps, 1):
        p = x['p']
        if yufu and p[0] > 33.4: continue
        pts.append((n, p, x['n']))
    lat = [p[0] for _, p, _ in pts]; lon = [p[1] for _, p, _ in pts]
    W_, H_, M = 700, 400, 45
    kx = math.cos(math.radians(33.5))
    sx = (max(lon) - min(lon)) * kx or .001; sy = (max(lat) - min(lat)) or .001
    k = min((W_ - 2 * M) / sx, (H_ - 2 * M) / sy)
    cx = (max(lon) + min(lon)) / 2; cy = (max(lat) + min(lat)) / 2
    real = [(W_ / 2 + (p[1] - cx) * kx * k, H_ / 2 - (p[0] - cy) * k) for _, p, _ in pts]
    pos = [list(a) for a in real]
    for it in range(400):  # 겹치는 번호 벌리기
        for i in range(len(pos)):
            for j in range(i + 1, len(pos)):
                dx = pos[j][0] - pos[i][0]; dy = pos[j][1] - pos[i][1]; d = math.hypot(dx, dy)
                if d < 36:
                    if d < .1: dx, dy, d = math.cos(j * 2.4), math.sin(j * 2.4), 1
                    push = (36 - d) / 2 / d
                    pos[i][0] -= dx * push; pos[i][1] -= dy * push; pos[j][0] += dx * push; pos[j][1] += dy * push
        for q in pos:
            q[0] = min(max(q[0], 20), W_ - 20); q[1] = min(max(q[1], 20), H_ - 20)
    o = f'<svg class="map" viewBox="0 0 {W_} {H_}"><rect width="{W_}" height="{H_}" rx="18" fill="#f1efe6"/>'
    o += '<polyline points="' + ' '.join(f'{x:.0f},{y:.0f}' for x, y in pos) + f'" fill="none" stroke="{color}" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>'
    for (n, p, name), (x, y) in zip(pts, pos):
        home = abs(p[0] - HOTEL[0]) < 1e-4 and abs(p[1] - HOTEL[1]) < 1e-4
        o += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="17" fill="{"#c7361f" if home else color}" stroke="#fff" stroke-width="3"/><text x="{x:.0f}" y="{y+6:.0f}" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">{n}</text>'
    km = 1 / 111 * k
    unit = 1 if km < 250 else .2
    o += f'<path d="M{W_-20-km*unit:.0f} {H_-16}h{km*unit:.0f}" stroke="#333" stroke-width="4"/><text x="{W_-20}" y="{H_-24}" text-anchor="end" font-size="15">{"1km" if unit==1 else "200m"}</text><text x="{W_-20}" y="26" text-anchor="end" font-size="15" font-weight="700">↑ 북</text></svg>'
    return o

def move(x):
    if not x.get('go'): return ''
    by = x.get('by') or '이동'
    return f'↓ {e(by)} 약 {x["go"]}분'

def kind(n):
    if n.startswith(('아침', '점심', '저녁')) or '이치란' in n: return 'meal', '식사'
    if any(k in n for k in ('카페', '커피', '간식', '패밀리마트', '포장마차', '편의점 음식')): return 'snack', '카페·간식'
    return '', ''

def row(n, x, info):
    icon, what, do = info
    cls, label = kind(x['n'])
    badge = f'<b class="bd {cls}">{label}</b>' if cls else ''
    jp = f'<span class="jp">{e(x["q"])}</span>' if x.get('q') else ''
    return f'<div class="row {cls}"><div class="ico">{ICON[icon]}<i>{n}</i></div><div class="tx"><div class="hd"><span class="tm">{x["t"]}</span>{badge}<strong>{e(x["n"])}</strong></div>{jp}<p><em>어떤 곳</em>{e(what)}</p><p><em>할 일</em>{e(do)}</p></div></div><div class="mv">{move(x)}</div>'

def page(body, color='#222', foot=''):
    return f'<section class="page" style="--c:{color}">{body}<footer>{e(foot)}</footer></section>'

NEAR = json.load(open(sys.argv[2], encoding='utf-8'))
out = []

# 표지
big = ''.join(f'<div>{ICON[k]}</div>' for k in ['ramen','tower','lake','nabe','sushi','foot','meat','night','cafe'])
out.append(page(f'<div class="cover"><p class="kick">2026.12.31 – 2027.1.4 · 둘이서</p><h1>후쿠오카<br>먹으러 가는<br>그림책</h1><div class="grid9">{big}</div><p class="sub">일본이 처음이어도 보면 바로 아는<br>5일 여행 안내</p></div>', '#c7361f'))

# 한눈에
cards = ''
for i, (c, title, area, why, icons) in enumerate(META):
    d = DAYS[i]
    cards += f'<div class="ov" style="--c:{c}"><div class="ovi">{ICON[icons[0]]}</div><div><small>{e(d["d"])} · {e(area)}</small><h3>{e(title)}</h3></div></div>'
area_map = '''<svg class="map" viewBox="0 0 700 300"><rect width="700" height="300" rx="18" fill="#dcecf5"/>
<path d="M0 150 C90 120 170 140 250 118 C330 96 400 130 470 92 C540 60 620 70 700 40 L700 300 L0 300Z" fill="#f1efe6"/>
<g font-weight="800" text-anchor="middle" font-size="17" fill="#fff">
<ellipse cx="135" cy="185" rx="105" ry="48" fill="#1f6fb2"/><text x="135" y="181">오호리·모모치</text><text x="135" y="203" font-size="13">1/3 호수·바다·타워</text>
<ellipse cx="335" cy="190" rx="78" ry="46" fill="#b55b00"/><text x="335" y="186">텐진</text><text x="335" y="208" font-size="13">1/2 먹방</text>
<ellipse cx="485" cy="160" rx="82" ry="46" fill="#c7361f"/><text x="485" y="156">하카타·나카스</text><text x="485" y="178" font-size="13">12/31 · 숙소</text>
<ellipse cx="630" cy="190" rx="52" ry="32" fill="#6b6b6b"/><text x="630" y="196">공항</text>
<rect x="430" y="248" width="240" height="38" rx="19" fill="#2b7a78"/><text x="550" y="272" font-size="15">↘ 유후인 버스 2시간 (1/1)</text></g>
<text x="30" y="40" font-size="15" fill="#3b7ea1" font-weight="700">바다 (하카타만)</text></svg>'''
out.append(page(f'<h2>한눈에 보는 5일</h2><p class="lead">하루에 한 동네씩 다닙니다. 왼쪽이 서쪽, 오른쪽이 공항 쪽입니다. (위치를 단순하게 그린 그림)</p>{area_map}{cards}', '#222'))

# 날짜별
for i, d in enumerate(DAYS):
    c, title, area, why, icons = META[i]
    steps = d['steps']
    assert len(steps) == len(X[i]), (i, len(steps), len(X[i]))
    head = f'<div class="dh"><div><small>{i+1}일차 · {e(d["d"])}</small><h2>{e(title)}</h2><span>{e(area)}</span></div><div class="dhi">' + ''.join(ICON[k] for k in icons) + '</div></div>'
    legend = ''.join(f'<li><i>{n}</i>{e(x["n"])}</li>' for n, x in enumerate(steps, 1) if not (i == 1 and x['p'][0] > 33.4))
    mp = mapsvg(steps, c, i == 1)
    note = '<p class="cap">유후인 안에서의 동선입니다(3~10번). 1·2번과 11번부터는 후쿠오카 시내입니다.</p>' if i == 1 else '<p class="cap">번호 순서대로 다닙니다. 점선은 순서를 이은 것이고 실제 길은 아닙니다. 빨간 번호는 숙소.</p>'
    near = ''
    if NEAR.get(str(i)):
        near = '<h3 class="sec">근처에 이런 유명한 곳도 (시간이 남으면)</h3>' + ''.join(f'<div class="near"><strong>{e(n)}</strong><p>{e(t)}</p><small>{e(o)}</small></div>' for n, t, o in NEAR[str(i)])
    out.append(page(f'{head}<div class="why"><b>왜 이렇게 짰나요?</b>{e(why)}</div>{mp}{note}<ol class="leg">{legend}</ol>', c, f'{d["d"]} 지도'))
    rows = [row(n, x, X[i][n-1]) for n, x in enumerate(steps, 1)]
    chunks = [rows[k:k+5] for k in range(0, len(rows), 5)]
    for k, ch in enumerate(chunks):
        out.append(page(f'<h3 class="ttl">{e(d["d"])} 순서대로 {k+1}/{len(chunks)}</h3>' + ''.join(ch), c, title))
    if near:
        out.append(page(f'<h3 class="ttl">{e(d["d"])} 곁들이기</h3>{near}', c, title))

# 음식 사전
FOOD = [('ramen','돈코츠 라멘','돼지뼈 국물의 뽀얀 라멘. 면이 가늘고, 더 먹고 싶으면 면만 추가(카에다마).','12/31 이치란'),
 ('yatai','야타이(포장마차)','길가의 작은 가게. 자리가 좁아 오래 앉지 않습니다. 가격을 먼저 확인하세요.','12/31 나카스'),
 ('sushi','스시','식초로 간한 밥에 생선을 올린 초밥.','12/31 저녁'),
 ('tonkatsu','돈카츠','빵가루를 입혀 튀긴 두툼한 돼지고기. 밥·양배추와 함께.','1/1 저녁'),
 ('nabe','미즈타키','닭을 고아 낸 국물 전골. 국물부터 한 컵 맛봅니다.','1/2 점심'),
 ('meat','야키니쿠','직접 구워 먹는 고기. 부위별로 조금씩 주문합니다.','1/2 저녁'),
 ('nabe','모츠나베','곱창 전골. 된장·간장 맛 중에서 고릅니다.','1/3 저녁'),
 ('sweet','도라야키 · 고구마스틱','팥소 팬케이크 과자와 설탕 옷 입힌 고구마튀김.','1/1 · 1/2 간식')]
out.append(page('<h2>처음 보는 음식 사전</h2>' + ''.join(f'<div class="food"><div class="ico">{ICON[k]}</div><div><h3>{e(n)} <small>{e(w)}</small></h3><p>{e(t)}</p></div></div>' for k, n, t, w in FOOD), '#c7361f'))

TIPS = [('길 걷기','차가 왼쪽으로 다닙니다. 길 건널 때 오른쪽부터 보세요.'),
 ('교통','지하철·버스는 각자 교통카드(스이카)를 찍으면 됩니다. 공항 직행버스는 현금을 못 씁니다.'),
 ('식당','술집 같은 곳은 「오토시」라는 자릿세 겸 작은 안주가 붙을 수 있습니다.'),
 ('연말연시','평소와 다르게 쉬거나 일찍 닫는 가게가 많습니다. 아래 목록은 전화로 확인하세요.'),
 ('면세','2026년 11월부터 세금 포함 가격으로 먼저 내고, 출국할 때 공항에서 확인받아 돌려받는 방식입니다. 여권 필수.')]
CALL = [('1/2 점심 · 하나미도리 텐진점','092-738-5583'),('1/2 저녁 · 리카엔 다이묘 본점','092-752-8833'),('1/2 간식 · cafe 치롤','092-733-4704'),('1/3 저녁 · 오오야마 본점 (예약 권장)','앱의 「상세 정보」 참고'),('1/3 커피 이토 (들르고 싶다면)','092-823-0325')]
out.append(page('<h2>떠나기 전에</h2>' + ''.join(f'<div class="tip"><b>{e(a)}</b><p>{e(b)}</p></div>' for a, b in TIPS) + '<h3 class="sec">전화로 확인할 곳 <small>(일본에서는 번호 그대로, 한국에서 걸면 +81 뒤에 맨 앞 0을 빼고)</small></h3><table>' + ''.join(f'<tr><td>{e(a)}</td><td>{e(b)}</td></tr>' for a, b in CALL) + '</table><p class="cap">영업시간은 2026년 12월 28일에 확인한 내용을 바탕으로 합니다. 그림은 직접 그린 것이며 실제 모습과 다릅니다.</p>', '#222'))

CSS = '''@page{size:210mm 297mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{font-family:"Malgun Gothic",sans-serif;color:#222;background:#999;-webkit-print-color-adjust:exact;print-color-adjust:exact;word-break:keep-all}
.page{width:210mm;height:297mm;padding:13mm 13mm 14mm;background:#fffdf8;overflow:hidden;position:relative;break-after:page;margin:0 auto}footer{position:absolute;bottom:6mm;right:13mm;font-size:9pt;color:#888}
h2{font-size:25pt;line-height:1.25;margin-bottom:3mm}.lead{font-size:12pt;margin-bottom:4mm}
.cover{text-align:center;padding-top:8mm}.cover h1{font-size:50pt;line-height:1.2;color:#c7361f;margin:6mm 0 10mm}.kick{font-size:14pt;font-weight:700}.sub{font-size:17pt;font-weight:700;margin-top:12mm;line-height:1.6}
.grid9{display:grid;grid-template-columns:repeat(3,34mm);gap:7mm;justify-content:center}
.map{width:100%;height:auto;display:block}.cap{font-size:9.5pt;color:#666;margin:2mm 0 3mm}
.ov{display:flex;gap:4mm;align-items:center;border-left:3mm solid var(--c);background:#f6f4ee;border-radius:3mm;padding:2.5mm 4mm;margin-top:3mm}.ovi{width:15mm;flex:none}.ov h3{font-size:15pt}.ov small{font-size:10.5pt;color:var(--c);font-weight:700}
.dh{display:flex;justify-content:space-between;align-items:center;background:var(--c);color:#fff;border-radius:5mm;padding:5mm 6mm}.dh small{font-size:12pt;font-weight:700}.dh h2{margin:1mm 0;font-size:22pt}.dh span{font-size:12pt}.dhi{display:flex;gap:1.5mm}.dhi svg{width:17mm;border:1mm solid #fff;border-radius:50%}
.why{font-size:13pt;line-height:1.65;margin:4mm 0;padding:4mm 5mm;background:#f6f4ee;border-radius:3mm}.why b{display:block;color:var(--c)}
.leg{list-style:none;columns:2;column-gap:6mm;font-size:10.5pt}.leg li{break-inside:avoid;margin-bottom:1.6mm;display:flex;gap:2mm}.leg i{flex:none;width:5.5mm;height:5.5mm;border-radius:50%;background:var(--c);color:#fff;font-style:normal;font-size:9pt;font-weight:700;text-align:center;line-height:5.5mm}
.ttl{font-size:16pt;color:var(--c);border-bottom:1mm solid var(--c);padding-bottom:2mm;margin-bottom:4mm}
.row{display:flex;gap:4mm;padding:3mm 4mm;border:.5mm solid #e3dfd3;border-radius:4mm;background:#fff}.row.meal{border:.8mm solid #c7361f;background:#fff1ee}.row.snack{border:.8mm solid #d98a0b;background:#fff7e8}
.ico{width:21mm;flex:none;position:relative;align-self:flex-start}.ico svg{display:block;width:100%}.ico i{position:absolute;left:-1mm;top:-1mm;width:7mm;height:7mm;border-radius:50%;background:#222;color:#fff;font-style:normal;font-size:10pt;font-weight:700;text-align:center;line-height:7mm}
.tx{flex:1;min-width:0}.hd strong{font-size:13.5pt}.tm{font-size:13.5pt;font-weight:800;color:var(--c);margin-right:2mm}.bd{font-size:9pt;color:#fff;border-radius:3mm;padding:.4mm 2.5mm;margin-right:2mm;vertical-align:2px}.bd.meal{background:#c7361f}.bd.snack{background:#a86400}
.jp{display:block;font-size:9pt;color:#888}.tx p{font-size:11pt;line-height:1.5;margin-top:1mm}.tx em{font-style:normal;font-weight:800;font-size:9.5pt;color:var(--c);margin-right:2mm}
.mv{height:6mm;font-size:10pt;color:#666;padding:.6mm 0 0 9mm}
.sec{font-size:14pt;margin:5mm 0 3mm}.sec small{font-size:9.5pt;color:#666}.near{border:.5mm solid #e3dfd3;border-radius:4mm;padding:4mm 5mm;margin-bottom:3mm;background:#fff}.near strong{font-size:14pt;color:var(--c)}.near p{font-size:11.5pt;margin:1.5mm 0;line-height:1.55}.near small{font-size:9.5pt;color:#666}
.food{display:flex;gap:4mm;align-items:center;margin-bottom:4mm}.food .ico{width:19mm;align-self:center}.food h3{font-size:14pt}.food small{font-size:10pt;color:#c7361f}.food p{font-size:11pt;line-height:1.5}
.tip{margin-bottom:3mm;padding:3mm 4mm;background:#f6f4ee;border-radius:3mm}.tip p{font-size:11pt;line-height:1.5}
table{width:100%;border-collapse:collapse;font-size:11.5pt}td{border-bottom:.3mm solid #ddd;padding:2.5mm 1mm}
@media print{body{background:none}}'''
open(ROOT + '/그림책/후쿠오카_그림책.html', 'w', encoding='utf-8').write(f'<!doctype html><html lang="ko"><meta charset="utf-8"><title>후쿠오카 그림책</title><style>{CSS}</style><body>{"".join(out)}</body></html>')
print('pages', len(out))
