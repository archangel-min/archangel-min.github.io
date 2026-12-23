/* 궁합 폭탄: 두 사람이 화면 위아래를 나눠 잡고 함께 푸는 6단계 */
{
const {$,esc,wait,clamp,rnd,shuf,josa,tone,boom,buzz,share,image}=GP,app=$('#app'),after=$('#after');
const K='#1a0b2e';
const BOMB=f=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 220" width="480" height="440" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M150 52c8-32 38-38 54-20" fill="none" stroke="${f==='mid'?'#fff':K}"/><path d="M204 8l6 14 15-3-9 12 11 11-15 0-6 14-7-13-15 2 10-11-8-13 14 2z" fill="#ffd21f"/><path d="M126 40l36 12-8 24-36-12z" fill="#5b4b72"/><circle cx="110" cy="132" r="78" fill="${f==='mid'?'#38225a':'#38225a'}" stroke="${f==='mid'?'#fff':K}"/><path d="M58 112c6-20 18-32 36-38" fill="none" stroke="#fff"/>${f==='boom'?'<path d="M72 118l22 22M94 118l-22 22M126 118l22 22M148 118l-22 22" stroke="#fff"/><ellipse cx="110" cy="168" rx="14" ry="10" fill="#ff4f79"/>':'<g fill="#fff"><circle cx="82" cy="130" r="17"/><circle cx="138" cy="130" r="17"/></g><g fill="'+K+'" stroke="none"><circle cx="86" cy="132" r="7"/><circle cx="134" cy="132" r="7"/></g>'+(f==='ok'?'<path d="M90 160q20 22 40 0" fill="none" stroke="#fff"/>':'<path d="M94 168q16-14 32 0" fill="none" stroke="#fff"/>')}</svg>`;
let N=['',''],rel='love',R,G=null;

const TELE=[['치킨','피자'],['바다','산'],['전화','문자'],['과거로','미래로'],['고양이','강아지'],['찍먹','부먹'],['여름','겨울'],['일찍 자기','밤새우기'],['돈','시간'],['민초','반민초'],['맵게','순하게'],['계획','즉흥']];
const WHO={love:['약속에 더 늦는 쪽','먼저 사과하는 쪽','더 좋아하는 쪽','답장이 느린 쪽','질투가 많은 쪽','싸우면 오래 가는 쪽'],friend:['약속에 더 늦는 쪽','더 웃긴 쪽','돈 빌리고 까먹는 쪽','답장이 느린 쪽','먼저 결혼할 것 같은 쪽','비밀을 못 지키는 쪽'],etc:['더 잔소리하는 쪽','더 웃긴 쪽','고집이 센 쪽','답장이 느린 쪽','먼저 사과하는 쪽','더 잘 먹는 쪽']};

function intro(){
 document.body.classList.remove('play');after.hidden=true;if(G)G.remove();
 app.innerHTML=`<section id="intro"><div class="art">${BOMB().replace('width="480" height="440"','')}</div><h1>궁합 폭탄</h1><p>폰 하나를 사이에 두고 마주 앉으세요. 여섯 가닥 전선을 둘이 같이 끊어야 합니다. 안 맞으면 터집니다.</p>
<form id="f" novalidate><div class="two"><label class="f">파란 쪽<input class="t" id="a" maxlength="8" autocomplete="off" placeholder="이름" value="${esc(N[0])}"></label><label class="f">분홍 쪽<input class="t" id="b" maxlength="8" autocomplete="off" placeholder="이름" value="${esc(N[1])}"></label></div>
<fieldset><legend>둘은 어떤 사이인가요?</legend><div class="rel">${[['love','썸, 연인'],['friend','친구'],['etc','가족, 동료']].map(([v,t])=>`<label><input type="radio" name="r" value="${v}" ${v===rel?'checked':''}><span>${t}</span></label>`).join('')}</div></fieldset>
<p class="err" id="er" role="alert" style="margin:0 0 6px"></p><button class="go">폭탄 앞에 앉기</button></form></section>`;
 $('#f').onsubmit=e=>{e.preventDefault();N=[$('#a').value.trim(),$('#b').value.trim()];rel=document.querySelector('[name=r]:checked').value;if(!N[0]||!N[1])return $('#er').textContent='두 사람 이름을 모두 적어 주세요.';if(N[0]===N[1])return $('#er').textContent='이름이 같으면 헷갈려요. 하나를 별명으로 바꿔 주세요.';document.activeElement.blur();play()};
}
let H,abort;
const half=(i,h,c='')=>{H[i].className='half '+'AB'[i]+(c?' '+c:'');H[i].querySelector('.in').innerHTML=h};
const both=(h,c)=>{half(0,h,c);half(1,h,c)};
const q=(t,d='')=>`<h2>${t}</h2>${d?`<p>${d}</p>`:''}`;
/* 위아래 어느 쪽을 눌렀는지: 터치와 키보드(A, L) */
function onDown(fn){const d=i=>e=>{if(e.cancelable)e.preventDefault();fn(i,e)};H.forEach((el,i)=>el.onpointerdown=d(i));}
let keyT=null;
addEventListener('keydown',e=>{if(!G||e.repeat)return;const i={a:0,l:1}[e.key.toLowerCase()];if(i===undefined)return;const b=H[i].querySelector('.op button');if(!b)H[i].onpointerdown&&H[i].onpointerdown({cancelable:false,pointerId:-1-i,type:'key'})});
addEventListener('keyup',e=>{if(!G)return;const i={a:0,l:1}[e.key.toLowerCase()];if(i!==undefined&&H[i].onpointerup)H[i].onpointerup({pointerId:-1-i})});
const clear=()=>H.forEach(h=>h.onpointerdown=h.onpointerup=h.onpointercancel=null);
/* 양쪽이 하나씩 고르기 */
function choose(opts,title,cls=''){return new Promise(res=>{const got=[null,null];
 [0,1].forEach(i=>{half(i,`${title}<div class="op ${cls||'h'}">${opts.map((o,k)=>`<button data-k="${k}" class="${o.c||''}" aria-label="${esc(o.t||o)}">${esc(o.t||o)}</button>`).join('')}</div>`);
  const op=H[i].querySelector('.op');op.onpointerdown=e=>{const b=e.target.closest('button');if(!b||got[i]!==null)return;e.preventDefault();got[i]=+b.dataset.k;b.classList.add('sel');op.classList.add('lock');tone(300+i*80,.12);buzz(20);if(got[0]!==null&&got[1]!==null)res(got)};
  op.onclick=e=>{if(e.detail===0)op.onpointerdown(e)}})})}
function wire(ok){const w=G.querySelectorAll('.wires i')[R.n++];w.className=ok?'cut':'bad';ok?tone(900,.12,.3,'square'):tone(70,.5,.4,'sawtooth')}

async function play(){
 R={n:0};document.body.classList.add('play');app.innerHTML='';scrollTo(0,0);if(G)G.remove();
 G=document.createElement('div');G.id='game';G.innerHTML=`<section class="half A"><div class="in"></div><span class="nm">${esc(N[0])}</span></section><div id="mid"><div class="wires">${'<i></i>'.repeat(6)}</div><div class="bm t">${BOMB('mid').replace('width="480" height="440"','')}</div><button id="quit">그만하기</button></div><section class="half B"><div class="in"></div><span class="nm">${esc(N[1])}</span></section>`;
 document.body.append(G);H=[G.querySelector('.A'),G.querySelector('.B')];const me=abort={};
 G.oncontextmenu=e=>e.preventDefault();G.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
 $('#quit').onclick=()=>{abort=null;G.remove();G=null;intro()};
 const tick=setInterval(()=>{if(abort!==me)return clearInterval(tick);tone(1200,.03,.05,'square')},1000);
 for(const s of [sync,tele,hold,ping,who,last]){await s();if(abort!==me)return clearInterval(tick);await wait(500);if(abort!==me)return clearInterval(tick)}
 clearInterval(tick);result();
}
/* 시작 안내: 둘 다 눌러야 넘어간다 */
function ready(t,d){return new Promise(res=>{const ok=[0,0];both(`${q(t,d)}<p style="margin-top:16px">읽었으면 화면을 누르세요</p>`);onDown(i=>{if(ok[i])return;ok[i]=1;H[i].classList.add('on');tone(350,.1);if(ok[0]&&ok[1]){clear();setTimeout(res,450)}})})}

async function sync(){
 await ready('하나, 둘, 셋 없이','말하지 말고 눈빛만으로 동시에 누르세요. 세 번 합니다.');R.sync=[];
 for(let r=0;r<3;r++){both(q('지금이다 싶을 때',`${r+1}번째 시도`));
  const d=await new Promise(res=>{const t=[0,0];let to;onDown(i=>{if(t[i])return;t[i]=performance.now();H[i].classList.add('on');tone(400+i*120,.12);if(t[0]&&t[1]){clearTimeout(to);clear();res({ms:Math.abs(t[0]-t[1]),f:t[0]<t[1]?0:1})}else to=setTimeout(()=>{clear();res({ms:1500,f:i,miss:1})},1500)})});
  R.sync.push(d);both(`<p class="big">${d.miss?'실패':(d.ms/1000).toFixed(2)}</p><p>${d.miss?`${esc(josa(N[d.f],'이','가'))} 눌렀는데 상대가 가만히 있었습니다`:d.ms<60?'한 사람이 누른 줄 알았습니다':`초 차이. ${esc(josa(N[d.f],'이','가'))} 먼저 눌렀습니다`}</p>`);await wait(1700)}
 R.syncAvg=R.sync.reduce((a,b)=>a+b.ms,0)/3;R.s1=clamp(108-R.syncAvg/7,0,100);wire(R.syncAvg<350);
}
async function tele(){
 await ready('텔레파시','같은 걸 고르면 됩니다. 상의하면 반칙입니다. 다섯 문제.');R.tele=0;R.diff=[];
 for(const o of shuf(TELE).slice(0,5)){const g=await choose(o,q('하나만 고른다면?')),ok=g[0]===g[1];if(ok)R.tele++;else R.diff.push([o[g[0]],o[g[1]]]);tone(ok?700:110,.25);buzz(ok?30:120);
  both(ok?`<p class="big" style="font-size:min(17vw,84px)">${esc(o[g[0]])}</p><p>통했습니다</p>`:q('엇갈렸습니다',`${esc(N[0])}: ${esc(o[g[0]])} / ${esc(N[1])}: ${esc(o[g[1]])}`),ok?'on':'');await wait(1250)}
 R.s2=R.tele*20;wire(R.tele>=3);
}
async function hold(){
 await ready('손 떼지 마세요','둘 다 손가락을 대고 끝까지 버티면 전선이 끊깁니다.');
 both(q('화면에 손가락을 대세요','둘 다 대면 시작합니다'));R.betray=null;const T=12;
 const A=['상대가 먼저 뗄 것 같은데요','먼저 떼는 한 명은 살려 줍니다','상대 손가락이 떨립니다','의리가 밥 먹여 줍니까','거의 다 왔습니다'],down=[null,null];
 await new Promise(res=>{let iv,t0=0,done=false;
  const end=i=>{if(done)return;done=true;clearInterval(iv);clear();if(i>=0){R.betray=i;R.holdT=(performance.now()-t0)/1000;half(i,q('배신했습니다','혼자 살겠다고 손을 뗐습니다'));half(1-i,q('버려졌습니다',`${esc(josa(N[i],'이','가'))} ${R.holdT.toFixed(1)}초 만에 손을 뗐습니다`),'lit');tone(80,.6,.5,'sawtooth');buzz([100,50,100])}else{R.holdT=T;both(q('의리를 지켰습니다','12초를 함께 버텼습니다'),'on');tone(600,.5)}res()};
  onDown((i,e)=>{if(down[i]!==null)return;down[i]=e.pointerId;try{H[i].setPointerCapture(e.pointerId)}catch(_){}H[i].classList.add('on');tone(250,.1);
   if(down[0]!==null&&down[1]!==null){t0=performance.now();let k=-1;iv=setInterval(()=>{const s=(performance.now()-t0)/1000,n=Math.floor(s/2.4);if(s>=T)return end(-1);if(n!==k){k=n;[0,1].forEach(j=>half(j,`<p class="big">${Math.ceil(T-s)}</p><h2>${A[(n+j)%5]}</h2>`,'on'));buzz(15)}else H.forEach(h=>h.querySelector('.big').textContent=Math.ceil(T-s))},100)}});
  H.forEach((h,i)=>h.onpointerup=h.onpointercancel=e=>{if(down[i]!==e.pointerId)return;if(t0)end(i);else{down[i]=null;h.classList.remove('on')}});
 });
 R.s3=R.betray===null?100:clamp(R.holdT/T*70,0,70);wire(R.betray===null);await wait(1800);
}
async function ping(){
 await ready('불꽃 넘기기','흰 불이 들어온 사람만 누르세요. 주고받기 스무 번.');R.err=0;let turn=rnd(2),n=0;const t0=performance.now();const er=[0,0];
 const lit=()=>{[0,1].forEach(i=>half(i,i===turn?`<p class="big">눌러</p>`:'<h2>기다려</h2>',i===turn?'lit':''))};lit();
 await new Promise(res=>onDown(i=>{if(i!==turn){R.err++;er[i]++;tone(90,.2,.3,'sawtooth');buzz(60);return}n++;tone(330+n*35,.1,.3,'triangle');buzz(12);turn=1-turn;if(n>=20){clear();res()}else lit()}));
 R.ping=(performance.now()-t0)/1000;R.hasty=er[0]===er[1]?-1:er[0]>er[1]?0:1;R.s4=clamp(125-R.ping*7-R.err*5,0,100);wire(R.ping<11&&R.err<5);both(q(`${R.ping.toFixed(1)}초`,R.err?`성급하게 누른 횟수 ${R.err}번`:'한 번도 안 꼬였습니다'));await wait(1700);
}
async function who(){
 await ready('둘 중 누구?','솔직하게 고르세요. 둘의 생각이 같아야 합니다. 네 문제.');R.who=0;R.fight=[];R.agree=[];
 for(const t of shuf(WHO[rel]).slice(0,4)){const g=await choose(['나','상대'],q(t)),ok=g[0]!==g[1];const w=g[0]===0?N[0]:N[1];if(ok){R.who++;R.agree.push([t,w])}else R.fight.push([t,g[0]]);tone(ok?700:110,.25);buzz(ok?30:120);
  both(ok?q(esc(w),`${t}, 둘 다 인정했습니다`):q(g[0]===0?'서로 자기라고 합니다':'서로 상대라고 합니다',t),ok?'on':'');await wait(1700)}
 R.s5=R.who*25;wire(R.who>=2);
}
async function last(){
 const W=[{t:'빨간 선',c:'r'},{t:'초록 선',c:'g'},{t:'노란 선',c:'y'}];await ready('마지막 전선','둘이 같은 색을 끊어야 합니다. 이번에도 말하기 금지. 기회는 두 번.');R.cut=0;R.hot=rnd(3);
 for(let k=1;k<=2;k++){const g=await choose(W,q(k===1?'어느 선을 끊을까요?':'진짜 마지막 기회'),'w3');if(g[0]===g[1]){R.cut=k;R.color=W[g[0]].t;break}tone(90,.4,.4,'sawtooth');if(k===1){both(q('색이 달랐습니다',`${esc(N[0])}: ${W[g[0]].t} / ${esc(N[1])}: ${W[g[1]].t}`));await wait(1800)}else R.last=[W[g[0]].t,W[g[1]].t]}
 wire(R.cut>0);
}
async function result(){
 const ok=R.cut>0,fl=document.createElement('div');fl.id='flash';fl.innerHTML=`<b>${ok?'해체':'펑'}</b>`;if(ok)fl.className='ok';document.body.append(fl);
 both(q('…'));await wait(700);fl.classList.add('on');ok?[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.3,.3,'triangle',1),i*110)):boom();buzz(ok?[40,40,40]:[400]);await wait(1500);
 G.remove();G=null;fl.remove();document.body.classList.remove('play');
 const p=clamp(Math.round(R.s1*.22+R.s2*.24+R.s3*.16+R.s4*.13+R.s5*.17+(R.cut===1?8:R.cut?5:0)),3,100);R.p=p;
 const T=p>=85?['한 몸인데 폰만 두 개','눈빛으로 회의가 끝나는 사이입니다. 주변 사람들이 조금 피곤해합니다.']:p>=68?['말 안 해도 대충 압니다','중요한 건 통하고 사소한 건 엇갈립니다. 메뉴 고를 때만 조심하세요.']:p>=50?['같은 말, 다른 자막','서로 알아들은 줄 알고 삽니다. 가끔 확인만 하면 오래갑니다.']:p>=32?['와이파이 한 칸','연결은 됐는데 자주 끊깁니다. 가까이 앉으면 나아집니다.']:['서로 다른 폭탄을 해체 중','안 맞는 걸로는 완벽하게 맞습니다. 그래서 같이 있으면 안 심심합니다.'];
 R.T=T;const [a,b]=N,fast=R.sync.filter(s=>s.f===0).length>=2?a:b;
 const L=[['눈빛 싱크',`${(R.syncAvg/1000).toFixed(2)}초 차이`,`세 번 중 더 자주 먼저 누른 쪽은 ${josa(fast,'이에요','예요')}.`],
 ['텔레파시',`5개 중 ${R.tele}개`,R.diff.length?`${a}: ${R.diff[0][0]}, ${b}: ${R.diff[0][1]}에서 갈라졌어요.`:'다섯 번 모두 같은 걸 골랐어요.'],
 ['의리',R.betray===null?'12초 완주':`${R.holdT.toFixed(1)}초에 배신`,R.betray===null?'살려 준다는데도 아무도 손을 떼지 않았어요.':`${josa(N[R.betray],'이','가')} 먼저 손을 뗐어요. 오늘 밥은 그쪽이 사는 걸로.`],
 ['손발',`${R.ping.toFixed(1)}초`,R.err?`차례가 아닌데 누른 게 ${R.err}번${R.hasty<0?'이에요. 둘이 똑같이 성급해요.':`. 더 성급한 쪽은 ${josa(N[R.hasty],'이에요','예요')}.`}`:'스무 번을 한 번도 안 꼬이고 주고받았어요.'],
 ['서로 보는 눈',`4개 중 ${R.who}개`,R.fight.length?`"${R.fight[0][0]}"에서 둘 다 ${R.fight[0][1]===0?'자기라고':'상대라고'} 했어요. 지금 이야기해 보세요.`:`네 문제 모두 생각이 같았어요. "${R.agree[0][0]}"${josa(R.agree[0][0],'은','는').slice(-1)} ${R.agree[0][1]}.`],
 ['마지막 전선',R.cut?`${R.cut}번 만에 해체`:'폭발',R.cut?`같은 ${josa(R.color,'을','를')} 골랐어요.`:`${a}: ${R.last[0]}, ${b}: ${R.last[1]}. 끝까지 자기 색을 믿었어요.`]];
 app.innerHTML=`<section id="res"><p class="who">${esc(a)} × ${esc(b)}</p><p class="pct">${p}%</p><h2>${T[0]}</h2><p>${T[1]}</p><ul class="log">${L.map(l=>`<li><b>${l[0]}</b><em>${l[1]}</em><span>${esc(l[2])}</span></li>`).join('')}</ul><div class="acts"><button class="go" id="im">궁합 이미지 저장</button><div class="two"><button class="go alt" id="sh">다른 커플에게 보내기</button><button class="go alt" id="re">다시 해체하기</button></div></div></section>`;
 scrollTo(0,0);after.hidden=false;
 $('#re').onclick=()=>{intro();scrollTo(0,0)};$('#sh').onclick=()=>share('궁합 폭탄',`${a} × ${b} 궁합 ${p}%, 폭탄은 ${ok?'해체했어':'터졌어'}. 너희도 해 봐`);
 $('#im').onclick=()=>image('궁합폭탄','BHS',async k=>{k.rect('#ff4f79',0,0,1080,1920);k.rect('#2f5bff',0,0,1080,760);
  k.text(`${a} × ${b}`,540,170,72,'#fff',{al:'center',disp:true});k.text(p+'%',540,560,400,'#ffd21f',{al:'center',disp:true});k.text(T[0],540,690,72,'#fff',{al:'center',disp:true});
  await k.pic(BOMB(ok?'ok':'boom'),290,770,500,458);let y=1330;for(const l of L){k.text(l[0],90,y,46,K,{disp:true});k.text(l[1],990,y,46,'#fff',{al:'right',disp:true});k.rect(K,90,y+20,900,5);y+=78}
  k.text('폰 하나, 손가락 둘. archangel-min.github.io/bomb',540,1850,36,'#fff',{al:'center',bold:true})});
}
intro();
}
