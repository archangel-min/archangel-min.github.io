/* 떡국 대작전: 할머니 댁 설날 다섯 관문. 정신연령과 세뱃돈을 받는다 */
{
const {$,esc,wait,clamp,rnd,shuf,josa,tone,boom,buzz,toast,dec,share,image}=GP,desk=$('#desk'),gam=$('#gam'),sayEl=$('#say'),after=$('#after'),K='#2a1410';
const HAL=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 280" width="600" height="560" stroke="${K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 290c0-60 52-84 128-84s128 24 128 84z" fill="#ff7aa2"/><path d="M60 236c26 14 56 20 90 20s64-6 90-20" fill="none" stroke="#ffd23f" stroke-width="10"/><path d="M116 208l34 40 34-40" fill="#fff"/><path d="M150 236c-30 6-40 24-34 40M150 236c30 6 40 24 34 40" fill="none" stroke="#c2185b" stroke-width="7"/>
<g class="hd"><circle cx="150" cy="40" r="26" fill="#c9c9c9"/><path d="M128 40h44" stroke="#ffd23f" stroke-width="6"/><path d="M82 124c0-52 30-80 68-80s68 28 68 80c0 50-30 84-68 84s-68-34-68-84z" fill="#f6cba3"/><path d="M82 120c-2-48 26-74 68-74s70 26 68 74c-10-26-36-40-68-40s-58 14-68 40z" fill="#c9c9c9"/>
<circle cx="124" cy="128" r="20" fill="#fff" fill-opacity=".5"/><circle cx="176" cy="128" r="20" fill="#fff" fill-opacity=".5"/><path d="M144 128h12M104 124l-18-6M196 124l18-6" fill="none"/>
<g class="m0"><path d="M116 130q8-8 16 0M168 130q8-8 16 0" fill="none" stroke-width="6"/><path d="M128 168q22 18 44 0" fill="none"/></g>
<g class="m1"><circle cx="124" cy="129" r="5" fill="${K}"/><circle cx="176" cy="129" r="5" fill="${K}"/><path d="M134 174q16-10 32 0" fill="none"/></g>
<g class="m2"><circle cx="124" cy="129" r="7" fill="${K}"/><circle cx="176" cy="129" r="7" fill="${K}"/><ellipse cx="150" cy="172" rx="12" ry="14" fill="#7a1f1f"/></g>
<path class="brow" d="M108 100q16-8 30 0M162 100q14-8 30 0" fill="none" stroke="#9a9a9a" stroke-width="6"/><circle cx="104" cy="156" r="11" fill="#ff8f9e" stroke="none" opacity=".7"/><circle cx="196" cy="156" r="11" fill="#ff8f9e" stroke="none" opacity=".7"/><path d="M110 176q6 4 6 10M190 176q-6 4-6 10" fill="none" stroke-width="3"/></g></svg>`;
gam.innerHTML=HAL;
const face=f=>gam.setAttribute('class',f||'');
function say(t,f){sayEl.textContent=t;sayEl.classList.remove('pop');void sayEl.offsetWidth;sayEl.classList.add('pop');if(f!==undefined)face(f)}
const tick=()=>tone(1400,.05,.12,'square',1),ding=()=>{tone(880,.5,.25,'triangle',1);tone(1320,.6,.12,'sine',1)},bad=()=>tone(110,.4,.35,'sawtooth',1.4),coin=()=>{tone(1975,.12,.15,'square',1);setTimeout(()=>tone(2637,.25,.15,'square',1),90)};
const d=h=>{desk.innerHTML=h};
const won=n=>n.toLocaleString('ko-KR')+'원';
const friend=dec();
let S;
const RANK=[
 [85,'떡국 명예 장인','정신연령 8살','할머니가 "우리 강아지"라고 부르며 떡국을 한 그릇 더 퍼 주십니다. 2027년은 어딜 가나 귀여움받는 해. 윗사람 운이 가장 좋습니다.'],
 [68,'설날 에이스','정신연령 17살','친척들 사이에서 "쟤는 뭘 해도 잘해" 소리를 듣습니다. 2027년은 칭찬이 돈으로 바뀌는 해. 상반기에 기회가 옵니다.'],
 [50,'무난한 손주','정신연령 29살','적당히 먹고 적당히 받았습니다. 2027년은 꾸준함이 이기는 해. 4월과 10월에 반가운 소식이 있습니다.'],
 [32,'어설픈 사회인','정신연령 41살','덕담보다 한숨이 먼저 나옵니다. 2027년은 쉬어 가며 체력을 모으는 해. 여름에 좋은 휴가 운이 있습니다.'],
 [0,'떡국 반납 요망','정신연령 63살','할머니가 "얘가 왜 이렇게 늙었냐" 하십니다. 2027년은 거꾸로 젊어지는 해. 운동을 시작하면 운이 따라옵니다.']];
const rankOf=s=>RANK.findIndex(r=>s>=r[0]);

function intro(){
 document.body.classList.remove('done','ing');after.hidden=true;face('');S=null;
 say(friend?`${friend.n}이 떡국 대결을 걸었단다.`:'아이고 우리 강아지 왔냐! 이름이 뭐였더라?');
 d(`<span class="step">할머니 댁 · 2027 설날</span><h1>떡국<br>대작전</h1>
<p>가래떡 썰기, 떡국 불 조절, 세배 순서 외우기, 세뱃돈 흥정, 떡국 먹방까지. 다섯 관문 점수로 2027년 정신연령과 세뱃돈 총액이 정해져요.</p>
${friend?`<div class="vs"><b>${esc(friend.n)}</b>은(는) <b>${friend.v[0]}점</b>, 세뱃돈 <b>${won(friend.v[1]*1000)}</b>을 받았어요. 이겨 보세요.</div>`:''}
<label class="f">손주 이름 (8자까지)<input class="t" id="nm" maxlength="8" autocomplete="off" placeholder="예) 김떡국"></label><p class="err" id="er"></p>
<button class="go" id="go">할머니 댁 들어가기</button>`);
 $('#go').onclick=()=>{const n=$('#nm').value.trim();if(!n){$('#er').textContent='할머니가 이름을 기억 못 하셔요. 알려 드리세요.';buzz(80);return}
  S={n,sc:[0,0,0,0,0],cuts:[],heat:0,simon:0,money:0,bowls:0};document.body.classList.add('ing');tone(523,.2,.2,'triangle',1);r1()};
 $('#nm').onkeydown=e=>{if(e.key==='Enter')$('#go').click()};
}

/* 1관문 가래떡 썰기: 지나가는 떡을 일정한 두께로 6번 자른다 */
async function r1(){
 say('떡 좀 썰어라. 두께는 똑같이!','');
 d(`<span class="step">1관문 · 가래떡 썰기</span><h2>같은 두께로 6번 썰기</h2><p>떡이 칼 아래로 지나가요. 판을 탭하면 썰려요. 흰 점선 간격이 딱 좋은 두께예요.</p>
<div class="board" id="bd"><div class="rod" id="rod"></div><div class="guide" style="left:62%"></div><div class="guide" id="g2"></div><div class="knife"></div></div><div class="slices" id="sl"></div>`);
 const bd=$('#bd'),rod=$('#rod'),W=bd.clientWidth,kx=W*.62,ideal=W*.11;$('#g2').style.left=(kx-ideal)+'px';
 let x=0,last=0,cuts=[],t0=performance.now(),sp=W*.16;
 rod.style.width=W*1.4+'px';rod.style.left=kx+'px';
 await new Promise(r=>{
  bd.onpointerdown=()=>{const w=x-last;if(w<4)return;last=x;cuts.push(w);tone(700,.06,.2,'square',1);buzz(15);$('#sl').innerHTML+=`<i style="width:${clamp(w/ideal*26,6,80)}px"></i>`;if(cuts.length>=6)r()};
  (function lp(){if(cuts.length>=6)return;const now=performance.now();x+=sp*(now-t0)/1000;t0=now;rod.style.left=(kx-x)+'px';if(x>W*1.35){r();return}requestAnimationFrame(lp)})();
 });
 bd.onpointerdown=null;
 const ws=cuts.length?cuts:[0],mean=ws.reduce((a,b)=>a+b,0)/ws.length,cv=Math.sqrt(ws.reduce((a,b)=>a+(b-mean)**2,0)/ws.length)/(mean||1),off=Math.abs(mean-ideal)/ideal;
 S.cuts=cuts.length;S.sc[0]=cuts.length<6?Math.round(cuts.length*2):Math.round(clamp(20-cv*40-off*10,0,20));
 if(S.sc[0]>=16){say('어머, 기계로 썬 줄 알았네!','wow');ding()}else if(S.sc[0]>=9)say('그래, 먹을 만하게 썰었다.','');else{say('이건 떡이냐 돌덩이냐…','mad');bad()}
 await wait(1500);r2();
}

/* 2관문 불 조절: 누르면 불이 세지고 떼면 약해진다. 초록 칸에 6초 머물기 */
async function r2(){
 say('국 끓어 넘치지 않게 불 좀 봐라.','');
 const zb=30+rnd(25),zt=zb+22;
 d(`<span class="step">2관문 · 떡국 불 조절</span><h2>초록 칸에 국물 유지</h2><p>버튼을 누르면 불이 세져서 올라가고, 떼면 내려가요. 6초 동안 초록 칸에 오래 둘수록 점수가 높아요.</p>
<div class="pot"><div class="zone" style="bottom:${zb}%;height:${zt-zb}%"></div><span class="lab" style="bottom:${zt+2}%">딱 좋음</span><div class="lvl" id="lv"></div></div><div class="meter"><i id="m"></i></div><button class="hold" id="h">불 세게 (누르고 있기)</button>`);
 const h=$('#h'),lv=$('#lv'),m=$('#m');let hold=false,y=10,v=0,inz=0,start=0,last=performance.now(),boiled=0;
 h.onpointerdown=e=>{e.preventDefault();hold=true;h.classList.add('on');if(!start)start=performance.now()};
 h.onpointerup=h.onpointerleave=h.onpointercancel=()=>{hold=false;h.classList.remove('on')};
 await new Promise(r=>{(function lp(){const now=performance.now(),dt=Math.min(50,now-last)/1000;last=now;
  v+=(hold?55:-40)*dt;v=clamp(v,-35,40);y+=v*dt;if(y<4){y=4;v=0}if(y>97){y=86;v=-10;boiled++;say('끓어 넘친다!','mad');bad();buzz(100)}
  lv.style.height=y+'%';if(start){if(y>=zb&&y<=zt)inz+=dt;m.style.width=clamp((now-start)/60,0,100)+'%'}
  if(start&&now-start>=6000)r();else requestAnimationFrame(lp)})()});
 h.onpointerdown=null;hold=false;
 S.heat=Math.round(inz/6*100);S.sc[1]=Math.round(clamp(inz/6*22-boiled*3,0,20));
 if(S.sc[1]>=15){say('국물 맛이 기가 막히는구나!','wow');ding()}else if(S.sc[1]>=8)say('조금 짜도 괜찮다.','');else{say('냄비 다 탔다 이놈아…','mad');bad()}
 await wait(1500);r3();
}

/* 3관문 세배 순서: 할머니가 보여 준 순서를 따라 한다 (3, 4, 5개) */
const MOVES=[['🙇','큰절'],['🙏','두 손 모으기'],['😊','방긋 웃기'],['🗣️','덕담 한마디']];
async function r3(){
 say('세배는 순서가 중요하다. 잘 봐라.','');
 d(`<span class="step">3관문 · 세배 순서</span><h2>할머니가 한 순서대로</h2><p>버튼이 빛나는 순서를 외웠다가 똑같이 누르세요. 세 판, 갈수록 길어져요.</p><p class="seq" id="sq"></p>
<div class="pads" id="pd">${MOVES.map((m,i)=>`<button data-i="${i}"><span>${m[0]}</span>${m[1]}</button>`).join('')}</div><p class="tally" id="ta"></p>`);
 const bs=[...$('#pd').querySelectorAll('button')],F=[392,494,587,698];let ok=0;
 const lit=async(i,ms=420)=>{bs[i].classList.add('lit');tone(F[i],.3,.2,'triangle',1);await wait(ms);bs[i].classList.remove('lit')};
 for(let k=0;k<3;k++){
  const seq=[...Array(3+k)].map(()=>rnd(4));$('#sq').textContent='잘 보세요…';$('#pd').style.pointerEvents='none';await wait(600);
  for(const i of seq){await lit(i,440-k*60);await wait(140)}
  $('#sq').textContent=`따라 하세요 (${seq.length}개)`;$('#pd').style.pointerEvents='';
  const res=await new Promise(r=>{let p=0;$('#pd').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;lit(i,180);if(i!==seq[p]){b.classList.add('no');setTimeout(()=>b.classList.remove('no'),400);r(false);return}if(++p>=seq.length)r(true)}});
  $('#pd').onclick=null;
  if(res){ok++;say(['옳지!','어이구 예의 바른 거 봐라!','우리 손주 최고다!'][k],'wow');ding()}else{say(['어디서 절을 거꾸로 하냐!','순서가 엉망이구나.','할아버지가 보시면 혼난다.'][k],'mad');bad()}
  $('#ta').textContent=[...Array(k+1)].map((_,j)=>j<ok?'🙇':'').join('')+(k+1-ok>0?' '+'💥'.repeat(k+1-ok):'');
  await wait(1000);
 }
 S.simon=ok;S.sc[2]=[0,6,13,20][ok];r4();
}

/* 4관문 세뱃돈 흥정: 친척 셋에게 한마디씩. 공손하면 안전, 협상하면 대박 아니면 쪽박 */
const KIN=[['할머니',30000],['큰아버지',50000],['이모',40000]];
const TALK=[['감사합니다! 올해도 건강하세요.',1,1],['올해는 공부(일) 진짜 열심히 할게요!',.7,1.6],['요즘 물가 상승률을 고려해 주시면…',.3,3],['봉투 두께 보고 절할게요.',.15,0]];
async function r4(){
 let sum=0;
 for(let k=0;k<3;k++){const [who,base]=KIN[k];
  say(k===0?'자, 세뱃돈이다. 뭐라고 할 테냐?':`${who}도 봉투를 꺼내신다.`,'');
  d(`<span class="step">4관문 · 세뱃돈 흥정 (${k+1}/3)</span><h2>${who}가 봉투를 내미신다</h2><div class="env"><span class="e"></span><b>${who}의 봉투</b></div><p>뭐라고 할까요? 말에 따라 봉투 두께가 달라져요.</p>
<div class="opts" id="op">${shuf(TALK.map((t,i)=>[t,i])).map(([t,i])=>`<button data-i="${i}">${t[0]}</button>`).join('')}</div><p class="tally">지금까지 ${won(sum)}</p>`);
  const i=await new Promise(r=>{$('#op').onclick=e=>{const b=e.target.closest('button');if(b)r(+b.dataset.i)}});
  const [t,p,mul]=TALK[i],win=Math.random()<p;let got;
  if(i===0){got=base;say('그래그래, 착하다.','')}
  else if(i===3){got=win?base*4:1000;say(win?'허허, 배짱 좋구나! 옛다!':'…그래, 천 원 받아라.',win?'wow':'mad')}
  else if(win){got=Math.round(base*mul/1000)*1000;say(i===1?'기특하구나! 더 얹어 주마.':'허허, 경제를 아는구나!','wow')}
  else{got=Math.round(base*(i===1?.8:.3)/1000)*1000;say(i===1?'말만 그러지 말고.':'어디서 그런 말을 배웠냐!','mad')}
  sum+=got;coin();await wait(1300);
 }
 S.money=sum;S.sc[3]=Math.round(clamp(sum/300000*20,0,20));r5();
}

/* 5관문 떡국 먹방: 5초 동안 연타. 8번 = 한 그릇 = 한 살 */
async function r5(){
 say('자, 이제 떡국 먹자! 많이 먹어라!','wow');
 d(`<span class="step">5관문 · 떡국 먹방</span><h2>5초 동안 연타해서 먹기</h2><p>그릇을 마구 탭하세요. 한 그릇 먹을 때마다 나이도 한 살 먹어요.</p>
<button class="bowl" id="bw"><b id="bc">탭하면 시작</b><div class="soup" id="sp"></div></button><p class="tally" id="ta"></p>`);
 const bw=$('#bw'),sp=$('#sp');let n=0,t0=0,live=true;
 const fill=()=>{sp.innerHTML=[...Array(8-(n%8))].map((_,j)=>`<i class="cake" style="left:${12+j*10}%;top:${20+(j%3)*22}px"></i>`).join('')};fill();
 bw.onpointerdown=()=>{if(!live)return;if(!t0){t0=performance.now();run()}n++;bw.classList.remove('hit');void bw.offsetWidth;bw.classList.add('hit');tone(300+rnd(100),.05,.12,'sine',1);
  if(n%8===0){$('#ta').textContent='🍲'.repeat(n/8);coin();say(`${n/8}그릇째! 한 살 더 먹었다!`,'wow')}fill()};
 async function run(){for(let s=5;s>0;s--){$('#bc').textContent=s+'초';tick();await wait(1000)}live=false;$('#bc').textContent='배불러요';
  S.bowls=Math.floor(n/8);S.sc[4]=Math.round(clamp(n/80*20,0,20));say(S.bowls>=6?'세상에, 장정 셋 몫을 먹었구나!':S.bowls>=3?'잘 먹었다 우리 강아지!':'그거 먹고 어떻게 크냐…',S.bowls>=3?'wow':'mad');await wait(1400);finish()}
}

function finish(){
 const tot=S.sc.reduce((a,b)=>a+b,0),ri=rankOf(tot),R=RANK[ri];
 document.body.classList.remove('ing');document.body.classList.add('done');scrollTo(0,0);face(ri<=1?'wow':ri>=3?'mad':'');ding();
 const vs=friend?(tot>friend.v[0]?`${esc(friend.n)}(${friend.v[0]}점)를 이겼어요! 떡국 대결 승리.`:tot===friend.v[0]?`${esc(friend.n)}랑 동점! 한 그릇 더?`:`${esc(friend.n)}(${friend.v[0]}점)에게 졌어요. 떡국 한 그릇 더 먹고 다시.`):'';
 say(ri===0?`${S.n} 최고! 한 그릇 더 퍼 줄게!`:`${josa(S.n,'이','가')} 벌써 이렇게 컸구나.`);
 const L=['가래떡 썰기','불 조절','세배 순서','세뱃돈 흥정','떡국 먹방'];
 d(`<div class="res"><p class="big">${tot}점</p><div class="rank">${R[1]}</div><div class="job">${R[2]} · 세뱃돈 ${won(S.money)}</div><p>${R[3]}</p>
${vs?`<div class="vs">${vs}</div>`:''}
<ul class="rec">${L.map((l,i)=>`<li><span>${l}</span><b>${S.sc[i]} / 20</b></li>`).join('')}</ul>
<h2>설날 기록</h2><ul class="rec"><li><span>썬 떡</span><b>${S.cuts} / 6조각</b></li><li><span>국물 유지</span><b>${S.heat}%</b></li><li><span>세배 성공</span><b>${S.simon} / 3판</b></li><li><span>세뱃돈 총액</span><b>${won(S.money)}</b></li><li><span>먹은 떡국</span><b>${S.bowls}그릇 (+${S.bowls}살)</b></li></ul>
<div class="acts"><button class="go" id="sh">친구에게 떡국 대결 걸기</button><div class="two"><button class="go alt" id="im">결과 이미지 저장</button><button class="go alt" id="re">다시 하기</button></div></div></div>`);
 after.hidden=false;
 $('#sh').onclick=()=>share('떡국 대작전',`${S.n}: 떡국 ${S.bowls}그릇 먹고 세뱃돈 ${won(S.money)} 받음. ${R[2]} 나옴. 너는?`,[S.n,tot,Math.min(200,Math.round(S.money/1000))]);
 $('#re').onclick=()=>{intro();scrollTo(0,0)};
 $('#im').onclick=()=>image('떡국대작전_'+S.n,'Jua',async k=>{k.rect('#b3262d',0,0,1080,720);await k.pic(HAL.replace('class="m0"','class="m0" style="display:none"').replace('class="m2"','class="m2" style="display:block"').replace('class="m1"','class="m1" style="display:none"'),250,140,580,541);k.rect('#7a3a1c',0,680,1080,40);k.rect('#fff8ec',0,720,1080,1200);
  k.text('2027 떡국 대작전',540,110,60,'#fff8ec',{al:'center',disp:true});
  k.text(`${S.n}의 설날 성적표`,540,830,52,K,{al:'center',bold:true});k.text(R[1],540,970,110,'#e0393f',{al:'center',disp:true});k.text(R[2],540,1080,80,K,{al:'center',disp:true});
  k.rect(K,140,1130,800,5);k.text(`세뱃돈 ${won(S.money)}`,540,1240,80,K,{al:'center',disp:true});k.text(`떡국 ${S.bowls}그릇 · 세배 ${S.simon}/3 · ${tot}점`,540,1350,52,K,{al:'center',bold:true});
  k.text('🍲'.repeat(Math.min(8,S.bowls))||'🥢',540,1500,90,K,{al:'center'});
  k.text('archangel-min.github.io/tteokguk',540,1850,36,K,{al:'center',bold:true})});
}
addEventListener('hashchange',()=>{if(!S)location.reload()});
intro();
}
