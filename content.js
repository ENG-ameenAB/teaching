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
function teachingData(d){
 d.video=videoFromStart(d.video);
 return d
}
