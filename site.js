const d=document,root=d.documentElement,top_=d.querySelector('.top');
addEventListener('scroll',()=>top_.classList.toggle('scrolled',scrollY>10),{passive:true});
d.querySelector('.burger').onclick=()=>root.classList.add('open');
d.querySelector('.menu button').onclick=()=>root.classList.remove('open');
const pics=[...d.querySelectorAll('[data-full]')];
if(pics.length){
  const box=d.createElement('dialog');box.className='box';
  box.innerHTML='<button class="x" aria-label="닫기">×</button><button class="p" aria-label="이전">‹</button><button class="n" aria-label="다음">›</button><img alt="">';
  d.body.append(box);let i=0;
  const show=k=>{i=(k+pics.length)%pics.length;box.querySelector('img').src=pics[i].dataset.full};
  pics.forEach((e,k)=>e.addEventListener('click',v=>{v.preventDefault();show(k);box.showModal()}));
  box.querySelector('.p').onclick=()=>show(i-1);box.querySelector('.n').onclick=()=>show(i+1);
  box.addEventListener('click',e=>{if(e.target===box||e.target.matches('.x,img'))box.close()});
  d.addEventListener('keydown',e=>{if(!box.open)return;if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
}
