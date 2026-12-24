'use strict';
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cfg={
 profile:['الاسم والتواصل','اكتب بيانات التواصل بدقة. استخدم رقمًا دوليًا. تبقى الصورة الأصلية دون أي فلاتر.',['name','full','role','place','phone','email','linkedin','portrait']],
 bio:['النبذة','تظهر المقدمة في بداية الموقع والملخص في قسم التعريف والسيرة.',['intro','summary']],
 sample:['الدرس والفيديو','الصق رابط YouTube. يبدأ الفيديو من الثانية صفر تلقائيًا. الرسم والأسئلة مخصّصان لدرس التماثل.',['story','lesson','video','segment','videoNote']],
 a:['المراحل','اسم كل مرحلة في قسم التعريف.',['stage']],
 work:['الخبرات','كل خبرة مستقلة. اكتب كل مسؤولية في سطر جديد.',['title','org','time','points']],
 degrees:['التعليم','أضف المؤهّل والمؤسّسة والفترة. احتفظ بالمستندات الشخصية خارج الموقع.',['title','org','time']],
 skills:['المهارات واللغات','استخدم صيغة مختصرة في السيرة أو اتركها فارغة لاعتماد النص الإنجليزي كاملًا.',['title','body','short']],
 paths:['المسار الآخر','بطاقات مستقلة للمواقع المهنية في نهاية الملف.',['title','body','url']],
 records:['الشهادات','اختر مجالًا لعرض الدورة ضمن أساليب التدريس واكتب الوصف والفكرة باللغتين. اختر الفهرس فقط لبقية الشهادات. لا تنشر وثائق خاصة.',['group','family','title','org','type','focus','example','url','alt','cvGroup','cvLabel','cvNote']]
};
const labels={short:'الصيغة المختصرة في السيرة · English',cvGroup:'اسم المجموعة في السيرة · English',cvLabel:'عنوان الدورة المختصر في السيرة · English',cvNote:'مثال قصير في السيرة، اختياري · English',name:'الاسم المختصر',full:'الاسم للسيرة',role:'المسمّى المهني',place:'مكان التواصل',phone:'الهاتف',email:'البريد الإلكتروني',linkedin:'رابط LinkedIn',portrait:'مسار الصورة الأصلية أو رابط مباشر للصورة',intro:'المقدمة',summary:'الملخص المهني',lesson:'عنوان الدرس',story:'شرح المثال',video:'رابط الدرس',videoNote:'وصف الفيديو',segment:'مدة الفيديو',family:'عرض الدورة',focus:'وصف الدورة',example:'فكرة صفّية مقترحة',stage:'المرحلة',title:'العنوان',org:'الجهة',time:'المدة أو الفترة',points:'المهام والإنجازات',body:'التفاصيل',group:'التصنيف',type:'النوع أو الحالة',url:'رابط الوثيقة',alt:'رابط النسخة الثانية إن وُجدت'};
const groups={practice:'التدريس',math:'الرياضيات',digital:'التعلّم الرقمي',cyber:'الأمن السيبراني',other:'المجتمع'};
const areas={'':'الفهرس فقط',access:'التمايز والدمج',maths:'الرياضيات والتصميم',feedback:'التقويم والمشاركة',digital:'التدريس الرقمي'};
const key='teaching-notebook-v1', hist=[],redo=[],frame=$('iframe');
let D,original,section='profile',index=0,arabic=false,debounce,flash,ready=false,docID,storedBase;
const enc=d=>JSON.stringify(d);
function note(t){$('#message').textContent=t;clearTimeout(flash);flash=setTimeout(()=>$('#message').textContent='',3800)}
function preview(){if(ready&&D)frame.contentWindow.postMessage({teaching:D,ar:arabic,section,index},location.origin)}
window.addEventListener('message',ev=>{if(ev.source===frame.contentWindow&&ev.origin===location.origin&&ev.data?.ready){ready=true;preview()}});
frame.onload=()=>{ready=true;preview()};
function changes(){
 const same=enc(D)===enc(original);let status=same?'مطابق للموقع':'مسودة محلية';
 try{if(same)localStorage.removeItem(key);else localStorage.setItem(key,enc({base:storedBase,draft:D}))}catch{status='الحفظ التلقائي غير متاح، نزّل نسخة'}
 $('#sync').textContent=status;
 $('#undo').disabled=!hist.length;$('#redo').disabled=!redo.length;
 clearTimeout(debounce);debounce=setTimeout(preview,360)
}
function remember(){hist.push({d:enc(D),section,index});redo.length=0;if(hist.length>55)hist.shift()}
function go(a,b){
 if(!a.length)return;b.push({d:enc(D),section,index});
 const q=a.pop();section=q.section;index=q.index;D=JSON.parse(q.d);render();changes()
}
const selected=()=>section==='a'?{stage:D.a[index]}:Array.isArray(D[section])?D[section][index]:D;
function field(k,value,i){
 const ar=i===1,both=i!==null,title=labels[k]+(both?(ar?' · عربي':' · English'):'');
 let attrs=' data-field="'+k+'" data-part="'+(both?i:'')+'" lang="'+(ar?'ar':'en')+'" dir="'+(ar?'rtl':'ltr')+'" maxlength="2600"';
 const rows=['intro','summary','story','videoNote','points','body','focus','example'].includes(k)?(k==='points'||k==='summary'?5:3):0;
 return '<label>'+title+(rows?'<textarea rows="'+rows+'"'+attrs+'>'+e(value)+'</textarea>':'<input'+attrs+' type="'+(k==='email'?'email':k==='phone'?'tel':'text')+'" value="'+e(value)+'">')+'</label>'
}
function render(){
 const [header,help,fields]=cfg[section],arr=D[section],many=Array.isArray(arr);
 $('nav').innerHTML=Object.entries(cfg).map(([k,c])=>'<button data-nav="'+k+'" aria-pressed="'+(k===section)+'">'+c[0]+'</button>').join('');
 $$('[data-nav]').forEach(b=>b.onclick=()=>{section=b.dataset.nav;index=0;render();$('#workspace').scrollTop=0;preview()});
 $('#title').textContent=header;$('#note').textContent=help;
 let form='';
 if(many){
  index=Math.max(0,Math.min(index,arr.length-1));
  if(arr.length)form+='<label>اختر العنصر <select id="item">'+arr.map((r,n)=>'<option value="'+n+'" '+(index===n?'selected':'')+'>'+(n+1)+' · '+e((r.title||r)[1]||(r.title||r)[0]||'جديد')+'</option>').join('')+'</select></label>';
  if(section!=='a')form+='<div class="tools"><button id="add" class="primary">+ إضافة</button>'+(arr.length?'<button id="up" '+(!index?'disabled':'')+'>للأعلى ↑</button><button id="down" '+(index===arr.length-1?'disabled':'')+'>للأسفل ↓</button><button id="remove">حذف</button>':'')+'</div>'
 }
 const r=selected();
 if(r)for(const k of fields){
 const v=r[k];
 if(k==='group')form+='<label>التصنيف<select id="group">'+Object.entries(groups).map(([id,label])=>'<option value="'+id+'" '+(id===v?'selected':'')+'>'+label+'</option>').join('')+'</select></label>';
 else if(k==='family')form+='<label>العرض في أساليب التدريس<select id="family">'+Object.entries(areas).map(([id,label])=>'<option value="'+id+'" '+(id===v?'selected':'')+'>'+label+'</option>').join('')+'</select></label>';
 else if(['focus','example'].includes(k)&&!r.family)continue;
 else if(k.startsWith('cv')&&(!r.family||r.org?.[0]!=='Queen Rania Teacher Academy'))continue;
 else form+='<div class="field">'+(Array.isArray(v)?v.map((x,j)=>field(k,x,j)).join(''):field(k,v,null))+'</div>'
 }
 $('#form').innerHTML=form;
 if($('#item'))$('#item').onchange=e=>{index=+e.target.value;render();preview()};
 if($('#add'))$('#add').onclick=()=>{
  remember();const row={};for(const k of fields)row[k]=k==='group'?'practice':['url','alt','family','short','cvLabel','cvGroup','cvNote'].includes(k)?'':['',''];
  if(section==='records')row.id='r'+Date.now();index=arr.push(row)-1;render();changes();$('#form input')?.focus()
 };
 if($('#remove')){
 $('#remove').onclick=()=>{if(confirm('حذف هذا العنصر من المسودة؟')){remember();arr.splice(index,1);render();changes()}};
 function move(n){remember();arr.splice(index+n,0,arr.splice(index,1)[0]);index+=n;render();changes()}
 $('#up').onclick=()=>move(-1);$('#down').onclick=()=>move(1)
 }
 if($('#family'))$('#family').onchange=ev=>{remember();r.family=ev.target.value;render();changes()};
 if($('#group'))$('#group').onchange=ev=>{remember();r.group=ev.target.value;changes()};
 $$('[data-field]').forEach(f=>{let saved=false;f.onblur=()=>{saved=false;if(f.dataset.field==='video'){r.video=f.value=videoFromStart(f.value);changes()}};f.oninput=()=>{
  if(!saved){remember();saved=true}else redo.length=0
  const k=f.dataset.field,part=f.dataset.part;if(part==='')r[k]=f.value;else r[k][part]=f.value;
  if(['url','alt'].includes(k))delete r.source;
  if(k==='title'||k==='stage')$('#item').options[index].textContent=(index+1)+' · '+(r[k][1]||r[k][0]);
  changes()
 }})
}
function validUrl(u){try{let a=new URL(u);return a.protocol==='https:'&&!a.username&&!a.password}catch{return false}}
function validate(d){
 const text=a=>typeof a==='string'&&a.length<6000,pair=a=>Array.isArray(a)&&a.length===2&&a.every(text)&&a.every(x=>x.trim());
 for(const [s,[name,,fields]] of Object.entries(cfg)){
  if(['work','degrees','a','skills','records','paths'].includes(s)&&!Array.isArray(d[s]))return name;
  if(s==='a'&&(d.a.length!==2||!d.a.every(pair)))return name;
  const list=Array.isArray(d[s])?d[s]:[d];
  if(s!=='a')for(const [j,row] of list.entries())for(const k of fields){
   let v=row[k],ok=true;
   if(k==='group')ok=Object.hasOwn(groups,v);
   else if(['short','cvLabel','cvNote','cvGroup'].includes(k))ok=text(v);
   else if(k==='family')ok=text(v)&&Object.hasOwn(areas,v);
   else if(k==='focus'||k==='example')ok=row.family?pair(v):Array.isArray(v)&&v.length===2&&v.every(text);
   else if(s==='paths'&&k==='url')ok=text(v)&&validUrl(v);
   else if(['url','alt','video','linkedin','portrait'].includes(k))ok=text(v)&&((['alt','url'].includes(k)&&!v)||k==='portrait'&&v==='assets/ameen.png'||validUrl(v));
   else if(k==='phone')ok=text(v)&&/^\+?\d{6,15}$/.test(v.replace(/[ ().-]/g,''));
   else if(k==='email')ok=text(v)&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
   else if(k==='segment')ok=text(v)&&v.trim();
   else ok=pair(v);
   if(k==='video'&&ok){const u=new URL(v);ok=/^(www\.|m\.)?youtube\.com$/.test(u.hostname)?/^[\w-]{11}$/.test(u.searchParams.get('v')):u.hostname==='youtu.be'&&/^\/[\w-]{11}$/.test(u.pathname)}
   if(!ok)return [name,list.length>1?String(j+1):'',labels[k]].join(' ');
  }
 }
 if(!d.records.every(r=>/^[a-zA-Z0-9_-]+$/.test(r.id))||new Set(d.records.map(r=>r.id)).size!==d.records.length)return 'معرّفات السجل';
 return ''
}
function readyToExport(){
 D.video=videoFromStart(D.video);const reason=validate(D);if(reason){note('راجع الحقول في '+reason);return false}return true
}
function save(content,name,mime){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([content],{type:mime}));a.download=name;a.href=url;
 (document.querySelector('dialog[open]')||document.body).append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
function exportData(){const out=JSON.parse(enc(D));for(const r of out.records)if(r.source){r.url='';r.alt=''}save(JSON.stringify(out,null,2)+'\n','profile.json','application/json')}
$('#undo').onclick=()=>go(hist,redo);$('#redo').onclick=()=>go(redo,hist);
$('#pack').onclick=exportData;
$('#export').onclick=()=>save(JSON.stringify(D,null,2),'teaching-backup.json','application/json');
$('#reset').onclick=()=>{if(confirm('استبدال المسودة بأحدث نسخة حمّلتها من الموقع؟')){remember();D=JSON.parse(enc(original));storedBase=enc(original);render();changes()}};
$('#import').onclick=()=>$('#input').click();$('#input').onchange=async ev=>{
 let f=ev.target.files[0];if(!f)return;ev.target.value='';
 try{
  if(f.size>2500000)throw Error();
  const d=teachingData(JSON.parse(await f.text()),original);if(validate(d))throw Error();
  if(!confirm('استعادة النسخة في المحرّر؟ سيبقى الموقع العام كما هو.'))return;
  for(const r of d.records){if(r.source&&!r.url){const match=original.records.find(a=>a.id===r.id);if(match){r.url=match.url;r.alt=match.alt}}}
  remember();D=d;render();changes()
 }catch{note('اختر نسخة JSON سليمة صادرة من محرّر التعليم')}
};
$('#flip').onclick=()=>{arabic=!arabic;$('#flip').textContent=arabic?'عرض بالإنجليزية':'عرض بالعربية';preview()};
function full(){const active=$('.preview').classList.toggle('expanded');$('#full').textContent=active?'تصغير':'تكبير'}
$('#full').onclick=full;document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.expanded'))full()});
$$('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('#publish').onclick=async()=>{
 if(!readyToExport())return;
 try{
  if(EduCV.run(D,'pages').length>1){note('تجاوزت السيرة صفحة واحدة. اختصر النصوص قبل النشر.');return}EduCV.run(D,'pdf')
 }catch{note('صدّر السيرة أولًا وراجع الرموز غير المدعومة في الحقول الإنجليزية.');return}
 try{
 const latest=await readTeaching('../');
 if(enc(latest)!==storedBase&&enc(latest)!==enc(D)&&!confirm('تغيّر الموقع بعد فتح مسودتك. يُفضّل تنزيل نسخة احتياطية ومراجعة آخر تحديث قبل الرفع. هل تريد فتح التعليمات؟'))return;
 }catch{note('تعذر فحص النسخة المنشورة حاليًا. احتفظ بنسخة احتياطية.');return}
 $('#instructions').showModal()
};
$('#exportCV').onclick=()=>{
 if(!readyToExport())return;
 $('#pdf').disabled=$('#word').disabled=false;
 if(EduCV.run(D,'pages').length>1){note('تجاوزت السيرة صفحة واحدة. اختصر النصوص قبل التصدير.');return}
 try{EduCV.run(D,'pdf');$('#cvNote').textContent='ستصدّر المسودة الحالية. عدد صفحات PDF هو '+EduCV.run(D,'pages').length}
 catch{$('#pdf').disabled=true;$('#cvNote').textContent='بعض الأحرف لا يدعمها خط PDF. استخدم Word أو راجع النصوص الإنجليزية.'}
 $('#files').showModal()
};
for(const [k,ext,type] of [['pdf','pdf','application/pdf'],['word','docx','application/vnd.openxmlformats-officedocument.wordprocessingml.document']]){
 $('#'+k).onclick=()=>save(EduCV.run(D,ext),'Ameen_Ababneh_Education.'+ext,type)
}
async function init(){
 original=await readTeaching('../');storedBase=enc(original);D=JSON.parse(storedBase);
 try{const saved=JSON.parse(localStorage.getItem(key));if(saved?.draft){D=teachingData(saved.draft,original);storedBase=saved.base;
 if(enc(original)!==storedBase&&enc(D)!==enc(original))note('توجد نسخة منشورة أحدث. نزّل مسودتك قبل العودة للمنشور.')}}catch{}
 render();changes();preview()
}
init().catch(()=>{$('#sync').textContent='تعذر التحميل، أعد فتح الصفحة';$$('button').forEach(b=>b.disabled=true)})

