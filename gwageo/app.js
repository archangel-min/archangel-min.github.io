/* 2027 과거시험: 다섯 관문을 손으로 통과하고 관직과 2027년 운을 받는다 */
{
const {$,esc,wait,clamp,rnd,shuf,josa,tone,boom,buzz,toast,dec,share,image}=GP,desk=$('#desk'),gam=$('#gam'),sayEl=$('#say'),eye=$('#eye'),after=$('#after'),K='#1c1a17';
const GAM=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 280" width="600" height="560" stroke="${K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 290c0-62 52-86 130-86s130 24 130 86z" fill="#f4f1e8"/><path d="M110 210l40 50 40-50" fill="#2e4a7d"/><path d="M150 214v70" /><path d="M64 250c20 8 50 10 86 10s66-2 86-10" fill="none" stroke="#2e4a7d" stroke-width="9"/>
<g class="hd"><path d="M84 118c0-46 30-70 66-70s66 24 66 70c0 50-28 86-66 86s-66-36-66-86z" fill="#f2c9a0"/><circle cx="84" cy="132" r="12" fill="#f2c9a0"/><circle cx="216" cy="132" r="12" fill="#f2c9a0"/>
<path d="M104 70c0-30 20-44 46-44s46 14 46 44z" fill="${K}" opacity=".92"/><ellipse cx="150" cy="72" rx="104" ry="15" fill="${K}" opacity=".85"/><path d="M104 64h92" stroke="#555" stroke-width="3"/><path d="M70 80q-6 60 14 96M230 80q6 60-14 96" fill="none" stroke-width="3" stroke-dasharray="2 9"/>
<ellipse cx="124" cy="126" rx="15" ry="13" fill="#fff"/><ellipse cx="176" cy="126" rx="15" ry="13" fill="#fff"/><g class="pu"><circle cx="124" cy="127" r="7" fill="${K}"/><circle cx="176" cy="127" r="7" fill="${K}"/></g>
<g class="lid"><path d="M108 126h32M160 126h32" stroke-width="6"/></g>
<path class="brow" d="M104 104q20-10 36 0M160 104q16-10 36 0" fill="none" stroke-width="7"/><path d="M146 136q4 14-6 18" fill="none"/>
<path d="M128 164q22 12 44 0" fill="none"/><path d="M122 176c8 22 20 40 28 52 8-12 20-30 28-52" fill="#6b6b6b"/><path d="M118 160c10-8 22-6 32 0 10-6 22-8 32 0" fill="none" stroke-width="6"/>
<text class="zz" x="226" y="56" font-size="34" fill="#fff" stroke="none" font-family="sans-serif">z z</text></g></svg>`;
gam.innerHTML=GAM;
const face=f=>gam.setAttribute('class',f||'');
function say(t,f){sayEl.textContent=t;sayEl.classList.remove('pop');void sayEl.offsetWidth;sayEl.classList.add('pop');if(f!==undefined)face(f)}
const tick=()=>tone(1400,.05,.12,'square',1),ding=()=>{tone(880,.5,.25,'triangle',1);tone(1320,.6,.12,'sine',1)},bad=()=>tone(110,.4,.35,'sawtooth',1.4),drum=()=>tone(70,.5,.5);
const d=h=>{desk.innerHTML=h};
const friend=dec();
let S;

/* 사자성어: [보이는 두 글자, 정답, 오답들, 뜻] */
const IDIOM=[['금의','환향',['일취','전전','동문'],'비단옷 입고 고향에 돌아감'],['일취','월장',['환향','반측','상담'],'날로 달로 발전함'],['와신','상담',['월장','환향','지기'],'복수나 목표를 위해 괴로움을 참음'],['전전','반측',['상담','월장','서답'],'걱정으로 잠 못 들고 뒤척임'],['동문','서답',['반측','환향','지기'],'묻는 말에 엉뚱한 대답'],['지피','지기',['서답','상담','일취'],'상대와 나를 앎'],['고진','감래',['월장','반측','환향'],'고생 끝에 즐거움이 옴'],['작심','삼일',['감래','지기','상담'],'결심이 사흘을 못 감'],['대기','만성',['삼일','감래','서답'],'큰 그릇은 늦게 이루어짐'],['새옹','지마',['만성','삼일','월장'],'인생의 화복은 예측할 수 없음']];
const RANK=[
 [88,'장원급제','암행어사','마패를 지급합니다. 2027년 어디서든 "암행어사 출두야"를 외칠 권리가 있습니다.','2027년은 이름이 알려지는 해. 상반기에 던진 도전이 하반기에 크게 돌아옵니다.'],
 [72,'갑과 급제','홍문관 교리','단톡방 맞춤법 검수를 맡습니다. "몇일" 쓰는 사람을 보면 조용히 고쳐 주세요.','2027년은 실력이 문서로 남는 해. 자격증, 시험, 계약 운이 좋습니다.'],
 [55,'을과 급제','사헌부 지평','탕비실 간식 감찰관입니다. 몰래 두 개 집어 가는 사람을 잡아내세요.','2027년은 꾸준함이 이기는 해. 3월과 9월에 작은 승진 운이 있습니다.'],
 [38,'병과 급제','역참 찰방','전국 택배 도착 알림 관리 담당입니다. "배송 출발" 알림이 오면 기뻐해 주세요.','2027년은 이동이 많은 해. 여행이나 이사에서 좋은 인연을 만납니다.'],
 [0,'낙방','주막 사장','과거는 떨어졌지만 국밥 맛이 소문나 한양 맛집이 됩니다. 사실 이쪽이 더 법니다.','2027년은 옆길이 큰길이 되는 해. 부업과 취미에서 돈 냄새가 납니다.']];
const rankOf=s=>RANK.findIndex(r=>s>=r[0]);

function intro(){
 document.body.classList.remove('done','ing');after.hidden=true;eye.className='';face('');S=null;
 say(friend?`${friend.n} 선비가 도전장을 보냈소.`:'2027년 과거 시험장이오. 이름을 대시오.');
 d(`<span class="step">한양 과거장 · 2027 정시</span><h1>2027<br>과거시험</h1>
<p>먹 갈기, 붓 한 획, 사자성어 시제, 컨닝 눈치싸움, 임금님 앞 큰절까지. 다섯 관문 점수로 급제가 갈리고 2027년 관직과 운이 정해집니다.</p>
${friend?`<div class="vs"><b>${esc(friend.n)}</b> 선비는 <b>${friend.v[0]}점</b>으로 <b>${RANK[clamp(friend.v[1],0,4)][1]}</b>했습니다. 이기면 그 선비보다 높은 관직을 받습니다.</div>`:''}
<label class="f">선비 이름 (8자까지)<input class="t" id="nm" maxlength="8" autocomplete="off" placeholder="예) 홍길동"></label><p class="err" id="er"></p>
<button class="go" id="go">입장하기</button>`);
 $('#go').onclick=()=>{const n=$('#nm').value.trim();if(!n){$('#er').textContent='이름이 없으면 입장할 수 없소.';buzz(80);return}
  S={n,sc:[0,0,0,0,0],caught:0,copied:0,ink:0,len:0,qok:0,bows:[]};document.body.classList.add('ing');drum();r1()};
 $('#nm').onkeydown=e=>{if(e.key==='Enter')$('#go').click()};
}

/* 1관문 먹 갈기: 5초 동안 문지르거나 두드린다 */
async function r1(){
 say(josa(S.n,'은','는')+' 먹부터 가시오. 5초!','');
 d(`<span class="step">1관문 · 먹 갈기</span><h2>벼루를 마구 문지르세요</h2><p>손가락으로 비비거나 연타하세요. 먹이 진할수록 점수가 높아요.</p>
<button class="stone" id="st">벼루<b id="sec">문지르면 시작</b></button><div class="meter"><i id="m"></i></div>`);
 const st=$('#st'),m=$('#m');let p=0,t0=0,last=null,live=true;
 const add=v=>{if(!live)return;if(!t0){t0=performance.now();run()}p=Math.min(100,p+v);m.style.width=p+'%';m.style.background=`rgb(${200-p*1.7|0},${200-p*1.7|0},${200-p*1.7|0})`};
 st.onpointerdown=e=>{st.setPointerCapture(e.pointerId);last=[e.clientX,e.clientY];add(1.6);st.classList.remove('hit');void st.offsetWidth;st.classList.add('hit');tone(220+rnd(60),.06,.15,'triangle',1)};
 st.onpointermove=e=>{if(!last)return;const dd=Math.hypot(e.clientX-last[0],e.clientY-last[1]);last=[e.clientX,e.clientY];add(dd/55);if(dd>20&&Math.random()<.3)tone(160,.04,.08,'sawtooth',1)};
 st.onpointerup=st.onpointercancel=()=>{last=null};
 async function run(){for(let s=5;s>0;s--){$('#sec').textContent=s+'초';tick();await wait(1000)}live=false;
  S.ink=Math.round(p);S.sc[0]=Math.round(p/5);$('#sec').textContent='끝';
  say(p>80?'오호, 먹빛이 칠흑이로다!':p>45?'쓸 만하군.':'이걸로 글을 쓰겠다고?',p>45?'':'mad');ding();await wait(1300);r2()}
}

/* 2관문 붓 한 획: 누르고 있다가 붉은 선에서 뗀다 */
async function r2(){
 const target=55+rnd(25);
 say('한 획에 그대의 기개가 보이오.','');
 d(`<span class="step">2관문 · 붓 한 획</span><h2>붉은 선에서 손을 떼세요</h2><p>버튼을 누르고 있으면 획이 내려가요. 갈수록 빨라집니다. 지나치면 먹물이 번져요.</p>
<div class="paper"><div class="mk" style="top:${target}%"><span>여기서 멈춤</span></div><div class="stroke" id="sk"></div></div><button class="hold" id="h">꾹 누르기</button>`);
 const h=$('#h'),sk=$('#sk');let pos=0,go=false,done=false,raf;
 const step=()=>{pos+=.25+pos*.022;sk.style.height=pos+'%';if(pos>=96){end();return}raf=requestAnimationFrame(step)};
 h.onpointerdown=e=>{if(done||go)return;e.preventDefault();go=true;h.classList.add('on');h.textContent='떼면 멈춤';tone(300,.2,.1,'sine',1);raf=requestAnimationFrame(step)};
 h.onpointerup=h.onpointerleave=h.onpointercancel=()=>{if(go&&!done)end()};
 async function end(){done=true;cancelAnimationFrame(raf);h.classList.remove('on');const err=Math.abs(pos-target);S.len=Math.round(err);
  S.sc[1]=pos>=96?0:Math.round(clamp(20-err*1.1,0,20));h.textContent=pos>=96?'먹물이 번졌어요':`오차 ${err.toFixed(1)}`;
  if(S.sc[1]>=17){say('일필휘지! 명필이로다!','');ding()}else if(S.sc[1]>=9)say('획이 조금 아쉽군.','');else{say('이게 획이오, 지렁이오?','mad');bad()}
  await wait(1500);r3()}
}

/* 3관문 시제: 사자성어 뒷글자 3문제, 문제당 6초 */
async function r3(){
 const qs=shuf(IDIOM).slice(0,3);let pts=0;
 for(let k=0;k<3;k++){
  const [a,ans,wr,mean]=qs[k];say(`시제 ${k+1}. 뒤를 채우시오.`,'');
  d(`<span class="step">3관문 · 시제 (${k+1}/3)</span><h2>사자성어를 완성하세요</h2><div class="q">${a}<u>??</u></div><p style="text-align:center">뜻: ${mean}</p><div class="time"><i id="ti"></i></div><div class="opts" id="op" style="margin-top:14px">${shuf([ans,...wr]).map(o=>`<button>${o}</button>`).join('')}</div>`);
  const t0=performance.now();let pick=null;const ti=$('#ti');
  const got=new Promise(r=>{$('#op').onclick=e=>{const b=e.target.closest('button');if(b&&!pick){pick=b;r()}};
   (function lp(){const f=1-(performance.now()-t0)/6000;ti.style.transform=`scaleX(${Math.max(0,f)})`;if(pick)return;if(f<=0){r();return}requestAnimationFrame(lp)})()});
  await got;const tm=(performance.now()-t0)/1000;
  $('#op').querySelectorAll('button').forEach(b=>{if(b.textContent===ans)b.classList.add('ok');else if(b===pick)b.classList.add('no')});
  if(pick&&pick.textContent===ans){S.qok++;pts+=4+Math.max(0,(6-tm)*.5);say(tm<2?'막힘이 없구나!':'옳거니.','');ding()}else{say(pick?`틀렸소. ${a}${ans}!`:'시간이 다 됐소!','mad');bad()}
  await wait(1200);
 }
 S.sc[2]=Math.round(Math.min(20,pts*1.4));r4();
}

/* 4관문 컨닝: 감독관이 조는 틈에만 훔쳐본다. 8초 */
async function r4(){
 say('흠흠… 나는 잠시 눈을 붙이겠소.','');
 d(`<span class="step">4관문 · 눈치싸움</span><h2>옆 선비 답안지가 보입니다</h2><p>버튼을 누르고 있는 동안만 베낄 수 있어요. 감독관이 <b>보는 중</b>일 때 누르고 있으면 걸립니다. 안 베끼면 청렴 점수를 받아요.</p>
<div class="cheat"><div class="sheet mine" id="mine">내 답안지<br>…</div><div class="sheet">옆 선비 답안<br>王道政治<br>民本爲先</div></div><div class="meter"><i id="m"></i></div>
<button class="hold" id="h">슬쩍 보기 (누르고 있기)</button><p class="tally" id="ta"></p>`);
 const h=$('#h'),m=$('#m');let hold=false,look=false,end=performance.now()+8000,cp=0,touched=false,last=performance.now();
 eye.className='on';
 const set=l=>{look=l;eye.textContent=l?'👀 보는 중':'😴 조는 중';eye.className='on'+(l?' look':'');face(l?'':'sleep')};set(false);
 h.onpointerdown=e=>{e.preventDefault();hold=true;touched=true;h.classList.add('on')};
 h.onpointerup=h.onpointerleave=h.onpointercancel=()=>{hold=false;h.classList.remove('on')};
 let cool=0;
 (async()=>{while(performance.now()<end){await wait(900+rnd(1500));if(performance.now()>=end)break;face('away');tone(500,.08,.08,'sine',1);await wait(320);set(true);await wait(700+rnd(1100));set(false)}})();
 await new Promise(r=>{(function lp(){const now=performance.now(),dt=now-last;last=now;
  if(hold&&look&&now>cool){S.caught++;cool=now+900;say(['이놈! 어딜 보느냐!','또냐! 곤장 감이다!','세 번째다. 기록하겠다.'][Math.min(S.caught-1,2)],'mad');boom();buzz([120,60,120]);cp=Math.max(0,cp-20);$('#ta').textContent='곤장 '+'🪵'.repeat(S.caught)}
  else if(hold&&!look){cp=Math.min(100,cp+dt/38);if(Math.random()<.08)tone(900+rnd(300),.03,.05,'square',1)}
  m.style.width=cp+'%';if(cp>30)$('#mine').innerHTML='내 답안지<br>'+(cp>65?'王道政治<br>民本爲先':'王道政…');
  if(now<end)requestAnimationFrame(lp);else r()})()});
 eye.className='';hold=false;S.copied=Math.round(cp);
 if(!touched){S.sc[3]=15;say('끝까지 안 보았구나. 청렴하도다!','');ding()}
 else{S.sc[3]=Math.round(clamp(cp/5-S.caught*6,0,20));say(S.caught?`곤장 ${S.caught}대는 시험 끝나고 치르시오.`:'…아무 일 없었던 걸로 하지.',S.caught?'mad':'')}
 await wait(1600);r5();
}

/* 5관문 임금님 앞 큰절: 움직이는 침이 초록에 올 때 누른다 x3 */
async function r5(){
 say('전하께서 납시오! 큰절을 올리시오.','');drum();
 d(`<span class="step">5관문 · 어전 큰절</span><h2>초록 칸에서 절하세요</h2><p>빨간 침이 초록 칸 가운데 올 때 누르세요. 세 번, 갈수록 빨라져요.</p>
<div class="bar2"><div class="z" id="z"></div><div class="n" id="n"></div></div><button class="go" id="b">절하기</button><p class="tally" id="ta"></p>`);
 const n=$('#n'),z=$('#z');let pts=0;
 for(let k=0;k<3;k++){
  const zw=22-k*5,zl=10+rnd(80-zw);z.style.left=zl+'%';z.style.width=zw+'%';const c=zl+zw/2;
  let x=0,dir=1,sp=.9+k*.55,hit=null;
  await new Promise(r=>{$('#b').onclick=()=>{hit=x;r()};(function lp(){if(hit!==null)return;x+=dir*sp;if(x>100||x<0){dir*=-1;x=clamp(x,0,100)}n.style.left=x+'%';requestAnimationFrame(lp)})()});
  const err=Math.abs(hit-c),ok=err<=zw/2;S.bows.push(ok);const p=ok?Math.max(3,6.7-err*.4):0;pts+=p;
  $('#ta').textContent=S.bows.map(b=>b?'🙇':'💥').join(' ');
  if(ok){tone(180,.3,.3,'triangle',1);say(err<1.5?'완벽한 예법이로다!':'예를 갖추었구나.','')}else{bad();say(['이마를 찧었소!','갓이 날아갔소!','전하께서 웃음을 참으시오.'][k],'mad')}
  await wait(900);
 }
 S.sc[4]=Math.round(Math.min(20,pts));finish();
}

function finish(){
 const tot=S.sc.reduce((a,b)=>a+b,0),ri=rankOf(tot),R=RANK[ri];S.tot=tot;
 document.body.classList.remove('ing');document.body.classList.add('done');scrollTo(0,0);face('');gong();
 const vs=friend?(tot>friend.v[0]?`${esc(friend.n)} 선비(${friend.v[0]}점)를 이겼습니다! 도전장을 되돌려 보내세요.`:tot===friend.v[0]?`${esc(friend.n)} 선비와 동점입니다. 재시험 각.`:`${esc(friend.n)} 선비(${friend.v[0]}점)에게 졌습니다. 한 번 더?`):'';
 say(ri===0?`${S.n}, 장원이오! 어사화를 받으시오!`:ri===4?'낙방이오. 하지만 길은 많소.':`${josa(S.n,'이','가')} ${R[1]}하였소!`,ri===4?'mad':'');
 const L=['먹 갈기','붓 한 획','사자성어','눈치싸움','어전 큰절'];
 d(`<div class="res"><p style="text-align:center"><span class="seal">${R[1].length>3?R[1].slice(0,2)+'<br>'+R[1].slice(2):R[1]}</span></p>
<p class="big">${tot}점</p><div class="rank">${R[1]}</div><div class="job">2027년 관직: ${R[2]}</div><p>${R[3]}</p>
${vs?`<div class="vs">${vs}</div>`:''}
<ul class="rec">${L.map((l,i)=>`<li><span>${l}</span><b>${S.sc[i]} / 20</b></li>`).join('')}</ul>
<h2>시험장 기록</h2><ul class="rec"><li><span>먹 진하기</span><b>${S.ink}%</b></li><li><span>사자성어</span><b>${S.qok} / 3</b></li><li><span>베낀 양</span><b>${S.copied}%</b></li><li><span>곤장</span><b>${S.caught?S.caught+'대':'없음 (청렴)'}</b></li><li><span>큰절 성공</span><b>${S.bows.filter(Boolean).length} / 3</b></li></ul>
<h2>2027년 과거 운세</h2><p>${R[4]}</p>
<div class="acts"><button class="go" id="sh">친구에게 도전장 보내기</button><div class="two"><button class="go alt" id="im">합격증 이미지 저장</button><button class="go alt" id="re">재시험</button></div></div></div>`);
 after.hidden=false;
 $('#sh').onclick=()=>share('2027 과거시험',`${S.n}: 과거시험 ${tot}점으로 ${R[1]}, 관직은 ${R[2]}. 나보다 높게 받을 수 있음?`,[S.n,tot,ri]);
 $('#re').onclick=()=>{intro();scrollTo(0,0)};
 $('#im').onclick=()=>image('과거시험_'+R[1],'Yeon',async k=>{k.rect('#24324f',0,0,1080,720);await k.pic(GAM.replace(/<text[^>]*>.*?<\/text>/,''),250,140,580,541);k.rect('#6b4a2b',0,680,1080,40);k.rect('#f3e6c4',0,720,1080,1200);
  k.text(ri===4?'2027 과거시험 성적표':'2027 과거시험 합격증',540,110,56,'#f3e6c4',{al:'center',disp:true});
  k.text(`${S.n} 선비`,540,830,60,K,{al:'center',bold:true});k.text(R[1],540,990,150,'#c8331f',{al:'center',disp:true});k.text(`${tot}점`,540,1100,80,K,{al:'center',disp:true});
  k.rect(K,140,1140,800,5);k.text('2027년 관직',540,1220,40,K,{al:'center',bold:true});k.text(R[2],540,1320,96,K,{al:'center',disp:true});
  k.text(`곤장 ${S.caught}대 · 사자성어 ${S.qok}/3 · 큰절 ${S.bows.filter(Boolean).length}/3`,540,1430,42,K,{al:'center',bold:true});
  k.rect('#c8331f',760,1500,200,200);k.text(ri===4?'落榜':'及第',860,1630,92,'#fff',{al:'center',disp:true});
  k.text('archangel-min.github.io/gwageo',540,1850,36,K,{al:'center',bold:true})});
}
function gong(){tone(65,1.8,.5);tone(98,1.4,.25,'triangle')}
addEventListener('hashchange',()=>{if(!S)location.reload()});
intro();
}
