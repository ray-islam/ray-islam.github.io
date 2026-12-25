const menu=document.querySelector('.menu');const nav=document.querySelector('nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();if(document.activeElement.closest('nav'))menu.focus()}});
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelectorAll('.pub').forEach(p=>p.hidden=button.dataset.filter!=='all'&&p.dataset.category!==button.dataset.filter)}));

const animation=document.getElementById('research-animation');
const animationToggle=document.getElementById('animation-toggle');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let manuallyPaused=false;
function updateAnimationButton(){animationToggle.textContent=animation.paused?'Play animation':'Pause animation';}
async function playAnimation(){try{await animation.play();}catch(error){updateAnimationButton();}}
animationToggle.addEventListener('click',()=>{if(animation.paused){manuallyPaused=false;playAnimation();}else{manuallyPaused=true;animation.pause();}});
animation.addEventListener('play',updateAnimationButton);
animation.addEventListener('pause',updateAnimationButton);
animation.addEventListener('error',()=>{document.getElementById('animation-error').hidden=false;animationToggle.hidden=true;});
if('IntersectionObserver' in window){new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){if(!reducedMotion.matches&&!manuallyPaused)playAnimation();}else{animation.pause();}}},{threshold:.25}).observe(animation);}
reducedMotion.addEventListener('change',event=>{if(event.matches)animation.pause();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)animation.pause();});
