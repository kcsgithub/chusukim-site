const d=document,root=d.documentElement,top_=d.querySelector('.top');
addEventListener('scroll',()=>top_.classList.toggle('scrolled',scrollY>10),{passive:true});
d.querySelector('.burger').onclick=()=>root.classList.add('open');
d.querySelector('.menu button').onclick=()=>root.classList.remove('open');
const pics=d.querySelectorAll('[data-full]');
if(pics.length){
  const box=d.createElement('dialog');box.className='box';
  box.innerHTML='<button class="x" aria-label="닫기">×</button><img alt="">';d.body.append(box);
  const img=box.querySelector('img');
  pics.forEach(e=>e.addEventListener('click',v=>{v.preventDefault();img.src=e.dataset.full;box.showModal()}));
  box.addEventListener('click',()=>box.close());
  box.addEventListener('close',()=>img.removeAttribute('src'));
}
const langs=[...d.querySelectorAll('.lang button')];
if(langs.length){
  const mark=()=>langs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===root.dataset.show));
  langs.forEach(b=>b.onclick=()=>{root.dataset.show=root.lang=b.dataset.lang;try{localStorage.lang=b.dataset.lang}catch{}
    const u=new URL(location);if(u.searchParams.has('lang')){u.searchParams.set('lang',b.dataset.lang);history.replaceState(null,'',u)}mark()});
  mark();
}
