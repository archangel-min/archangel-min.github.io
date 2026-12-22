/* 추천 상품 목록: 새 상품은 이 배열에 한 줄씩 추가하면 홈과 모든 앱 화면에 자동으로 나옵니다.
   img: /img/products/ 에 넣은 사진 경로, badge: 작은 분홍 라벨(없으면 ''), cat: 홈에서 묶일 섹션 */
window.GL_PRODUCTS=[
 {id:'bubblewrap',name:'국내생산 3중 단열 뽁뽁이',price:'',note:'창문에 물만 뿌려 붙이면 외풍이 확 줄어요',badge:'릴스 속 그 제품',cat:'겨울 꿀템',img:'/img/products/bubblewrap.jpg',url:'https://link.coupang.com/a/jDcCz1twaq',featured:true},
 {id:'foldable-bath',name:'접이식 이동식 욕조',price:'',note:'원룸 욕실에서도 반신욕, 다 쓰면 접어서 보관',badge:'자취생 반신욕템',cat:'겨울 꿀템',img:'/img/products/foldable-bath.jpg',url:'https://link.coupang.com/a/jDcJayEjVQ'},
 {id:'carbon-blanket',name:'한일의료기 탄소열선 전기요',price:'',note:'세탁 가능 · 타이머 · 과열방지, 리뷰 8만 개 스테디셀러',badge:'리뷰 8만+',cat:'겨울 꿀템',img:'/img/products/carbon-blanket.jpg',url:'https://link.coupang.com/a/jGjdAHrgQ0'},
 {id:'food-disposer',name:'한경희 AI 미니큐브 음식물처리기 3L',price:'',note:'건조·분쇄형 저소음, 원룸 주방에도 쏙',badge:'살림 레벨업',cat:'주방 꿀템',img:'/img/products/food-disposer.jpg',url:'https://link.coupang.com/a/jGjhDHW2ea'}
];
window.GL_DISCLOSURE='이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.';
(function(){
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const card=p=>`<a class="pc" href="${esc(p.url)}" target="_blank" rel="sponsored noopener" data-name="${esc(p.name+' '+p.note+' '+p.cat)}">
<div class="pc-img"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy">${p.badge?`<span class="pc-badge">${esc(p.badge)}</span>`:''}</div>
<div class="pc-body"><b>${esc(p.name)}</b><small>${esc(p.note)}</small>${p.price?`<span class="pc-price">${esc(p.price)}</span>`:'<span class="pc-price" style="color:var(--g-blue)">쿠팡에서 보기 ›</span>'}</div></a>`;
 window.GL_card=card;
 document.querySelectorAll('[data-gl-picks]').forEach(el=>{
  const list=window.GL_PRODUCTS.slice(0,+el.dataset.glPicks||4);
  el.innerHTML=`<div class="glp"><div class="glp-h"><h2>오늘의 추천템</h2><a href="/#shop">전체 보기</a></div><div class="pc-grid${list.length===1?' one':''}">${list.map(card).join('')}</div><p class="glp-dis">${GL_DISCLOSURE}</p></div>`;
 });
})();
