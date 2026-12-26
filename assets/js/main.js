const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const page=document.body.dataset.page,root=document.body.dataset.root;
const url=k=>k==='index'?root+'index.html':(root?'':'pages/')+k+'.html';
const sec=(h,b,id='')=>`<section class="wrap" id="${id}"><h2>${h}</h2>${b}</section>`;
const card=(t,p,i='',x='')=>`<article class="card">${i?`<div class="art" aria-hidden="true">${i}</div>`:''}<h3>${t}</h3><p>${p}</p>${x}</article>`;
const grid=h=>`<div class="grid">${h}</div>`;
const list=a=>grid(a.map(r=>card(r[0],r[1])).join(''));
const btn=(t,a='',c='')=>`<button class="btn ${c}" ${a}>${t}</button>`;
const link=(t,h,c='')=>`<a class="btn ${c}" href="${h}">${t}</a>`;
const file=n=>`<a class="btn" href="${root}assets/downloads/${n}" download>Download</a>`;
const soon=(h,t,i)=>`<section class="wrap center"><div class="big float">${i}</div><h1>${h}</h1><p>${t}</p>${link('Return home',url('index'))}</section>`;
const faq=()=>DATA.faqs.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
const slider=(label,items)=>`<div class="slider" aria-label="${label}"><div class="track">${items.map(x=>`<div class="slide">${x}</div>`).join('')}</div><div class="controls">${btn('‹','data-step="-1" aria-label="Previous"')}${items.map((_,i)=>`<button class="dot" data-i="${i}" aria-label="Slide ${i+1}"></button>`).join('')}${btn('›','data-step="1" aria-label="Next"')}</div></div>`;
const people=()=>grid(DATA.team.map(m=>card(m[0],m[1],m[2])).join(''));
const form=(key,label)=>`<div class="card center">${CONFIG[key]?`<iframe src="${CONFIG[key]}" title="${label}" loading="lazy"></iframe>`:'<p>The Google Form will appear here once its link is added in config.js.</p>'}${btn(label,`data-form="${key}"`)}</div>`;
const hero=(h,t)=>`<header class="banner"><h1>${h}</h1><p>${t}</p></header>`;
const views={
index:()=>`<header class="banner tall"><div class="sky" aria-hidden="true"><i>☁️</i><i>⭐</i><i>🎈</i><i>☁️</i></div><h1>Welcome to AWANA!</h1><p>Come play, learn God’s Word and make friends. Parents, join the adventure!</p>${link('Learn More',url('about'))} ${link('Register Now',url('registration'),'alt')}<div>${btn('🏕️🌲⛰️🌲🧒','id="cheer" aria-label="Cheer"','scene')}</div></header>`
+sec('Featured programs',grid(DATA.programs.map(p=>card(p[0],p[1],p[2],link('Learn More',url('about')+'#'+p[3]))).join('')))
+sec('Our adventure',grid([['programs','Clubs'],['events','Coming events'],['verses','Verses to explore']].map(([k,t])=>`<div class="card center"><b class="count" data-to="${DATA[k].length}">0</b><p>${t}</p></div>`).join('')))
+sec('Upcoming events',grid(DATA.events.map((e,i)=>`<div ${i>2?'class="extra" hidden':''}>${card(e[0],e[2]+'<br>'+e[1],e[3])}</div>`).join(''))+btn('View All Events','id="all" aria-expanded="false"'))
+sec('Bible verse of the week',(([r,t])=>`<figure class="card verse"><div class="art">📖✨</div><blockquote>${t}</blockquote><figcaption>${r} (KJV)</figcaption></figure>`)(DATA.verses[Math.floor(Date.now()/6048e5)%DATA.verses.length]))
+sec('Gallery',slider('Gallery',DATA.gallery.map(([t,i,src])=>`${src?`<img src="${src}" alt="${t}" loading="lazy">`:`<div class="big">${i}</div>`}<p>${t}</p>`)))
+sec('What families say',slider('Testimonials',DATA.testimonials.map(([n,t,i])=>`<div class="big">${i}</div><p>“${t}”</p><b>${n}</b>`))),
about:()=>hero('About AWANA','A Christian ministry helping children know, love and serve Jesus.')
+sec('What is AWANA?',list([['Purpose','To reach children with the gospel and help them grow in faith.'],['Activities','Games, Bible lessons, handbook time and verse memory.'],['How children join','Come to weekly club and progress at their own pace.'],['How faith grows','Caring leaders and families help children live out God’s Word.']]))
/* Special events: copy this sec(...) block */
+sec('Our clubs',grid(DATA.programs.map(p=>`<div id="${p[3]}">${card(p[0],p[1],p[2])}</div>`).join(''))),
beliefs:()=>soon('Coming Soon','We are preparing this page for you. See you soon, friend!','🌈📖'),
team:()=>soon('Team Information Coming Soon','Our friendly leaders can’t wait to meet you.','🤝⭐'),
contact:()=>hero('Contact Us','Say hello. We would love to hear from you.')
+sec('Send a message',`<form class="card" id="contact" novalidate>${['Name','Email','Subject'].map(f=>`<label>${f}<input name="${f}" type="${f==='Email'?'email':'text'}" required></label>`).join('')}<label>Message<textarea name="Message" rows="4" required></textarea></label><button class="btn">Send message</button><small>Demo form: nothing is sent or stored.</small></form>`)
+sec('Visit us',`<div class="card">${CONFIG.mapEmbed?`<iframe src="${CONFIG.mapEmbed}" title="Church map" loading="lazy"></iframe>`:'<div class="big">🗺️</div><p>Map placeholder</p>'}<p>${CONFIG.address}<br>${CONFIG.phone}<br>${CONFIG.email}</p></div>`)
+sec('Meet the team',people()),
resources:()=>hero('Resources','Find something to read, print or share.')
+sec('Downloads',`<label>Search<input id="q" type="search"></label><label>Category<select id="cat"><option value="">All categories</option>${[...new Set(DATA.resources.map(r=>r[2]))].map(c=>`<option>${c}</option>`).join('')}</select></label><div id="out" aria-live="polite"></div><div id="pages"></div>`),
registration:()=>hero('Clubber Registration','We’re excited to welcome your child!')
+sec('How to register',`<ol><li>Open the form.</li><li>Fill in your child’s details.</li><li>Submit it in Google Forms.</li></ol>`+form('clubberForm','Open Registration Form'))
+sec('Parent reminders',list([['Be accurate','Include allergies and emergency contacts in the form.'],['Be on time','Arrive early on the first club day.']]))+sec('Questions',faq()),
parents:()=>hero('Parents Corner','Help faith grow at home.')+[['Parenting tips','tips'],['Bible resources','reading'],['Family devotions','devotions'],['Announcements','news']].map(([h,k])=>sec(h,list(DATA[k]))).join('')+sec('FAQs',faq()),
volunteers:()=>hero('Volunteers Corner','Serve children and grow with them.')+[['Opportunities','roles'],['Requirements','needs'],['Orientation schedule','orientation'],['Training materials','training']].map(([h,k])=>sec(h,list(DATA[k]))).join('')
+sec('Downloads',grid(card('Volunteer form','Sample form.','📝',file('sample.txt'))+card('Volunteer guide','Sample guide.','📘',file('sample.txt'))))
+sec('Volunteer registration','<p>Open the form, then attend an orientation.</p>'+form('volunteerForm','Open Volunteer Form'))
};
const names={index:'Home',about:'About',beliefs:'What We Believe',team:'Know Your Team',contact:'Contact Us',resources:'Resources',registration:'Clubber Registration',parents:'Parents Corner',volunteers:'Volunteers Corner'};
const nav=k=>`<a href="${url(k)}" ${k===page?'aria-current="page"':''}>${names[k]}</a>`,keys=Object.keys(names);
document.body.innerHTML=`<div id="loader">⭐</div><nav class="top"><a class="logo" href="${url('index')}">⭐ AWANA</a>${btn('☰','id="burger" aria-label="Menu" aria-expanded="false"')}<div id="menu">${keys.slice(0,6).map(nav).join('')}<details class="drop"><summary>Get involved</summary><div>${keys.slice(6).map(nav).join('')}</div></details>${btn('🌓','id="theme" aria-label="Toggle dark mode"')}</div></nav><main>${views[page]()}</main><footer><p>${keys.map(nav).join(' ')}</p><p>${CONFIG.address}, ${CONFIG.phone}, ${CONFIG.email}</p>${Object.keys(CONFIG.social).map(s=>btn(s,`data-social="${s}"`)).join(' ')}<p>© ${new Date().getFullYear()} AWANA ministry website (sample)</p></footer><div id="toast" role="status"></div>${btn('↑','id="up" aria-label="Back to top" hidden')}`;
function toast(m,bad){const t=$('#toast');t.textContent=m;t.className=bad?'show bad':'show';clearTimeout(toast.t);toast.t=setTimeout(()=>t.className='',3500)}
const store=v=>{try{if(v)localStorage.theme=v;return localStorage.theme}catch{}};
document.documentElement.dataset.theme=store()||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='burger')b.setAttribute('aria-expanded',$('#menu').classList.toggle('open'));
 if(b.id==='theme'){const d=document.documentElement.dataset;store(d.theme=d.theme==='dark'?'light':'dark')}
 if(b.id==='up')scrollTo(0,0);
 if(b.id==='cheer')toast('Hooray! Your adventure starts here 🎉');
 if(b.id==='all'){const open=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',open);$$('.extra').forEach(x=>x.hidden=!open);b.textContent=open?'Show fewer events':'View All Events'}
 for(const [a,u,n] of [['form',CONFIG[b.dataset.form],'form'],['social',CONFIG.social[b.dataset.social],'social page']])if(b.dataset[a])u?open(u,'_blank','noopener'):toast(`The ${n} link has not been added yet.`,true);
});
addEventListener('scroll',()=>$('#up').hidden=scrollY<400);
$$('.slider').forEach(s=>{let i=0;const d=$$('.dot',s),go=n=>{i=(n+d.length)%d.length;$('.track',s).style.transform=`translateX(-${i*100}%)`;d.forEach((x,j)=>x.setAttribute('aria-current',j===i));$$('.slide',s).forEach((x,j)=>x.inert=j!==i)};s.onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.i?+b.dataset.i:i+ +b.dataset.step)};go(0)});
const seen=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const t=x.target;seen.unobserve(t);if(t.dataset.to){let n=0;const id=setInterval(()=>{t.textContent=++n;if(n>=t.dataset.to)clearInterval(id)},120)}else t.classList.add('in')}));
$$('.count,.wrap h2').forEach(x=>seen.observe(x));
const f=$('#contact');if(f)f.onsubmit=e=>{e.preventDefault();let first;$$('input,textarea',f).forEach(x=>{const bad=!x.value.trim()||(x.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.value));x.setAttribute('aria-invalid',bad);if(bad)first??=x});if(first){first.focus();return toast(`Please enter a valid ${first.name.toLowerCase()}.`,true)}f.reset();toast('Demo success! No message was actually sent.')};
if($('#out')){let p=0,timer;const draw=()=>{const q=$('#q').value.toLowerCase(),c=$('#cat').value,m=DATA.resources.filter(r=>(!c||r[2]===c)&&r.join(' ').toLowerCase().includes(q)),n=Math.ceil(m.length/6);p=Math.min(p,Math.max(n-1,0));
 $('#out').innerHTML=m.length?grid(m.slice(p*6,p*6+6).map(r=>card(r[0],r[1]+'<br><small>'+r[2]+'</small>','📄',file(r[3]))).join('')):'<p>No matches. Try another word or category.</p>';
 $('#pages').innerHTML=Array.from({length:n},(_,i)=>btn(i+1,`data-p="${i}" ${i===p?'aria-current="page"':''}`)).join(' ')};
 const load=()=>{p=0;$('#out').innerHTML=grid('<div class="card skeleton"></div>'.repeat(3));clearTimeout(timer);timer=setTimeout(draw,250)};
 $('#q').oninput=$('#cat').onchange=load;$('#pages').onclick=e=>{if(e.target.dataset.p){p=+e.target.dataset.p;draw()}};load()}
setTimeout(()=>$('#loader').remove(),300);
if(location.hash)$(location.hash)?.scrollIntoView();
