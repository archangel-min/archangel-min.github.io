/* 공통 조작감. 모든 페이지에 넣는다.
   1) iOS 사파리는 touchstart 처리기가 있어야 :active(누르면 작아짐)가 동작한다
   2) .err 에 오류 문구가 뜨면 틀린 입력창을 흔든다. 고치기 시작하면 오류를 지운다 */
(()=>{
document.addEventListener('touchstart',()=>{},{passive:true});
const shake=window.GL_shake=el=>{el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');
 el.addEventListener('animationend',()=>el.classList.remove('shake'),{once:true})};
function check(){
 const er=document.querySelector('.err');if(!er||!er.textContent.trim())return;
 const box=er.closest('form,section,main')||document.body,all=[...box.querySelectorAll('input.t')];
 const t=er.textContent,ck=box.querySelector('.ck'),num=i=>i.inputMode==='numeric',names=all.filter(i=>!num(i)),empty=names.filter(i=>!i.value.trim());
 const bad=/약관/.test(t)&&ck?[ck]:/태어난/.test(t)?all.filter(num):empty.length?empty:names;
 bad.forEach(i=>{shake(i);if(i.matches('input'))i.setAttribute('aria-invalid','true')});
}
document.addEventListener('submit',check);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&!b.form)check()});
document.addEventListener('input',e=>{
 document.querySelectorAll('[aria-invalid]').forEach(i=>i.removeAttribute('aria-invalid'));
 const er=e.target.matches('input.t,.ck input')&&document.querySelector('.err');if(er)er.textContent=''});
})();
