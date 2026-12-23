/* 도깨비 전당포: 맡기고, 흥정하고, 따고, 2027년 운을 산다 */
{
const {$,esc,wait,clamp,rnd,shuf,josa,tone,boom,buzz,dec,share,image}=GP,app=$('#app'),after=$('#after'),K='#22082f';
const GOB=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 300" width="640" height="600" stroke="${K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M24 304c0-58 54-78 136-78s136 20 136 78z" fill="#ffb02e"/><path d="M116 230l44 60 44-60" fill="#fff"/><path d="M160 262v40" /><path d="M262 300l-14-96c-2-20 14-34 34-32 20 2 32 18 26 38l-20 92z" fill="#a14a1d"/><g fill="#ffd23f"><circle cx="268" cy="196" r="7"/><circle cx="290" cy="208" r="7"/><circle cx="270" cy="224" r="7"/></g><circle cx="262" cy="272" r="22" fill="#36b7a8"/>
<g class="hd"><path d="M66 130l-34-26 6 44 24 20zM254 130l34-26-6 44-24 20z" fill="#36b7a8"/><path d="M58 122C50 70 92 40 160 40s110 30 102 82c18 60-24 128-102 128S40 182 58 122z" fill="#36b7a8"/><path d="M58 124c-14-40-6-58 8-74 4 12 8 14 14 14 0-20 14-34 30-40 0 12 4 18 12 20 6-16 22-26 38-28 16 2 32 12 38 28 8-2 12-8 12-20 16 6 30 20 30 40 6 0 10-2 14-14 14 16 22 34 8 74-20-32-56-42-102-42S78 92 58 124z" fill="#8f1409"/><path d="M144 46c0-20 6-34 20-42 6 14 12 26 12 42z" fill="#ffe9bd"/>
<circle cx="116" cy="136" r="28" fill="#fff"/><circle cx="204" cy="136" r="28" fill="#fff"/><g class="pu"><circle cx="116" cy="136" r="11" fill="${K}"/><circle cx="204" cy="136" r="11" fill="${K}"/><circle cx="120" cy="131" r="3.5" fill="#fff" stroke="none"/><circle cx="208" cy="131" r="3.5" fill="#fff" stroke="none"/></g>
<path class="brow bl" d="M80 104q32-20 62-2" stroke-width="13" fill="none"/><path class="brow br" d="M240 104q-32-20-62-2" stroke-width="13" fill="none"/><path d="M136 164c-6-20 54-20 48 0 10 16-58 16-48 0z" fill="#2a9789"/><circle cx="84" cy="176" r="14" fill="#ff7a8a" stroke="none" opacity=".7"/><circle cx="236" cy="176" r="14" fill="#ff7a8a" stroke="none" opacity=".7"/>
<g class="m m0"><path d="M104 190q56 24 112 0-8 46-56 46t-56-46z" fill="#5c0d14"/><path d="M120 197l6 16 14-10M200 197l-6 16-14-10M152 202h16v12h-16z" fill="#fff"/></g><g class="m m1"><path d="M112 220q48-30 96 0-8 12-48 12t-48-12z" fill="#fff"/><path d="M136 208v22M160 205v27M184 208v22"/></g><ellipse class="m m2" cx="160" cy="212" rx="18" ry="22" fill="#5c0d14"/></g></svg>`;
const LAN=`<svg viewBox="0 0 60 130" stroke="${K}" stroke-width="4"><path d="M30 0v34"/><path d="M12 34h36v8H12zM12 96h36v8H12z" fill="#8f1409"/><path d="M14 42h32c12 16 12 38 0 54H14c-12-16-12-38 0-54z" fill="#ff9a2e"/><path d="M30 42v54M20 42c-6 18-6 36 0 54M40 42c6 18 6 36 0 54" fill="none" stroke-width="2.5"/><path d="M30 104v22" stroke="#ffd23f"/></svg>`;
const WISP=bad=>`<svg viewBox="0 0 66 78" stroke="#fff" stroke-width="3"><path d="M33 4c4 16 26 22 26 44 0 16-12 26-26 26S7 64 7 48c0-12 8-16 10-28 6 4 10 8 10 14 6-8 8-18 6-30z" fill="${bad?'#ff4b2e':'#4fe3d6'}"/><circle cx="25" cy="48" r="4" fill="${K}" stroke="none"/><circle cx="41" cy="48" r="4" fill="${K}" stroke="none"/><path d="${bad?'M24 61q9-8 18 0M18 38l10 5M48 38l-10 5':'M25 57q8 8 16 0'}" fill="none" stroke="${K}"/></svg>`;
/* [이름, 값, 저울 무게, 맡길 때 도깨비 말, 2027년에 생기는 일] */
const PAWN=[['아침잠',42,3,'새것이네. 쓸 줄도 모르나?','알람 1분 전에 눈이 떠집니다. 주말에도요.'],['머리숱',58,1,'가볍지만 비싸지. 요즘 시세가 좋아.','바람 부는 날 정수리가 유난히 시원합니다.'],['흑역사',50,9,'아이고, 뭐가 이리 무거워!','새벽 2시마다 떠오르던 장면이 도깨비 꿈에 나옵니다. 이득입니다.'],['읽씹할 용기',36,2,'소심하게도 생겼다.','모든 톡에 30초 안에 답하게 됩니다. 단톡방까지요.'],['탕수육 소스 결정권',30,4,'부먹이든 찍먹이든 이제 내 맘.','1년 동안 소스는 남이 정한 대로 먹습니다.'],['옛 애인 번호',46,6,'이걸 아직도 갖고 있었어?','취해도 연락할 번호가 없습니다. 아침이 평화롭습니다.'],['웃음 참는 힘',34,2,'장례식장 갈 땐 빌려줄게.','제일 조용한 순간마다 웃음이 터집니다.'],['계산대 앞 침착함',28,3,'벌써 식은땀이 나는데?','카드 꽂는 방향을 매번 틀립니다.'],['맛집 줄 설 인내심',38,5,'다 닳았네. 그래도 받아 주지.','웨이팅 두 팀이면 돌아섭니다. 대신 숨은 맛집을 찾습니다.']];
/* [이름, 값, 설명, 샀을 때, 안 샀을 때] */
const LUCK=[['연애운',70,'마음이 통하는 사람','먼저 온 연락 하나가 봄부터 길어집니다. 답장은 짧게, 약속은 빨리 잡으세요.','연애운: 고양이에게만 인기가 있습니다.'],['재물운',90,'들어와서 안 나가는 돈','잊고 있던 돈이 돌아오고, 여름 지나 수입 구멍이 하나 더 생깁니다.','재물운: 월급날에만 부자입니다.'],['합격·승진운',80,'시험, 면접, 평가','준비한 데서 문제가 나옵니다. 준비를 안 하면 나올 데가 없습니다.','합격운: 실력으로만 붙어야 합니다.'],['건강운',55,'잘 자고 덜 아픈 몸','계단이 덜 미워집니다. 물 한 잔이 보약처럼 듣는 해입니다.','건강운: 영양제 이름만 늘어납니다.'],['사람운',45,'귀인은 오고 진상은 가고','도와주는 사람이 셋 나타납니다. 그중 하나는 이미 아는 사람입니다.','사람운: 단톡방만 하나 더 생깁니다.'],['먹을복',30,'어딜 가도 맛있음','아무 데나 들어가도 맛집입니다. 서비스 만두가 따라옵니다.','먹을복: 배달 앱 최소 주문에 늘 천 원 모자랍니다.'],['정체불명 보따리',20,'도깨비도 뭔지 모름','','']];
const BAG=['길에서 아는 노래만 나오는 운','엘리베이터가 늘 1층에 와 있는 운','우산을 두고 나오면 비가 그치는 운','뽑기 기계가 두 번 만에 뽑히는 운','충전기를 빌려주는 사람이 늘 있는 운'];
let S,friend;
const say=(t,f='')=>{$('#say').textContent=t;$('.gob').className='gob '+f};
const desk=(h,tight)=>{$('#desk').innerHTML=h;document.body.classList.toggle('tight',!!tight)};
const money=n=>{S.m=Math.max(0,S.m+n);const el=$('#purse');el.textContent=S.m+'냥';if(n)tone(n>0?900:120,.15,.25,'triangle')};
const go=async(f,ms=1300)=>{document.querySelectorAll('#desk button').forEach(b=>b.disabled=true);await wait(ms);scrollTo(0,0);f()};
addEventListener('pointermove',look);addEventListener('pointerdown',look);
function look(e){const g=$('.gob'),p=g&&g.querySelector('.pu');if(!p)return;const r=g.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height*.45,d=Math.hypot(dx,dy)||1,m=Math.min(14,d/9);p.setAttribute('transform',`translate(${(dx/d*m).toFixed(1)} ${(dy/d*m).toFixed(1)})`)}

function intro(){
 friend=dec();if(friend&&(friend.v.length!==3||friend.v.some(x=>!PAWN[x])))friend=null;S=null;after.hidden=true;document.body.classList.remove('done');
 app.innerHTML=`<div id="shop"><div class="lan l">${LAN}</div><div class="lan r">${LAN}</div><div class="gob">${GOB.replace('width="640" height="600"','')}</div><div id="say" role="status"></div></div><div class="counter"><span>내 주머니</span><b id="purse">0냥</b></div><section id="desk"></section>`;
 say(friend?`${friend.n} 물건 사러 왔나?`:'어서 와. 자정까지만 열어.');
 desk(`<h1>도깨비<br>전당포</h1><p>${friend?`<b>${esc(friend.n)}</b>님이 맡기고 간 <b>${esc(PAWN[friend.v[0]][0])}</b>, 아직 안 팔렸습니다. 장터에서 살 수 있어요.`:'아침잠도 흑역사도 맡아 드립니다. 받은 엽전으로 2027년 운을 사 가세요.'}</p><form id="f" novalidate><label class="f">손님 이름<input class="t" id="n" maxlength="8" autocomplete="off" placeholder="별명도 됩니다"></label><p class="err" id="er" role="alert"></p><button class="go">문 열고 들어가기</button></form>`);
 $('#f').onsubmit=e=>{e.preventDefault();const n=$('#n').value.trim();if(!n){say('이름도 없이 거래를 해?','mad');return $('#er').textContent='손님 이름을 적어 주세요.'}S={n,m:0,buy:[]};document.activeElement.blur();tone(200,.3);scrollTo(0,0);pawn()};
}
/* 1. 저울 */
function pawn(){
 say('뭘 맡길래? 세 개만 받는다.');
 desk(`<h2>맡길 물건 고르기</h2><p>맡긴 건 2027년 내내 도깨비가 씁니다.</p><svg class="scale" viewBox="0 0 320 130" stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M160 26v88M120 118h80" stroke-width="9"/><g class="beam"><path d="M50 26h220"/><path d="M50 26L22 78h56zM270 26l-28 52h56z" fill="none"/><path d="M16 78h68q-6 22-34 22T16 78z" fill="#ffd23f"/><path d="M236 78h68q-6 22-34 22t-34-22z" fill="#4fe3d6"/><path d="M256 78V58h28v20z" fill="#5c6b85"/></g><circle cx="160" cy="24" r="9" fill="#d9371e"/></svg><div class="goods">${PAWN.map((p,i)=>`<button data-i="${i}" aria-pressed="false">${p[0]}</button>`).join('')}</div><button class="go" id="s" disabled>세 개를 골라 주세요</button>`,true);
 const sel=[];const tilt=()=>$('.beam').style.transform=`rotate(${clamp(9-sel.reduce((a,i)=>a+PAWN[i][2],0)*1.5,-15,9)}deg)`;tilt();
 $('.goods').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,k=sel.indexOf(i);if(k>=0)sel.splice(k,1);else{if(sel.length>2)return say('욕심은. 세 개라니까.','sus');sel.push(i);say(PAWN[i][3],PAWN[i][2]>5?'wow':'')}b.setAttribute('aria-pressed',k<0);tone(k<0?220-PAWN[i][2]*8:300,.2);tilt();$('#s').disabled=sel.length<3;$('#s').textContent=sel.length<3?`${3-sel.length}개 더 골라 주세요`:'이대로 맡기기'};
 $('#s').onclick=()=>{S.p=[...sel];say('자, 값을 매겨 볼까.','sus');go(deal,1000)};
}
/* 2. 흥정: 참을성은 숨겨져 있고 표정으로만 드러난다 */
function deal(){
 const base=S.p.reduce((a,i)=>a+PAWN[i][1],0);let v=Math.round(base*.7),pat=3+rnd(5),n=0;S.push=0;S.bust=false;
 say(`${v}냥. 더는 못 줘.`);
 desk(`<h2>흥정하기</h2><p>더 부를 수 있습니다. 다만 도깨비가 폭발하면 값이 반 토막 납니다. 표정을 잘 보세요.</p><p class="price" id="v">${v}냥</p><div class="two"><button class="go alt" id="a">더 주세요</button><button class="go" id="b">이 값에 받기</button></div>`);
 $('#a').onclick=()=>{n++;S.push=n;if(n>pat){S.bust=true;v=Math.round(v/2);$('#v').textContent=v+'냥';say('에잇! 반값이다, 반값!','mad');boom();buzz(200);money(v);return go(yut,1900)}
  v=Math.round(v*1.13);$('#v').textContent=v+'냥';tone(300+n*60,.12);const left=pat-n;left>=3?say(['흥, 말은 잘해.','그래, 조금 더.','장사 좀 해 봤나?'][n%3]):left===2?say('음… 슬슬 거슬리는데.','sus'):left===1?say('내 눈썹 떨리는 거 보이지?','sus'):say('한 번만 더 해 봐. 해 봐!','mad')};
 $('#b').onclick=()=>{say(pat-n>2?'헤헤. 더 불러도 됐는데.':'독한 손님이네.',pat-n>2?'':'wow');money(v);go(yut)};
}
/* 3. 윷 */
function yut(){
 let turn=0;S.yut=[];say('한판 놀고 가. 따면 가져가고.');
 desk(`<h2>윷 던지기</h2><p>바늘이 <b>푸른 칸</b>에 올 때 던지면 제일 잘 나옵니다. 붉은 칸이면 판 밖으로 떨어져요. 두 번 던집니다.</p><div class="mat">${'<i></i>'.repeat(4)}</div><div class="gauge"><i></i></div><button class="go" id="s">던지기</button>`,true);
 const st=[...document.querySelectorAll('.mat i')],nd=$('.gauge i');const lay=(o=false)=>st.forEach((s,i)=>{s.style.left=(14+i*21+(o&&i===3?22:0)+rnd(5))+'%';s.style.top=(o&&i===3?70:16+rnd(12))+'%';s.style.transform=`rotate(${rnd(50)-25+(o&&i===3?90:0)}deg)`});lay();
 let x=0,run=true,t0=performance.now();const iv=setInterval(()=>{if(!nd.isConnected)return clearInterval(iv);if(run){x=(Math.sin((performance.now()-t0)/430-1.57)+1)/2;nd.style.left=`calc(${x*100}% - 4px)`}},16);
 $('#s').onclick=async()=>{run=false;const b=$('#s');b.disabled=true;tone(220,.2);const out=x>.82,good=x>=.55&&!out;st.forEach(s=>{s.style.top='-60%';s.style.transform=`rotate(${rnd(900)}deg)`});await wait(700);
  const f=st.map(()=>Math.random()<(good?.68:.5));st.forEach((s,i)=>s.className=f[i]?'f':'');lay(out);tone(500,.08,.3,'square');setTimeout(()=>tone(420,.08,.3,'square'),90);await wait(750);
  const c=f.filter(Boolean).length,[nm,g]=out?['낙',0]:[['모',50],['도',10],['개',20],['걸',30],['윷',40]][c];S.yut.push(nm);turn++;money(g);
  say(out?'낙이다! 하하, 힘만 세서는.':c===0?'모! 모라고? 한 번 더 봐.':c===4?'윷이네. 에잇.':`${nm}. ${g}냥 가져가.`,out?'':c===0||c===4?'wow':'');
  if(turn<2){await wait(1200);run=true;t0=performance.now();b.disabled=false;b.textContent='한 번 더 던지기'}else go(wisp,1700)};
}
/* 4. 도깨비불 */
async function wisp(){
 S.w=0;S.bad=0;say('불 좀 잡아 줘. 붉은 건 물어.');
 desk(`<h2 id="m">도깨비불 잡기</h2><p>푸른 불은 5냥, 붉은 불에 닿으면 8냥을 뺏깁니다. 12초.</p><div class="time"><i id="t"></i></div><div class="night"></div>`,true);
 const nt=$('.night'),t0=performance.now();let last=0;
 const spawn=()=>{const bad=Math.random()<.34,b=document.createElement('button');b.innerHTML=WISP(bad);b.dataset.bad=+bad;b.setAttribute('aria-label',bad?'붉은 불':'푸른 불');let x=12+Math.random()*76,y=16+Math.random()*68;const vx=(Math.random()-.5)*1.6,vy=(Math.random()-.5)*1.6,life=1500+Math.random()*700,b0=performance.now();b.style.left=x+'%';b.style.top=y+'%';nt.append(b);
  const mv=setInterval(()=>{x=clamp(x+vx,8,92);y=clamp(y+vy,12,88);b.style.left=x+'%';b.style.top=y+'%';if(performance.now()-b0>life||!b.isConnected){clearInterval(mv);b.remove()}},40);
  const hit=()=>{if(!b.isConnected)return;b.remove();bad?S.bad++:S.w++;money(bad?-8:5);if(bad)buzz(80);nt.insertAdjacentHTML('beforeend',`<span style="left:${x-5}%;top:${y-6}%">${bad?'-8':'+5'}</span>`);const s=nt.lastElementChild;setTimeout(()=>s.remove(),700)};b.onpointerdown=e=>{e.preventDefault();hit()};b.onclick=hit};
 await new Promise(r=>{const iv=setInterval(()=>{const p=performance.now()-t0;$('#t').style.transform=`scaleX(${Math.max(0,1-p/12000)})`;if(p-last>430&&p<11400){last=p;spawn()}if(p>=12000){clearInterval(iv);r()}},50)});
 nt.innerHTML='';say(S.w>14?'너 전생에 반딧불이었나?':S.w>7?'손이 야무지네.':'불구경만 했구먼.',S.w>14?'wow':'');$('#m').textContent=`${S.w}개 잡음`;go(market,1600);
}
/* 5. 장터 */
function market(){
 S.m0=S.m;say('2027년 물건 들어왔다. 골라 봐.');const L=LUCK.map((l,i)=>({i,n:l[0],c:l[1],d:l[2]}));if(friend)L.unshift({i:'f',n:`${friend.n}의 ${PAWN[friend.v[0]][0]}`,c:25,d:'친구가 맡기고 간 물건'});
 desk(`<h2>2027년 운 장터</h2><p>전부는 못 삽니다. 안 산 운은 2027년에 없습니다.</p><ul class="mk">${L.map(l=>`<li><div><b>${esc(l.n)}</b><span>${l.d}</span></div><button data-i="${l.i}" data-c="${l.c}">${l.c}냥</button></li>`).join('')}</ul><button class="go" id="s">빈손으로 나가기</button>`,true);
 const up=()=>{document.querySelectorAll('.mk button').forEach(b=>{if(!b.classList.contains('got'))b.disabled=+b.dataset.c>S.m});const c=S.buy.length+(S.fr?1:0);$('#s').textContent=c?`${c}개 사고 나가기`:'빈손으로 나가기'};up();
 $('.mk').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=+b.dataset.c,got=b.classList.toggle('got'),f=b.dataset.i==='f';money(got?-c:c);b.textContent=got?'샀음':c+'냥';if(f)S.fr=got;else if(got)S.buy.push(+b.dataset.i);else S.buy=S.buy.filter(x=>x!==+b.dataset.i);say(got?(f?'친구 걸 사? 의리냐, 놀리려고냐.':['연애운은 반품 안 돼.','돈으로 돈을 사네. 똑똑해.','붙고 나서 모른 척하지 마.','제일 실속 있는 손님이네.','사람이 재산이지.','배부른 게 최고지.','뭐가 나와도 난 몰라.'][+b.dataset.i]):'변덕은.',f?'wow':got?'':'sus');up()};
 $('#s').onclick=()=>{say(S.buy.length?'덤 하나 줄게.':'빈손? 불쌍하니 덤이라도.');S.bag=BAG[rnd(5)];go(scratch,1100)};
}
/* 6. 긁기 */
function scratch(){
 S.g=1+rnd(12);do S.b=1+rnd(12);while(S.b===S.g);
 desk(`<h2>덤으로 받은 복권</h2><p>손가락으로 문질러 긁으세요. 2027년 대박 달과 몸 사릴 달이 나옵니다.</p><div class="scr"><div><div>대박 달<b>${S.g}월</b></div><div>몸 사릴 달<b>${S.b}월</b></div></div><canvas aria-label="문질러 긁는 판"></canvas></div><button class="go" id="s">한 번에 다 긁기</button>`,true);
 const c=$('.scr canvas'),r=c.getBoundingClientRect();c.width=r.width;c.height=r.height;const x=c.getContext('2d');x.fillStyle='#b9a7c4';x.fillRect(0,0,c.width,c.height);x.fillStyle='#8f7b9e';x.font='30px Dokdo,serif';for(let i=0;i<5;i++)for(let j=0;j<5;j++)x.fillText('도깨비',j*92-(i%2)*40,36+i*42);
 x.globalCompositeOperation='destination-out';x.lineWidth=40;x.lineCap='round';let p=null,done=false,k=0;const at=e=>{const q=c.getBoundingClientRect();return[e.clientX-q.left,e.clientY-q.top]};
 const fin=()=>{if(done)return;done=true;c.style.display='none';say(`${S.g}월에 사고 치고 ${S.b}월엔 자.`,'wow');tone(800,.4,.3,'triangle');$('#s').textContent='챙겨 넣기';$('#s').onclick=()=>go(bat,200)};
 c.onpointerdown=e=>{p=at(e);try{c.setPointerCapture(e.pointerId)}catch(_){}};c.onpointermove=e=>{if(!p)return;const q=at(e);x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke();p=q;if(++k%5===0){tone(1500+rnd(500),.03,.06,'square');buzz(5)}if(k%12===0){const d=x.getImageData(0,0,c.width,c.height).data;let z=0,n=0;for(let i=3;i<d.length;i+=160){n++;if(!d[i])z++}if(z/n>.52)fin()}};c.onpointerup=c.onpointercancel=()=>p=null;
 $('#s').onclick=fin;
}
/* 7. 방망이 */
function bat(){
 S.bat=0;if(!S.buy.length){return finish()}
 say('마지막 내기 하나 할까?','sus');const nm=S.buy.map(i=>LUCK[i][0]);
 desk(`<h2>방망이 한 방</h2><p>휘두르면 산 운 하나가 <b>두 배</b>가 되거나, 하나가 <b>사라집니다</b>. 확률은 반반.</p><p>지금 가진 운: <b>${nm.join(', ')}</b></p><div class="two"><button class="go alt" id="a">그냥 나가기</button><button class="go" id="b">휘두르기</button></div>`);
 $('#a').onclick=()=>{say('재미없는 손님. 그래서 오래 살지.');go(finish,1500)};
 $('#b').onclick=async()=>{document.querySelectorAll('#desk button').forEach(b=>b.disabled=true);say('금 나와라…','wow');for(let i=0;i<5;i++){tone(150+i*50,.15);await wait(260)}boom();buzz([60,40,200]);const i=S.buy[rnd(S.buy.length)];if(Math.random()<.5){S.bat=1;S.dbl=i;say(`뚝딱! ${josa(LUCK[i][0],'이','가')} 두 배!`,'wow')}else{S.bat=-1;S.lost=i;S.buy=S.buy.filter(x=>x!==i);say(`어이쿠, ${josa(LUCK[i][0],'이','가')} 펑.`,'mad')}desk(`<h2 style="text-align:center;padding-top:36px;font-size:64px">${S.bat>0?'뚝딱!':'펑!'}</h2><p style="text-align:center">${LUCK[i][0]} ${S.bat>0?'두 배로 담았습니다':'연기가 됐습니다'}</p>`);await wait(2200);finish()};
}
function type(){
 if(S.bat<0)return['방망이에 운을 태운 승부사','그냥 나갈 수 있었습니다. 문이 바로 옆이었습니다. 그래도 후회 없는 표정이라 도깨비가 졌다고 합니다.'];
 if(S.bust)return['도깨비를 울린 진상 손님',`"더 주세요"를 ${S.push}번 외쳐 도깨비를 폭발시켰습니다. 가게 문에 사진이 붙었습니다.`];
 if(!S.buy.length)return['구경만 하고 가는 손님','엽전을 쥐고도 안 샀습니다. 2027년에도 장바구니에만 담을 예정입니다.'];
 if(S.bat>0)return['운을 두 배로 불린 큰손','위험한 내기를 했고, 이겼습니다. 도깨비가 다음엔 다른 가게로 가라고 합니다.'];
 if(S.push>=4)return['시장 바닥 흥정왕',`${S.push}번을 더 부르고도 안 터뜨렸습니다. 도깨비 눈썹을 읽는 재주가 있습니다.`];
 if(S.m>=60)return['거스름돈 챙기는 알뜰파',`${S.m}냥을 남겨 나갑니다. 도깨비 엽전은 해가 뜨면 낙엽이 되는데, 말을 안 해 줬습니다.`];
 if(S.push===0)return['부르는 대로 받은 순한 손님','한 번도 안 깎고 안 졸랐습니다. 도깨비가 미안해서 잠을 설쳤습니다.'];
 return['실속 있는 단골감','적당히 부르고 적당히 샀습니다. 도깨비가 단골 명부에 이름을 적었습니다.'];
}
function finish(){
 const T=type(),B=S.buy.map(i=>({n:LUCK[i][0],t:i===6?`열어 보니 ${S.bag}입니다.`:LUCK[i][3],x:S.dbl===i})),no=LUCK.slice(0,6).filter((_,i)=>!S.buy.includes(i));document.body.classList.add('done');scrollTo(0,0);
 say('도장 찍었다. 무르기 없기.');tone(65,1.4,.5);
 desk(`<p class="who">${esc(S.n)} 손님의 2027년 계약서</p><h2 class="ti">${T[0]}</h2><p>${T[1]}</p><h2 style="font-size:36px">도깨비에게 맡긴 것</h2><ul class="paper">${S.p.map(i=>`<li><b>${PAWN[i][0]}</b>${PAWN[i][4]}</li>`).join('')}</ul>
<div class="luck"><h2>2027년에 산 운</h2>${B.length||S.fr?`<ul class="paper">${B.map(b=>`<li><b>${b.n}${b.x?'<em>두 배</em>':''}</b>${b.t}</li>`).join('')}${S.fr?`<li><b>${esc(friend.n)}의 ${PAWN[friend.v[0]][0]}</b>이제 당신 것입니다. 돌려줄지 말지는 밥 한 끼를 보고 정하세요.</li>`:''}</ul>`:'<p>산 운이 없습니다. 2027년은 순전히 실력으로 갑니다.</p>'}<p class="no">${no.slice(0,3).map(l=>l[4]).join('<br>')}</p></div>
<h2 style="font-size:36px;margin-bottom:10px">2027년 달력</h2><div class="yr">${[...Array(12)].map((_,i)=>`<span class="${i+1===S.g?'g':i+1===S.b?'b':''}">${i+1}월</span>`).join('')}</div><p style="margin-bottom:26px"><b>${S.g}월</b>에는 평소보다 한 발 더 나가세요. 들어오는 제안을 흘려듣지 않는 달입니다. <b>${S.b}월</b>에는 큰 결정과 충동구매를 다음 달로 미루세요.</p>
<div class="acts"><button class="go" id="sh">친구에게 내 물건 팔기</button><div class="two"><button class="go alt" id="im">계약서 이미지 저장</button><button class="go alt" id="re">다시 거래하기</button></div></div>`);
 after.hidden=false;
 $('#sh').onclick=()=>share('도깨비 전당포',`${S.n}: 도깨비한테 ${PAWN[S.p[0]][0]} 맡기고 왔어. 아직 25냥이면 살 수 있대`,[S.n,...S.p]);$('#re').onclick=()=>{intro();scrollTo(0,0)};
 $('#im').onclick=()=>image('도깨비계약서','Dokdo',async k=>{k.rect('#4d1a63',0,0,1080,640);await k.pic(GOB.replace(/<g class="m m1">.*?<\/g>/s,'').replace(/<ellipse class="m m2"[^>]*>/,''),240,70,610,572);k.rect('#a14a1d',0,630,1080,30);k.rect('#f3b8d8',0,660,1080,1260);
  k.text(`${S.n} 손님의 2027년 계약서`,80,750,42,K,{bold:true});k.text(T[0],76,860,108,'#8f1409',{disp:true});k.rect(K,80,900,920,6);k.text('맡긴 것',80,970,42,K,{bold:true});let y=1050;for(const i of S.p){k.text(PAWN[i][0],80,y,76,'#8f1409',{disp:true});y+=80}
  k.rect('#22082f',0,1260,1080,660);k.text('산 운',80,1335,42,'#4fe3d6',{bold:true});y=1415;const bs=B.map(b=>b.n+(b.x?' ×2':''));if(!bs.length)bs.push('없음. 실력으로 감');for(let i=0;i<bs.length;i+=2){k.text(bs[i],80,y,72,'#ffd23f',{disp:true,w:440});if(bs[i+1])k.text(bs[i+1],560,y,72,'#ffd23f',{disp:true,w:440});y+=80}
  k.text(`대박 달 ${S.g}월, 몸 사릴 달 ${S.b}월`,80,1740,64,'#fff',{disp:true});k.text('archangel-min.github.io/dokkaebi',540,1850,36,'#fff',{al:'center',bold:true})});
}
addEventListener('hashchange',()=>{if(!S)intro()});
intro();
}
