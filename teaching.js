'use strict';
const themes={
 access:['Differentiation & inclusion','التمايز والدمج'],
 maths:['Maths & design','الرياضيات والتصميم'],
 feedback:['Assessment & participation','التقويم والمشاركة'],
 digital:['Digital teaching','التدريس الرقمي']
};
let topic='access',fromGallery=false;
const isMethod=r=>r&&Object.hasOwn(themes,r.family);
const families=()=>Object.keys(themes).filter(k=>D.records.some(r=>r.family===k));
function experience(){
 return D.work.map((r,i)=>`<article class="${i<2?'placement':'training'}">
 <div class="jobHead"><div class="tagtime"><i>${number(i+1)}</i>${t(r.time)}</div>
 <h3>${t(r.title)}</h3><p>${t(r.org)}</p>${D.paths?.length&&r.title[0].includes('CyberOps')?'<a href="#paths" class="textlink pathsJump">'+tr('My cybersecurity portfolios','ملفّاتي في الأمن السيبراني')+icon('down')+'</a>':''}</div>
 ${i<2?'<div class="jobPrint">'+plate(i?'computer':'math')+'</div>':''}
 <ul>${t(r.points).split('\n').filter(Boolean).map(p=>'<li>'+p+'</li>').join('')}</ul></article>`).join('')
}
function showcase(){
 const groups=families(),total=D.records.filter(isMethod).length;
 if(!total)return '';
 if(!groups.includes(topic))topic=groups[0];
 return `<section id="methods"><div class="wrap section">
 <div class="methodHead"><div>${chip('03','Teaching certificates','شهادات أساليب التدريس')}
 <h2>${tr('Teaching <em>methods.</em>','أساليب <em>التدريس.</em>')}</h2></div>
 <div class="tally"><strong>${number(total)}</strong><span>${tr('courses & workshops','دورة وورشة')} <br>${tr('with classroom ideas','مع أفكار صفّية')}</span></div></div>
 <div class="topics" role="group" aria-label="${tr('Select a teaching theme','اختر مجالًا تربويًا')}">${groups.map((k,i)=>`<button data-topic="${k}" aria-controls="prints"><i>${number(i+1)}</i><span>${t(themes[k])}</span></button>`).join('')}</div>
 <div id="prints" aria-live="polite"></div>
 <div class="folioEnd"><a class="textlink" href="#archive">${tr('Search all certificates','البحث في كل الشهادات')}${icon('down')}</a>
 <button id="nextTheme" class="textlink" ${groups.length===1?'hidden':''}></button></div>
 </div></section>`
}
function showTopic(k){
 if(!$('#prints'))return;
 topic=k;
 const groups=families(),next=groups[(groups.indexOf(k)+1)%groups.length];
 $$('[data-topic]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.topic===k));
 const items=D.records.filter(r=>r.family===k);
 el('#prints',items.map((r,i)=>`<article class="print" data-piece="${esc(r.id)}">
 <a class="printLink" href="#record-${esc(r.id)}">
 <div class="cover">${plate(r.id)}</div>
 <div class="paperText"><small>${t(r.org)}</small><h3>${t(r.title)}</h3><p>${t(r.focus)}</p></div>
 <div class="tryIt"><span>${tr('Classroom idea','فكرة للصفّ')}</span>${icon(ar?'prev':'arr')}</div></a>
 ${safe(r.url)?`<a class="original" ${out(r.url)}>${icon('doc')}${tr('View certificate','عرض الشهادة')}${icon('up')}</a>`:''}
 </article>`).join(''));
 el('#nextTheme',tr('Next · ','التالي · ')+t(themes[next])+icon(ar?'prev':'arr'));
 $('#nextTheme').onclick=()=>{showTopic(next);const button=$('[data-topic="'+next+'"]');button.focus({preventScroll:true});$('.topics').scrollIntoView({block:'start'})}
}
function initMethods(){
 $$('[data-topic]').forEach(b=>b.onclick=()=>{if(b.dataset.topic!==topic)showTopic(b.dataset.topic)});
 showTopic(topic);
 root.addEventListener('click',trackSource);
}
function trackSource(e){
 const link=e.target.closest('a[href^="#record-"]');
 if(link)fromGallery=!!link.closest('#methods');
}
function openMethod(r){
 const set=fromGallery?families().flatMap(k=>D.records.filter(o=>o.family===k)):results.includes(r)?results:D.records;
 const i=set.indexOf(r),file=/^https:\/\/drive\.google\.com\/file\/d\/([\w-]{12,})\//.exec(r.url)?.[1];
 const nav=delta=>{const next=set[(i+delta+set.length)%set.length];history.replaceState(null,'','#record-'+next.id);record(next);$(delta>0?'#forth':'#back').focus({preventScroll:true})};
 if(fromGallery&&r.family!==topic)showTopic(r.family);
 popup('credential methodDialog',t(themes[r.family])+' · <bdi dir="ltr">'+number(i+1)+' / '+number(set.length)+'</bdi>',`<div class="openPrint" data-theme="${esc(r.family)}">
 <div class="cover">${plate(r.id)}</div>
 <div><small>${t(r.type)} · ${t(r.org)}</small><h3>${t(r.title)}</h3><p>${t(r.focus)}</p></div></div>
 <div class="activity"><h4>${tr('A classroom idea','فكرة مقترحة للصفّ')}</h4><p>${t(r.example)}</p>
 ${['26','8'].includes(r.id)?'<a class="textlink" href="#lesson">'+tr('Try the interactive graph','جرّب الرسم التفاعلي')+icon(ar?'prev':'arr')+'</a>':''}</div>
 <div class="actions">${file?btn('showFile','button blue','doc',tr('Preview certificate','معاينة الشهادة')):''}
 ${safe(r.url)?link(r.url,tr('Open original','فتح الأصل')):'<a class="textlink" href="'+mail()+'?subject='+encodeURIComponent(r.title[0])+'">'+tr('Request a copy','طلب نسخة')+'</a>'}
 ${safe(r.alt)?link(r.alt,tr('Second copy','النسخة الثانية')):''}</div>
 <div class="source" hidden></div>
 <div class="steps">${ctrl('back',ar?'arr':'prev',tr('Previous','السابق'))}<button id="share" class="textlink">${icon('link')}${tr('Copy link','نسخ الرابط')}</button>${ctrl('forth',ar?'prev':'arr',tr('Next','التالي'))}</div>`);
 $('#back').onclick=()=>nav(-1);$('#forth').onclick=()=>nav(1);
 $('#share').onclick=()=>share('https://eng-ameenab.github.io/teaching/#record-'+r.id);
 if(file)$('#showFile').onclick=()=>{
 const area=sheet.querySelector('.source');area.hidden=!area.hidden;
 el('#showFile',icon('doc')+(area.hidden?tr('Preview certificate','معاينة الشهادة'):tr('Close preview','إغلاق المعاينة')));
 area.innerHTML=area.hidden?'':`<p>${tr('If the preview is unavailable, ','إذا تعذّرت المعاينة، ')}<a ${out(r.url)}>${tr('open the original document','افتح الوثيقة الأصلية')}</a>.</p><iframe title="${t(r.title)}" src="https://drive.google.com/file/d/${file}/preview" allowfullscreen></iframe>`;
 if(!area.hidden)area.scrollIntoView({block:'nearest'})
 }
}
function careerArt(i){
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const globe=seq(9,j=>`<ellipse cx="100" cy="100" rx="${9+j*8}" ry="76"/>`)+seq(7,j=>`<ellipse cx="100" cy="100" rx="76" ry="${j*11+6}"/>`)+
 '<circle cx="100" cy="100" r="88" stroke-dasharray="2 6" stroke-width="4"/><path d="M13 100h174M100 13v174"/><circle cx="66" cy="59" r="6" fill="white"/><circle cx="137" cy="121" r="7" fill="currentColor"/>';
 const layers=seq(5,j=>`<g transform="translate(0 ${j*-20})"><path d="M15 142l85 -43 85 43-85 43Z" fill="var(--panel)" stroke-width="2"/>${j===4?seq(6,k=>`<path d="M${25+k*10} 142l${75-k*10} -${37-k*5} ${75-k*10} ${37-k*5} -${75-k*10} ${37-k*5}Z"/>`):''}<circle cx="100" cy="185" r="3" fill="#fff"/></g>`);
 return `<svg class="techArt" viewBox="0 0 200 200" fill="none" stroke="currentColor" aria-hidden="true">${i?layers:globe}</svg>`
}
function otherPath(){
 if(!D.paths?.length)return '';
 return `<section id="paths" class="wrap section">${chip('06','My other career path','مساري المهني الآخر')}
 <h2>${tr('My work in <em>cybersecurity.</em>','أعمالي في <em>الأمن السيبراني.</em>')}</h2>
 <div class="careerLinks">${D.paths.map((p,i)=>`<a ${out(p.url)}>${careerArt(i)}<h3>${t(p.title)}</h3><p>${t(p.body)}</p>
 <span>${tr('Explore portfolio','تصفّح الملف المهني')} ${icon('up')}</span></a>`).join('')}</div></section>`
}
