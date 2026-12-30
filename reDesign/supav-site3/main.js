
const $=id=>document.getElementById(id),root=document.documentElement,nav=$('nav');
$('theme').checked=root.dataset.theme==='dark';
$('theme').onchange=e=>{root.dataset.theme=e.target.checked?'dark':'light';try{localStorage.setItem('theme',root.dataset.theme)}catch(x){}};
$('burger').onclick=()=>$('burger').setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=e=>{if(e.target.matches('button.top'))e.target.parentElement.classList.toggle('open');else if(e.target.closest('a'))nav.classList.remove('open')};
// Connect the AI chatbot here later
$('ai').onclick=()=>{$('chat').hidden=!$('chat').hidden;$('ai').setAttribute('aria-expanded',!$('chat').hidden)};
if($('track'))$('track').innerHTML+=$('track').innerHTML;
if('IntersectionObserver'in window){root.classList.add('js');
const io=new IntersectionObserver(list=>list.forEach(({isIntersecting,target})=>{if(!isIntersecting)return;io.unobserve(target);
if(target.dataset.n){const end=+target.dataset.n,start=performance.now();const tick=t=>{const p=Math.max(0,Math.min((t-start)/1500,1));target.textContent=Math.round(end*p);if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}else target.classList.add('in')}),{threshold:.2});
document.querySelectorAll('[data-n],.rev').forEach(el=>io.observe(el))}
if($('form'))$('form').onsubmit=e=>{e.preventDefault();const f=e.target.elements;location.href='https://wa.me/918860951910?text='+encodeURIComponent(`Hello SuPav, I am ${f.n.value}. Service: ${f.s.value}. ${f.m.value}${f.b?' Budget: '+f.b.value:''}`)};
// stagger, progress bar, pause off-screen drawing
document.querySelectorAll('.grid,.steps').forEach(g=>[...g.children].forEach((c,i)=>{c.style.transitionDelay=(i%3)*90+'ms';c.addEventListener('transitionend',()=>c.style.transitionDelay='',{once:true})}));
let busy=false;addEventListener('scroll',()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{const max=root.scrollHeight-innerHeight;$('bar').style.transform=`scaleX(${max>0?scrollY/max:0})`;busy=false})},{passive:true});
if('IntersectionObserver'in window){const d=document.querySelector('svg[role=img]');if(d)new IntersectionObserver(([e])=>d.parentElement.classList.toggle('off',!e.isIntersecting)).observe(d)}
// menus: one open at a time, close on link, outside click or Escape
const closeAll=except=>document.querySelectorAll('.group.open').forEach(g=>{if(g!==except)g.classList.remove('open')});
addEventListener('click',e=>{const g=e.target.closest('.group');closeAll(g);if(e.target.closest('.drop a,nav>a')){closeAll();nav.classList.remove('open');$('burger').setAttribute('aria-expanded',false);document.activeElement.blur()}});
addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();nav.classList.remove('open');$('burger').setAttribute('aria-expanded',false);document.activeElement.blur()}});

// pointer glow and portfolio filter
document.querySelectorAll('.grid>.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}));
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('[data-cat]').forEach(c=>{c.hidden=b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f;c.classList.add('in')})});
