'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const root=$('#portfolio'),sheet=$('#sheet');
let ar=false,D,stopMotion,unfold=null,notice;
let preview=location.search==='?preview'&&parent!==window;
const tr=(en,a)=>ar?a:en, val=x=>Array.isArray(x)?(x[+ar]||x[0]):x;
const esc=x=>String(x??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k])),t=x=>esc(val(x));
const icons={play:'M7 4v16l13-8z',pause:'M8 5v14M16 5v14',arr:'M4 12h16m-7-7 7 7-7 7',up:'M5 19 19 5H7M19 5v12',prev:'M20 12H4m7-7-7 7 7 7',down:'M12 4v15M5 12l7 7 7-7',menu:'M3 7h18M3 17h18',x:'M5 5l14 14M5 19 19 5',mail:'M2 5h20v14H2ZM3 6l9 7 9-7',doc:'M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h6',tel:'M4 3h4l2 5-2 2q1 4 6 6l2-2 5 2v4q-1 3-8 0Q3 15 2 6q0-3 2-3Z',download:'M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4',search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',link:'M10 14a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-3 3M14 10a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l3-3',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',list:'M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1',plus:'M12 3v18M3 12h18',pin:'M19 10q0 5-7 12-7-7-7-12a7 7 0 1 1 14 0ZM14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0',check:'m4 13 5 5L20 6',print:'M6 8V3h12v5M6 17H2V8h20v9h-4M6 13h12v8H6z'};
function icon(k){return '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="'+(k==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[k]+'"/></svg>'}
function safe(raw){try{let u=new URL(raw);if(u.protocol==='https:'&&!u.username&&!u.password)return esc(u.href)}catch{}return ''}
const out=u=>' href="'+safe(u)+'" target="_blank" rel="noopener noreferrer"';
const mail=()=> 'mailto:'+esc(D.email), phone=()=> 'tel:'+D.phone.replace(/[^+0-9]/g,'');
const el=(target,s)=>$(target).innerHTML=s;
function msg(s){let a=$('#toast');if(sheet.open)sheet.append(a);else document.body.append(a);a.textContent=s;clearTimeout(notice);notice=setTimeout(()=>a.textContent='',3000)}
const chip=(k,en,a)=>'<span class="eyebrow"><i>'+k+'</i> '+tr(en,a)+'</span>';
const ctrl=(id,k,label)=>'<button class="circle" id="'+id+'" aria-label="'+label+'" title="'+label+'">'+icon(k)+'</button>';
const groupNames={practice:['Teaching','التدريس'],math:['Mathematics','الرياضيات'],digital:['Digital learning','التعلّم الرقمي'],cyber:['Cybersecurity','الأمن السيبراني'],other:['Community','المجتمع']};
const logo=()=>'<a class="brand" href="#home"><img src="assets/book.svg" alt="" width="46" height="40">'+t(D.name)+'</a>';
const link=(url,s,k='up')=>'<a class="textlink" '+out(url)+'>'+s+icon(k)+'</a>';
const btn=(id,cls,k,s)=>'<button id="'+id+'" class="'+cls+'">'+icon(k)+s+'</button>';
const portrait=()=>D.portrait==='assets/ameen.png'?D.portrait:safe(D.portrait)||'assets/ameen.png';
const number=n=>String(n).padStart(2,'0');
// Retain the reader's place if the translated headings or typefaces reflow.
function readingPosition(){
 const line=$('header').getBoundingClientRect().bottom+22;
 const blocks=$$('main>section, .timeline article, .print, .foundation, .record');
 let index=blocks.findLastIndex(el=>el.getBoundingClientRect().top<=line&&el.getBoundingClientRect().bottom>line);
 if(index<0)return null;
 const rect=blocks[index].getBoundingClientRect();
 return {index,offset:rect.top,frac:(line-rect.top)/rect.height,line}
}
function preserveReading(pos){
 const node=$$('main>section, .timeline article, .print, .foundation, .record')[pos.index];
 if(!node)return;
 const adjust=()=>{
  const rect=node.getBoundingClientRect();
  const target=pos.offset>=-15?pos.offset:pos.line-pos.frac*rect.height;
  window.scrollBy({top:rect.top-target,behavior:'instant'})
 };
 adjust();afterFonts(node,adjust)
}
function afterFonts(node,adjust){
 const offset=window.scrollY,hash=location.hash;
 document.fonts.ready.then(()=>requestAnimationFrame(()=>{
  if(node.isConnected&&hash===location.hash&&Math.abs(window.scrollY-offset)<10)adjust()
 }))
}
function jumpTo(node){
 if(!node)return;
 const align=()=>node.scrollIntoView({behavior:'instant'});
 align();afterFonts(node,align)
}
function render(place=null){
 if(stopMotion)stopMotion();
 const L=ar?'ar':'en';document.documentElement.lang=L;document.documentElement.dir=ar?'rtl':'ltr';
 document.title=val(D.name)+' · '+val(D.role);
 const navs=[['lesson','Lesson','الدرس'],['practice','Experience','الخبرات'],['methods','Teaching methods','أساليب التدريس'],['about','About','نبذة'],['archive','Certificates','الشهادات'],['contact','Contact','التواصل']].filter(([id])=>id!=='methods'||D.records.some(isMethod));
 root.innerHTML=`
 <a href="#main" class="skip">${tr('Skip to content','انتقل إلى المحتوى')}</a>
 <header><div class="wrap bar">${logo()}<nav id="nav">${navs.map(([id,en,a])=>'<a href="#'+id+'">'+tr(en,a)+'</a>').join('')}</nav>
 <div class="switch"><button id="lang" lang="${ar?'en':'ar'}">${tr('العربية','English')}</button><a class="button short" href="#cv">${icon('doc')}${tr('View CV','السيرة')}</a>${ctrl('menu','menu',tr('Menu','القائمة'))}</div></div></header>
 <main id="main">
 <section id="home"><div class="wrap hero">
 <div class="intro"><div class="kicker"><b>✳</b>${tr('Teaching portfolio','ملف التدريس')}</div>
 <h1>${t(D.name).split(' ').slice(0,1)} <em>${t(D.name).split(' ').slice(1).join(' ')}<span>.</span></em></h1>
 <h2>${t(D.role)}</h2>
 <p>${t(D.intro)}</p><div class="actions"><a href="#lesson" class="button blue">${icon('play')}${tr('Explore the lesson','استكشف الدرس')}</a><button class="button paper" data-save="pdf">${icon('download')}${tr('Download CV','تنزيل السيرة')}</button></div>
 ${D.records.some(isMethod)?`<a class="textlink goMethods" href="#methods">${icon('doc')}${tr('Teaching certificates','شهادات أساليب التدريس')}${icon('down')}</a>`:''}
 </div>
 <figure id="surface"><div class="plotter" dir="ltr"><canvas tabindex="0" width="620" height="510"></canvas>
 <span class="formula" dir="ltr"></span>
 <span class="scribble">${tr('drag to turn','اسحب للتدوير')}<svg viewBox="0 0 74 42" width="66"><path d="M73 35Q24 46 9 5m-4 15L9 4l14 10" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round"/></svg></span></div>
 <figcaption class="plate" dir="ltr">${ctrl('prev','prev',tr('Previous figure','الرسم السابق'))}<div aria-live="polite"><small></small><b></b></div>${ctrl('next','arr',tr('Next figure','الرسم التالي'))}${ctrl('pause','pause',tr('Pause motion','إيقاف الحركة'))}</figcaption>
 </figure></div></section>
 <section id="lesson"><div class="wrap section lesson">
 <div>${chip('01','Open classroom','درس تفاعلي')}<h2>${t(D.lesson)}</h2>
 <p>${t(D.story)}</p><div class="demo"><button id="watch" class="playBtn" aria-label="${tr('Watch the lesson','شاهد الدرس')}">${icon('play')}</button>
 <div><button id="film">${tr('Watch the teaching demo','مشاهدة الشرح المصوّر')}</button><small dir="ltr">${t(D.segment)} · YouTube</small></div></div>
 <p class="caption">${t(D.videoNote)}</p>
 <button class="textlink" id="exitTicket">${icon('print')}${tr('Student worksheet & answer key','ورقة الطالب ونموذج الإجابة')}</button>
 </div><div id="blackboard"></div>
 </div></section>
 <section id="practice"><div class="wrap section">
 ${chip('02','Experience','الخبرات')}<h2>${tr('Teaching <em>& training.</em>','التدريس <em>والتدريب.</em>')}</h2>
 <div class="timeline">${experience()}</div>
 </div></section>
 ${showcase()}
 <section id="about" class="wrap section about"><div class="photo"><a href="${portrait()}" target="_blank" rel="noopener"><img src="${portrait()}" width="848" height="1264" alt="${t(D.name)}" loading="lazy"></a>
 <div class="autograph">${t(D.name)}</div></div>
 <div>${chip('04','About me','نبذة عنّي')}<h2>${tr('From a graph to <em>a reason.</em>','من الرسم إلى <em>البرهان.</em>')}</h2>
 <p>${t(D.summary)}</p><div class="levels">${D.a.map((a,i)=>'<div><b>'+t(a)+'</b><p>'+tr(i?'Test a conjecture, justify each step and look for a counterexample.':'Start with a pattern or picture. Ask the student to describe what changes.',i?'نختبر تخمينًا ونبرّر كل خطوة ونبحث عن مثال مضاد.':'نبدأ بنمط أو صورة، ثم يصف الطالب ما تغيّر بكلماته.')+'</p></div>').join('')}</div>
 <a class="textlink" href="#contact">${icon('pin')}${t(D.place)}</a>
 </div>
 <div class="foundation"><div><h3>${tr('Education','المؤهلات العلمية')}</h3>${D.degrees.map(r=>'<div class="degree"><small>'+t(r.time)+'</small><h4>'+t(r.title)+'</h4><p>'+t(r.org)+'</p></div>').join('')}
 <a class="textlink" href="${mail()}?subject=Academic%20documents">${tr('Request academic documents','طلب المصدّقات الجامعية')}${icon('mail')}</a></div>
 <div><h3>${tr('Skills & languages','المهارات واللغات')}</h3>${D.skills.map((r,i)=>'<details '+(!i?'open':'')+'><summary>'+t(r.title)+icon('plus')+'</summary><p>'+t(r.body)+'</p></details>').join('')}</div></div>
 </section>
 <section id="archive"><div class="wrap section">
 ${chip('05','Professional development','التطوير المهني')}<div class="archiveTop"><h2>${tr('Certificate <em>index.</em>','سجلّ <em>الشهادات.</em>')}</h2>
 <label class="search">${icon('search')}<input type="search" id="find" aria-label="${tr('Find a record','ابحث عن شهادة')}" placeholder="${tr('Search by title or issuer','ابحث بالاسم أو الجهة')}"></label></div>
 <div class="archiveInfo">${tr('Certificates, workshops and participation records. Select a card to see its details and available documents.','شهادات وورشات وسجلّات مشاركة. اختر بطاقة للاطّلاع على التفاصيل والوثائق المتاحة.')}</div>
 <div class="browse"><div class="categories">${Object.entries({all:['All','الكل'],...groupNames}).map(([k,v])=>'<button data-group="'+k+'">'+t(v)+'</button>').join('')}</div><div class="viewmode">${ctrl('grid','grid',tr('Cards','بطاقات'))}${ctrl('list','list',tr('List','قائمة'))}</div></div>
 <p id="count" aria-live="polite"></p>
 <div id="shelf"></div><div class="more"><button id="more" class="button paper"></button></div>
 </div></section>
 ${otherPath()}
 <section id="contact"><div class="wrap section"><div>${chip('07','Contact','تواصل معي')}<h2>${tr('Let’s talk <em>teaching.</em>','لنتحدّث عن <em>التعليم.</em>')}</h2><p>${t(D.full)} · ${t(D.place)}</p>
 <div class="actions"><a class="button light" href="#cv">${icon('doc')}${tr('View CV','عرض السيرة')}</a><button class="button line" data-save="pdf">${icon('download')}${tr('Download CV','تنزيل السيرة')}</button></div></div>
 <div class="addresses"><a href="${mail()}">${icon('mail')}<bdi>${esc(D.email)}</bdi>${icon('up')}</a><a href="${phone()}">${icon('tel')}<bdi dir="ltr">${esc(D.phone)}</bdi>${icon('up')}</a><a ${out(D.linkedin)}><b class="in">in</b> LinkedIn${icon('up')}</a></div></div>
 <footer class="wrap">${logo()}<a href="#home">${tr('Back to top','العودة للأعلى')}${icon('down')}</a></footer></section></main>`;
 stopMotion=sculpture($('#surface'),ar); graph();archive();initMethods();
 $('#film').onclick=$('#watch').onclick=film;$('#exitTicket').onclick=ticket;
 const menu=$('#menu');function nav(open){$('#nav').classList.toggle('visible',open);menu.setAttribute('aria-expanded',open);menu.innerHTML=icon(open?'x':'menu')}
 nav(false);menu.onclick=()=>nav(menu.getAttribute('aria-expanded')!=='true');
 $('#nav').onclick=()=>nav(false);
 if(unfold)unfold.disconnect();
 unfold=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){unfold.unobserve(e.target);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)e.target.animate([{transform:'translateY(16px)',opacity:.24},{transform:'translateY(0)',opacity:1}],{duration:450,easing:'ease-out'})}}});
 for(const e of $$('.timeline article,.foundation,.about>div+div,.archiveTop'))unfold.observe(e);
 $('#lang').onclick=()=>{const pos=readingPosition();ar=!ar;if(!preview)try{localStorage.setItem('learning.lang',ar?'ar':'en')}catch{}render(pos);$('#lang').focus({preventScroll:true})};
 document.onkeydown=e=>{if(e.key==='Escape')nav(false);if(!sheet.open||!sheet.classList.contains('credential'))return;if(['ArrowRight','ArrowLeft'].includes(e.key)){let plus=e.key==='ArrowRight'?!ar:ar;$(plus?'#forth':'#back').click()}};
 document.onclick=e=>{if(!e.target.closest('header'))nav(false)};
 $$('[data-save]').forEach(b=>b.onclick=()=>saveCV(b.dataset.save,b));
 if(place)preserveReading(place);else if(!preview)route(true)
}
function graph(){
 const types=[['Even','زوجي'],['Odd','فردي'],['Neither','لا هذا ولا ذاك']];
 const examples=[['1 + x²',x=>1+x*x,'1 + (−x)² = 1 + x² = f(x)'],['x³',x=>x*x*x,'(−x)³ = −x³ = −f(x)'],['x² + x',x=>x*x+x,'(−x)² − x = x² − x']];
 el('#blackboard',`<div class="equations" dir="ltr">${examples.map(([name],j)=>'<button data-eq="'+j+'">'+name+'</button>').join('')}</div>
 <svg id="graph" dir="ltr" viewBox="0 0 460 239" role="img" aria-label="${tr('Graph comparing opposite inputs','رسم يقارن قيمتين متقابلتين')}"></svg>
 <div class="values" dir="ltr"></div><div class="slider" dir="ltr"><span>0</span><input aria-label="x" type="range" id="x" min="0" max="2" value="1.5" step=".1"><span>2</span></div>
 <div class="question">${tr('Move x. Which symmetry holds for every x?','حرّك x. أي تماثل يتحقق لكل قيمة من x؟')}</div>
 <div class="guesses">${types.map((v,j)=>'<button data-choice="'+j+'">'+t(v)+'</button>').join('')}</div>
 <div id="answer" aria-live="polite"></div>`);
 let which=2;
 const path=(v,c,w=1)=>'<path d="'+v+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>';
 const dot=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="5.5" stroke="#fff" stroke-width="2" fill="'+c+'"/>';
 const fmt=x=>String(+x.toFixed(3)).replace('-','−');
 function paint(){
 const x=+$('#x').value,f=examples[which][1],Y=y=>132-y*(which===1?12:19),X=x=>230+x*76;
 let u=X(-x),v=Y(f(-x)),p=X(x),q=Y(f(x)),a='#b54721',b='#163cbb';
 let s='';for(let i=-6;i<=6;i++)s+=path('M'+(230+i*38)+' 0v239','#dce1ef');for(let i=-6;i<=5;i++)s+=path('M0 '+(132+i*19)+'h460','#dce1ef');
 s+=path('M0 132h460m-230 -132v239','#6c7591',1.2)+'<text x="446" y="124">x</text><text x="239" y="13">y</text>';
 let d='';for(let j=-300;j<=300;j+=2){let z=j/100;d+=(j===-300?'M':'L')+X(z)+' '+Y(f(z))}
 s+=path(d,'#2145bf',3.2)+'<g stroke-dasharray="4 3">'+path('M'+u+' 132V'+v+'H230',a,1.6)+path('M'+p+' 132V'+q+'H230',b,1.6)+'</g>'+dot(u,v,a)+dot(p,q,b);
 el('#graph',s);el('.values','<b>f('+fmt(-x)+') = '+fmt(f(-x))+'</b><b>f('+fmt(x)+') = '+fmt(f(x))+'</b>');
 }
 function change(i){which=i;$$('[data-eq]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$$('[data-choice]').forEach(b=>b.removeAttribute('aria-pressed'));el('#answer','');paint()}
 $$('[data-eq]').forEach((b,i)=>b.onclick=()=>change(i));
 $$('[data-choice]').forEach((b,i)=>b.onclick=()=>{
 $$('[data-choice]').forEach((a,j)=>a.setAttribute('aria-pressed',i===j));
 const ok=i===which;
 el('#answer','<b>'+ (ok?tr('Exactly. ','صحيح. '):tr('Check both rules. ','جرّب القاعدتين. '))+'</b>'+[
 tr('Squaring removes the sign. The graph reflects across the y-axis.','التربيع يُزيل الإشارة، فيتماثل الرسم حول محور الصادات.'),
 tr('Cubing keeps the sign. A half-turn about the origin matches the graph.','التكعيب يحافظ على الإشارة، فيتماثل الرسم حول نقطة الأصل.'),
 tr('At x = 1, the outputs are 2 and 0. They are neither equal nor opposites.','عند ١ و−١ نحصل على ٢ وصفر. القيمتان غير متساويتين وليستا متعاكستين.')][which]+'<strong dir="ltr">'+examples[which][2]+'</strong>');
 });
 $('#x').oninput=paint;change(2)
}

// Each record gets an original line engraving. The source document stays separate.
function printArt(rec){
 const n=Array.from(rec.id).reduce((s,c)=>(s*7+c.charCodeAt(0))%113,0), k=n%7+2;
 const v=(n%9)+1;let art='';
 for(let i=0;i<26;i++){
 const a=((160+n%6*50)/(k+1))*i/26,r=77-1.18*i;
 let d='';
 for(let j=0;j<=170;j++){
 const w=j*Math.PI/85,delta=r*(1+(.12+.013*v)*Math.cos((k+1)*w));
 d+=(j?'L':'M')+(delta*Math.cos(w)).toFixed(1)+' '+(delta*Math.sin(w)).toFixed(1)
 }
 art+='<path transform="rotate('+a.toFixed(1)+')" d="'+d+'Z"/>'
 }
 return '<svg viewBox="-99 -99 198 198" class="engraving" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".9">'+art+'<circle r="16"/><circle r="12"/><path fill="currentColor" d="M0-10Q1 0 10 0Q0 1 0 10Q-1 0-10 0Q0-1 0-10Z"/></svg>'
}
let category='all',limit=6,listMode=false,results=[],keyQ='',cards=new Map();
const fold=s=>s.toLowerCase().normalize('NFKD').replace(/[\u064b-\u065f\u0300-\u036f]/g,'').replace(/ة/g,'ه');
const badge=(r,n)=>'<div class="edition"><span>№ '+number(n+1)+'</span><i></i><span>'+t(groupNames[r.group])+'</span></div>';
function archive(){
 $('#find').value=keyQ;
 function display(){
 const query=fold(keyQ).trim();
 results=D.records.filter(r=>(category==='all'||r.group===category||category==='practice'&&isMethod(r))&&fold([...r.title,...r.org,...r.type,...groupNames[r.group],...(r.focus||[]),...(r.example||[])].join(' ')).includes(query));
 if(category==='all'&&!query)results.sort((a,b)=>Number(isMethod(a))-Number(isMethod(b)));
 $$('[data-group]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.group===category));
 $('#grid').setAttribute('aria-pressed',!listMode);$('#list').setAttribute('aria-pressed',listMode);
 $('#shelf').className=listMode?'compact':'collection';
 const list=results.slice(0,listMode?results.length:limit);
 el('#count',tr('Showing '+list.length+' of '+results.length+' records','عرض '+list.length+' من '+results.length+' سجلًا'));
 const more=$('#more');more.hidden=list.length===results.length;more.textContent=tr('Show more','عرض المزيد')+'  ('+(results.length-list.length)+')';
 el('#shelf',list.map(r=>{
 let idx=D.records.indexOf(r);if(!listMode&&!cards.has(r.id))cards.set(r.id,isMethod(r)?plate(r.id):printArt(r));
 return `<a href="#record-${esc(r.id)}" data-record="${esc(r.id)}" class="record ${esc(r.group)}">${badge(r,idx)}
 <div class="recordIntro">${listMode?'':cards.get(r.id)}<div><h3>${t(r.title)}</h3><p>${t(r.org)}</p></div></div>
 <div class="bottom"><span>${t(r.type)}</span>${icon('up')}</div></a>`
 }).join('')||'<div class="empty">'+tr('No matches. Try another title or issuer.','لا توجد نتائج. جرّب اسمًا آخر أو جهة مختلفة.')+' <button id="clear" class="textlink">'+tr('Reset','إعادة ضبط')+'</button></div>');
 if($('#clear'))$('#clear').onclick=()=>{category='all';keyQ=$('#find').value='';display()}
 }
 $('#find').oninput=e=>{keyQ=e.target.value;limit=6;display()};
 $$('[data-group]').forEach(b=>b.onclick=()=>{category=b.dataset.group;limit=6;display()});
 $('#grid').onclick=()=>{listMode=false;display()};$('#list').onclick=()=>{listMode=true;display()};
 $('#more').onclick=()=>{const n=limit;limit+=6;display();$$('.record')[n]?.focus({preventScroll:true})};
 display()
}
function popup(type,title,inner){
 if(sheet.open)sheet.close();
 if($('#toast'))document.body.append($('#toast'));
 sheet.className=type;sheet.innerHTML='<div class="cap"><h2 id="sheetTitle">'+title+'</h2>'+ctrl('close','x',tr('Close','إغلاق'))+'</div><div class="insides">'+inner+'</div>';
 sheet.showModal();sheet.scrollTop=0;
 $('#close').onclick=shut;sheet.oncancel=e=>{e.preventDefault();shut()};
 sheet.onclick=e=>{if(e.target===sheet){let r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)shut()}}
}
function shut(){
 if(!sheet.open)return;
 const activeId=sheet.classList.contains('methodDialog')&&location.hash.startsWith('#record-')&&fromGallery?location.hash.slice(8):'';
 if(sheet.matches('.credential,.resume')&&/^(#cv|#record-)/.test(location.hash))history.replaceState(null,'',location.pathname+location.search+(sheet.classList.contains('credential')?(fromGallery?'#methods':'#archive'):''));
 sheet.close();if($('#toast'))document.body.append($('#toast'));sheet.replaceChildren();
 if(activeId){
  const card=$$('[data-piece]').find(a=>a.dataset.piece===activeId);
  if(card){card.querySelector('a').focus({preventScroll:true});card.scrollIntoView({block:'nearest',behavior:'instant'})}
 }
}
function route(start=false){
 const hash=location.hash;
 if(hash==='#cv')showCV();
 else if(/^#record-/.test(hash)){
 let item=D.records.find(x=>x.id===hash.slice(8));if(item){if(start){fromGallery=isMethod(item);if(fromGallery)showTopic(item.family);jumpTo($(fromGallery?'#methods':'#archive'))}record(item)}
 }else{if(sheet.open)shut();if(start&&/^#[a-z]+$/.test(hash))jumpTo(document.getElementById(hash.slice(1)))}
}
async function share(url){
 try{await navigator.clipboard.writeText(url);msg(tr('Link copied','نُسخ الرابط'))}catch{window.prompt(tr('Copy link','نسخ الرابط'),url)}
}
function record(r){
 if(isMethod(r))return openMethod(r);
 const set=results.includes(r)?results:D.records,i=set.indexOf(r),j=D.records.indexOf(r);
 const nav=(dir)=>{const next=set[(i+dir+set.length)%set.length];history.replaceState(null,'','#record-'+next.id);record(next);$(dir>0?'#forth':'#back').focus()};
 const documentId=url=>/^https:\/\/drive\.google\.com\/file\/d\/([\w-]{12,})\//.exec(url)?.[1];
 const label=tr('Open document','فتح الوثيقة'), file=safe(r.url);
 const cap=t(groupNames[r.group])+' · '+number(i+1)+' / '+number(set.length);
 popup('credential',cap,`<div class="detailsGrid ${esc(r.group)}"><div class="piece">${printArt(r)}<div>${badge(r,j)}</div></div>
 <div class="description"><small>${t(r.type)}</small><h3>${t(r.title)}</h3><p>${t(r.org)}</p>
 <div class="actions">${documentId(r.url)?btn('showFile','button blue','doc',tr('Preview','معاينة')):''}
 ${file?link(r.url,r.alt?tr('English','الإنجليزية'):label):(r.source?'<a class="textlink" href="'+mail()+'?subject='+encodeURIComponent(r.title[0])+'">'+tr('Request a copy','طلب نسخة')+'</a>':'')}
 ${r.alt?link(r.alt,tr('Arabic','العربية')):''}
 </div></div></div>
 <div class="source" hidden></div>
 <div class="steps">${ctrl('back',ar?'arr':'prev',tr('Previous','السابق'))}<button id="share" class="textlink">${icon('link')}${tr('Copy record link','نسخ رابط البطاقة')}</button>${ctrl('forth',ar?'prev':'arr',tr('Next','التالي'))}</div>`);
 $('#back').onclick=()=>nav(-1);$('#forth').onclick=()=>nav(1);$('#share').onclick=()=>share('https://eng-ameenab.github.io/teaching/#record-'+r.id);
 if($('#showFile'))$('#showFile').onclick=()=>{
 const area=sheet.querySelector('.source');area.hidden=!area.hidden;
 el('#showFile',icon('doc')+(area.hidden?tr('Preview','معاينة'):tr('Hide','إخفاء')));
 area.innerHTML=area.hidden?'':'<p>'+tr('If Drive asks for access, ','إذا طلبت وثائق Google إذنًا، ' )+'<a href="'+mail()+'?subject='+encodeURIComponent(r.title[0])+'">'+tr('request a copy','اطلب نسخة')+'</a>.</p><iframe title="'+t(r.title)+'" src="https://drive.google.com/file/d/'+documentId(r.url)+'/preview" allowfullscreen></iframe>';
 if(!area.hidden)area.scrollIntoView({block:'nearest'})
 }
}
function film(){
 if(!safe(D.video))return msg(tr('Check the video link.','تحقّق من رابط الفيديو.'));const url=new URL(D.video),id=url.hostname==='youtu.be'?url.pathname.slice(1):url.searchParams.get('v'),start=0;
 const v=/^[\w-]{11}$/.test(id)?'<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?start='+start+'&rel=0" title="'+t(D.lesson)+'" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>':'';
 popup('video',t(D.lesson),v+'<p dir="ltr">'+esc(D.segment)+'</p>'+link(D.video,tr('Watch on YouTube','المشاهدة على يوتيوب')))
}
function ticket(){
 const questions=ar?['احسب قيمة كل اقتران عند ١ وعند −١. ما الذي تلاحظه؟','حدّد التماثل بالتعويض عن x بالقيمة السالبة المقابلة. هل تكفي تجربة عدد واحد لإثبات التماثل؟','أعطِ مثالًا يبيّن أن ظهور أسّ زوجي لا يكفي وحده ليكون الاقتران زوجيًّا.']:['Evaluate each function at 1 and −1. What do you notice?','Classify each function by substituting −x. Can one pair of inputs prove symmetry?','Give an example showing why an even power alone does not guarantee an even function.'];
 popup('ticket',tr('Exit ticket','بطاقة خروج'),`<div class="worksheet"><small>${t(D.name)} · ${tr('Functions','الاقترانات')}</small><h3>${t(D.lesson)}</h3>
 <p dir="ltr">A(x) = 1 + x² &nbsp; &nbsp; B(x) = x³ &nbsp; &nbsp; C(x) = x² + x</p>
 <ol>${questions.map(q=>'<li>'+q+'</li>').join('')}</ol>
 <details><summary>${tr('Answer key','نموذج الإجابة')}${icon('plus')}</summary><p dir="ltr">A(1) = A(−1) = 2 &nbsp; · &nbsp; A(−x) = A(x)<br>B(1) = 1, B(−1) = −1 &nbsp; · &nbsp; B(−x) = −B(x)<br>C(1) = 2, C(−1) = 0 &nbsp; · &nbsp; C(−x) = x² − x</p>
 <p>${tr('A is even and B is odd for every real input. C is neither. One mismatch disproves a claim, but one match cannot establish it for every x.','الأول زوجي والثاني فردي لكل مدخل حقيقي. الثالث ليس زوجيًا ولا فرديًا. تكفي حالة مخالفة لنقض العبارة، لكن لا تكفي حالة واحدة لإثباتها.')}</p></details>
 </div><div class="actions">${btn('print','button blue','print',tr('Print worksheet','طباعة الورقة'))}${btn('withKey','button paper','print',tr('Print with answers','طباعة مع الحلّ'))}</div>`);
 function print(key){sheet.querySelector('details').open=key;window.print()}
 $('#print').onclick=()=>print(false);$('#withKey').onclick=()=>print(true)
}
let engine;
function loadEngine(){
 if(!engine)engine=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='cv.js?v=6';s.onload=()=>resolve(window.EduCV);s.onerror=()=>{engine=null;reject()};document.head.append(s)});
 return engine
}
async function saveCV(kind,b){
 b.disabled=true;try{
 const bytes=(await loadEngine()).run(D,kind);
 const url=URL.createObjectURL(new Blob([bytes],{type:kind==='pdf'?'application/pdf':'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}));
 const a=document.createElement('a');a.href=url;a.download='Ameen_Ababneh_Education.'+kind;(sheet.open?sheet:document.body).append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
 }catch{msg(tr('Download unavailable. Try the Word version or contact me.','تعذّر التنزيل. جرّب نسخة Word أو تواصل معي.'))}finally{b.disabled=false}
}
async function showCV(){
 popup('resume',tr('Teaching CV','السيرة التعليمية'),'<div class="steps"><div class="actions"><button class="button blue" id="pdf">'+icon('download')+'PDF</button><button class="button paper" id="word">'+icon('download')+'Word</button></div>'+ctrl('copyCV','link',tr('Copy link','نسخ الرابط'))+'</div><div id="resume" lang="en" dir="ltr">…</div>');
 $('#pdf').onclick=e=>saveCV('pdf',e.currentTarget);$('#word').onclick=e=>saveCV('docx',e.currentTarget);$('#copyCV').onclick=()=>share('https://eng-ameenab.github.io/teaching/#cv');
 try{
 const rows=(await loadEngine()).rows(D);
 const run=o=>{const u=/^(tel:\+?\d+|mailto:[^\s]+)$/.test(o.url)?esc(o.url):safe(o.url),a=o.b?'b':'span';return u?'<a href="'+u+'" '+(u.startsWith('https')?'target="_blank" rel="noopener"':'')+'>'+esc(o.str)+'</a>':'<'+a+'>'+esc(o.str)+'</'+a+'>'};
 if($('#resume'))el('#resume',rows.map(r=>'<div class="'+r.kind+'"><div>'+r.left.map(run).join('')+'</div>'+(r.right?'<div>'+run(r.right)+'</div>':'')+'</div>').join(''))
 }catch{if($('#resume'))el('#resume','<a href="'+mail()+'">Request a copy by email</a>')}
}
function start(data){D=teachingData(data);cards.clear();render()}
function showEdit(ev){
 if(ev.origin!==location.origin||ev.source!==parent||!ev.data?.teaching)return;
 const {section,index,teaching}=ev.data;ar=!!ev.data.ar;
 if(sheet.open)shut();
 category='all';keyQ='';limit=section==='records'?Math.max(index+1,6):6;
 if(section==='records')limit=teaching.records.length;
 start(teaching);
 if(section==='records'&&isMethod(D.records[index]))showTopic(D.records[index].family);
 const sel=({profile:'.intro',bio:'#about',sample:'#lesson',a:'.levels',work:'.timeline article',degrees:'.degree',skills:'.foundation details',records:'.record',paths:'.careerLinks a'})[section];
 const node=section==='records'?$$('[data-piece],[data-record]').find(n=>(n.dataset.piece||n.dataset.record)===D.records[index]?.id):$$(sel||'.intro')[index]||$(sel||'.intro');
 if(node){
  if(section==='skills')node.open=true;
  node.scrollIntoView({block:section==='profile'||section==='sample'?'start':'center',behavior:'instant'});
  if(section!=='profile'&&section!=='sample')node.classList.add('selectedPreview');
 }
}
window.addEventListener('hashchange',()=>{if(D)route()});
if(preview){
 window.addEventListener('message',showEdit);
 parent.postMessage({ready:true},location.origin)
}else{
 try{ar=localStorage.getItem('learning.lang')==='ar'}catch{}
 readTeaching().then(start).catch(()=>{root.innerHTML='<div class="loading"><p>Ameen Ababneh</p><button class="button blue">Reload · إعادة المحاولة</button></div>';$('.loading button').onclick=()=>location.reload()})
}

