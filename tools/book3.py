import json, math, sys, os, random, html

ROOT, HERE = sys.argv[1], sys.argv[2]
BOOK = ROOT + '/1안_그림책'
e = html.escape
src = open(HERE + '/book.py', encoding='utf-8').read()
ns = {'math': math}
exec(src[src.index('def ic(body'):src.index('# ───── 처음 가는')], ns)
ICON = ns['ICON']
META_P = json.load(open(BOOK + '/사진/meta.json', encoding='utf-8'))
DROP = set(sys.argv[3].split(',')) if len(sys.argv) > 3 else set()
for k in DROP: META_P.pop(k, None)
NEAR = json.load(open(HERE + '/near.json', encoding='utf-8'))
used = []

def inner(k, x, y, w):
    return ICON[k].replace('<svg viewBox', f'<svg x="{x}" y="{y}" width="{w}" height="{w}" viewBox', 1)

def pic(key, icon, color, note=''):
    if key and key in META_P:
        if key not in used: used.append(key)
        n = f'<span class="note">{note}</span>' if note else ''
        return f'<div class="pic"><img src="사진/{key}.jpg">{n}</div>'
    dots = ''.join(f'<circle cx="{(i*97)%400}" cy="{(i*61)%250}" r="{6+i%4*5}" fill="#fff" opacity=".13"/>' for i in range(22))
    return f'<div class="pic"><svg class="art" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice"><rect width="400" height="250" fill="{color}"/>{dots}<circle cx="200" cy="125" r="88" fill="#fff" opacity=".25"/>{inner(icon,130,55,140)}</svg></div>'

# ───── 그림 지도 부품 ─────
def tree(x, y, s=1):
    return f'<g transform="translate({x} {y}) scale({s})"><rect x="-2" y="4" width="4" height="10" fill="#8a5a2b"/><circle r="10" fill="#6fae5a"/><circle cx="-4" cy="-3" r="4" fill="#8cc873"/></g>'
def house(x, y, c):
    return f'<g transform="translate({x} {y})"><rect x="-9" y="-4" width="18" height="14" fill="#fffaf0" stroke="#b9a98c"/><path d="M-12 -4L0 -15L12 -4Z" fill="{c}"/></g>'
def label(x, y, t, size=17, fill='#4a5a4a'):
    return f'<text x="{x}" y="{y}" text-anchor="middle" font-size="{size}" font-weight="800" fill="{fill}" stroke="#fff" stroke-width="5" paint-order="stroke">{e(t)}</text>'
def blob(x, y, rx, ry, fill='#bfe3a3'):
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{fill}"/>'
def park(x, y, rx, ry, seed=1):
    r = random.Random(seed)
    o = blob(x, y, rx, ry)
    for i in range(int(rx * ry / 500)):
        a = r.random() * 6.28; d = math.sqrt(r.random()) * .85
        o += tree(round(x + math.cos(a) * rx * d), round(y + math.sin(a) * ry * d), .8)
    return o
def sea(h):
    o = f'<path d="M0 0H700V{h-20}Q590 {h+30} 470 {h}T230 {h+8}T0 {h-10}Z" fill="#9fd4ea"/><path d="M0 {h-10}Q110 {h+14} 230 {h+8}T470 {h}T700 {h-20}" fill="none" stroke="#f6e3b0" stroke-width="12"/>'
    for i in range(14):
        x = 30 + (i * 137) % 640; y = 20 + (i * 53) % max(30, h - 50)
        o += f'<path d="M{x} {y}q9 -8 18 0t18 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'
    return o
def boat(x, y):
    return f'<g transform="translate({x} {y})"><path d="M-26 0H26L16 14H-16Z" fill="#c7361f"/><path d="M0 -30V0H20Z" fill="#fff"/><path d="M-4 -24V0H-20Z" fill="#ffe27a"/></g>'
def river(d, w=30):
    return f'<path d="{d}" fill="none" stroke="#f6e3b0" stroke-width="{w+10}" stroke-linecap="round"/><path d="{d}" fill="none" stroke="#9fd4ea" stroke-width="{w}" stroke-linecap="round"/>'
def bridge(x, y, a=0):
    return f'<g transform="translate({x} {y}) rotate({a})"><rect x="-30" y="-8" width="60" height="16" rx="6" fill="#d9a35b"/><path d="M-30 -8H30M-30 8H30" stroke="#8a5a2b" stroke-width="3"/></g>'
def mountain(x, y, w, h):
    return f'<path d="M{x-w} {y}L{x-w*.25} {y-h}L{x} {y-h*.78}L{x+w*.22} {y-h*.96}L{x+w} {y}Z" fill="#7ba36b"/><path d="M{x-w*.43} {y-h*.76}L{x-w*.25} {y-h}L{x-w*.08} {y-h*.86}L{x-w*.22} {y-h*.8}Z" fill="#fff"/>'
def tower(x, y, s=1):
    return f'<g transform="translate({x} {y}) scale({s})"><path d="M-22 0L-8 -130H8L22 0Z" fill="#8fc3dd" stroke="#2d5d80" stroke-width="3"/><path d="M-17 -40H17M-13 -80H13M0 -130V-158" stroke="#2d5d80" stroke-width="4"/><rect x="-14" y="-112" width="28" height="14" rx="3" fill="#2d5d80"/></g>'
def castle(x, y):
    return f'<g transform="translate({x} {y})"><path d="M-40 0L-32 -20H32L40 0Z" fill="#b8b0a0"/><rect x="-24" y="-44" width="48" height="24" fill="#fffaf0"/><path d="M-34 -42L0 -62L34 -42Z" fill="#55606b"/><rect x="-13" y="-72" width="26" height="14" fill="#fffaf0"/><path d="M-22 -70L0 -86L22 -70Z" fill="#55606b"/></g>'
def shrine(x, y):
    return f'<g transform="translate({x} {y})" stroke="#c7361f" stroke-width="7" stroke-linecap="round"><path d="M-24 -30Q0 -38 24 -30M-19 -18H19M-15 -30V6M15 -30V6" fill="none"/></g>'
def station(x, y):
    o = f'<g transform="translate({x} {y})"><rect x="-55" y="-45" width="110" height="50" rx="4" fill="#d9c9a8" stroke="#8a7a5a" stroke-width="2"/><circle cy="-27" r="11" fill="#fff" stroke="#555" stroke-width="2"/><path d="M0 -27V-34M0 -27H6" stroke="#555" stroke-width="2"/>'
    for i in range(-45, 45, 18): o += f'<rect x="{i}" y="-12" width="11" height="17" fill="#6b8aa3"/>'
    return o + '</g>'
def mall(x, y, c='#e58f6b'):
    o = f'<g transform="translate({x} {y})"><path d="M-50 5V-30Q0 -62 50 -30V5Z" fill="{c}"/>'
    for i in range(-36, 36, 20): o += f'<rect x="{i}" y="-22" width="12" height="20" rx="5" fill="#fff"/>'
    return o + '</g>'
def plane(x, y, a=0, s=1):
    return f'<g transform="translate({x} {y}) rotate({a}) scale({s})"><path d="M-40 0Q-20 -10 30 -6Q46 0 30 6Q-20 10 -40 0ZM-4 -5L-24 -36H-10L16 -6ZM-4 5L-24 36H-10L16 6ZM-32 -3L-44 -18H-36L-24 -5Z" fill="#fff" stroke="#3b7ea1" stroke-width="3"/></g>'
def road(pts, color):
    d = f'M{pts[0][0]} {pts[0][1]}'
    for i in range(1, len(pts)):
        (x1, y1), (x2, y2) = pts[i-1], pts[i]
        mx, my = (x1+x2)/2, (y1+y2)/2; dx, dy = x2-x1, y2-y1; L = math.hypot(dx, dy) or 1
        b = 30 if i % 2 else -30
        d += f' Q{mx - dy/L*b:.0f} {my + dx/L*b:.0f} {x2} {y2}'
    return f'<path d="{d}" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round"/><path d="{d}" fill="none" stroke="#f08a24" stroke-width="10" stroke-linecap="round"/>'
def stop(n, x, y, icon, name, color):
    w = len(name) * 15 + 24
    return f'<g><ellipse cx="{x}" cy="{y+36}" rx="26" ry="7" fill="#000" opacity=".12"/><circle cx="{x}" cy="{y}" r="37" fill="#fff" stroke="{color}" stroke-width="5"/>{inner(icon, x-31, y-31, 62)}<rect x="{x-w/2}" y="{y+38}" width="{w}" height="27" rx="13" fill="#fff" stroke="{color}" stroke-width="2"/><text x="{x}" y="{y+57}" text-anchor="middle" font-size="16" font-weight="800">{e(name)}</text><circle cx="{x-30}" cy="{y-28}" r="17" fill="{color}" stroke="#fff" stroke-width="3"/><text x="{x-30}" y="{y-22}" text-anchor="middle" font-size="{12 if len(str(n))>2 else 17}" font-weight="800" fill="#fff">{n}</text></g>'
def town(avoid, n, seed, box=(20, 200, 680, 940)):
    r = random.Random(seed); o = ''; done = []; tries = 0
    while len(done) < n and tries < 4000:
        tries += 1
        x, y = r.randint(box[0], box[2]), r.randint(box[1], box[3])
        if any(math.hypot(x-a, y-b) < 85 for a, b in avoid) or any(math.hypot(x-a, y-b) < 34 for a, b in done): continue
        done.append((x, y))
        o += house(x, y, r.choice(['#e58f6b', '#d9a35b', '#8aa9c2', '#c98f9e'])) if r.random() < .72 else tree(x, y)
    return o

def bubbles(pts, mins):
    o = ''
    for (a, b, m) in zip(pts, pts[1:], mins):
        if not m or math.hypot(b[0]-a[0], b[1]-a[1]) < 150: continue
        x, y = (a[0]+b[0])/2, (a[1]+b[1])/2
        o += f'<rect x="{x-27:.0f}" y="{y-13:.0f}" width="54" height="26" rx="13" fill="#f08a24" stroke="#fff" stroke-width="2"/><text x="{x:.0f}" y="{y+5:.0f}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">{m}분</text>'
    return o
def illmap(color, land, scenery, stops, seed, houses=70, road_order=None, box=(20, 200, 680, 940), mins=()):
    pts = [(x, y) for _, x, y, _, _ in stops]
    o = f'<svg class="imap" viewBox="0 0 700 960"><rect width="700" height="960" fill="{land}"/>'
    o += town(pts, houses, seed, box) + scenery
    o += road(road_order or pts, color) + bubbles(road_order or pts, mins)
    for s in stops: o += stop(*s, color)
    o += '<g transform="translate(655 915)"><circle r="28" fill="#fff" opacity=".9"/><path d="M0 -20L7 4H-7Z" fill="#c7361f"/><text y="20" text-anchor="middle" font-size="14" font-weight="800">북</text></g>'
    return o + '</svg>'

_s = open(ROOT + '/data.js', encoding='utf-8').read().strip()
_T = json.loads(_s[len('window.TRIP='):-1])
def GO(i): return [x.get('go') for x in (_T['planB'].get(str(i)) or _T['days'][i])['steps']]
MAPS = {}
MAPS[0] = illmap('#c7361f', '#f7efd9',
    sea(140) + boat(150, 80) + label(560, 80, '하카타만', 18, '#2d6f8f')
    + river('M335 140C300 300 380 420 320 560S300 800 250 960', 42) + bridge(331, 455, 8) + label(385, 850, '나카강', 16, '#2d6f8f')
    + park(95, 780, 80, 55, 3) + shrine(470, 300) + label(470, 328, '쿠시다 신사', 14)
    + station(470, 520) + label(470, 548, '하카타역', 15) + plane(560, 900, -20) + label(470, 930, '후쿠오카 공항', 15),
    [(1, 615, 815, 'plane', '공항 도착'), (2, 560, 620, 'bus', '버스로 하카타역'), ('3·9', 605, 345, 'hotel', '숙소'), (4, 170, 310, 'ramen', '이치란 라멘'),
     (5, 225, 455, 'night', '강변 야경'), (6, 185, 610, 'yatai', '포장마차'), (7, 440, 690, 'sushi', '스시 저녁'), (8, 610, 475, 'store', '편의점')],
    11, mins=GO(0), road_order=[(615, 815), (560, 620), (605, 345), (170, 310), (225, 455), (185, 610), (440, 690), (610, 475), (605, 345)])
MAPS[1] = illmap('#2b7a78', '#dcefc8',
    '<rect width="700" height="250" fill="#cfeaf7"/>' + mountain(230, 270, 260, 215) + mountain(560, 262, 170, 130) + label(225, 40, '유후다케 (산)', 18, '#2f5d3a')
    + blob(585, 340, 105, 68, '#f6e3b0') + blob(585, 340, 92, 56, '#9fd4ea') + label(600, 300, '긴린코 호수', 16, '#2d6f8f')
    + river('M700 420C560 470 480 600 330 650S120 700 0 760', 18) + park(620, 640, 75, 90, 5) + park(80, 520, 70, 80, 6)
    + station(140, 760) + label(140, 788, '유후인역', 15),
    [(3, 115, 850, 'bus', '유후인역 도착'), (4, 300, 570, 'street', '유노츠보 거리'), (5, 570, 400, 'lake', '긴린코 산책'), (6, 390, 360, 'cafe', '점심'),
     (7, 420, 500, 'sweet', '간식·선물'), (8, 235, 660, 'cafe', '도라야키 카페'), (9, 300, 850, 'foot', '족욕'), (10, 500, 850, 'bus', '하카타로')],
    22, 55, box=(20, 300, 680, 940))
MAPS[2] = illmap('#b55b00', '#f9ecd6',
    sea(105) + river('M480 100C450 260 560 380 500 520S520 800 470 960', 42) + bridge(493, 385, 5) + bridge(505, 600, -5) + label(540, 900, '나카강', 16, '#2d6f8f')
    + park(70, 850, 75, 65, 8) + mall(190, 340, '#e58f6b') + label(100, 300, '텐진 백화점가', 15) + shrine(385, 470) + label(385, 498, '케고 신사', 14)
    + label(230, 185, '텐 진', 30, '#b55b00') + label(610, 185, '나카스 쪽', 18, '#b55b00'),
    [(1, 120, 390, 'bag', '아이쇼핑'), (2, 260, 790, 'nabe', '닭전골 점심'), (3, 300, 590, 'sweet', '고구마스틱'), (4, 135, 600, 'cafe', '노포 커피'),
     (5, 610, 270, 'museum', '호빵맨'), (6, 260, 270, 'meat', '고기구이'), (7, 385, 370, 'cafe', '치롤 간식'), (8, 110, 740, 'bag', '돈키호테'), (9, 610, 720, 'hotel', '숙소')],
    33, mins=GO(2), road_order=[(120, 390), (260, 790), (300, 590), (135, 600), (610, 270), (260, 270), (385, 370), (110, 740), (610, 720)])
MAPS[3] = illmap('#1f6fb2', '#f4f0da',
    sea(200) + boat(420, 90) + boat(600, 135) + label(540, 60, '하카타만', 18, '#2d6f8f') + tower(70, 385, 1.05)
    + park(445, 660, 190, 150, 9) + blob(445, 660, 112, 82, '#f6e3b0') + blob(445, 660, 100, 72, '#9fd4ea') + bridge(445, 660, 80) + label(445, 835, '오호리 공원', 18, '#2f5d3a')
    + castle(635, 750) + label(635, 775, '성터', 14) + mall(285, 335, '#d9a35b') + river('M560 190C540 300 590 420 560 560', 14),
    [(1, 265, 610, 'cafe', '아침 커피'), (2, 440, 570, 'park', '호수 산책'), (3, 525, 690, 'cafe', '호숫가 카페'), (4, 340, 400, 'bag', '바닷가 점심'),
     (5, 225, 235, 'beach', '모모치 해변'), (6, 240, 470, 'cafe', '카페 휴식'), (7, 130, 330, 'tower', '타워 노을'), (8, 500, 300, 'nabe', '곱창전골'), (9, 620, 420, 'hotel', '숙소')],
    44, mins=GO(3), road_order=[(265, 610), (440, 570), (525, 690), (340, 400), (225, 235), (240, 470), (130, 330), (500, 300), (620, 420)])
MAPS[4] = illmap('#6b6b6b', '#cfeaf7',
    '<path d="M330 960C300 760 420 650 700 620V960Z" fill="#f4f0da"/><path d="M0 330C160 350 300 250 330 0H0Z" fill="#dcefc8"/>'
    + label(110, 90, '부산', 34, '#2f5d3a') + label(560, 920, '후쿠오카', 28, '#6b4a2b') + plane(350, 420, 222, 2.2) + boat(560, 300) + boat(130, 640)
    + station(175, 230) + label(175, 258, '김해공항', 15),
    [(1, 590, 820, 'taxi', '06:30 택시'), (2, 440, 700, 'store', '공항 아침'), (3, 260, 540, 'plane', '08:55 출발')],
    55, 16, box=(470, 700, 680, 930))

# ───── 날짜별 ─────
DAY = [
 ('#c7361f', '12/31 (목)', '도착, 그리고 첫 맛', '하카타 · 나카스', 'nakasu', 'night', ['라멘', '강변 야경', '포장마차', '스시'],
  '피곤한 첫날이라 숙소 근처에서만', ['14:00 공항', '15:45 숙소', '16:50 라멘', '17:40 야경', '18:00 포장마차', '18:40 스시', '19:30 편의점'],
  [('airport', 'plane', '14:00', '후쿠오카 공항', '시내까지 금방'), ('ramen', 'ramen', '16:50', '이치란 라멘 본점', '뽀얀 돼지뼈 국물 + 생맥주'),
   ('nakasu', 'night', '17:40', '나카스 강변', '네온이 비치는 강'), ('yatai', 'yatai', '18:00', '포장마차 거리', '구경하고 꼬치 한두 개'),
   ('sushi', 'sushi', '18:40', '스시 저녁', '20:00에 닫으니 서두르기'), (None, 'store', '19:30', '편의점', '맥주·안주·내일 아침')]),
 ('#2b7a78', '1/1 (금)', '온천 마을 소풍', '유후인 · 버스 2시간', 'yufuin', 'lake', ['산과 마을', '호수', '간식', '족욕'],
  '새해 첫날은 시내 가게가 많이 쉬어요', ['09:18 버스', '11:17 도착', '12:15 호수', '12:55 점심', '15:30 족욕', '16:30 버스', '19:00 돈카츠', '21:00 분수쇼'],
  [('yufuin', 'lake', '11:17', '유후다케가 보이는 마을', '역 앞에서 사진'), ('yunotsubo', 'street', '11:40', '유노츠보 거리', '먹거리·기념품 골목'),
   ('kinrin', 'lake', '12:15', '긴린코 호수', '한 바퀴 산책'), (None, 'cafe', '12:55', '스누피 차야', '캐릭터 찻집에서 점심'),
   ('dorayaki', 'sweet', '14:35', '도라야키 카페', '갓 구운 팥 팬케이크'), ('ashiyu', 'foot', '15:30', '역 족욕', '발만 담그는 온천 · 수건'),
   ('tonkatsu', 'tonkatsu', '19:00', '돈카츠 저녁', '두툼한 돼지고기 튀김'), ('canal', 'show', '21:00', '캐널시티 분수쇼', '무료')]),
 ('#b55b00', '1/2 (토)', '텐진 먹방 + 호빵맨', '텐진', 'anpan', 'meat', ['닭전골', '고구마스틱', '호빵맨', '고기'],
  '한 동네에서 먹고, 쇼핑은 눈으로만', ['10:00 구경', '11:30 점심', '12:40 간식', '13:40 커피', '14:55 호빵맨', '17:00 고기', '18:40 간식', '19:25 돈키'],
  [('mizutaki', 'nabe', '11:30', '닭전골 「미즈타키」', '뽀얀 닭 국물 · 전화 확인'), ('imokenpi', 'sweet', '12:40', '고구마스틱·애플파이', '지하상가 간식'),
   (None, 'cafe', '13:40', '노포 커피 「노다」', '1966년부터'), ('anpan', 'museum', '14:55', '호빵맨 박물관', '16:00 전 입장'),
   ('yakiniku', 'meat', '17:00', '야키니쿠', '불판에 직접 굽는 고기'), (None, 'cafe', '18:40', '지하상가 카페 「치롤」', '전화 확인'),
   ('tenjin', 'bag', '10:00', '파르코·백화점', '슥 둘러보기'), (None, 'bag', '19:25', '돈키호테', '과자·화장품 · 여권 챙기기')]),
 ('#1f6fb2', '1/3 (일)', '호수, 바다, 노을', '오호리 · 모모치', 'tower', 'tower', ['호수', '바다', '타워', '곱창전골'],
  '서쪽에서 천천히, 저녁만 숙소 근처', ['09:40 커피', '10:30 호수', '12:30 점심', '13:45 해변', '16:00 타워', '18:30 전골'],
  [('ohori', 'park', '10:30', '오호리 공원', '큰 호수 산책'), (None, 'cafe', '11:25', '호숫가 카페', '보트하우스에서 커피'),
   ('momochi', 'beach', '13:45', '모모치 해변', '타워 앞 모래밭'), ('tower', 'tower', '16:00', '후쿠오카 타워', '17:20쯤 노을'),
   ('motsunabe', 'nabe', '18:30', '모츠나베', '곱창 + 부추 전골'), (None, 'cafe', '09:40', 'FUK COFFEE', '호수 옆 아침 커피')]),
 ('#6b6b6b', '1/4 (월)', '집으로', '공항', None, 'plane', [], '', [], []),
]

pages = []
def page(body, color='#222', cls=''):
    pages.append(f'<section class="page {cls}" style="--c:{color}">{body}<i class="air t"></i><i class="air b"></i><i class="air l"></i><i class="air r"></i></section>')

# 표지
page(f'{pic("tower", "tower", "#1f6fb2")}<div class="stamp">FUKUOKA<b>5일</b>JAPAN</div><div class="ct"><p class="hand">둘이서 떠나는 2026.12.31 – 2027.1.4</p><h1>후쿠오카</h1><h4><mark>먹으러 가자!</mark></h4></div>'
     + '<div class="cstrip">' + ''.join(pic(k, i, c) for k, i, c in [('ramen', 'ramen', '#c7361f'), ('motsunabe', 'nabe', '#b55b00'), ('kinrin', 'lake', '#2b7a78')]) + '</div>', '#c7361f', 'cover')

# 5일 한눈에
tiles = ''.join(f'<div class="tile" style="--c:{d[0]}">{pic(d[4], d[5], d[0])}<div><small>{d[1]} · {d[3]}</small><h3>{d[2]}</h3></div></div>' for d in DAY[:4])
page(f'<h2 class="big">5일, 이렇게 놀아요</h2><div class="tiles">{tiles}</div><p class="end" style="--c:#6b6b6b">1/4 (월) 아침 비행기로 집으로</p>', '#222')

for i, (c, date, title, area, hero, icon, keys, why, times, cards) in enumerate(DAY):
    if i < 4:
        chips = ''.join(f'<span>{k}</span>' for k in keys)
        tl = ''.join(f'<li><b>{t.split(" ", 1)[0]}</b>{t.split(" ", 1)[1]}</li>' for t in times)
        page(f'{pic(hero, icon, c)}<div class="stamp">DAY<b>{i+1}</b>{date.split()[0]}</div><div class="op"><small>{date} · {area}</small><h2><mark>{title}</mark></h2><div class="chips">{chips}</div><p>{why}</p></div><ul class="tl">{tl}</ul>', c, 'opener')
    page(f'{MAPS[i]}<div class="mt"><small>{date} 한눈에 지도</small><b><mark>{area if i != 1 else "유후인"}</mark></b></div>'
         + ('<div class="mf">1·2번 하카타 버스터미널 출발 → <b>여기는 유후인</b> → 돌아와서 돈카츠 · 분수쇼 · 숙소</div>' if i == 1 else '<div class="mf">번호 순서대로 다녀요 · 위치와 거리는 단순하게 그렸어요</div>'), c, 'mappage')
    for k in range(0, len(cards), 4):
        ch = cards[k:k+4]
        cs = ''.join(f'<div class="card">{pic(p, ic_, c, "예시 사진" if p in ("ramen","sushi","mizutaki","yakiniku","motsunabe","tonkatsu","dorayaki","imokenpi","yatai") else "")}<div class="cx"><b>{t}</b><h3>{n}</h3><p>{d}</p></div></div>' for p, ic_, t, n, d in ch)
        page(f'<h2 class="ttl">{date} {title}</h2><div class="grid {"two" if len(ch) <= 2 else ""}">{cs}</div>', c)

# 주변 명소
NK = [['kushida', 'tochoji'], ['tenso', 'bussan'], ['kego', 'suikyo'], ['gokoku', 'castle']]
NT = [['하카타의 대표 신사', '큰 나무 불상이 있는 절'], ['물속에 선 신사 문', '초가지붕 문의 옛 절'], ['텐진 한복판 신사', '‘텐진’ 이름의 유래'], ['숲속의 큰 신사 문', '옛 성터 전망']]
for part in (0, 1):
    cs = ''
    for i in (part*2, part*2+1):
        for j, (n, _, o) in enumerate(NEAR[str(i)]):
            short = n.split(' (')[0]
            warn = '새해 시간 미확인' if '확인하지' in o or '찾지 못' in o or i == 3 else ('참배객 많음' if '참배객' in o else '휴무 없음 안내')
            cs += f'<div class="card">{pic(NK[i][j], "park", DAY[i][0])}<div class="cx"><b style="color:{DAY[i][0]}">{DAY[i][1]}</b><h3>{e(short)}</h3><p>{NT[i][j]} · {warn}</p></div></div>'
    page(f'<h2 class="ttl">근처에 이런 곳도 {part+1}/2</h2><div class="grid">{cs}</div>', '#2b8a5e')

FOOD = [('ramen', 'ramen', '돈코츠 라멘', '돼지뼈 국물'), ('yatai', 'yatai', '야타이', '길거리 포장마차'), ('sushi', 'sushi', '스시', '초밥'), ('tonkatsu', 'tonkatsu', '돈카츠', '두툼한 튀김'),
        ('mizutaki', 'nabe', '미즈타키', '닭 국물 전골'), ('yakiniku', 'meat', '야키니쿠', '고기구이'), ('motsunabe', 'nabe', '모츠나베', '곱창 전골'), ('dorayaki', 'sweet', '도라야키', '팥 팬케이크')]
page('<h2 class="ttl">이건 무슨 음식?</h2><div class="grid food">' + ''.join(f'<div class="card">{pic(k, i, "#c7361f")}<div class="cx"><h3>{n}</h3><p>{d}</p></div></div>' for k, i, n, d in FOOD) + '</div>', '#c7361f')

CALL = [('1/2 점심 하나미도리', '092-738-5583'), ('1/2 저녁 리카엔', '092-752-8833'), ('1/2 간식 치롤', '092-733-4704'), ('1/3 커피 이토', '092-823-0325')]
page('<h2 class="big">가기 전에 전화 한 번</h2><table>' + ''.join(f'<tr><td>{a}</td><td>{b}</td></tr>' for a, b in CALL) + '</table><p class="small">한국에서 걸면 +81 뒤에 맨 앞 0을 빼고. 1/3 저녁 오오야마 본점은 예약을 권합니다.</p>'
     '<div class="tips"><div>' + inner('bus', 0, 0, 64).replace(' x="0" y="0"', '') + '<p>차는 왼쪽<br>오른쪽부터 보기</p></div><div>' + ICON['store'] + '<p>연말연시는<br>일찍 닫아요</p></div><div>' + ICON['bag'] + '<p>면세는 여권<br>공항에서 환급</p></div></div>', '#222')

_old = open(HERE + '/book2.orig.py', encoding='utf-8').read()
BASE = _old[_old.index("CSS = '''")+9:_old.index("'''\nopen(BOOK")]
cred = ''.join(f'<li>{e(META_P[k]["title"][:60])} — {e(META_P[k]["by"] or "작자 미상")} · {e(META_P[k]["lic"])}</li>' for k in used)
page(f'<h2 class="ttl">사진 출처</h2><p class="small">Wikimedia Commons의 자유 이용 사진입니다. 책에 맞게 가장자리를 잘라 썼습니다. 「예시 사진」은 그 가게의 음식이 아닙니다.</p><ul class="cred">{cred}</ul>', '#888')

CSS = BASE + '''
body{color:#1d3461}
.page{background:#f8f1df}
.air{position:absolute;z-index:9;background:repeating-linear-gradient(135deg,#d7302f 0 5mm,#f8f1df 5mm 8mm,#1d3461 8mm 13mm,#f8f1df 13mm 16mm,#c89b3c 16mm 19mm,#f8f1df 19mm 22mm)}
.air.t{left:0;right:0;top:0;height:4mm}.air.b{left:0;right:0;bottom:0;height:4mm}.air.l{top:0;bottom:0;left:0;width:4mm}.air.r{top:0;bottom:0;right:0;width:4mm}
h1,h2,h3,h4,.big,.ttl,.mt b,.tile h3{font-family:"HYHeadLine","HY헤드라인M","Malgun Gothic",sans-serif;font-weight:400}
.hand,.op p,.cx p,.mf,.end,.tile small{font-family:"Malgun Gothic",sans-serif;font-weight:700}
mark{background:linear-gradient(transparent 56%,#ffd23f 56%,#ffd23f 94%,transparent 94%);color:inherit;padding:0 1.5mm}
.stamp{position:absolute;z-index:8;right:9mm;top:9mm;width:34mm;height:34mm;border-radius:50%;background:#d7302f;color:#fff;border:1.2mm double #fff;transform:rotate(9deg);text-align:center;font-size:9pt;font-weight:800;letter-spacing:1px;padding-top:5mm;line-height:1.1;box-shadow:0 2mm 4mm #0004}.stamp b{display:block;font-size:24pt;font-family:"HYHeadLine","HY헤드라인M",sans-serif}
.cover{padding:8mm}.cover>.pic{height:160mm;border:2.5mm solid #fff;box-shadow:0 2mm 5mm #0003;transform:rotate(-1.2deg)}.ct{padding:7mm 0 0}.ct .hand{font-size:17pt;color:#d7302f}.ct h1{font-size:74pt;line-height:1.1;color:#1d3461;margin:0}.ct h4{font-size:34pt;color:#d7302f}
.cstrip{left:9mm;right:9mm;bottom:9mm;height:46mm;gap:4mm}.cstrip .pic{border:2mm solid #fff;box-shadow:0 1.5mm 3mm #0003}.cstrip .pic:nth-child(1){transform:rotate(-3deg)}.cstrip .pic:nth-child(3){transform:rotate(3deg)}
.big{color:#1d3461}.tile{background:#fff;color:#1d3461;border:.8mm solid #1d3461;border-left:5mm solid var(--c);height:51mm}.tile small{color:var(--c);font-size:13pt}
.opener{padding:7mm}.opener>.pic{height:150mm;border:2.5mm solid #fff;box-shadow:0 2mm 5mm #0003}.opener .stamp{top:12mm;right:12mm}
.op{background:none;color:#1d3461;padding:6mm 5mm 0;text-align:center}.op small{font-size:13pt;color:#d7302f;font-weight:800}.op h2{font-size:38pt;margin:1mm 0 4mm}.op p{font-size:16pt}.chips span{background:var(--c);color:#fff}
.tl{gap:3mm;padding:7mm 5mm}.tl li{background:#fff;border:.6mm solid #1d3461;border-top:2.5mm solid var(--c);border-radius:2mm;padding:2mm 0;font-size:12.5pt}
.imap{width:210mm;height:297mm}.mt{background:#fff;color:#1d3461;border:1mm solid #1d3461;box-shadow:2mm 2mm 0 #1d3461;left:10mm;top:10mm}.mt small{color:#d7302f;font-weight:800}.mt b{font-size:25pt}.mf{left:10mm;right:10mm;bottom:7mm;background:#1d3461;border-radius:5mm}
.ttl{color:#1d3461;border-bottom:1mm dashed #1d3461;padding-bottom:2mm}
.card{border-radius:2mm;box-shadow:0 1.5mm 4mm #0002;border:2mm solid #fff}.card .cx{border-top:1.5mm solid var(--c)}.card .pic{height:83mm}.grid.two .card .pic{height:85mm}.food .card .pic{height:42mm}.cx b{font-family:"HYHeadLine","HY헤드라인M",sans-serif;font-weight:400}.cx p{color:#444;font-size:12.5pt}
'''
open(BOOK + '/후쿠오카_그림책.html', 'w', encoding='utf-8').write(f'<!doctype html><html lang="ko"><meta charset="utf-8"><title>후쿠오카 그림책</title><style>{CSS}</style><body>{"".join(pages)}</body></html>')
print('pages', len(pages), 'photos', len(used))
