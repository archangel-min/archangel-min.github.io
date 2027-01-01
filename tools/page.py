"""놀거리 페이지의 index.html 틀을 만든다. 사용: python3 tools/page.py"""
PAGES={
 'bomb':('궁합 폭탄','둘이서 폰 하나를 잡고 폭탄을 해체하세요. 동시에 누르기, 텔레파시, 배신 유혹까지. 말이 아니라 손가락으로 재는 궁합.','폰 하나에 손가락 둘. 터지면 안 맞는 겁니다.','#ff4f79','두 사람의 이름과 기록은 어디에도 전송하거나 저장하지 않아요.'),
 'animal-iq':('동물 아이큐 대전','금붕어, 개구리, 문어, 까마귀, 비둘기, 침팬지와 여섯 판 붙는 지능 대결. 당신의 뇌는 어느 동물에 가까울까요?','금붕어한테 지면 창피합니다. 6종과 지능 대결.','#9fdcff','재미로 겨루는 게임이고 실제 지능 검사가 아니에요. 이기는 기준은 게임에 맞춰 정했어요. 도전장 링크에는 이름과 점수만 담겨요.'),
 'dokkaebi':('도깨비 전당포','아침잠도 흑역사도 맡아 드립니다. 도깨비와 흥정해서 받은 엽전으로 2027년 운을 사 가세요.','내 것을 맡기고 2027년 운을 사 오세요.','#35124a','재미로 보는 운세예요. 실제 돈은 오가지 않아요. 이름은 어디에도 저장하지 않고, 전당포 링크에는 이름과 맡긴 물건만 담겨요.'),
}
for k,(t,d,o,c,f) in PAGES.items():
    open(f'{k}/index.html','w').write(f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{t}</title>
<meta name="description" content="{d}">
<meta property="og:type" content="website"><meta property="og:title" content="{t}"><meta property="og:description" content="{o}"><meta property="og:url" content="https://archangel-min.github.io/{k}/"><meta property="og:image" content="https://archangel-min.github.io/img/og-{k}.png"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="{c}">
<link rel="icon" href="/img/icon-192.png">
<link rel="stylesheet" href="/assets/site.css">
<link rel="stylesheet" href="/assets/play.css">
<link rel="stylesheet" href="app.css">
</head>
<body>
<header class="bar"><a href="/">갓생 랩 홈</a><button id="snd" aria-pressed="true">소리 켜짐</button></header>
<main id="app"></main>
<div id="after" hidden>
 <div data-gl-picks="4"></div>
 <footer>{f}<br><a href="/">다른 놀거리 보기</a><a href="/privacy.html">개인정보처리방침</a></footer>
</div>
<div id="toast" role="status"></div>
<script src="/assets/play.js"></script>
<script src="app.js"></script>
<script src="/assets/ui.js" defer></script>
<script src="/assets/products.js" defer></script>
<script src="/assets/visit.js" defer></script>
</body>
</html>
''')
