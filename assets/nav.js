(()=>{
const b=document.querySelector('.hamb'),n=document.querySelector('.nav nav');
if(!b||!n||b.dataset.ready)return;b.dataset.ready='1';
n.id=n.id||'mainnav';b.setAttribute('aria-controls',n.id);b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Open menu');
const set=o=>{n.classList.toggle('show',o);b.setAttribute('aria-expanded',String(o));b.setAttribute('aria-label',o?'Close menu':'Open menu');b.textContent=o?'✕':'☰'};
b.addEventListener('click',e=>{e.stopPropagation();set(!n.classList.contains('show'))});
n.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
document.addEventListener('click',e=>{if(n.classList.contains('show')&&!e.target.closest('.nav'))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('show')){set(false);b.focus()}});
window.addEventListener('resize',()=>{if(window.innerWidth>760)set(false)});
})();
