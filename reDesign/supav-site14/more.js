(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const h=(t,a={},...kids)=>{const e=document.createElement(t);for(const[k,v]of Object.entries(a))k in e&&k!=='list'?e[k]=v:e.setAttribute(k,v);e.append(...kids);return e};
const page=location.pathname.split('/').pop()||'index.html',wa=t=>'https://wa.me/918860951910?text='+encodeURIComponent(t);
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const section=(title,...body)=>h('section',{},h('div',{className:'wrap'},h('h2',{},title),...body));
const add=s=>q('main').append(s);
const pills=(labels,pick)=>{const row=h('div',{className:'filters'});labels.forEach((l,i)=>{const b=h('button',{type:'button'},l);b.setAttribute('aria-pressed',i===0);b.onclick=()=>{[...row.children].forEach(x=>x.setAttribute('aria-pressed',x===b));pick(i)};row.append(b)});return row};
const bullets=a=>h('ul',{className:'ticks'},...a.map(t=>h('li',{},t)));
// offer banner
if(CONFIG.banner&&get('banner')!==CONFIG.banner){const x=h('button',{type:'button',className:'tool'},'Close'),b=h('div',{className:'banner'},h('span',{},CONFIG.banner),x);x.onclick=()=>{set('banner',CONFIG.banner);b.remove()};document.body.prepend(b)}
// live date, time and weather (Open-Meteo)
const hero=q('.home main>section:first-child .two>div');
if(hero){const clock=h('span'),sky=h('span');hero.prepend(h('p',{className:'live'},h('b',{},'Greater Noida'),clock,sky));
const tick=()=>clock.textContent=new Intl.DateTimeFormat('en-IN',{weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(new Date());tick();setInterval(tick,1000*15);
const weather=()=>fetch('https://api.open-meteo.com/v1/forecast?latitude=28.47&longitude=77.50&current=temperature_2m,weather_code').then(r=>r.ok?r.json():Promise.reject()).then(d=>{const c=d.current.weather_code,w=c===0?'Clear':c<4?'Cloudy':c<50?'Fog':c<70?'Rain':c<80?'Snow':c<95?'Showers':'Thunderstorm';sky.textContent=Math.round(d.current.temperature_2m)+'°C · '+w}).catch(()=>sky.textContent='');weather();setInterval(weather,900000)}
// How we work: what each stage involves
const flow=q('.flow');if(flow){const D=[[['A summary of goals and scope'],['Your time for a discussion','Current forms or records']],[['Screen layouts','Written quotation and timeline'],['Feedback and approval']],[['A working version to try','Fixes from testing'],['Content, logo and sample data']],[['Live system','Staff training and support'],['Sign-off and a contact person']]],out=h('div',{className:'stage','aria-live':'polite'});flow.after(out);
const show=i=>{[...flow.children].forEach((c,n)=>c.classList.toggle('sel',n===i));out.replaceChildren(h('div',{},h('h3',{},'You receive'),bullets(D[i][0])),h('div',{},h('h3',{},'We need from you'),bullets(D[i][1])))};
[...flow.children].forEach((c,i)=>{c.tabIndex=0;c.onclick=()=>show(i);c.onkeydown=e=>{if(e.key==='Enter')show(i)}});show(0)}
// technology explorer
const marq=q('.marq');if(marq){const T={React:'interactive web interfaces','Next.js':'fast, search-friendly websites','Vue.js':'dashboards and web apps','Node.js':'server logic and APIs',Laravel:'ERP and business systems',WordPress:'editable business websites',PHP:'server-side applications',MySQL:'storing records',Python:'automation and AI work',LangChain:'assistants over your documents','OpenAI APIs':'chat and text features',Shopify:'hosted online stores',WooCommerce:'stores on WordPress',Razorpay:'online payments'},note=h('p',{className:'techNote'},'Point at or tap a technology to see what we use it for.');marq.after(note);
const tell=e=>{const s=e.target.closest('.track span');if(s){const n=s.textContent.trim();note.textContent=n+': used for '+T[n]+'.'}};marq.onpointerover=tell;marq.onclick=tell}
if(page==='products.html'){
// ERP by role
const R=[['Principal',['Fee and attendance overview','Staff records','Exam result summaries']],['Teacher',['Mark attendance','Enter marks','Share notices']],['Parent',['See attendance and results','Check fee status','Read school updates']]],view=h('div',{className:'stage'});
const role=i=>view.replaceChildren(h('div',{},h('h3',{},R[i][0]+' view'),bullets(R[i][1])));role(0);add(section('See the ERP by role',pills(R.map(r=>r[0]),role),view));
// savings calculator
const num=(label,val,max)=>{const i=h('input',{type:'number',min:0,max,value:val});return[h('label',{},label,i),i]},[a,s]=num('Number of students',500,20000),[b,m]=num('Office minutes per student per month today',10,120),[c,p]=num('Share of that time you expect to save (%)',40,90),out=h('output');
const calc=()=>out.textContent=Math.round(Math.max(0,s.value)*Math.max(0,m.value)*Math.min(90,Math.max(0,p.value))/100/60).toLocaleString('en-IN')+' hours a month';
const box=h('div',{className:'calc'},a,b,c,h('p',{},'Possible time saved'),out,h('small',{},'A rough estimate from the numbers you enter. It is not a guarantee.'));box.oninput=calc;calc();add(section('Office time calculator',box));
add(section('Share with your management',h('a',{className:'btn',href:'brochure.pdf',download:''},'Download brochure (PDF)')))}
if(page==='portfolio.html'){
// before and after
const real=CONFIG.beforeImage&&CONFIG.afterImage,side=(c,src,text)=>real?h('img',{className:c,src,alt:text}):h('div',{className:c+' mock'},h('strong',{},text),h('i'),h('i'),h('i'));
const after=side('after',CONFIG.afterImage,'After'),before=side('before',CONFIG.beforeImage,'Before'),frame=h('div',{className:'compare'},after,before),range=h('input',{type:'range',min:0,max:100,value:50,'aria-label':'Compare before and after'});
const move=()=>before.style.clipPath=`inset(0 ${100-range.value}% 0 0)`;range.oninput=move;move();add(section('Before and after',frame,range,h('p',{},h('small',{},real?'Drag to compare.':'Illustrative layout, not a client project. Drag to compare.'))))}
if(page==='work.html'){
const C={bdh:['BDH The School','Admissions and parent communication needed to be online.','Admission portal, parent communication and website.'],parichaap:['Pari Chaap','Customers needed a direct way to order.','Online ordering, menu management and a mobile-first design.'],more:['More projects','Different trades need different sites.','Websites and stores across education, retail and food.']},d=h('dialog',{className:'search'});document.body.append(d);
Object.entries(C).forEach(([id,[n,need,did]])=>{const card=document.getElementById(id);if(!card)return;const b=h('button',{type:'button',className:'tool'},'Case study');b.onclick=()=>{const x=h('button',{type:'button',className:'tool'},'Close');x.onclick=()=>d.close();d.replaceChildren(h('h3',{},n),h('p',{},h('b',{},'Need: '),need),h('p',{},h('b',{},'What we built: '),did),x);d.showModal()};card.append(b)})}
if(page==='services.html'){
// share the estimate
const est=q('#est');if(est){const ins=all('#est input'),saved=new URLSearchParams(location.search).get('pick');if(saved){const on=saved.split('.');ins.forEach((i,n)=>i.checked=on.includes(String(n)));est.onchange()}
const b=h('button',{type:'button',className:'tool'},'Copy link to this estimate');b.onclick=()=>{const u=location.href.split(/[?#]/)[0]+'?pick='+ins.map((i,n)=>i.checked?n:null).filter(n=>n!==null).join('.')+'#estimator';navigator.clipboard.writeText(u).then(()=>b.textContent='Link copied').catch(()=>prompt('Copy this link',u))};q('.total').append(b)}
// readiness checklist
const items=['A domain name','Logo and brand colours','Text about your organisation','Photos','A list of services or products','Someone to approve the work'],out=h('p',{className:'ok','aria-live':'polite'}),box=h('div',{className:'check'},...items.map(t=>h('label',{},h('input',{type:'checkbox',value:t}),t)));
const rate=()=>{const miss=all('.check input').filter(i=>!i.checked).map(i=>i.value);out.textContent=miss.length?`${items.length-miss.length} of ${items.length} ready. Still needed: ${miss.join(', ')}.`:'You are ready to start.'};box.onchange=rate;add(section('Are you ready to start?',box,out));rate()}
// what happens next
const form=q('#form');if(form){const next=h('ol',{className:'next',hidden:true},...['We read your message','We contact you to understand the need','We share scope and quotation','Work starts after your approval'].map(t=>h('li',{},t)));form.after(next);form.addEventListener('submit',()=>setTimeout(()=>{if(!form.querySelector('.err'))next.hidden=false},0))}
// text size and contrast
const tools=h('div',{className:'a11y',hidden:true}),open=h('button',{type:'button',className:'a11yBtn','aria-label':'Text size and contrast','aria-expanded':false},'Aa');
const apply=()=>{document.body.style.zoom=get('big')==='1'?1.15:'';document.documentElement.classList.toggle('hc',get('hc')==='1')};
[['Larger text','big'],['Higher contrast','hc']].forEach(([t,k])=>{const b=h('button',{type:'button',className:'tool'},t);b.setAttribute('aria-pressed',get(k)==='1');b.onclick=()=>{const on=get(k)!=='1';set(k,on?'1':'0');b.setAttribute('aria-pressed',on);apply()};tools.append(b)});
open.onclick=()=>{tools.hidden=!tools.hidden;open.setAttribute('aria-expanded',!tools.hidden)};document.body.append(open,tools);apply();
// sticky bar on phones
document.body.append(h('nav',{className:'mbar','aria-label':'Quick actions'},h('a',{href:'tel:+918860951910'},'Call'),h('a',{href:wa('Hello SuPav')},'WhatsApp'),h('a',{href:'contact.html'},'Get quote')));
})();
