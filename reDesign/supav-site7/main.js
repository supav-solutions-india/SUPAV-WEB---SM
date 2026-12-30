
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

// scripted assistant: edit questions, answers and links here
const BOT=[
['Services','service|offer|do you','We build websites, mobile apps, custom software and cloud solutions, and offer digital marketing and SEO.','services.html','See services'],
['Website','website|web','Website plans: Starter ₹15,000, Business ₹35,000, Enterprise on quote.','services.html#web','Website development'],
['Pricing','price|pricing|cost|budget|plan','Starter ₹15,000 and Business ₹35,000 per project. Enterprise is quoted individually.','contact.html','Request a quote'],
['School ERP','school|erp|fee|attendance','Our School ERP covers students, attendance, fees, exams, parent portal and library. Listed at ₹49,999.','products.html','View products'],
['Mobile app','app|mobile|android|ios','We build iOS, Android and React Native apps.','services.html#mobile','Mobile apps'],
['AI solutions','ai|chatbot|automation','We offer AI consulting, automation and chatbots.','ai-first.html','AI First'],
['Portfolio','portfolio|work|project|demo','You can open live demos of our projects.','portfolio.html','Open portfolio'],
['Job support','job support|divyang|disabled|disability','We run free job support for specially-abled job seekers.','job-support.html','Job support'],
['Careers','career|hiring|vacancy|job|jobs','See our open roles and apply.','careers.html','Careers'],
['Contact','contact|phone|call|email|address|location|hours|timing','Call +91 88609 51910 or email info@supavsolutions.com. Mon–Sat from 9 AM. Chipiyana Buzurg, Greater Noida 201009.','contact.html','Contact page'],
['Hello','hi|hello|hey','Hello! Pick a topic below or type your question.']];
const reply=q=>BOT.find(b=>new RegExp('\\b('+b[1]+')(s|es)?\\b','i').test(q));
const pick=q=>{const order=['Job support','School ERP','Pricing'];return order.map(n=>BOT.find(b=>b[0]===n)).find(b=>reply.one(b,q))||reply(q)};
reply.one=(b,q)=>new RegExp('\\b('+b[1]+')(s|es)?\\b','i').test(q);
$('chat').innerHTML='<div class="ch">SuPav Assistant</div><div id="log" aria-live="polite"></div><div id="chips"></div><form id="ask"><input id="q" placeholder="Type a question" aria-label="Your question" autocomplete="off"><button class="btn">Send</button></form>';
function say(text,me,url,label){const d=document.createElement('div');d.className='msg'+(me?' me':'');d.textContent=text;
if(url){const a=document.createElement('a');a.href=url;a.textContent=label+' →';d.append(a)}$('log').append(d);$('log').scrollTop=$('log').scrollHeight}
function ask(q){say(q,true);const b=pick(q);if(b)say(b[2],false,b[3],b[4]);else say('I do not have an answer for that yet. Our team can help.',false,'https://wa.me/918860951910?text='+encodeURIComponent(q),'Ask on WhatsApp')}
BOT.slice(0,-1).forEach(b=>{const c=document.createElement('button');c.type='button';c.textContent=b[0];c.onclick=()=>ask(b[0]);$('chips').append(c)});
$('ask').onsubmit=e=>{e.preventDefault();const q=$('q').value.trim();if(q){ask(q);$('q').value=''}};
say('Hello! What can I help you with?');
addEventListener('keydown',e=>{if(e.key==='Escape')$('chat').hidden=true});
// back to top
const up=document.createElement('button');up.id='up';up.textContent='↑';up.setAttribute('aria-label','Back to top');up.hidden=true;up.onclick=()=>scrollTo({top:0});document.body.append(up);
addEventListener('scroll',()=>up.hidden=scrollY<600,{passive:true});
// solution finder on the home page
const FIND={school:['A school system plus a website that brings admissions.','products.html','See School ERP'],business:['A website, online store or app that brings customers.','services.html','See services'],seeker:['Free job support for Divyangjan, or a role with us.','job-support.html','Job support']};
document.querySelectorAll('.finder button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.finder button').forEach(x=>x.setAttribute('aria-pressed',x===b));const [t,u,l]=FIND[b.dataset.k],o=$('found');o.textContent=t+' ';const a=document.createElement('a');a.href=u;a.className='btn';a.textContent=l;o.append(a)});

// swipe dots for the service cards on phones
const parts=document.querySelector('.parts'),dots=document.querySelector('.dots');
if(parts&&dots){const cards=[...parts.children];dots.innerHTML='<i></i>'.repeat(cards.length);
const mark=()=>{const step=cards[1].offsetLeft-cards[0].offsetLeft||1,end=parts.scrollLeft+parts.clientWidth>=parts.scrollWidth-4,n=end?cards.length-1:Math.round(parts.scrollLeft/step);[...dots.children].forEach((d,i)=>d.classList.toggle('on',i===n))};
parts.addEventListener('scroll',mark,{passive:true});mark()}
