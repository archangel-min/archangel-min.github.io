/* 2027 복 뽑기: 동전 세 개로 집게를 움직여 2027년 운 캡슐을 뽑는다 */
{
const {$,esc,wait,clamp,rnd,shuf,josa,tone,boom,buzz,toast,dec,share,image}=GP,desk=$('#desk'),sayEl=$('#say'),after=$('#after'),K='#1a0933';
/* [이모지, 이름, 등급 0보통 1희귀 2전설, 색, 풀이] */
const LUCK=[
 ['💸','통장 스치는 월급 운',0,'#b6f0ff','월급이 들어오자마자 나가지만, 나가는 곳이 전부 나를 위한 곳입니다.'],
 ['🍗','치킨 쿠폰 운',0,'#ffd6a5','1년에 최소 세 번, 누군가 치킨을 사 줍니다. 거절하지 마세요.'],
 ['😴','꿀잠 운',0,'#d7c6ff','알람 없이 깨는 주말이 한 달에 두 번 찾아옵니다.'],
 ['🚌','타이밍 운',0,'#c9ffd8','뛰어가면 버스가 기다려 주고, 엘리베이터가 딱 내 층에 섭니다.'],
 ['📱','답장 운',0,'#ffe3f1','읽씹하던 그 사람이 먼저 연락합니다. 답은 천천히 하세요.'],
 ['🏋️','작심 한 달 운',0,'#fff3a3','작심삼일이 작심 한 달로 늘어납니다. 그 한 달이 인생을 바꿉니다.'],
 ['💘','연애 운',1,'#ff9ec7','봄에 우연히 두 번 마주친 사람을 세 번째엔 놓치지 마세요.'],
 ['💰','재물 운',1,'#ffe066','잊고 있던 계좌에서 돈이 나오고, 지갑에 든 돈이 좀처럼 줄지 않습니다.'],
 ['🎓','합격 운',1,'#9ee8ff','시험, 면접, 자격증. 2027년에 도전하는 것 하나는 꼭 붙습니다.'],
 ['✈️','여행 운',1,'#b5f5c8','항공권 특가가 내 휴가 날짜에 딱 맞춰 뜹니다.'],
 ['🐉','전설의 대박 운',2,'#ffb347','용이 나오는 꿈을 꿉니다. 다음 날 무엇을 하든 평소보다 크게 하세요.'],
 ['🍀','전설의 만사형통 운',2,'#8cffb0','1년 내내 하는 일마다 막힘이 없습니다. 뽑은 사람만 압니다.']];
const RAR=[['보통','#eee'],['희귀','#9ee8ff'],['전설','#ffd23f']];
const say=t=>{sayEl.textContent=t;sayEl.classList.remove('pop');void sayEl.offsetWidth;sayEl.classList.add('pop')};
const d=h=>{desk.innerHTML=h};
const friend=(()=>{const f=dec();return f&&f.v.every(i=>i<LUCK.length)?f:null})();
let S;

function intro(){
 document.body.classList.remove('done');after.hidden=true;S=null;
 say(friend?`${friend.n}님이 뽑은 운을 보냈어요!`:'동전 세 개 드려요. 2027년 운을 직접 뽑아 가세요!');
 d(`<h1>2027<br>복 뽑기</h1><p>집게를 움직여 캡슐을 집으면 그게 당신의 2027년 운이에요. 전설 캡슐은 딱 두 개뿐. 동전은 세 개.</p>
${friend?`<div class="vs"><b>${esc(friend.n)}</b>님은 ${friend.v.length?friend.v.map(i=>LUCK[i][0]+' '+LUCK[i][1]).join(', ')+'을(를) 뽑았어요.':'하나도 못 뽑았어요.'} 더 좋은 운을 뽑아 보세요.</div>`:''}
<label class="f">이름 (8자까지)<input class="t" id="nm" maxlength="8" autocomplete="off" placeholder="예) 복순이"></label><p class="err" id="er"></p>
<button class="go" id="go">동전 넣기</button>`);
 $('#go').onclick=()=>{const n=$('#nm').value.trim();if(!n){$('#er').textContent='이름을 알려 주세요.';buzz(80);return}
  S={n,coins:3,got:[],miss:0,slip:0};tone(1568,.15,.2,'square',1);setTimeout(()=>tone(2093,.3,.2,'square',1),100);game()};
 $('#nm').onkeydown=e=>{if(e.key==='Enter')$('#go').click()};
}

function game(){
 say('◀ ▶를 꾹 눌러 움직이고, 뽑기!');
 d(`<div class="machine"><div class="glass" id="gl"><div class="rail"></div><div class="chute"></div><div class="claw open" id="cl"><div class="cord" id="cd" style="height:10px"></div>
<svg viewBox="0 0 70 64" stroke="${K}" stroke-width="4" stroke-linejoin="round"><rect x="20" y="0" width="30" height="18" rx="5" fill="#ff3d8b"/><path class="l" d="M22 16L6 40l10 20 6-4-6-14 14-20z" fill="#c8ccd4"/><path class="r" d="M48 16l16 24-10 20-6-4 6-14-14-20z" fill="#c8ccd4"/></svg></div></div></div>
<div class="ctrl"><button id="L" aria-label="왼쪽">◀</button><button id="R" aria-label="오른쪽">▶</button><button class="drop" id="D">뽑기!</button></div>
<div class="coins"><span>남은 동전 <b id="cn">🪙🪙🪙</b></span><span class="tray" id="tr"></span></div>`);
 const gl=$('#gl'),cl=$('#cl'),cd=$('#cd');
 /* 캡슐 배치: 전설 둘은 구석, 나머지는 섞어서 두 줄 */
 const pool=shuf(LUCK.map((_,i)=>i).filter(i=>LUCK[i][2]<2)).slice(0,8);
 const R0=shuf([29,43,57,71,85]),R1=shuf([36,50,64,78,92]);
 const caps=[...pool.slice(0,5).map((id,k)=>({id,x:R1[k],row:1})),...pool.slice(5,8).map((id,k)=>({id,x:R0[k],row:0})),{id:10,x:R0[3],row:0},{id:11,x:R0[4],row:0}].map(c=>({...c,el:null,gone:false}));
 const GH=()=>gl.clientHeight,yOf=c=>GH()-34-c.row*40;
 caps.forEach(c=>{const e=document.createElement('div');e.className='cap';e.innerHTML=`<span>${LUCK[c.id][0]}</span>`;e.style.background=LUCK[c.id][3];e.style.left=c.x+'%';e.style.top=(yOf(c)-24)+'px';gl.appendChild(e);c.el=e});
 let x=55,dir=0,busy=false;const put=()=>{cl.style.left=x+'%'};put();
 let last=performance.now();(function lp(){const now=performance.now(),dt=(now-last)/1000;last=now;if(dir&&!busy){x=clamp(x+dir*38*dt,26,93);put();if(Math.random()<.2)tone(180,.03,.05,'square',1)}if(S&&!S.done)requestAnimationFrame(lp)})();
 for(const [id,v] of [['L',-1],['R',1]]){const b=$('#'+id);b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);dir=v;b.classList.add('on')};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{if(dir===v)dir=0;b.classList.remove('on')}}
 S.setDir=v=>{dir=v};
 const anim=(from,to,ms,f)=>new Promise(r=>{const t0=performance.now();(function lp(){const p=clamp((performance.now()-t0)/ms,0,1),e=p<.5?2*p*p:1-(-2*p+2)**2/2;f(from+(to-from)*e);if(p<1)requestAnimationFrame(lp);else r()})()});
 $('#D').onclick=async()=>{if(busy||S.coins<=0)return;busy=true;dir=0;S.coins--;$('#cn').textContent='🪙'.repeat(S.coins)||'없음';$('#D').disabled=true;
  tone(300,.6,.2,'sawtooth',.5);
  const live=caps.filter(c=>!c.gone),near=live.map(c=>({c,dx:Math.abs(c.x-x)})).sort((a,b)=>a.dx-b.dx||b.c.row-a.c.row)[0];
  const stop=near&&near.dx<8?yOf(near.c)-58:GH()-70;
  await anim(10,stop,900,v=>cd.style.height=v+'px');cl.classList.remove('open');tone(500,.1,.2,'square',1);await wait(300);
  const grab=near&&near.dx<5.5;let slipAt=grab&&Math.random()<.12+near.dx/5.5*.55;
  if(grab){say(slipAt?'잡았다…?':'잡았다!!');}else say('헛손질…');
  const c=grab?near.c:null;
  await anim(stop,10,900,v=>{cd.style.height=v+'px';if(c&&!c.dropped){c.el.style.top=(v+36)+'px';c.el.style.left=x+'%';if(slipAt&&v<stop*.55){c.dropped=true}}});
  if(c&&c.dropped){S.slip++;say('으아악, 떨어졌다!');bad();buzz([80,40,80]);c.el.style.transition='top .35s cubic-bezier(.5,0,1,1)';c.el.style.top=(yOf(c)-24)+'px';c.x=x;c.el.style.left=x+'%';setTimeout(()=>c.el.style.transition='',400)}
  else if(c){const x0=x;await anim(x0,14,700,v=>{x=v;put();c.el.style.left=v+'%'});cl.classList.add('open');tone(700,.1,.2,'square',1);
   await anim(48,GH()-40,380,v=>c.el.style.top=v+'px');c.el.remove();c.gone=true;S.got.push(c.id);
   $('#tr').innerHTML+=`<i style="background:${LUCK[c.id][3]}">${LUCK[c.id][0]}</i>`;await reveal(c.id);await anim(14,x0,500,v=>{x=v;put()})}
  else{S.miss++;bad()}
  cl.classList.add('open');busy=false;$('#D').disabled=false;
  if(S.coins<=0){await wait(700);finish()}else say(S.coins===1?'마지막 동전! 신중하게.':'한 번 더!');
 };
}
addEventListener('keydown',e=>{if(!S||S.done||!S.setDir)return;if(e.key==='ArrowLeft')S.setDir(-1);if(e.key==='ArrowRight')S.setDir(1);if(e.key===' '&&$('#D')){e.preventDefault();$('#D').click()}});
addEventListener('keyup',e=>{if(S&&S.setDir&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))S.setDir(0)});
const bad=()=>tone(110,.4,.3,'sawtooth',1.4);
function reveal(id){return new Promise(r=>{const L=LUCK[id],rr=RAR[L[2]];
 let p=$('#pop');if(!p){p=document.createElement('div');p.id='pop';document.body.appendChild(p)}
 p.innerHTML=`<div class="card"><div class="ball" style="background:${L[3]}">${L[0]}</div><span class="rar" style="background:${rr[1]}">${rr[0]}</span><h3>${L[1]}</h3><p>${L[4]}</p><button class="go" id="ok">챙기기</button></div>`;p.classList.add('on');
 if(L[2]===2){boom();buzz([200,80,200]);say('전설 등장!!!')}else if(L[2]===1){tone(1046,.2,.2,'triangle',1);setTimeout(()=>tone(1568,.4,.2,'triangle',1),120);say('희귀 캡슐!')}else{tone(784,.3,.2,'triangle',1);say('득템!')}
 $('#ok').onclick=()=>{p.classList.remove('on');r()}})}

function finish(){
 S.done=true;document.body.classList.add('done');scrollTo(0,0);
 const g=S.got,best=g.length?Math.max(...g.map(i=>LUCK[i][2])):-1;
 const title=best===2?'전설의 복덩이':g.length===3?'집게 장인':best===1?'한 방 있는 사람':g.length?'소소한 행운아':'다음 기회를 노리는 자';
 const msg=!g.length?'캡슐은 못 뽑았지만, 운을 아껴 둔 겁니다. 2027년 운은 쓰지 않으면 쌓입니다.':best===2?'전설 캡슐은 확률이 가장 낮게 놓여 있었어요. 2027년은 크게 걸어도 되는 해입니다.':'뽑은 운이 전부 2027년에 찾아옵니다. 놓친 건 친구가 대신 뽑아 줄지도 몰라요.';
 say(`${S.n}님의 2027년 운이 확정됐어요!`);
 d(`<div class="res"><p class="big">${title}</p><p>${msg}</p><ul class="list">${g.map(i=>`<li><span class="b" style="background:${LUCK[i][3]}">${LUCK[i][0]}</span><div><b>${LUCK[i][1]}<em style="background:${RAR[LUCK[i][2]][1]}">${RAR[LUCK[i][2]][0]}</em></b><small>${LUCK[i][4]}</small></div></li>`).join('')||'<li><span class="b">🫥</span><div><b>빈손</b><small>헛손질 ${S.miss}번, 놓침 ${S.slip}번. 집게가 얄미웠을 뿐이에요.</small></div></li>'}</ul>
<p>기록: 뽑은 캡슐 ${g.length}개 · 헛손질 ${S.miss}번 · 떨어뜨림 ${S.slip}번</p>
<div class="acts"><button class="go" id="sh">친구에게 내 운 자랑하기</button><div class="two"><button class="go alt" id="im">운세 카드 저장</button><button class="go alt" id="re">다시 뽑기</button></div></div></div>`);
 after.hidden=false;
 $('#sh').onclick=()=>share('2027 복 뽑기',g.length?`${S.n}: 2027년 ${g.map(i=>LUCK[i][1]).join(', ')} 뽑았다. 너도 뽑아 봐`:`${S.n}: 동전 세 개 다 날림… 너는 뽑을 수 있음?`,[S.n,...g]);
 $('#re').onclick=()=>{intro();scrollTo(0,0)};
 $('#im').onclick=()=>image('2027복뽑기_'+S.n,'BHS',async k=>{k.rect('#2b1055',0,0,1080,1920);k.rect('#3ee0c5',60,60,960,1800);k.rect('#1a0933',84,84,912,1752);k.rect('#fff8fd',96,96,888,1728);
  k.text('2027 복 뽑기',540,250,120,'#ff3d8b',{al:'center',disp:true});k.text(`${S.n}님의 운세 캡슐`,540,350,50,K,{al:'center',bold:true});k.text(title,540,480,84,K,{al:'center',disp:true});
  let y=600;for(const i of g){const L=LUCK[i];k.rect(L[3],140,y,800,240);k.rect(K,140,y,800,6);k.text(L[0],250,y+160,110,K,{al:'center'});k.text(L[1],360,y+110,66,K,{disp:true,w:560});k.text(RAR[L[2]][0]+' 캡슐',360,y+185,40,K,{bold:true});y+=280}
  if(!g.length)k.text('빈손. 운은 아껴 둔 걸로',540,900,70,K,{al:'center',disp:true});
  k.text('archangel-min.github.io/claw',540,1760,36,K,{al:'center',bold:true})});
}
addEventListener('hashchange',()=>{if(!S)location.reload()});
intro();
}
