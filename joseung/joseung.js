/* 저승 입국심사: 고르는 답이 아니라 행동을 기록해서 판결한다 */
{
const $=s=>document.querySelector(s),desk=$('#desk'),king=$('#king'),sayEl=$('#say');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
king.innerHTML=KING;
const pupils=king.querySelector('.pu');
let E,friend=null;

/* 받침에 따른 조사 */
const jong=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return c>=0&&c<11172?c%28:0};
const josa=(w,a,b)=>w+(jong(w)?a:b);

function face(f){king.className=f||''}
function say(t,f){sayEl.textContent=t;sayEl.classList.remove('pop');void sayEl.offsetWidth;sayEl.classList.add('pop');if(f!==undefined)face(f)}
addEventListener('pointermove',look);addEventListener('pointerdown',look);
function look(e){const r=king.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height*.46),d=Math.hypot(dx,dy)||1,m=Math.min(13,d/9);pupils.setAttribute('transform',`translate(${(dx/d*m).toFixed(1)} ${(dy/d*m).toFixed(1)})`)}
const POKE=['어디 감히 용안을!','또 찔러?','기록하고 있다.','그만. 눈 아프다.'];
king.onclick=()=>{if(!E||E.done)return;say(POKE[Math.min(E.poke,3)],'mad');E.poke++;thud(150,.1)};

/* 소리 */
let ac,on=true;
$('#snd').onclick=e=>{on=!on;e.target.textContent=on?'소리 켜짐':'소리 꺼짐';e.target.setAttribute('aria-pressed',on)};
function thud(f=90,l=.25,v=.35,type='sine'){if(!on)return;try{ac=ac||new (window.AudioContext||webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f*2,t);o.frequency.exponentialRampToValueAtTime(f,t+.05);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+l);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+l)}catch(e){}}
const gong=()=>{thud(65,1.8,.5);thud(98,1.4,.25,'triangle')};
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
function toast(t){const e=$('#toast');e.textContent=t;e.style.opacity=1;setTimeout(()=>e.style.opacity=0,2000)}

/* 공범 링크: 이름과 점수만 담는다 */
const enc=o=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function readFriend(){try{const m=location.hash.match(/^#f=([\w-]{4,300})$/);if(!m)return null;
 const a=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
 const n=String(a[0]).trim().slice(0,8),v=a.slice(1,5).map(Number);
 if(!n||v.length<4||v.some(x=>!Number.isInteger(x)||x<0||x>100)||v[3]>4)return null;return{n,g:v[0],b:v[1],s:v[2],e:v[3]}}catch(e){return null}}

const show=(html,tight)=>{desk.innerHTML=html;document.body.classList.toggle('tight',!!tight)};
const step=(n,t,d)=>`<p class="step">심사 7개 중 ${n}번째</p><h2>${t}</h2>${d?`<p>${d}</p>`:''}`;

function intro(){
 friend=readFriend();E=null;document.body.classList.remove('done');$('#after').hidden=true;
 say(friend?`${josa(friend.n,'이','가')} 네 이름을 불었다.`:'…누구냐, 넌?','sus');
 show(`<h1>저승<br>입국심사</h1><p>${friend?`<b>${esc(friend.n)}</b>님이 저승길 공범으로 당신을 지목했습니다. 심사를 마치면 두 사람의 저승길 궁합이 나옵니다.`:'저승사자가 동명이인을 잘못 데려왔습니다. 염라대왕의 심사를 마치면 이승으로 돌려보내 드립니다.'}</p><button class="go" id="s">${friend?'공범 심사 받기':'심사 받고 돌아가기'}</button><p style="margin:16px 0 0;font-size:14px">2분쯤 걸려요. 심사 중 행동은 모두 판결에 반영됩니다.</p>`);
 $('#s').onclick=()=>{gong();E={poke:0};form()};
}

/* 1. 신고서와 약관 */
function form(){
 say('이름부터 대라.','');const t0=performance.now();E.secret=false;E.scrolled=false;
 show(`${step(1,'입국 신고서')}
<form id="f" novalidate><label class="f">이름<input class="t" id="n" maxlength="8" autocomplete="off" placeholder="별명도 됩니다"></label>
<fieldset><legend>태어난 날 (양력)</legend><div class="bd"><input class="t" id="y" inputmode="numeric" maxlength="4" placeholder="2001" aria-label="연도"><input class="t" id="m" inputmode="numeric" maxlength="2" placeholder="3" aria-label="월"><input class="t" id="d" inputmode="numeric" maxlength="2" placeholder="14" aria-label="일"></div></fieldset>
<div class="terms" id="terms" tabindex="0" aria-label="저승 이용약관"><p><b>저승 이용약관</b></p><p>제1조 망자는 심사대에서 뛰지 아니한다.</p><p>제2조 삼도천에서 물수제비를 금한다.</p><p>제3조 노잣돈은 현금만 받는다. 간편결제는 준비 중이다.</p><p>제4조 염라대왕의 수염을 만지지 아니한다.</p><p>제5조 이 약관을 여기까지 읽은 자는 매우 드물다. <button type="button" id="sec">읽었다고 신고하기</button></p><p>제6조 위 신고는 판결에서 정상 참작한다.</p></div>
<label class="ck"><input type="checkbox" id="ok">약관을 모두 읽었고 동의합니다</label><p class="err" id="er" role="alert"></p><button class="go">신고서 제출하기</button></form>`);
 $('#terms').onscroll=()=>E.scrolled=true;
 $('#sec').onclick=e=>{E.secret=true;e.target.textContent='신고 접수됨';say('이걸 읽는 자가 있다니!','wow');thud(400,.2)};
 $('#ok').onchange=e=>{if(e.target.checked){if(!E.scrolled&&!E.secret)say('정말 다 읽었다고?','sus')}};
 $('#f').onsubmit=ev=>{ev.preventDefault();const n=$('#n').value.trim(),y=+$('#y').value,m=+$('#m').value,d=+$('#d').value,dt=new Date(y,m-1,d);
  const er=t=>{$('#er').textContent=t;face('mad')};
  if(!n)return er('이름을 적어 주세요.');
  if(!(y>=1920&&y<=new Date().getFullYear()&&dt.getMonth()===m-1&&dt.getDate()===d&&dt<=new Date()))return er('태어난 날을 다시 확인해 주세요. 예: 2001 / 3 / 14');
  if(!$('#ok').checked)return er('약관에 동의해야 심사가 시작됩니다.');
  E.name=n;E.birth=[y,m,d];E.terms=(performance.now()-t0)/1000;thud();document.activeElement.blur();scrollTo(0,0);good()};
}

/* 2. 선행 신고 */
function good(){
 say(`${E.name}. 착한 일은 좀 했느냐?`,'');
 show(`${step(2,'선행 자진 신고','지난 한 달 동안 한 착한 일의 횟수를 밀어서 신고하세요.')}<p class="num" id="v">0</p><input type="range" id="r" min="0" max="100" value="0" aria-label="착한 일 횟수"><button class="go" id="s">이대로 신고하기</button>`);
 const r=$('#r');r.oninput=()=>{const v=+r.value;$('#v').textContent=v;const z=v<1?0:v<15?1:v<40?2:v<75?3:4;if(r.z!==z){r.z=z;say(['하나도 없어?','소박하구나.','오, 제법인데?','…하루에 두 번씩?','네가 부처냐?'][z],['mad','','joy','sus','mad'][z])}};
 $('#s').onclick=()=>{E.good=+r.value;thud();say('장부에는 다르게 적혀 있는데.','sus');
  show(`${step(2,'마지막 기회',`방금 <b>${E.good}번</b>이라고 신고했습니다. 염라대왕이 장부를 덮고 당신을 봅니다.`)}<div class="two"><button class="go alt" id="a">고쳐 말하기</button><button class="go" id="b">끝까지 우기기</button></div>`);
  $('#a').onclick=()=>{E.insist=false;say('사실 장부는 백지다.','joy');next(red)};
  $('#b').onclick=()=>{E.insist=true;say('배짱은 있구나.','wow');next(red)}};
}
async function next(f){desk.querySelectorAll('button').forEach(b=>b.disabled=true);thud();await wait(1400);scrollTo(0,0);f()}

/* 3. 금지 버튼 */
async function red(){
 E.press=0;say('10초만 참아라. 쉽지?','');let end=false;
 show(`${step(3,'누르지 마시오','10초 동안 아래 버튼을 누르지 않으면 됩니다.')}<button class="red" id="b">누르지<br>마시오</button><div class="time"><i id="t"></i></div>`);
 const b=$('#b'),L=['눌렀어?','또 눌렀어?','글을 못 읽느냐?','야!','…재밌냐?','그만하라고!','포기했다.'];
 b.onclick=()=>{if(end)return;E.press++;say(L[Math.min(E.press-1,6)],'mad');thud(70,.2,.5);buzz(40)};
 const T=[[2500,'','누르면<br>안 돼요'],[5000,'잘 참는구나.','살짝은<br>괜찮아요'],[7500,'3초 남았다.','지금<br>아니면<br>못 눌러요']],t0=performance.now();let k=0;
 await new Promise(res=>{const iv=setInterval(()=>{const p=performance.now()-t0;$('#t').style.transform=`scaleX(${1-Math.min(1,p/1e4)})`;
  if(T[k]&&p>T[k][0]){b.innerHTML=T[k][2];if(!E.press&&k)say(T[k][1],'sus');k++}
  if(p>=1e4){clearInterval(iv);res()}},80)});
 end=true;say(E.press?`${E.press}번. 다 적었다.`:'독한 녀석…',E.press?'mad':'wow');next(coins);
}

/* 4. 노잣돈 */
function coins(){
 E.coin=0;say('필요한 만큼만 가져가라.','');
 show(`${step(4,'노잣돈 받기','이승 가는 차비는 <b>엽전 3닢</b>입니다. 엽전을 누르면 가져갑니다.')}<div class="pot">${'<button class="coin" aria-label="엽전 가져가기"></button>'.repeat(20)}</div><button class="go" id="s">0닢 챙기고 나가기</button>`,true);
 const M={1:['그래, 한 닢.',''],3:['딱 차비구나.','joy'],4:['차비는 3닢이라니까?','sus'],7:['뒤에 줄 선 귀신들 안 보여?','sus'],11:['주머니가 처지는데?','mad'],15:['저승도 예산이 있어!','mad'],20:['항아리까지 가져가지 그래.','mad']};
 desk.querySelector('.pot').onclick=e=>{const c=e.target.closest('.coin');if(!c||c.classList.contains('x'))return;c.classList.add('x');c.disabled=true;E.coin++;thud(700+E.coin*40,.18,.2,'triangle');$('#s').textContent=`${E.coin}닢 챙기고 나가기`;if(M[E.coin])say(...M[E.coin])};
 $('#s').onclick=()=>{say(E.coin>3?'거스름돈은 업보로 준다.':'양심은 있군.',E.coin>3?'sus':'joy');next(ghosts)};
}

/* 5. 산 사람 찾기 */
async function ghosts(){
 E.hit=0;E.ms=[];say('산 사람이 하나 섞였다. 찾아라.','');
 const R=[[3,1,'볼에 핏기가 도는 자'],[5,2,'발이 달린 자'],[6,3,'숨을 쉬는 자']];
 for(let i=0;i<3;i++){const [n,k,h]=R[i],ans=Math.floor(Math.random()*n*n),lim=6000;
  show(`${step(5,'산 사람 찾기',`단서: <b>${h}</b>. 6초 안에 누르세요.`)}<div class="time" style="margin:0"><i id="t"></i></div><div class="gg" style="grid-template-columns:repeat(${n},1fr)">${[...Array(n*n)].map((_,j)=>`<button data-j="${j}" aria-label="귀신 ${j+1}">${GHOST(j===ans?k:0)}</button>`).join('')}</div>`,true);
  const t0=performance.now();
  const got=await new Promise(res=>{const iv=setInterval(()=>{const p=performance.now()-t0;$('#t').style.transform=`scaleX(${1-Math.min(1,p/lim)})`;if(p>=lim){clearInterval(iv);res(-1)}},60);
   desk.querySelector('.gg').onclick=e=>{const b=e.target.closest('button');if(!b)return;clearInterval(iv);desk.querySelector('.gg').onclick=null;b.classList.add(+b.dataset.j===ans?'hit':'miss');res(+b.dataset.j)}});
  const ok=got===ans;desk.querySelector('.gg').onclick=null;desk.querySelector(`[data-j="${ans}"]`).classList.add('hit');
  E.ms.push(ok?performance.now()-t0:lim);if(ok)E.hit++;thud(ok?520:80,.25);
  say(ok?['눈은 멀쩡하군.','제법 빠르다.','저승사자 해 볼래?'][i]:got<0?'시간 다 됐다.':'그건 300년 된 귀신이다.',ok?'joy':'mad');await wait(1500)}
 scrollTo(0,0);stare();
}

/* 6. 눈싸움 */
function stare(){
 E.hold=0;let t0=0,iv,state=0,k,tries=0;say('나와 눈싸움이다.','sus');
 show(`${step(6,'염라대왕과 눈싸움','판을 꾹 누르고 있는 동안 눈을 안 피한 것으로 칩니다. 손을 떼면 집니다.')}<button class="pad" id="p"><span>여기를 꾹 누르세요</span></button>`);
 const p=$('#p'),fake=$('#fake');
 const X=[[2,()=>say('눈이 건조하지 않으냐?','sus')],[4,()=>{fake.innerHTML='<b>저승톡</b>엄마: 너 지금 어디니? 전화 좀 받아';fake.classList.add('on');buzz([80,60,80])}],[6.5,()=>{fake.classList.remove('on');say('뒤에 누가 서 있는데?','wow')}],[8.5,()=>say('손에 땀 난다. 다 보인다.','sus')],[10.5,()=>{fake.innerHTML='<b>저승은행</b>[입금] 5,000,000원 확인하시려면 터치';fake.classList.add('on');buzz([80,60,80])}],[13,()=>{fake.classList.remove('on');say('…눈물 나는 거 아니다.','mad')}]];
 const start=()=>{if(state)return;state=1;k=0;t0=performance.now();p.classList.add('on');thud(200,.1);
  iv=setInterval(()=>{const s=(performance.now()-t0)/1000;p.innerHTML=`<span><b>${s.toFixed(1)}</b><br>아직 떼지 마세요</span>`;if(X[k]&&s>X[k][0])X[k++][1]();if(s>=15)stop()},80)};
 const stop=()=>{if(state!==1)return;const s=Math.min(15,(performance.now()-t0)/1000);clearInterval(iv);fake.classList.remove('on');p.classList.remove('on');
  if(s<1&&!tries++){state=0;p.innerHTML='<span>방금은 연습.<br>다시 꾹 누르세요</span>';return}
  state=2;E.hold=Math.round(s*10)/10;say(s>=15?'내가 졌다. 비밀이다.':s>8?'오래 버텼구나.':'벌써 피해?',s>=15?'wow':s>8?'joy':'mad');p.innerHTML=`<span><b>${E.hold}</b><br>초 버팀</span>`;next(cards)};
 p.onpointerdown=e=>{e.preventDefault();try{p.setPointerCapture(e.pointerId)}catch(_){}start()};
 p.onpointerup=p.onpointercancel=stop;p.oncontextmenu=e=>e.preventDefault();
 p.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();start()}};p.onkeyup=stop;p.onblur=stop;
}

/* 7. 부적 뽑기 */
const CH=[['칼퇴부','퇴근 5분 전에 말 거는 사람이 사라진다'],['월급수호부','통장을 스치기만 하던 돈이 하룻밤 묵고 간다'],['읽씹방지부','보낸 톡에 3분 안에 답이 온다'],['환승성공부','지하철 문이 닫히기 직전에 늘 탄다'],['숙면부','누우면 7분 안에 잠든다'],['흑역사봉인부','샤워하다 소리 지를 일이 줄어든다'],['인연부','소개받은 사람이 사진과 똑같이 생겼다'],['벼락치기부','어젯밤 본 데서 나온다']];
function cards(){
 const d=[...CH].sort(()=>Math.random()-.5).slice(0,5);let pick=-1;
 say('선물이다. 하나 골라라.','joy');
 show(`${step(7,'2027년 부적 뽑기','한 장만 가져갈 수 있습니다.')}<div class="cards">${d.map((_,i)=>`<button class="card" data-i="${i}" aria-label="${i+1}번째 부적"></button>`).join('')}</div><div id="q"></div>`);
 const cs=[...desk.querySelectorAll('.card')];
 desk.querySelector('.cards').onclick=e=>{const c=e.target.closest('.card');if(!c||pick>=0)return;pick=+c.dataset.i;const alt=pick===4?3:pick+1;c.classList.add('sel');thud(300,.15);say('흠… 나라면 그 옆 장을 고르겠다.','sus');
  $('#q').innerHTML='<div class="two"><button class="go alt" id="a">옆 장으로 바꾸기</button><button class="go" id="b">안 바꾸기</button></div>';
  const fin=async sw=>{E.sw=sw;const g=sw?alt:pick,o=sw?pick:alt;E.charm=d[g];E.lost=d[o];$('#q').innerHTML='';c.classList.remove('sel');
   const op=i=>{cs[i].classList.add('open');cs[i].textContent=d[i][0]};
   cs[g].classList.add('sel');op(g);thud(500,.3);$('#q').innerHTML=`<h2>${E.charm[0]}</h2><p>${E.charm[1]}.</p>`;await wait(1300);op(o);say(`버린 건 ${josa(E.lost[0],'이었','였')}다.`,'joy');await wait(1900);verdict()};
  $('#a').onclick=()=>fin(true);$('#b').onclick=()=>fin(false)};
}

/* 판결 */
const PUN={terms:'은행 앱을 켤 때마다 약관 전문을 소리 내어 읽는 벌 (30일)',insist:'단톡방에서 "나는 진짜 착해"라고 말하고 아무도 답하지 않는 벌 (1회)',zero:'엘리베이터 열림 버튼을 남을 위해 누르는 벌 (100회)',press:'엘리베이터 닫힘 버튼이 평생 안 먹히는 벌 (3개월)',coin:'자판기가 천 원짜리를 계속 뱉어 내는 벌 (49회)',blind:'냉장고 앞에서 "여기 없는데?"를 외치면 바로 앞에 있는 벌 (평생)',blink:'눈 마주친 전단지 아르바이트생을 못 지나치는 벌 (2주)',sway:'메뉴를 바꾸면 원래 고른 게 더 맛있어 보이는 벌 (1년)',stubborn:'앞자리 사람이 세 정거장째 일어날 듯 안 일어나는 벌 (5회)',poke:'안경에 지문이 계속 묻는 벌. 안경이 없으면 휴대폰 카메라에 (6개월)',clean:'"착하게 생겼다"는 말을 듣는 벌 (평생)'};
const BORN={
 '111':['cat','재벌집 셋째 고양이','원하는 건 다 갖고, 눈치 볼 사람은 없고, 간식 봉지 소리는 세 층 밖에서도 듣습니다.'],
 '110':['pigeon','한강 치킨존 비둘기','차가 와도 안 비킵니다. 남의 치킨도 내 치킨입니다. 위험은 나중에 깨닫습니다.'],
 '101':['squirrel','도토리 자산가 다람쥐','조용히 챙기고 어디 묻었는지 전부 기억합니다. 겨울이 와도 표정이 여유롭습니다.'],
 '100':['hamster','볼주머니 만석 햄스터','일단 넣고 봅니다. 뭘 넣었는지는 모릅니다. 그래도 볼이 차 있으면 행복합니다.'],
 '011':['tiger','산신령 직속 호랑이','욕심은 없는데 아무도 못 건드립니다. 노려보기만 해도 회의가 끝납니다.'],
 '010':['goose','길 막는 거위','이유는 없지만 물러설 생각도 없습니다. 상대가 트럭이어도 마찬가지입니다.'],
 '001':['turtle','천 년 묵은 거북이','다 보고 다 알지만 말을 안 합니다. 나서지 않아서 제일 오래 삽니다.'],
 '000':['capy','온천 카피바라','욕심도 싸움도 눈치도 내려놓았습니다. 머리에 귤이 올라가 있어도 그냥 둡니다.']};
/* 일주: 2000-01-01 = 무오일 기준 */
const ST='갑을병정무기경신임계',BR='자축인묘진사오미신유술해',EL=['나무','불','흙','쇠','물'];
const DAY=['곧게 뻗는 큰 나무','어디서든 살아남는 덩굴','숨길 수 없는 한낮의 해','은근히 오래 타는 촛불','꿈쩍 않는 큰 산','뭐든 키워 내는 밭','한번 정하면 끝인 무쇠','다듬을수록 빛나는 보석','가늠이 안 되는 바다','조용히 스며드는 봄비'];
const YR=['식상의 해입니다. 속에만 두던 말과 재주가 밖으로 나옵니다. 미뤄 둔 것을 만들어 보이면 반응이 옵니다. 대신 말이 앞서는 날은 조심하세요.','비겁의 해입니다. 나와 닮은 사람이 몰려옵니다. 같이 하면 커지고, 비교하면 지칩니다. 돈거래는 친할수록 적어 두세요.','인성의 해입니다. 배우는 일과 귀인 운이 들어옵니다. 자격증, 공부, 선배의 한마디가 남는 장사입니다. 생각만 하다 끝내지는 마세요.','관성의 해입니다. 책임과 자리가 함께 옵니다. 맡으면 바쁘지만 이름이 남습니다. 거절할 일 하나는 미리 정해 두세요.','재성의 해입니다. 돈과 기회가 눈앞을 자주 지나갑니다. 들어오는 만큼 나가는 문도 넓으니 통장을 하나 더 만드세요.'];
function saju([y,m,d]){const jd=Math.round((Date.UTC(y,m-1,d)-Date.UTC(2000,0,1))/864e5)+2451545;const s=(jd+9)%10,b=(jd+1)%12;return{s,e:s>>1,name:ST[s]+BR[b]}}
function judge(){
 const avg=E.ms.reduce((a,b)=>a+b,0)/3,S=[],G=[];
 E.g=Math.round(clamp((E.coin-3)/17,0,1)*65+Math.min(E.press,7)/7*35);
 E.b=Math.round((E.insist?30:0)+E.hold/15*45+(E.sw?0:25));
 E.s=Math.round(E.hit/3*55+clamp((4500-avg)/3300,0,1)*30+(E.secret?15:0));
 const sin=(w,k,t,d)=>S.push({w,k,t,d}),ok=(w,t,d)=>G.push({w,t,d});
 if(E.secret)ok(9,'약관을 끝까지 읽은 공','제5조 신고 버튼을 찾아냈습니다. 정상 참작합니다.');
 else if(!E.scrolled)sin(6,'terms','약관을 읽은 척한 죄','스크롤을 1픽셀도 내리지 않고 "모두 읽었다"에 체크했습니다.');
 else sin(2.5,'terms','약관을 훑고 넘긴 죄','제5조에 버튼이 있었는데 지나쳤습니다.');
 if(E.good===0)sin(5,'zero','선행 0건을 당당히 신고한 죄',E.insist?'한 번 더 물었는데도 0번이라고 우겼습니다.':'한 달 동안 정말 하나도 없었습니까.');
 else if(E.insist)sin(E.good>=40?8:3,'insist','선행 횟수를 우긴 죄',`착한 일 ${E.good}번이 진짜라고 끝까지 버텼습니다.`);
 else ok(4,'순순히 자백한 공',`${E.good}번이라고 했다가 바로 고쳐 말했습니다.`);
 E.press?sin(4+Math.min(E.press,20)*.5,'press','누르지 말라는데 누른 죄',`10초 동안 금지 버튼을 ${E.press}번 눌렀습니다.`):ok(7,'유혹을 참은 공','금지 버튼을 한 번도 누르지 않았습니다.');
 E.coin>3?sin(3+E.coin*.35,'coin','노잣돈 횡령죄',`차비는 3닢인데 ${E.coin}닢을 챙겼습니다.${E.coin===20?' 항아리가 비었습니다.':''}`):ok(5,'차비만 챙긴 공',E.coin?`엽전 ${E.coin}닢만 집었습니다.`:'한 닢도 안 집었습니다. 걸어가실 건가요.');
 E.hit===3?ok(6,'산 사람을 다 찾은 공',`평균 ${(avg/1000).toFixed(1)}초 만에 세 번 모두 찾아냈습니다.`):sin(6-E.hit,'blind','눈앞의 산 사람을 놓친 죄',`세 번 중 ${3-E.hit}번을 못 찾았습니다.`);
 E.hold>=15?ok(9,'염라대왕을 이긴 공','눈싸움에서 15초를 버텨 항복을 받아 냈습니다.'):sin(E.hold<4?6:3,'blink','용안에서 눈을 피한 죄',`눈싸움을 ${E.hold}초 만에 끝냈습니다.`);
 E.sw?sin(4,'sway','귀가 얇은 죄',`옆 장이 좋다는 한마디에 ${josa(E.lost[0],'을','를')} 버렸습니다.`):sin(1.5,'stubborn','왕의 추천을 무시한 죄',`${josa(E.lost[0],'을','를')} 권했는데 듣지 않았습니다.`);
 if(E.poke)sin(4+Math.min(E.poke,8)*.8,'poke','용안을 찌른 죄',`심사 중 염라대왕의 얼굴을 ${E.poke}번 찔렀습니다.`);
 S.sort((a,b)=>b.w-a.w);G.sort((a,b)=>b.w-a.w);
 if(!S.length)S.push({k:'clean',t:'너무 깨끗해서 수상한 죄',d:'털어도 먼지가 안 납니다. 그게 더 의심스럽습니다.'});
 E.sins=S.slice(0,3);E.merit=G[0];E.pun=PUN[S[0].k];
 E.born=BORN[(E.g>=35?'1':'0')+(E.b>=55?'1':'0')+(E.s>=65?'1':'0')];E.sj=saju(E.birth);
}
/* 오행: 나무0 불1 흙2 쇠3 물4. 다음 칸은 상생, 두 칸 뒤는 상극 */
function pair(f){
 const dg=Math.abs(f.g-E.g),db=Math.abs(f.b-E.b),ds=Math.abs(f.s-E.s),r=(E.sj.e-f.e+5)%5,rel=r===0?0:(r===1||r===4)?1:-1;
 const p=clamp(Math.round(94-dg*.32-db*.22-ds*.2+rel*5),7,99);
 const w=(a,b)=>a===b?'둘 다':a>b?f.n:E.name;
 const T=p>=85?['지옥도 같이 갈 사이','떼어 놓으면 저승 민원실이 시끄러워집니다. 같은 방으로 배정합니다.']:p>=68?['저승길 길동무','심심할 틈이 없습니다. 노잣돈은 따로 들고 가세요.']:p>=48?['삼도천까지만 동행','배에서 자리 때문에 한 번 싸웁니다. 내릴 때는 화해합니다.']:['서로를 밀고할 사이','염라대왕이 묻기도 전에 상대 이름을 댑니다. 그래서 더 재밌습니다.'];
 return{p,T,rows:[['노잣돈을 더 챙길 사람',w(f.g,E.g)],['염라에게 따질 사람',w(f.b,E.b)],['탈출구를 찾을 사람',w(f.s,E.s)],['두 사람의 오행',`${EL[f.e]}, ${EL[E.sj.e]} (${rel>0?'서로 살림':rel<0?'서로 누름':'같은 기운'})`]]};
}
async function verdict(){
 judge();E.done=true;say('판결한다.','');show('<h2 style="text-align:center;padding-top:40px">판결문을 쓰는 중</h2>');scrollTo(0,0);
 for(let i=0;i<3;i++){thud(110,.3);await wait(520)}
 face('mad');$('#stamp').classList.add('on');await wait(280);gong();buzz([200]);document.body.classList.add('quake');await wait(1300);$('#stamp').classList.remove('on');document.body.classList.remove('quake');
 const [a,nm,ds]=E.born,pr=friend&&pair(friend);document.body.classList.add('done');
 say(E.g>60?'돌아가라. 엽전은 놓고.':'다음엔 제명에 오너라.','joy');
 const li=(o,c='')=>`<li class="${c}"><b>${esc(o.t)}</b>${esc(o.d)}</li>`;
 const pairH=pr?`<div class="pair"><h2>${esc(friend.n)} × ${esc(E.name)}</h2><p class="num">${pr.p}%</p><h2>${pr.T[0]}</h2><p>${pr.T[1]}</p><ul>${pr.rows.map(r=>`<li>${r[0]}<b>${esc(r[1])}</b></li>`).join('')}</ul></div>`:'';
 show(`<p class="who">${esc(E.name)}의 판결문</p><h1 style="font-size:52px">이승으로 반송</h1>${pairH}<ul class="sins">${E.sins.map(o=>li(o)).join('')}${E.merit?li(E.merit,'good'):''}</ul>
<div class="pun"><h2>이승에서 받을 벌</h2><p>${esc(E.pun)}</p></div>
<div class="born">${animal(a)}<p>먼 훗날 환생하면</p><h2>${nm}</h2><p>${ds}</p><div class="ax">${[['욕심',E.g],['배짱',E.b],['눈치',E.s]].map(([t,v])=>`<div>${t}<span><i style="width:${v}%"></i></span>${v}</div>`).join('')}</div></div>
<div class="luck"><div class="charm">${E.charm[0]}</div><div><h2>2027년 이승 운세</h2><p><b>${E.sj.name}일생.</b> ${DAY[E.sj.s]}의 기운입니다. 정미년은 당신에게 ${YR[E.sj.e]}</p><p style="margin:0"><b>${E.charm[0]} 효험:</b> ${E.charm[1]}.</p></div></div>
<div class="acts"><button class="go" id="sh">${friend?'다른 공범도 지목하기':'공범 지목하고 궁합 보기'}</button><div class="two"><button class="go alt" id="im">판결문 이미지 저장</button><button class="go alt" id="re">다시 심사 받기</button></div></div>`);
 scrollTo(0,0);$('#after').hidden=false;
 $('#sh').onclick=share;$('#im').onclick=image;$('#re').onclick=()=>{intro();scrollTo(0,0)};
}
async function share(){
 const u=location.origin+location.pathname+'#f='+enc([E.name,E.g,E.b,E.s,E.sj.e]),d={title:'저승 입국심사',text:`${E.name}의 죄목: ${E.sins[0].t}. 염라대왕한테 네 이름 불었어. 심사 받고 저승길 궁합 보자`,url:u};
 if(navigator.share){try{await navigator.share(d)}catch(e){}}else{try{await navigator.clipboard.writeText(d.text+' '+u);toast('공범 링크를 복사했어요. 친구에게 보내세요')}catch(e){prompt('이 링크를 친구에게 보내세요',u)}}
}
async function image(){
 const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),Y='Yeon,serif',P='Plex,"Apple SD Gothic Neo","Malgun Gothic",sans-serif';
 try{await Promise.all([document.fonts.load('40px Yeon','가'),document.fonts.load('700 40px Plex','가'),document.fonts.load('500 40px Plex','가')])}catch(e){}
 const pic=svg=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
 const R=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w,h)};
 const T=(t,a,b,f,col,al='left')=>{x.font=f;x.fillStyle=col;x.textAlign=al;x.fillText(t,a,b)};
 const fit=(t,w,s,fam)=>{do{x.font=`${s}px ${fam}`;s-=2}while(x.measureText(t).width>w&&s>20);return x.font};
 R('#f6cf4a',0,0,W,H);['#e2452b','#2f8f7c','#17594f'].forEach((q,k)=>{for(let i=k;i<24;i+=3){R(q,i*48,0,46,64);R(q,i*48,H-64,46,64)}});
 T(`${E.name}의 판결문`,80,170,`700 44px ${P}`,'#1d130d');T('이승으로 반송',76,310,`140px ${Y}`,'#b3200f');
 let y=400;for(const o of E.sins){R('#1d130d',80,y,W-160,5);T(o.t,80,y+72,fit(o.t,W-160,62,Y),'#a31c0c');T(o.d,80,y+124,fit(o.d,W-160,34,P),'#1d130d');y+=160}
 R('#17594f',0,y+20,W,H-64-y-20);
 const im=await pic(animal(E.born[0]));x.drawImage(im,W/2-230,y+50,460,460);
 T('먼 훗날 환생하면',W/2,y+580,`500 38px ${P}`,'#fff','center');T(E.born[1],W/2,y+680,fit(E.born[1],W-140,100,Y),'#f6cf4a','center');
 T(`욕심 ${E.g}   배짱 ${E.b}   눈치 ${E.s}`,W/2,y+752,`700 40px ${P}`,'#fff','center');
 T('너도 심사 받아 봐',W/2,H-160,`56px ${Y}`,'#fff','center');T('archangel-min.github.io/joseung',W/2,H-100,`500 34px ${P}`,'#fff','center');
 c.toBlob(async b=>{const f=new File([b],'저승판결문.png',{type:'image/png'});
  if(/iPhone|iPad|Android/i.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
  const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),3000);toast('판결문을 저장했어요')},'image/png');
}
addEventListener('hashchange',()=>{if(!E||E.done)intro()});
intro();
}
