'use strict';
document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('.pending-link').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
 const track=document.getElementById('teaser-track'), slides=[...track.children], dots=document.getElementById('teaser-dots'), toggle=document.getElementById('carousel-toggle');
 let current=0, paused=window.matchMedia('(prefers-reduced-motion: reduce)').matches, visible=true, interacting=false;
 const play=v=>{if(!v.getAttribute('src'))v.src=v.dataset.src;v.play().catch(()=>{});};
 const update=()=>{slides.forEach((s,i)=>s.querySelectorAll('video').forEach(v=>{if(i===current&&visible&&!document.hidden)play(v);else v.pause();}));[...dots.children].forEach((d,i)=>{d.classList.toggle('active',i===current);d.setAttribute('aria-current',i===current?'true':'false');});};
 const go=i=>{current=(i+slides.length)%slides.length;track.scrollTo({left:slides[current].offsetLeft-track.offsetLeft,behavior:'smooth'});update();};
 slides.forEach((s,i)=>{const b=document.createElement('button');b.className='carousel-dot';b.setAttribute('aria-label',`Show comparison ${i+1}`);b.addEventListener('click',()=>go(i));dots.append(b);});
 document.querySelector('.carousel-arrow.prev').addEventListener('click',()=>go(current-1));document.querySelector('.carousel-arrow.next').addEventListener('click',()=>go(current+1));
 const toggleLabel=()=>{toggle.textContent=paused?'Play slideshow':'Pause slideshow';toggle.setAttribute('aria-pressed',String(paused));};toggleLabel();toggle.addEventListener('click',()=>{paused=!paused;toggleLabel();});
 let scrollTimer;track.addEventListener('scroll',()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{current=Math.max(0,Math.min(slides.length-1,Math.round(track.scrollLeft/track.clientWidth)));update();},120);},{passive:true});
 const shell=document.querySelector('.teaser-shell');shell.addEventListener('mouseenter',()=>interacting=true);shell.addEventListener('mouseleave',()=>interacting=false);
 new IntersectionObserver(es=>{visible=es[0].isIntersecting;update();},{threshold:.2}).observe(track);
 setInterval(()=>{if(!paused&&!interacting&&visible&&!document.hidden)go(current+1);},6500);document.addEventListener('visibilitychange',update);update();
 const observer=new IntersectionObserver(es=>es.forEach(({target,isIntersecting})=>{if(isIntersecting)play(target);else target.pause();}),{threshold:.15});document.querySelectorAll('.comparison:not(.teaser-card) video').forEach(v=>observer.observe(v));
});
