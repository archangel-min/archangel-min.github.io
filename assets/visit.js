/* 방문자 수: 한 브라우저당 하루 한 번만 센다(한국 시간). 숫자는 무료 집계 서비스 Abacus에 저장.
   홈의 #visits에만 표시하고, 서비스가 응답하지 않으면 숨긴 채로 둔다. */
(()=>{
const HOST='archangel-min.github.io',API='https://abacus.jasoncameron.dev';
if(location.hostname!==HOST)return;
const day=new Date(Date.now()+9*3600e3).toISOString().slice(0,10),box=document.getElementById('visits');
const seen=k=>{try{return localStorage.getItem('gl-visit-'+k)===day}catch(e){return false}};
const mark=k=>{try{localStorage.setItem('gl-visit-'+k,day)}catch(e){}};
async function count(k,key){
 const old=seen(k);if(old&&!box)return null;
 try{const r=await fetch(`${API}/${old?'get':'hit'}/${HOST}/${key}`,{cache:'no-store',referrerPolicy:'no-referrer'});
  if(!r.ok)return null;const v=(await r.json()).value;if(!old)mark(k);return Number.isFinite(v)?v:null}catch(e){return null}}
Promise.all([count('day','day-'+day),count('total','total')]).then(([d,t])=>{
 if(!box)return;const s=[];if(d!==null)s.push('오늘 '+d.toLocaleString('ko-KR'));if(t!==null)s.push('누적 '+t.toLocaleString('ko-KR'));
 if(s.length){box.textContent='방문자 '+s.join(' · ');box.hidden=false}});
})();
