async function readTeaching(path=''){
 const get=async file=>{const res=await fetch(path+file,{cache:'no-store'});if(!res.ok)throw Error(file);return res.json()};
 const [profile,courses]=await Promise.all([get('profile.json'),get('courses.json').catch(()=>[])]);
 for(const row of profile.records){
  if(row.source){
   const ref=courses.find(it=>it.id===row.id);
   if(ref){row.url=ref.url;row.alt=ref.alt}
  }
 }
 return profile
}
