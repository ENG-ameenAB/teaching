async function readTeaching(path=''){
 const get=async file=>{const res=await fetch(path+file+'?v=6',{cache:'no-store'});if(!res.ok)throw Error(file);return res.json()};
 const [profile,courses]=await Promise.all([get('profile.json'),get('courses.json').catch(()=>[])]);
 for(const row of profile.records){
  if(row.source){
   const ref=courses.find(it=>it.id===row.id);
   if(ref){row.url=ref.url;row.alt=ref.alt}
  }
 }
 return teachingData(profile)
}

function videoFromStart(raw){
 try{
 const u=new URL(raw);
 if(u.protocol!=='https:'||!/^(?:(?:www\.|m\.)?youtube\.com|youtu\.be)$/.test(u.hostname))return raw;
 const id=u.hostname==='youtu.be'?u.pathname.slice(1):u.searchParams.get('v')||u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{11})/)?.[1];
 return /^[\w-]{11}$/.test(id)?'https://youtu.be/'+id+'?t=0':raw
 }catch{return raw}
}
function teachingData(d,live){
 d.video=videoFromStart(d.video);
 if(d.segment==='07:12 – 10:00'&&d.video.includes('mWjt0kp4_e0'))d.segment='15:19';
 if(!d.paths&&live?.paths)d.paths=structuredClone(live.paths);
 for(const row of d.skills){row.short??=live?.skills?.find(item=>item.title[0]===row.title[0]&&item.body[0]===row.body[0])?.short||''}
 for(const row of d.records){
  if(!Object.hasOwn(row,'family')&&live){
   const item=live.records.find(r=>r.id===row.id);
   if(item?.family)for(const key of ['family','focus','example','cvGroup','cvLabel','cvNote'])row[key]=structuredClone(item[key])
  }
  row.cvGroup??='';row.cvLabel??='';row.cvNote??='';
  row.family??='';row.focus??=['',''];row.example??=['',''];
 }
 return d
}
