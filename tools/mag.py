import json, sys, os, html, shutil

ROOT = sys.argv[1]
BOOK = ROOT + '/1안_그림책'
OUT = ROOT + '/2안_매거진'
os.makedirs(OUT + '/photo', exist_ok=True)
M = json.load(open(BOOK + '/사진/meta.json', encoding='utf-8'))
used = []

def img(key, pos='50% 50%'):
    assert key in M, key
    if key not in used: used.append(key)
    shutil.copy(f'{BOOK}/사진/{key}.jpg', f'{OUT}/photo/{key}.jpg')
    return f'<img src="photo/{key}.jpg" style="object-position:{pos}">'

def ph(key, style, pos='50% 50%', alt=False):
    a = '<em class="alt">대체 이미지</em>' if alt else ''
    return f'<figure style="{style}">{img(key, pos)}{a}</figure>'

pages = []
def page(cls, body, no=True):
    n = len(pages) + 1
    f = f'<footer><span>FUKUOKA TRAVEL JOURNAL</span><span>{n:02d}</span></footer>' if no else ''
    pages.append(f'<section class="p {cls}" id="p{n}">{body}{f}</section>')

def rows(items):
    return '<ul class="rows">' + ''.join(f'<li><b>{t}</b><div><strong>{n}</strong><span>{d}</span></div></li>' for t, n, d in items) + '</ul>'

# 지도 (단순화)
def citymap(dark=False, routes=False):
    land, sea, line, ink = ('#24304a', '#1a2338', '#c9bfa8', '#f4efe4') if dark else ('#ece5d6', '#cfd8da', '#8f8673', '#23252b')
    s = f'<svg viewBox="0 0 920 520"><rect width="920" height="520" fill="{land}"/>'
    s += f'<path d="M0 0H920V70C820 120 760 60 690 120S560 100 500 150S390 110 330 160S180 130 110 190S30 170 0 200Z" fill="{sea}"/>'
    s += f'<path d="M560 130C540 210 610 260 575 330S590 450 540 520" fill="none" stroke="{sea}" stroke-width="16"/>'
    s += f'<ellipse cx="290" cy="340" rx="62" ry="48" fill="{sea}"/>'
    s += f'<path d="M905 420C820 390 760 330 700 300S590 290 500 300S380 300 290 290S190 250 130 215" fill="none" stroke="{line}" stroke-width="2.5" stroke-dasharray="2 8"/>'
    spots = [(130, 215, '모모치', '01.03', 'below'), (290, 340, '오호리', '01.03', 'below'), (478, 300, '텐진', '01.02', 'below'), (590, 265, '나카스', '12.31', 'above'), (700, 300, '하카타', '12.31', 'below'), (860, 405, '공항', '01.04', 'below')]
    for x, y, n, d, w in spots:
        ty = y + 42 if w == 'below' else y - 46
        s += f'<circle cx="{x}" cy="{y}" r="9" fill="#b5452f"/><circle cx="{x}" cy="{y}" r="19" fill="none" stroke="#b5452f" stroke-width="1.5"/>'
        s += f'<text x="{x}" y="{ty}" text-anchor="middle" font-size="24" font-weight="700" fill="{ink}">{n}</text><text x="{x}" y="{ty+22}" text-anchor="middle" font-size="16" fill="#b5452f" font-family="Georgia">{d}</text>'
    s += f'<text x="40" y="60" font-size="17" letter-spacing="6" fill="{ink}" font-family="Georgia">HAKATA BAY</text>'
    s += f'<path d="M700 320L760 490" stroke="#b5452f" stroke-width="2" stroke-dasharray="6 6"/><text x="770" y="495" font-size="20" font-weight="700" fill="{ink}">유후인 01.01</text>'
    return s + '</svg>'

# 1 표지
page('cover', ph('tower', 'inset:0', '62% 40%') + '<div class="shade"></div><div class="mast"><h1>FUKUOKA</h1><p>TRAVEL JOURNAL</p></div>'
     '<div class="side">福岡の五日間</div><div class="cl"><p class="date">12.31 — 01.04</p><p>먹고, 걷고, 바라보는<br>후쿠오카의 새해</p><small>WINTER ISSUE · 2026–2027</small></div>', no=False)

# 2 개요
page('overview', '<header><i>Contents</i><h2>다섯 날,<br>다섯 개의 장면</h2><p>하루에 한 동네. 먹는 일을 가장 앞에 두고,<br>꼭 볼 곳을 그 사이에 놓았습니다.</p></header>'
     f'<div class="mapbox">{citymap()}</div>'
     + rows([('12.31', '하카타 · 나카스', '도착, 라멘, 강변의 밤'), ('01.01', '유후인', '온천 마을로 다녀오는 하루'), ('01.02', '텐진', '점심부터 고기까지, 먹는 날'), ('01.03', '오호리 · 모모치', '호수와 바다, 타워의 노을'), ('01.04', '공항', '아침 비행기로 귀국')]))

# 3 DAY1
page('d1', ph('nakasu', 'left:0;right:0;top:0;height:690px') +
     '<div class="kick"><i>Day One</i><span>12.31 THU</span></div><h2>강에 불이<br>켜지는 밤</h2>' +
     rows([('14:00', '후쿠오카 공항', '직행버스로 하카타역'), ('16:50', '이치란 본점', '돈코츠 라멘과 생맥주'), ('17:40', '나카스 강변', '네온이 비치는 다리 위'), ('18:00', '포장마차 거리', '먹지 않고 구경만'), ('19:00', '하카타 우오가시', '한 해의 마지막 스시')]))

# 4 유후인 특집
page('feature', ph('yufuin', 'inset:0', '60% 50%') + '<div class="shade"></div><div class="ft"><i>Special Feature</i><h2>YUFUIN</h2><p class="jp">由布院</p><p>1월 1일, 시내를 벗어나<br>산 아래 온천 마을로.</p><small>하카타 09:18 → 유후인 11:17 · 고속버스</small></div>')

# 5 유후인 동선
page('yu2', '<div class="kick"><i>Day Two</i><span>01.01 FRI</span></div><h2>호수까지 걷고,<br>발을 담그는 하루</h2>'
     + ph('kinrin', 'left:80px;top:370px;width:620px;height:460px') + '<p class="cap" style="left:730px;top:370px">긴린코<br>金鱗湖<br><br>마을 끝의<br>작은 호수.</p>'
     + ph('ashiyu', 'right:0;top:860px;width:450px;height:300px') + '<p class="cap" style="left:80px;top:1175px;width:900px">유후인역. 1번 홈에 족욕탕(足湯)이 있습니다. 수건을 챙겨 가세요.</p>'
     + '<div style="position:absolute;left:80px;top:862px;width:500px">' + rows([('11:40', '유노츠보 거리', ''), ('12:15', '긴린코', ''), ('13:00', '쿠쿠치 · 점심 소바', ''), ('14:35', '스누피 차야 · 카페', ''), ('15:30', '역 족욕', '')]) + '</div>')

# 6 텐진
page('d3', '<div class="kick"><i>Day Three</i><span>01.02 SAT</span></div><h2 class="xl">TENJIN<br><small>먹는 데 쓰는 하루</small></h2>'
     + ph('yakiniku', 'right:0;top:0;width:470px;height:610px', alt=True) +
     '<div class="timeline">' + rows([('09:20', '키스이마루', '생선 아침 정식 · 확인 필요'), ('12:00', '모토무라 규카츠', '파르코점 · 줄 대비'), ('13:40', '이모야 킨지로 · 링고', '고구마스틱과 애플파이'), ('14:20', '마누 커피', '다이묘의 커피'), ('15:10', '호빵맨 박물관', '16:00 전 입장'), ('17:00', '다이토엔 본점', '야키니쿠 · 예약하고 가기'), ('18:50', '로쿠메이 커피', '지하상가에서 한 잔')]) + '</div>')

# 7 서쪽
top = ph('ohori', 'left:0;top:0;width:1080px;height:600px')
page('d4', top + '<div class="kick" style="top:640px"><i>Day Four</i><span>01.03 SUN</span></div><h2 style="top:690px">물가를 따라<br>서쪽으로</h2>'
     + ph('tower', 'right:80px;top:650px;width:400px;height:270px', '70% 70%') +
     '<div style="position:absolute;left:80px;right:80px;top:950px" class="two">' + rows([('10:00', '다코멕카', '빵 아침'), ('11:30', '오호리 공원', '천천히 산책'), ('13:20', '로열 가든 카페', '보트하우스')]) + rows([('14:50', '모모치 해변', '바다 산책'), ('16:10', '후쿠오카 타워', '17:20 무렵 노을'), ('18:30', '나가마사', '모츠나베')]) + '</div>')

# 8 음식
def dish(key, style, ko, jp, when):
    return ph(key, style, alt=True) + f'<p class="dl" style="{style.split("height")[0]}top:calc({style.split("top:")[1].split(";")[0]} + {style.split("height:")[1]} + 10px)"><b>{ko}</b> <span>{jp}</span><i>{when}</i></p>'
page('food', '<div class="kick"><i>Food Edition</i><span>다섯 날의 식탁</span></div><h2>무엇을 먹을까</h2>'
     + dish('ramen', 'left:80px;top:300px;width:450px;height:255px', '돈코츠 라멘', '豚骨ラーメン', '12.31')
     + dish('sushi', 'left:550px;top:300px;width:450px;height:255px', '스시', '寿司', '12.31')
     + dish('motsunabe', 'left:80px;top:620px;width:450px;height:255px', '모츠나베', 'もつ鍋', '01.03')
     + dish('yakiniku', 'left:550px;top:620px;width:450px;height:255px', '야키니쿠', '焼肉', '01.02')
     + dish('tonkatsu', 'left:80px;top:940px;width:450px;height:255px', '돈카츠', 'とんかつ', '01.01')
     + dish('dorayaki', 'left:550px;top:940px;width:450px;height:255px', '도라야키', 'どら焼き', '01.01'))

# 9 로컬 노트
def note(no, ko, jp, why, src, st):
    return f'<li><b>{no}</b><div><strong>{ko}</strong><em>{jp}</em><p>{why}</p><small>{src}<span>{st}</span></small></div></li>'
page('local', '<div class="kick"><i>Local Notes</i><span>일본어 자료로 고른 곳</span></div><h2>미리 골라 둔<br>네 자리</h2><ol>'
     + note('01', '다코멕카', 'DACOMECCA', '타베로그 빵 백명점 2026에 오른 베이커리 카페.', '타베로그 백명점 목록', '01.03 영업 확인 필요')
     + note('02', '다이토엔 본점', '大東園', '타베로그 야키니쿠 백명점에 오른 곳. 예약하고 가세요.', '가게 공지 · 백명점 목록', '01.02 16:00–23:00')
     + note('03', '나가마사', 'もつ鍋 ながまさ', '1인분 2,050엔. 연말연시는 좌석 예약만 받습니다.', '예약 사이트 핫페퍼', '01.03 17:00–23:00')
     + note('04', '하카타 우오가시', '博多魚がし', '하카타역 지하 1번가의 스시집.', '하카타 1번가 공지', '12.31 11:00–20:00') + '</ol>')

# 10 쇼핑
page('shop', ph('canal', 'left:0;top:0;width:520px;height:1350px', '50% 50%') +
     '<div class="sc"><i>Shopping Guide</i><h2>사기보다,<br>슥 둘러보기</h2>'
     '<dl><dt>TENJIN</dt><dd><b>이와타야 · 파르코</b>01.02 오전, 가볍게 구경</dd><dt>UNDERGROUND</dt><dd><b>텐진 지하상가</b>이모야 킨지로 고구마스틱(芋けんぴ)</dd><dt>NISHIDORI</dt><dd><b>돈키호테 니시도리점</b>과자 · 화장품 · 상비약<br>01.02 영업시간 확인 필요</dd><dt>TAX FREE</dt><dd><b>면세</b>먼저 세금 포함으로 결제하고<br>출국할 때 공항에서 환급. 여권 지참.</dd></dl>'
     '<small>사진은 캐널시티 하카타의 겨울 조명(01.01 밤 방문).</small></div>')

# 11 지도 · 마무리
page('end', '<div class="kick"><i>Map &amp; Route</i><span>12.31 — 01.04</span></div><h2>서쪽 바다에서<br>공항까지</h2>'
     f'<div class="mapbox">{citymap(dark=True)}</div>'
     + rows([('12.31', '공항 → 하카타 → 나카스', '버스 · 도보'), ('01.01', '하카타 ↔ 유후인', '고속버스 약 2시간'), ('01.02', '텐진 ↔ 나카스카와바타', '지하철 · 도보'), ('01.03', '오호리 → 모모치 → 하카타', '지하철 · 버스 · 택시'), ('01.04', '숙소 → 공항 → 부산', '06:30 택시 · 08:55 출발')])
     + '<p class="bye">また、来ます。<span>다시, 올게요.</span></p>')

# 12 출처
cr = ''.join(f'<li>{html.escape(M[k]["title"][:70])}<span>{html.escape(M[k]["by"] or "작자 미상")} · {html.escape(M[k]["lic"])}</span></li>' for k in used)
page('credit', f'<div class="kick"><i>Credits</i><span>PHOTOGRAPHY</span></div><h2>사진 출처</h2><p>Wikimedia Commons의 자유 이용 사진을 화면에 맞게 잘라 사용했습니다.<br>「대체 이미지」는 음식의 종류를 보여 줄 뿐, 방문할 가게의 음식이 아닙니다.</p><ul>{cr}</ul><p>영업 정보는 2026년 12월 28일에 확인한 내용입니다.</p>')

CSS = '''*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;background:#777;font-family:"Noto Sans KR","Malgun Gothic",sans-serif;color:#23252b;word-break:keep-all}
.p{width:1080px;height:1350px;position:relative;overflow:hidden;background:#f5f1e8}
figure{position:absolute;overflow:hidden;background:#ddd}figure img{width:100%;height:100%;object-fit:cover;display:block}.alt{position:absolute;right:10px;bottom:10px;font-style:normal;font-size:17px;letter-spacing:1px;color:#fff;background:#0009;padding:4px 10px}
h1,h2,i,.date,footer,.rows b,.ft small,dt,li>b{font-family:Georgia,"Noto Serif KR",serif}
h2{font-family:"Noto Serif KR",Georgia,serif;font-size:74px;line-height:1.25;font-weight:700;letter-spacing:-2px}i{font-size:32px;color:#9c4a35}
footer{position:absolute;left:80px;right:80px;bottom:34px;display:flex;justify-content:space-between;font-size:16px;letter-spacing:4px;opacity:.55}
.kick{position:absolute;left:80px;top:74px;display:flex;gap:22px;align-items:baseline}.kick span{font-size:19px;letter-spacing:4px}
.rows{list-style:none}.rows li{display:flex;gap:26px;align-items:baseline;border-top:1px solid #23252b33;padding:13px 0}.rows b{width:92px;flex:none;font-size:25px;font-weight:400;color:#9c4a35}.rows strong{font-size:27px;margin-right:14px}.rows span{font-size:21px;color:#6b665c}
.shade{position:absolute;inset:0;background:linear-gradient(#0b102099 0,#0b102000 32%,#0b102000 55%,#0b1020d9 100%)}
.cover{color:#fbf8f0}.mast{position:absolute;left:0;right:0;top:70px;text-align:center}.mast h1{font-size:208px;font-weight:400;letter-spacing:-6px;line-height:1}.mast p{font-size:30px;letter-spacing:20px;margin-top:6px}
.side{position:absolute;right:58px;top:420px;writing-mode:vertical-rl;font-family:"Yu Mincho",serif;font-size:36px;letter-spacing:14px}
.cl{position:absolute;left:76px;bottom:84px}.date{font-size:58px;margin-bottom:18px}.cl p{font-size:38px;line-height:1.5;font-weight:300}.cl small{display:block;margin-top:30px;font-size:18px;letter-spacing:6px;opacity:.8}
.overview header{padding:80px 80px 0}.overview header p{font-size:23px;line-height:1.7;margin-top:18px;color:#6b665c}.overview h2{margin-top:6px}.mapbox{position:absolute;left:80px;width:920px;height:520px}.overview .mapbox{top:420px;height:480px}.overview .mapbox svg{width:920px;height:480px}.overview .rows{position:absolute;left:80px;right:80px;top:930px}.overview .rows li{padding:9px 0}
.d1 .kick{top:730px}.d1 h2{position:absolute;left:80px;top:790px;font-size:62px}.d1 .rows{position:absolute;left:500px;right:80px;top:748px}.d1 .rows li{padding:12px 0;display:block}.d1 .rows b{display:block}.d1 .rows span{display:none}
.d1 .rows li{display:flex;gap:14px}.d1 .rows b{display:inline;width:80px}.d1 .rows strong{font-size:25px}.d1 .rows div{display:block}
.d1 .rows span{display:block}
.feature{color:#fbf8f0}.feature .shade{background:linear-gradient(#0b102055 0,#0b102000 25%,#0b102022 40%,#0b1020d0 62%,#0b1020f2 100%)}.ft{position:absolute;left:76px;bottom:110px}.ft i{color:#e8c9a0}.ft h2{font-size:200px;font-weight:400;letter-spacing:-4px;font-family:Georgia,serif}.ft .jp{font-family:"Yu Mincho",serif;font-size:44px;letter-spacing:20px;margin:-6px 0 30px}.ft p{font-size:34px;line-height:1.6;font-weight:300}.ft small{display:block;margin-top:30px;font-size:22px;letter-spacing:1px}
.yu2 h2{position:absolute;left:80px;top:150px;font-size:62px}.cap{position:absolute;font-size:21px;line-height:1.8;color:#6b665c}.yu2 .rows li{padding:9px 0}.yu2 .rows strong{font-size:23px}.yu2 .rows b{font-size:21px;width:70px}.yu2 footer{color:#23252b}
.d3{background:#1e2638;color:#f4efe4}.d3 i,.d3 .rows b{color:#e0a184}.d3 .rows span{color:#b9b3a4}.d3 .rows li{border-color:#f4efe433;padding:21px 0}.d3 h2.xl{position:absolute;left:80px;top:170px;font-size:104px;font-family:Georgia,serif;font-weight:400}.d3 h2.xl small{font-family:"Noto Serif KR",serif;font-size:36px;letter-spacing:0}.d3 .timeline{position:absolute;left:80px;right:80px;top:660px}.d3 .rows li{padding:17px 0}
.d4 h2{position:absolute;left:80px;font-size:58px}.two{display:flex;gap:50px}.two .rows{flex:1}.two .rows li{gap:14px}.two .rows b{width:72px;font-size:22px}.two .rows strong{font-size:23px;display:block}.two .rows span{font-size:18px}
.food h2{position:absolute;left:80px;top:140px}.food .alt{font-size:15px}.dl{position:absolute;font-size:28px;width:450px}.dl span{font-family:"Yu Mincho",serif;font-size:20px;color:#6b665c;margin-left:6px}.dl i{float:right;font-size:22px}
.local h2{position:absolute;left:80px;top:150px}.local ol{position:absolute;left:80px;right:80px;top:400px;list-style:none}.local li{display:flex;gap:40px;border-top:1px solid #23252b44;padding:28px 0}.local li>b{font-size:54px;font-weight:400;color:#9c4a35;width:80px}.local li>div{flex:1}.local strong{font-size:34px}.local em{font-style:normal;font-family:"Yu Mincho",serif;font-size:22px;color:#6b665c;margin-left:16px}.local p{font-size:23px;margin:8px 0}.local small{display:flex;justify-content:space-between;font-size:18px;color:#6b665c}.local small span{color:#9c4a35}
.sc{position:absolute;left:580px;right:64px;top:84px}.sc h2{font-size:54px;margin:12px 0 40px}.sc dl{border-top:2px solid #23252b}.sc dt{font-size:19px;letter-spacing:4px;color:#9c4a35;margin-top:30px}.sc dd{font-size:21px;line-height:1.7;color:#6b665c}.sc dd b{display:block;font-size:30px;color:#23252b}.sc small{display:block;margin-top:44px;font-size:17px;color:#6b665c;line-height:1.6}.shop footer{left:580px;right:64px;letter-spacing:1px;font-size:14px}
.end{background:#1a2338;color:#f4efe4}.end i,.end .rows b{color:#e0a184}.end .rows span{color:#b9b3a4}.end .rows li{border-color:#f4efe433;padding:10px 0}.end h2{position:absolute;left:80px;top:135px;font-size:62px}.end .mapbox{top:330px}.end .rows{position:absolute;left:80px;right:80px;top:880px}.end .rows b{width:80px;font-size:22px}.end .rows strong{font-size:23px}.end .rows span{font-size:18px}.bye{position:absolute;right:80px;top:150px;font-family:"Yu Mincho",serif;font-size:28px;text-align:right}.bye span{display:block;font-size:19px;margin-top:8px;color:#b9b3a4}
.credit h2{position:absolute;left:80px;top:140px}.credit p{margin:0 80px;font-size:20px;line-height:1.7;color:#6b665c}.credit p:first-of-type{padding-top:290px}.credit ul{list-style:none;margin:30px 80px}.credit li{font-size:16px;padding:8px 0;border-top:1px solid #23252b22}.credit li span{float:right;color:#6b665c}
'''
JS = '<script>const n=location.hash.slice(2);if(n){document.querySelectorAll(".p").forEach(p=>{if(p.id!=="p"+n)p.remove()})}</script>'
open(OUT + '/magazine.html', 'w', encoding='utf-8').write(f'<!doctype html><html lang="ko"><meta charset="utf-8"><title>FUKUOKA TRAVEL JOURNAL</title><style>{CSS}</style><body>{"".join(pages)}{JS}</body></html>')
print('pages', len(pages))
