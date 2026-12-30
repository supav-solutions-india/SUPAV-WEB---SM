(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],el=(t,p={},text)=>{const e=Object.assign(document.createElement(t),p);if(text)e.textContent=text;return e};
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
// saved enquiries: posts to the form service when configured, otherwise opens WhatsApp
window.sendEnquiry=async(form,url,note)=>{if(!CONFIG.formEndpoint){location.href=url;return}
note.textContent='Sending…';try{const r=await fetch(CONFIG.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});if(!r.ok)throw 0;form.reset();note.textContent='Thank you. We have received your enquiry.'}
catch(e){note.textContent='We could not send it. ';note.append(el('a',{href:url},'Send on WhatsApp instead →'))}};
// header tools: search and language
const bar=q('header .wrap'),sw=q('.sw'),sb=el('button',{type:'button',className:'tool'},'Search'),lb=el('button',{type:'button',className:'tool'});
bar.insertBefore(sb,sw);bar.insertBefore(lb,sw);
const dlg=el('dialog',{className:'search'}),inp=el('input',{type:'search',placeholder:'Search services, products, pages'}),out=el('div'),close=el('button',{type:'button',className:'tool'},'Close');
inp.setAttribute('aria-label','Search the site');dlg.append(inp,out,close);document.body.append(dlg);
const find=()=>{const w=inp.value.toLowerCase().trim();out.textContent='';const hits=w?SEARCH.filter(x=>(x[0]+' '+x[2]).toLowerCase().includes(w)).slice(0,8):[];
hits.forEach(x=>out.append(el('a',{href:x[1]},x[0])));if(w&&!hits.length)out.append(el('p',{},'No results. Try “ERP”, “website” or “careers”.'))};
inp.oninput=find;sb.onclick=()=>{dlg.showModal();inp.focus()};close.onclick=()=>dlg.close();out.onclick=()=>dlg.close();
// Hindi: exact-match translation of menu, headings and buttons
const HI={'Home':'होम','Services ▾':'सेवाएँ ▾','AI First':'एआई फ़र्स्ट','Products':'उत्पाद','Portfolio':'पोर्टफ़ोलियो','About':'हमारे बारे में','Job Support':'रोज़गार सहायता','Contact':'संपर्क','Search':'खोजें','Start a project':'प्रोजेक्ट शुरू करें','We draw the plan. Then we':'पहले हम योजना बनाते हैं। फिर हम','build your digital system.':'आपका डिजिटल सिस्टम बनाते हैं।','Start your blueprint':'अपनी योजना शुरू करें','See what we built':'हमारा काम देखें','Pick the parts you need':'अपनी ज़रूरत चुनें','How we work':'हम कैसे काम करते हैं','Systems in use':'उपयोग में हमारे सिस्टम','Frequently asked questions':'अक्सर पूछे जाने वाले प्रश्न','Reach us directly':'हमसे सीधे संपर्क करें','Let’s connect':'आइए जुड़ें','Continue on WhatsApp':'व्हाट्सऐप पर आगे बढ़ें','Find the right plan':'सही योजना चुनें','Estimate your project':'प्रोजेक्ट का अनुमान लगाएँ','Our products':'हमारे उत्पाद','Compare products':'उत्पादों की तुलना करें','Open roles':'खुले पद','Call us':'हमें कॉल करें','Email':'ईमेल','Visit':'पता'};
let hi=store.get('lang')==='hi';const nodes=[];const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(tw.nextNode()){const n=tw.currentNode,k=n.nodeValue.trim();if(HI[k])nodes.push([n,n.nodeValue,n.nodeValue.replace(k,HI[k])])}
const lang=()=>{nodes.forEach(([n,en,h])=>n.nodeValue=hi?h:en);document.documentElement.lang=hi?'hi':'en';lb.textContent=hi?'EN':'हिं';lb.setAttribute('aria-label',hi?'Switch to English':'हिंदी में देखें')};
lb.onclick=()=>{hi=!hi;store.set('lang',hi?'hi':'en');lang()};lang();
// guided project finder
const g=q('#guide');if(g){const Q=[['Who is this for?',['A school','A business','A shop or restaurant']],['What matters most?',['Get more enquiries','Run daily work better','Sell online']],['Rough budget?',['Around ₹15,000','Around ₹35,000','More than that']]];const MORE=[['Admissions, fees, attendance, results, parent portal and a school website.','Business website, mobile app, custom software, SEO and digital marketing.','Online store or ordering, secure payments, inventory and order tracking.'],['A fast, search-friendly website with clear enquiry buttons.','Software that handles records, billing, staff and reports.','Product catalogue, cart, payment gateway and order management.'],['Starter: 5 pages, responsive design, basic SEO, contact form.','Business: 10–15 pages, CMS, payments, advanced SEO.','Custom web or mobile application with a dedicated manager.']];let a=[];const box=g.querySelector('.box');
const show=()=>{box.textContent='';if(a.length<3){box.append(el('p',{},`Question ${a.length+1} of 3`),el('h3',{},Q[a.length][0]));Q[a.length][1].forEach((t,i)=>{const b=el('button',{type:'button',className:'choice'}),more=el('span',{className:'more'}),inner=el('span');inner.append(el('span',{},MORE[a.length][i]));more.append(inner);b.append(el('strong',{},t),more);b.onclick=()=>{a.push(i);show()};box.append(b)});return}
const [who,need,money]=a;let r=need===2||who===2&&need===0&&money>0?['E-commerce website','services.html#ecommerce']:need===1?(who===0?['School ERP','products.html']:['Custom software or a ready product','products.html']):[['Starter website plan','Business website plan','Enterprise plan'][money],'services.html#estimator'];
box.append(el('p',{},'We suggest'),el('h3',{},r[0]),el('a',{href:r[1],className:'btn'},'See details'));const again=el('button',{type:'button',className:'tool'},'Start again');again.onclick=()=>{a=[];show()};box.append(again)};show()}
// careers filter
all('.roles button').forEach(b=>b.onclick=()=>{all('.roles button').forEach(x=>x.setAttribute('aria-pressed',x===b));all('[data-team]').forEach(c=>{c.hidden=b.dataset.f!=='all'&&c.dataset.team!==b.dataset.f;c.classList.add('in')})});
// demo booking
const d=q('#demo');if(d){if(CONFIG.bookingUrl){d.querySelector('form').replaceWith(el('a',{href:CONFIG.bookingUrl,className:'btn',target:'_blank'},'Open booking calendar'))}else{const f=d.querySelector('form');f.date.min=new Date().toLocaleDateString('en-CA');f.onsubmit=e=>{e.preventDefault();location.href='https://wa.me/918860951910?text='+encodeURIComponent(`Demo request: ${f.product.value} on ${f.date.value} at ${f.time.value}`)}}}
// reviews
const rv=q('#reviews');if(rv&&CONFIG.reviewsUrl){rv.hidden=false;rv.querySelector('a').href=CONFIG.reviewsUrl}
// analytics, only with consent
if(CONFIG.analyticsId){const load=()=>{document.head.append(el('script',{async:true,src:'https://www.googletagmanager.com/gtag/js?id='+CONFIG.analyticsId}));window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',CONFIG.analyticsId)};
const c=store.get('consent');if(c==='yes')load();else if(!c){const n=el('div',{className:'consent'});n.append(el('span',{},'May we use analytics cookies to improve this site?'));[['Accept','yes'],['Decline','no']].forEach(([t,v])=>{const b=el('button',{type:'button',className:'tool'},t);b.onclick=()=>{store.set('consent',v);n.remove();if(v==='yes')load()};n.append(b)});document.body.append(n)}}
})();

// types the hero sentence once; the space is reserved so nothing jumps
(()=>{const p=document.querySelector('.home main>section:first-child h1+p');if(!p||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const text=p.textContent,a=document.createElement('span'),b=document.createElement('span');p.setAttribute('aria-label',text);a.className='typed';b.className='rest';a.setAttribute('aria-hidden','true');b.setAttribute('aria-hidden','true');b.textContent=text;p.textContent='';p.append(a,b);p.classList.add('typing');
let i=0;setTimeout(function type(){i++;a.textContent=text.slice(0,i);b.textContent=text.slice(i);if(i<text.length)setTimeout(type,55)},500)})();

// FAQ as a conversation: questions on one side, the answer types back on the other
(()=>{const list=document.querySelector('#faq .faq');if(!list)return;
const make=(t,c,text)=>{const e=document.createElement(t);e.className=c;if(text)e.textContent=text;return e};
const items=[...list.querySelectorAll('details')].map(d=>[d.querySelector('summary').textContent,d.querySelector('p').textContent]);
const qs=make('div','qs'),panel=make('div','talk'),small=matchMedia('(max-width:850px)');panel.setAttribute('aria-live','polite');let timer;
const open=(i,btn)=>{clearTimeout(timer);[...qs.querySelectorAll('button')].forEach(b=>b.setAttribute('aria-pressed',b===btn));
const dots=make('div','bubble them dots3');dots.append(make('i',''),make('i',''),make('i',''));panel.textContent='';panel.append(make('div','bubble you',items[i][0]),dots);
if(small.matches)btn.after(panel);
timer=setTimeout(()=>{const more=make('a','btn line','Ask us something else');more.href='https://wa.me/918860951910';more.target='_blank';more.rel='noopener';dots.replaceWith(make('div','bubble them',items[i][1]),more)},650)};
items.forEach(([q],i)=>{const b=make('button','q');b.type='button';b.append(make('span','n',String(i+1).padStart(2,'0')),make('span','',q));b.onclick=()=>open(i,b);qs.append(b)});
const box=make('div','chatfaq');box.append(qs,panel);list.replaceWith(box);
small.addEventListener('change',()=>{if(!small.matches)box.append(panel)});
open(0,qs.firstChild)})();
