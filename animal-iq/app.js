/* 동물 아이큐 대전: 동물마다 잘하는 능력 하나로 붙는 여섯 판 */
{
const {$,esc,wait,clamp,rnd,shuf,josa,tone,buzz,dec,share,image}=GP,app=$('#app'),after=$('#after'),K='#12263f';
const e2=(a,b,y,r=9)=>[a,b].map(x=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r*.5}" fill="${K}" stroke="none"/>`).join('');
const A={
fish:`<path d="M140 110l46-40c8 26 8 56 0 82z" fill="#ff7a2e"/><path d="M70 60q30-40 60-8z" fill="#ff7a2e"/><ellipse cx="86" cy="110" rx="72" ry="54" fill="#ff9d3c"/><path d="M96 74q22 36 0 74M122 82q14 28 0 58" fill="none"/><path d="M92 120q18 26 36 8z" fill="#ff7a2e"/><circle cx="54" cy="98" r="17" fill="#fff"/><circle cx="50" cy="99" r="8" fill="${K}" stroke="none"/><ellipse cx="22" cy="124" rx="8" ry="10" fill="#c9301a"/>`,
frog:`<path d="M22 184c0-40 30-54 78-54s78 14 78 54z" fill="#57b947"/><path d="M20 108c0-40 34-52 80-52s80 12 80 52-40 50-80 50-80-10-80-50z" fill="#6fd15c"/><circle cx="56" cy="52" r="28" fill="#6fd15c"/><circle cx="144" cy="52" r="28" fill="#6fd15c"/>${e2(56,144,52,17)}<path d="M36 108q64 44 128 0" fill="none"/><path d="M88 128h24v18q-12 12-24 0z" fill="#ff7d92"/>`,
octo:`<path d="M34 176c-22 14-28-16-10-18M166 176c22 14 28-16 10-18" fill="none"/><path d="M40 92c0-46 26-68 60-68s60 22 60 68c0 26-8 34-8 48 0 20 22 14 22 32-10 16-34 8-40-10-4 28-24 28-34 4-10 24-30 24-34-4-6 18-30 26-40 10 0-18 22-12 22-32 0-14-8-22-8-48z" fill="#b05cd6"/>${e2(76,124,94,15)}<path d="M88 124q12 10 24 0" fill="none"/><circle cx="70" cy="52" r="6" fill="#8a3bb0" stroke="none"/><circle cx="94" cy="42" r="8" fill="#8a3bb0" stroke="none"/><circle cx="126" cy="56" r="6" fill="#8a3bb0" stroke="none"/>`,
crow:`<path d="M34 190c-6-50 20-66 66-66s72 16 66 66z" fill="#34486b"/><circle cx="100" cy="84" r="54" fill="#34486b"/><path d="M84 34l6-22 10 16 12-18 4 24" fill="#34486b"/>${e2(76,124,78,15)}<path d="M80 98c12-10 28-10 40 0l-20 44z" fill="#ffb22e"/><path d="M84 104q16 8 32 0" fill="none"/><path d="M58 60l26 6M142 60l-26 6" />`,
pige:`<path d="M34 190c-8-46 14-62 66-62s74 16 66 62z" fill="#8b9bb3"/><path d="M58 140c10 22 74 22 84 0l-6-20H64z" fill="#39a48c"/><circle cx="100" cy="78" r="50" fill="#aebdd2"/>${[76,124].map(x=>`<circle cx="${x}" cy="72" r="15" fill="#ff8a2e"/><circle cx="${x}" cy="72" r="6" fill="${K}" stroke="none"/>`).join('')}<path d="M88 90h24l-12 28z" fill="#ffd640"/><path d="M90 90q10-12 20 0" fill="#fff"/>`,
chimp:`<path d="M30 190c0-30 24-44 70-44s70 14 70 44z" fill="#4a342b"/><circle cx="34" cy="92" r="24" fill="#e2ab84"/><circle cx="166" cy="92" r="24" fill="#e2ab84"/><path d="M36 92c0-50 28-70 64-70s64 20 64 70c0 46-24 70-64 70S36 138 36 92z" fill="#4a342b"/><path d="M56 88c0-34 34-34 44-16 10-18 44-18 44 16 0 14-6 18-6 28 0 26-18 36-38 36s-38-10-38-36c0-10-6-14-6-28z" fill="#e2ab84"/>${e2(80,120,86,11)}<path d="M94 106v4M106 106v4M76 126q24 18 48 0" fill="none"/>`};
const svg=(k,w='')=>`<svg xmlns="http://www.w3.org/2000/svg" ${w} viewBox="-6 -2 212 200" stroke="${K}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${A[k]}</svg>`;
const FLY=`<svg class="fly" viewBox="0 0 80 80" stroke="${K}" stroke-width="4"><ellipse cx="24" cy="28" rx="20" ry="12" fill="#fff" transform="rotate(30 24 28)"/><ellipse cx="56" cy="28" rx="20" ry="12" fill="#fff" transform="rotate(-30 56 28)"/><ellipse cx="40" cy="46" rx="14" ry="20" fill="${K}"/><circle cx="33" cy="30" r="7" fill="#e8452c"/><circle cx="47" cy="30" r="7" fill="#e8452c"/></svg>`;
const G=[
 {k:'fish',n:'금붕어',t:'기억력',h:'불 켜진 순서대로 누르세요. 하나씩 늘어나고, 틀리면 끝입니다.',s:'3초면 까먹는다고? 그 소문 누가 냈어?',f:'금붕어 기억력이 3초라는 말은 틀렸어요. 훈련받은 금붕어는 배운 것을 몇 달 뒤에도 기억해요.',goal:'순서 5개를 외우면 승리',run:memory},
 {k:'frog',n:'개구리',t:'반응속도',h:'파리가 나타나면 최대한 빨리 누르세요. 다섯 마리. 미리 누르면 벌점입니다.',s:'내 혀는 눈 깜빡임보다 빨라.',f:'개구리는 0.1초도 안 되는 사이에 혀로 먹이를 낚아채요. 사람은 눈으로 보고 손을 움직이는 데만 0.2초 넘게 걸려요.',goal:'평균 0.60초 안이면 승리',run:flies},
 {k:'octo',n:'문어',t:'관찰력',h:'색이 다른 하나가 숨은 문어입니다. 15초 동안 최대한 많이 찾으세요.',s:'나 여기 없다.',f:'문어는 피부 속 색소 주머니를 조여서 순식간에 주변 색으로 변해요. 그런데 정작 대부분의 문어는 색맹으로 알려져 있어요.',goal:'10마리를 찾으면 승리',run:reef},
 {k:'crow',n:'까마귀',t:'추리력',h:'',s:'물병 문제? 우리 집안은 이솝 때부터 했어.',f:'뉴칼레도니아까마귀는 실험에서 뜨는 물건 대신 가라앉는 물건을 골라 물 높이를 올렸어요.',goal:'세 문제를 다 맞히면 승리',run:tubes},
 {k:'pige',n:'비둘기',t:'확률 감각',h:'문 하나 뒤에 새우깡이 있습니다. 여섯 판 합니다.',s:'구구. 난 이거 안 틀려.',f:'처음 고른 문이 맞을 확률은 1/3, 바꾸면 2/3예요. 실험에서 비둘기는 반복 끝에 거의 매번 바꿨는데, 사람은 끝까지 고집을 부렸어요.',goal:'이득인 선택을 5번 하면 승리',run:doors},
 {k:'chimp',n:'침팬지',t:'순간기억',h:'1부터 순서대로 누르세요. 1을 누르는 순간 나머지 숫자가 가려집니다. 두 번 틀리면 끝.',s:'이건 진짜 내가 이겨. 미안.',f:'일본의 침팬지 아유무는 숫자 9개의 자리를 순식간에 외워서, 같은 문제를 푼 대학생들을 이겼어요.',goal:'숫자 7개를 깨면 승리',run:nums}];
let R,friend,cur;
const bub=t=>{const b=$('.bub');if(b)b.textContent=t};
const arena=h=>{$('.arena').innerHTML=h};

function intro(){
 friend=dec();if(friend&&(friend.v.length!==6||friend.v.some(x=>x>100)))friend=null;after.hidden=true;R=null;
 app.innerHTML=`<section id="intro"><h1>동물<br>아이큐 대전</h1><div class="crowd">${G.map(g=>svg(g.k)).join('')}</div><div class="card"><p>${friend?`<b>${esc(friend.n)}</b>님이 도전장을 보냈습니다. 동물 여섯을 상대하고 나면 둘의 뇌를 비교해 드립니다.`:'금붕어한테 지면 창피합니다. 동물마다 제일 잘하는 것 하나로 여섯 판 붙습니다.'}</p><form id="f" novalidate><label class="f">선수 이름<input class="t" id="n" maxlength="8" autocomplete="off" placeholder="별명도 됩니다"></label><p class="err" id="er" role="alert"></p><button class="go">${friend?'도전 받아들이기':'금붕어부터 붙기'}</button></form></div></section>`;
 $('#f').onsubmit=e=>{e.preventDefault();const n=$('#n').value.trim();if(!n)return $('#er').textContent='선수 이름을 적어 주세요.';R={n,s:[],w:[],d:[]};document.activeElement.blur();stage(0)};
}
function stage(i){
 cur=i;const g=G[i];scrollTo(0,0);
 app.innerHTML=`<div class="board">${G.map((x,j)=>`<div class="${j===i?'now':j<i?(R.w[j]?'w':'l'):''}">${svg(x.k)}<b>${j<i?(R.w[j]?'승':'패'):x.n}</b></div>`).join('')}</div><div class="vs">${svg(g.k)}<p class="bub">${g.s}</p></div><section class="arena"><h2>${g.n}와 ${g.t} 대결</h2><p>${g.h?g.h+' ':'그림을 보고 물이 높이 올라올 쪽을 고르세요. 세 문제입니다. '}<b>${g.goal}.</b></p><button class="go" id="s">시작하기</button></section>`;
 $('#s').onclick=()=>{tone(300,.15);document.body.classList.add('run');g.run()};
}
/* 점수 0~100, 승패, 기록 문구 */
async function end(score,win,rec){
 R.s.push(Math.round(clamp(score,0,100)));R.w.push(win);R.d.push(rec);const g=G[cur];await wait(700);document.body.classList.remove('run');scrollTo(0,0);
 win?[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,.25,.3,'triangle',1),i*110)):tone(110,.6,.3,'sawtooth');
 bub(win?['…방금 건 연습이었어.','혀가 꼬였어.','들켰네.','까악. 인정.','구구… 계산기 썼지?','바나나 줄게. 한 판 더.'][cur]:['이걸 져? 나한테?','느려. 파리 다 식겠다.','나 아직 거기 있는데.','까악까악까악.','새우깡은 내 거야.','원래 인간은 못 해.'][cur]);
 arena(`<h2>${win?'이겼습니다':'졌습니다'}</h2><p class="big">${rec}</p><p class="fact">${g.f}</p><button class="go" id="nx">${cur<5?`다음 상대 ${josa(G[cur+1].n,'과','와')} 붙기`:'내 뇌 성분 보기'}</button>`);
 $('#nx').onclick=()=>{tone(300,.12);cur<5?stage(cur+1):result()};
}
async function memory(){
 const seq=[];let best=0;const P=[262,294,330,349,392,440,494,523,587];
 arena(`<h2 id="m">잘 보세요</h2><div class="pond" style="margin-top:14px">${[...Array(9)].map((_,i)=>`<button data-i="${i}" aria-label="물방울 ${i+1}"></button>`).join('')}</div>`);
 const b=[...document.querySelectorAll('.pond button')],pd=$('.pond');
 const lit=async(i,ms)=>{b[i].classList.add('on');tone(P[i],ms/1000,.25,'triangle',1);await wait(ms);b[i].classList.remove('on')};
 for(let k=0;k<2;k++)seq.push(rnd(9));
 for(;;){let n;do n=rnd(9);while(n===seq[seq.length-1]);seq.push(n);$('#m').textContent=`${seq.length}개, 잘 보세요`;pd.dataset.seq='';await wait(600);
  for(const i of seq){await lit(i,360);await wait(130)}$('#m').textContent='따라 누르세요';pd.dataset.seq=seq.join(',');
  const ok=await new Promise(r=>{let k=0;pd.onclick=e=>{const c=e.target.closest('button');if(!c)return;const i=+c.dataset.i;if(i!==seq[k]){pd.onclick=null;c.classList.add('no');b[seq[k]].classList.add('on');tone(90,.4,.4,'sawtooth');buzz(150);return r(false)}lit(i,150);if(++k===seq.length){pd.onclick=null;r(true)}}});
  if(!ok)break;best=seq.length;bub(['오, 좀 하는데.','어라?','너 금붕어지?'][Math.min(2,best-3)]);await wait(450);if(best>=10)break}
 end((best-1)/7*100,best>=5,best?`${best}개 기억`:'0개 기억');
}
async function flies(){
 const ms=[];let foul=0;arena(`<h2 id="m">첫 번째 파리</h2><div class="sky" style="margin-top:10px"><div class="t">기다리세요</div></div>`);const sky=$('.sky'),t=$('.sky .t');
 for(let n=0;n<5;n++){$('#m').textContent=`${n+1}번째 파리`;t.textContent=n?'':'기다리세요';
  const w=900+Math.random()*2200;let early=false;sky.onpointerdown=()=>{if(early)return;early=true;foul++;t.textContent='아직 없어요. 벌점!';tone(90,.3,.3,'sawtooth')};
  await wait(w);t.textContent='';const x=15+Math.random()*70,y=18+Math.random()*64;sky.insertAdjacentHTML('beforeend',FLY);const f=sky.querySelector('.fly');f.style.left=x+'%';f.style.top=y+'%';const t0=performance.now();
  const d=await new Promise(r=>{const to=setTimeout(()=>{sky.onpointerdown=null;r(1500)},1500);sky.onpointerdown=e=>{const q=f.getBoundingClientRect();if(Math.hypot(e.clientX-q.left-q.width/2,e.clientY-q.top-q.height/2)>58)return;clearTimeout(to);sky.onpointerdown=null;r(performance.now()-t0)}});
  f.remove();ms.push(d);t.textContent=d>=1500?'놓쳤습니다':(d/1000).toFixed(2)+'초';tone(d>=1500?90:800,.15,.3,'square');buzz(20);await wait(650)}
 const a=(ms.reduce((x,y)=>x+y,0)/5+foul*60)/1000;end((1.1-a)/.72*100,a<=.6,`평균 ${a.toFixed(2)}초`);
}
async function reef(){
 let n=0,stop=false;arena(`<h2 id="m">0마리</h2><div class="time"><i id="t"></i></div><div class="reef"></div>`);const box=$('.reef');let left=15000,last=performance.now();
 const make=()=>{const z=Math.min(6,2+Math.floor((n+1)/2)),d=Math.max(5,24-n*1.7),h=rnd(360),l=48+rnd(14),a=rnd(z*z),s=rnd(2)?1:-1;box.dataset.a=a;box.style.gridTemplateColumns=`repeat(${z},1fr)`;box.innerHTML=[...Array(z*z)].map((_,i)=>`<button data-i="${i}" aria-label="바위 ${i+1}" style="background:hsl(${h} 58% ${i===a?l+s*d*.62:l}%)"></button>`).join('')};make();
 box.onpointerdown=e=>{const b=e.target.closest('button');if(!b||stop)return;if(b.dataset.i===box.dataset.a){n++;$('#m').textContent=n+'마리';tone(500+n*30,.1,.3,'triangle');make()}else{left-=1500;tone(90,.2,.3,'sawtooth');buzz(80);bub('그건 바위야. 1.5초 뺏는다.')}};
 await new Promise(r=>{const iv=setInterval(()=>{const now=performance.now();left-=now-last;last=now;$('#t')&&($('#t').style.transform=`scaleX(${Math.max(0,left/15000)})`);if(left<=0){clearInterval(iv);stop=true;r()}},50)});
 end(n/15*100,n>=10,`${n}마리 발견`);
}
/* 물병 */
const O={돌:['<path d="M10 40l6-22 18-8 14 14-2 18z" fill="#8a94a6"/>',1],코르크:['<path d="M14 12h32l-4 36H18z" fill="#d9a066"/><path d="M22 22h6M32 32h6" />',0],쇠구슬:['<circle cx="30" cy="32" r="17" fill="#5c6b85"/><path d="M22 26q4-6 10-6" stroke="#fff"/>',1],스티로폼:['<path d="M10 16h40v28H10z" fill="#fff"/><path d="M18 24h2M30 30h2M40 24h2M22 38h2M40 38h2"/>',0],탁구공:['<circle cx="30" cy="30" r="17" fill="#ffb22e"/>',0],벽돌:['<path d="M8 18h44v26H8z" fill="#c9432a"/><path d="M8 31h44M30 18v13M20 31v13M40 31v13"/>',1]};
const tube=(w,lv,inn='',sand=false)=>{const x=80-w/2;return `<svg viewBox="0 0 160 240" stroke="${K}" stroke-width="5" stroke-linejoin="round"><rect x="${x}" y="${220-lv}" width="${w}" height="${lv}" fill="${sand?'#e0b64c':'#3da5f4'}" stroke="none" class="wa"/>${inn}<path d="M${x} 16v204h${w}V16" fill="none"/><g transform="translate(0 ${sand?205-lv:212-lv})"><path d="M72 4q8-14 16 0t-6 8" fill="none" stroke="#e8452c" stroke-width="7" stroke-linecap="round"/></g></svg>`};
async function tubes(){
 let pt=0;
 arena(`<h2>벌레를 꺼내려면?</h2><p>물에 넣을 물건 <b>3개</b>를 고르세요.</p><div class="tubes"></div><div class="objs">${shuf(Object.keys(O)).map(k=>`<button data-k="${k}" data-ok="${O[k][1]}"><svg viewBox="0 0 60 60" stroke="${K}" stroke-width="4" fill="none">${O[k][0]}</svg>${k}</button>`).join('')}</div>`);
 const got=[],tb=$('.tubes');let lv=80;const draw=()=>{let s=0,fl=0;tb.innerHTML=tube(76,lv,got.map(k=>O[k][1]?`<g transform="translate(${50+(s%2)*4} ${172-28*s++}) scale(.95)">${O[k][0]}</g>`:`<g transform="translate(${44+fl++*13} ${186-lv}) scale(.7)">${O[k][0]}</g>`).join(''))};draw();
 await new Promise(r=>$('.objs').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled||got.length>2)return;const k=b.dataset.k;got.push(k);b.disabled=true;lv+=O[k][1]?40:6;draw();tone(O[k][1]?120:500,.3);bub(O[k][1]?'퐁당. 물이 올라온다.':`${josa(k,'은','는')} 뜨잖아. 까악.`);if(got.length===3)r()});
 const ok=got.every(k=>O[k][1]);if(ok)pt++;await wait(1000);
 const two=async(t,d,a,b,right,why)=>{arena(`<h2>${t}</h2><p>${d}</p><div class="tubes"><button data-i="0" data-ok="${+(right===0)}">${a[0]}${a[1]}</button><button data-i="1" data-ok="${+(right===1)}">${b[0]}${b[1]}</button></div><p id="w" style="min-height:3.2em;font-weight:700"></p>`);
  const i=await new Promise(r=>$('.tubes').onclick=e=>{const x=e.target.closest('button');if(x){$('.tubes').onclick=null;r(+x.dataset.i)}});const g=i===right;if(g)pt++;tone(g?700:90,.3);$('#w').textContent=(g?'맞습니다. ':'아닙니다. ')+why;await wait(2600)};
 await two('똑같은 돌 하나를 넣는다면?','벌레가 더 높이 올라올 병을 누르세요.',[tube(104,90),'넓은 병'],[tube(46,90),'좁은 병'],1,'같은 돌이면 좁은 병의 물이 더 많이 올라갑니다.');
 await two('이번에는?','한쪽은 모래, 한쪽은 물입니다. 돌을 넣어 벌레를 올릴 병은?',[tube(70,80),'물'],[tube(70,130,'',true),'모래'],0,'모래 위에 돌을 얹어도 벌레는 올라오지 않습니다.');
 end(pt/3*100,pt===3,`3문제 중 ${pt}개`);
}
async function doors(){
 let sw=0,hit=0;const SNACK=`<svg viewBox="0 0 80 90" stroke="${K}" stroke-width="4"><path d="M14 14h52l6 66H8z" fill="#ffb22e"/><path d="M24 40q14-14 32 0t-6 26" fill="none" stroke="#e8452c" stroke-width="8"/></svg>`;
 for(let n=0;n<6;n++){const p=rnd(3);arena(`<h2>${n+1}번째 판</h2><p id="m">새우깡이 있을 것 같은 문을 고르세요.</p><div class="doors">${[1,2,3].map(i=>`<button data-i="${i-1}">${i}</button>`).join('')}</div><div id="c" style="min-height:70px"></div><p style="font-weight:700">새우깡 ${hit}봉지</p>`);
  const D=[...document.querySelectorAll('.doors button')];const a=await new Promise(r=>$('.doors').onclick=e=>{const b=e.target.closest('button');if(b){$('.doors').onclick=null;r(+b.dataset.i)}});
  D[a].classList.add('pick');tone(300,.12);await wait(450);const o=shuf([0,1,2].filter(i=>i!==a&&i!==p))[0],oth=3-a-o;D[o].classList.add('open');D[o].textContent='꽝';tone(160,.25);
  $('#m').innerHTML=`${o+1}번은 꽝이었습니다. <b>${oth+1}번으로 바꿀까요?</b>`;$('#c').innerHTML='<div class="two"><button class="go alt" id="k">그대로 두기</button><button class="go" id="x">문 바꾸기</button></div>';
  const s=await new Promise(r=>{$('#k').onclick=()=>r(false);$('#x').onclick=()=>r(true)});if(s)sw++;const f=s?oth:a;D.forEach(d=>d.classList.remove('pick'));D[f].classList.add('pick');$('#c').innerHTML='';await wait(300);D.forEach((d,i)=>{d.classList.add('open');d.innerHTML=i===p?SNACK:'꽝'});const w=f===p;if(w)hit++;tone(w?800:90,.25);buzz(w?30:0);$('#m').innerHTML=w?'<b>새우깡을 찾았습니다.</b>':'<b>빈손입니다.</b>';await wait(1150)}
 end(sw/6*100,sw>=5,`6번 중 ${sw}번 바꿈`);
}
async function nums(){
 let n=4,miss=0,best=0;
 while(miss<2&&n<=9){const c=shuf([...Array(25).keys()]).slice(0,n);arena(`<h2 id="m">숫자 ${n}개</h2><p>${miss?'한 번 틀렸습니다. 기회 한 번 남았어요.':'충분히 외운 뒤 1을 누르세요.'}</p><div class="nums">${[...Array(25)].map((_,i)=>c.includes(i)?`<button data-n="${c.indexOf(i)+1}" aria-label="칸 ${i+1}">${c.indexOf(i)+1}</button>`:'<i></i>').join('')}</div>`);
  const B=[...document.querySelectorAll('.nums button')];
  const ok=await new Promise(r=>{let k=1;$('.nums').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(+b.dataset.n!==k){if(k===1)return bub('1부터야, 인간.');$('.nums').onclick=null;B.forEach(x=>x.classList.remove('m'));b.classList.add('no');tone(90,.4,.4,'sawtooth');buzz(150);return r(false)}if(k===1)B.forEach(x=>x.classList.add('m'));b.classList.add('d');tone(300+k*50,.1,.3,'triangle');if(k++===n){$('.nums').onclick=null;r(true)}}});
  if(ok){best=n;n++;bub(best>=7?'너 혹시 침팬지야?':best>=5?'제법인데?':'그 정도는 아기도 해.');await wait(500)}else{miss++;await wait(1300)}}
 end((best-2)/7*100,best>=7,best?`${best}개 성공`:'0개 성공');
}
/* 뇌 성분 */
const PRE={fish:'금붕어의 기억',frog:'개구리의 반사신경',octo:'문어의 눈',crow:'까마귀의 잔머리',pige:'비둘기의 확률 감각',chimp:'침팬지의 스냅사진 기억'},COL={fish:'#ff9d3c',frog:'#6fd15c',octo:'#b05cd6',crow:'#34486b',pige:'#aebdd2',chimp:'#8a5a44'};
const TT=['금붕어 밑에서 인턴 중','어항 반장','동물원 수습 사육사','숲속 중간고사 통과','정글 상위권 학생','까마귀도 존댓말 하는 인간','먹이사슬 전교 1등'];
function brain(pc){let x=26,o='';const w=348;pc.forEach(([k,p])=>{const q=w*p/100;o+=`<rect x="${x}" y="0" width="${q+1}" height="230" fill="${COL[k]}"/>`;x+=q});
 const d='M60 176c-40-6-46-54-20-72-10-40 34-70 66-54 18-34 72-38 94-12 30-22 78-10 86 20 40-2 62 38 46 66 24 26 6 68-32 66-14 26-58 30-78 10-22 20-66 18-82-4-28 16-66 8-80-20z';
 return `<svg class="brain" xmlns="http://www.w3.org/2000/svg" width="800" height="460" viewBox="0 0 400 230"><defs><clipPath id="bc"><path d="${d}"/></clipPath></defs><g clip-path="url(#bc)">${o}</g><path d="${d}M106 50c-8 22 6 34 24 30M200 38c-14 18-8 40 14 44M286 58c-22 4-28 26-14 42M40 104c22-8 40 2 42 22M140 196c-6-26 14-40 36-30M222 200c-8-22 4-40 30-38M332 124c-20-8-40 0-44 18M140 110c20-14 46-6 50 14" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
function result(){
 const tot=R.s.reduce((a,b)=>a+b,0),w=R.w.filter(Boolean).length,iq=Math.round(55+tot/6*.95);
 const base=R.s.map(x=>x+4),bs=base.reduce((a,b)=>a+b,0);let pc=G.map((g,i)=>[g.k,Math.round(base[i]/bs*100)]).sort((a,b)=>b[1]-a[1]);pc[0][1]+=100-pc.reduce((a,b)=>a+b[1],0);
 const nm=k=>G.find(g=>g.k===k).n;
 app.innerHTML=`<div class="board" style="margin-bottom:0">${G.map((x,j)=>`<div class="${R.w[j]?'w':'l'}">${svg(x.k)}<b>${R.w[j]?'승':'패'}</b></div>`).join('')}</div><section id="res"><p class="who">${esc(R.n)} 선수, 6전 ${w}승 ${6-w}패</p><h1>${TT[w]}</h1><div class="iq"><b>${iq}</b><span>대전 지수<br>최고 150</span></div>
${friend?fr(friend):''}${brain(pc)}<h2>뇌 성분 검사 결과</h2><p style="margin:4px 0 16px">${pc.slice(0,3).map(([k,p])=>`${nm(k)} ${p}%`).join(', ')}. ${PRE[pc[0][0]]}에 ${josa(PRE[pc[1][0]],'을','를')} 섞은 인간입니다.</p>
<ul class="parts">${G.map((g,i)=>`<li>${svg(g.k)}<b>${g.t}</b><em class="${R.w[i]?'w':'l'}">${R.w[i]?'승':'패'} ${R.s[i]}점</em><span>${R.d[i]}</span></li>`).join('')}</ul><div class="acts"><button class="go" id="sh">친구에게 도전장 보내기</button><div class="two"><button class="go alt" id="im">뇌 이미지 저장</button><button class="go alt" id="re">다시 붙기</button></div></div></section>`;
 scrollTo(0,0);after.hidden=false;
 $('#sh').onclick=()=>share('동물 아이큐 대전',`${R.n}: 동물 여섯과 붙어서 ${w}승, 대전 지수 ${iq}. 너는 금붕어 이길 수 있어?`,[R.n,...R.s]);
 $('#re').onclick=()=>{intro();scrollTo(0,0)};
 $('#im').onclick=()=>image('동물아이큐대전','Jua',async k=>{k.rect('#ffd640',0,0,1080,1920);k.text(`${R.n} 선수, 6전 ${w}승 ${6-w}패`,80,140,46,K,{bold:true});k.text(TT[w],76,250,104,K,{disp:true});k.text(String(iq),70,520,280,'#c9301a',{disp:true});k.text('대전 지수',620,440,48,K,{bold:true});k.text('최고 150',620,505,48,K,{bold:true});
  await k.pic(brain(pc),110,570,860,494);k.rect('#7bc043',0,1110,1080,810);k.rect(K,0,1110,1080,10);
  for(let i=0;i<6;i++){const x=70+(i%3)*330,y=1150+Math.floor(i/3)*290;await k.pic(svg(G[i].k,'width="400" height="378"'),x+40,y,190,180);k.text(`${G[i].t} ${R.s[i]}`,x+135,y+232,44,K,{al:'center',disp:true,w:310})}
  k.text('너는 금붕어 이길 수 있어?',540,1800,60,K,{al:'center',disp:true});k.text('archangel-min.github.io/animal-iq',540,1865,36,K,{al:'center',bold:true})});
}
function fr(f){const a=f.v.reduce((x,y)=>x+y,0),b=R.s.reduce((x,y)=>x+y,0),i=Math.round(55+a/6*.95);return `<div class="vsf"><h2>${a===b?'비겼습니다':esc(josa(a>b?f.n:R.n,'이','가'))+' 이겼습니다'}</h2><div><b>${esc(f.n)}</b><span>종목</span><b>${esc(R.n)}</b></div>${G.map((g,j)=>`<div><span class="${f.v[j]>R.s[j]?'hi':''}">${f.v[j]}</span><span>${g.t}</span><span class="${R.s[j]>f.v[j]?'hi':''}">${R.s[j]}</span></div>`).join('')}<div><b>${i}</b><span>대전 지수</span><b>${Math.round(55+b/6*.95)}</b></div></div>`}
addEventListener('hashchange',()=>{if(!R)intro()});
intro();
}
