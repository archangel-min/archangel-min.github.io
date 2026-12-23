/* 놀거리 공통 도구: 소리, 조사, 친구 링크, 이미지 저장 */
window.GP=(()=>{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms)),clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),rnd=n=>Math.floor(Math.random()*n);
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const josa=(w,a,b)=>{const c=w.charCodeAt(w.length-1)-0xAC00;return w+(c>=0&&c<11172&&c%28?a:b)};
let ac,on=true;
const snd=$('#snd');if(snd)snd.onclick=()=>{on=!on;snd.textContent=on?'소리 켜짐':'소리 꺼짐';snd.setAttribute('aria-pressed',on)};
function tone(f=90,l=.25,v=.35,type='sine',slide=2){if(!on)return;try{ac=ac||new (window.AudioContext||webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f*slide,t);o.frequency.exponentialRampToValueAtTime(f,t+Math.min(.06,l));g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+l);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+l)}catch(e){}}
function boom(){if(!on)return;tone(40,1.4,.7);try{const n=ac.sampleRate*.9,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);const s=ac.createBufferSource(),g=ac.createGain();g.gain.value=.4;s.buffer=b;s.connect(g).connect(ac.destination);s.start()}catch(e){}}
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
function toast(t){const e=$('#toast');e.textContent=t;e.style.opacity=1;setTimeout(()=>e.style.opacity=0,2200)}
const enc=o=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function dec(){try{const m=location.hash.match(/^#f=([\w-]{4,300})$/);if(!m)return null;const a=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
 if(!Array.isArray(a))return null;const n=String(a[0]).trim().slice(0,8),v=a.slice(1).map(Number);return n&&v.every(x=>Number.isInteger(x)&&x>=0&&x<=200)?{n,v}:null}catch(e){return null}}
async function share(title,text,data){const url=location.origin+location.pathname+(data?'#f='+enc(data):'');
 if(navigator.share){try{await navigator.share({title,text,url})}catch(e){}}else{try{await navigator.clipboard.writeText(text+' '+url);toast('링크를 복사했어요. 친구에게 보내세요')}catch(e){prompt('이 링크를 친구에게 보내세요',url)}}}
/* 이미지: draw(k)에 그리기 도구를 넘긴다. 1080x1920 */
async function image(name,font,draw){
 const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),P='Plex,"Apple SD Gothic Neo","Malgun Gothic",sans-serif',D=font+','+P;
 try{await Promise.all([`40px ${font}`,'500 40px Plex','700 40px Plex'].map(f=>document.fonts.load(f,'가')))}catch(e){}
 const k={x,W,H,rect:(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w,h)},
  /* 폭에 맞을 때까지 줄여서 한 줄 */
  text:(t,a,b,s,col,{al='left',disp=false,bold=false,w=W-160}={})=>{const f=()=>x.font=disp?`${s}px ${D}`:`${bold?700:500} ${s}px ${P}`;f();while(x.measureText(t).width>w&&s>18){s-=2;f()}x.fillStyle=col;x.textAlign=al;x.fillText(t,a,b)},
  pic:(svg,a,b,w,h)=>new Promise((r,j)=>{const i=new Image;i.onload=()=>{x.drawImage(i,a,b,w,h);r()};i.onerror=j;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})};
 await draw(k);
 const b=await new Promise(r=>c.toBlob(r,'image/png')),f=new File([b],name+'.png',{type:'image/png'});
 if(/iPhone|iPad|Android/i.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
 const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),3000);toast('이미지를 저장했어요');
}
return{$,esc,wait,clamp,rnd,shuf,josa,tone,boom,buzz,toast,dec,share,image}})();
