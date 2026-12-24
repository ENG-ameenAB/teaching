'use strict';
// Vector prints for the lesson cards. Paths share a 320 × 154 drawing board.
function plate(id){
 const n='#142e54',w='#fffbed',g='#ffca49',b='#2851c5',r='#ff8153',a='#46ceac',l='#bda4ff';
 const repeat=(size,fn)=>Array.from({length:size},(_,i)=>fn(i)).join('');
 const shape=(tag,attrs,f='none',s=n,width=2)=>'<'+tag+' '+attrs+' fill="'+f+'" stroke="'+s+'" stroke-width="'+width+'"/>';
 const line=(d,f,s,k)=>shape('path','d="'+d+'"',f,s,k);
 const dot=(x,y,z,c,s,k)=>shape('circle','cx="'+x+'" cy="'+y+'" r="'+z+'"',c,s,k);
 const box=(x,y,u,v,c,j=3,s,k)=>shape('rect','x="'+x+'" y="'+y+'" width="'+u+'" height="'+v+'" rx="'+j+'"',c,s,k);
 const tilt=(angle,x,y,s)=>'<g transform="rotate('+angle+' '+x+' '+y+')">'+s+'</g>';
 const spark=(x,y,z=10,c=w)=>'<g transform="translate('+x+' '+y+') scale('+z/10+')">'+line('M0 -12Q1 -1 10 0Q1 1 0 12Q-1 1 -10 0Q-1 -1 0 -12',c,n,1.6)+'</g>';
 const paper=(x,y,u,v,c=w)=>box(x+4,y+4,u,v,n)+box(x,y,u,v,c);
 const rows=(x,y,count,size,c=n)=>repeat(count,j=>line('M'+x+' '+(y+9*j)+'h'+(j===count-1?size*.63:size),'none',c,1.8));
 const grid=(x,y,num,sz)=>repeat(num+1,i=>line('M'+(x+i*sz)+' '+y+'v'+num*sz+'M'+x+' '+(y+i*sz)+'h'+num*sz,'none','#becddf',1));
 const pencil=(x,y,angle)=>tilt(angle,x,y,box(x-7,y-58,14,109,g,2)+box(x-7,y-64,14,15,r,3)+box(x-7,y-51,14,6,w,0)+line('M'+(x-7)+' '+(y+51)+'l7 20 7-20Z',w)+line('M'+x+' '+(y+63)+'v8M'+(x-2)+' '+(y-44)+'v92'));
 const axes=line('M107 82h106m-5-5 5 5-5 5M160 121V25m-5 5 5-5 5 5');
 const phone=box(115,16,86,124,n,12)+box(111,12,86,124,w,12)+line('M142 19h22M148 129h12');
 const bubble=(x,y,c)=>line('M'+x+' '+y+'h44q8 0 8 8v20q0 8-8 8h-20l-14 11 2-11h-12q-8 0-8-8v-20q0-8 8-8Z',c);
 const faces=()=>repeat(3,i=>tilt(i*120,160,76,dot(160,39,22,[r,a,l][i])+dot(160,33,7,w)+line('M147 56q13-28 26 0Q160 67 147 56',w)));
 const ink=()=>{
 switch(String(id)){
 case '8':return tilt(-14,97,80,paper(46,34,87,94,g)+line('M56 43h66v74H56ZM56 64h66M88 43v74M56 82h66m-66 18h66')+repeat(6,i=>dot(72+(i%2)*33,73+Math.floor(i/2)*18,3,n)))+
 tilt(14,226,77,paper(188,28,85,96,a)+line('M211 60l14 14m0-14-14 14m26-19h13l-13 12h13M210 87h42m-42 9h30'))+
 paper(107,18,107,113)+grid(116,29,8,11)+axes+line('M120 35Q160 192 200 35','none',b,4)+dot(136,85,5,r)+dot(184,85,5,r);
 case '7':return dot(160,77,52,g)+dot(160,77,30,n)+dot(160,77,17,w)+faces()+bubble(71,34,w)+rows(75,48,2,33)+line('M216 82h10l15-11v42l-15-12h-10Z',w)+line('M249 82q10 10 0 20m6-27q18 17 0 34','none',n,3);
 case '16':return line('M66 49Q107 30 160 51Q212 30 254 49v82q-56-10-94 8-40-18-94-8Z',b)+line('M72 39Q116 23 160 48Q205 22 248 39v81q-56-10-88 12-42-22-88-12Z',w)+line('M160 48v84M87 54h31v27H87Z',g)+rows(86,92,3,56)+rows(173,57,6,56)+line('M212 32v48l11-9 10 9V35Z',r)+tilt(-13,127,65,dot(127,65,25,'#a0eaddcc')+line('M109 83l-28 26','none',n,9)+line('M117 65h20m-10-10v20','none',n,4));
 case '26':return paper(69,14,182,115,w)+box(78,23,164,92,'#e7f1ff')+grid(116,25,8,11)+axes+line('M104 36Q160 181 216 36','none',b,4)+line('M126 82v-12h68v12','none',n,1.4)+dot(126,70,5,g)+dot(194,70,5,r)+line('M51 129h218l-10 9H61Z',w)+line('M197 70l8 36 8-10 13 16 6-5-13-16 11-3Z',g);
 case '10':return dot(166,68,49,g)+box(55,93,45,44,w)+box(220,93,45,44,w)+line('M47 91H273v11H47Z',a)+line('M68 91q93-147 184 0h-10Q161-34 78 91Z',r)+line('M85 91l17-33 21 33 20-56 17 56 21-55 20 55 17-34 17 34M42 138h235','none',n,3)+repeat(5,i=>box(146,84-i*7,30,7,g,3))+line('M122 118h77m-70-5-7 5 7 5m62-10 8 5-8 5');
 case '13':return tilt(-11,112,78,paper(62,27,99,100,w)+rows(76,40,3,65)+box(76,75,51,30,a))+tilt(9,202,80,paper(153,24,97,108,g)+rows(168,44,3,60)+line('M170 102l15-20 16 11 17-18','none',n,3))+pencil(148,74,26)+line('M66 112q-34-21-2-56m-12 1 12-1-1 13M240 100q39-20 15-53m0 13V47l12 4');
 case '14':return tilt(-12,92,73,paper(48,37,100,79)+rows(60,54,4,61)+dot(122,92,11,r))+paper(113,19,126,112)+box(147,12,55,14,g)+line('M124 109h103M124 43v66')+repeat(4,i=>box(132+i*24,108-[31,54,40,68][i],17,[31,54,40,68][i],[a,b,l,g][i],2))+dot(231,97,24,a)+line('M219 96l9 9 16-18','none',n,4);
 case '12':return faces()+dot(160,76,18,w)+line('M160 65v12l7 4M97 80a63 63 0 0 1 29-57m-13 0h13l-1 13M197 25q26 16 26 52m-8-9 8 9 7-11M194 130q-31 19-64 0m5 9-5-9 12-2');
 case '15':return phone+box(119,31,69,82,l)+line('M128 95q16-73 52-46M127 94h53M127 94V43')+bubble(185,42,g)+line('M189 61l10 9 20-20','none',n,4)+bubble(65,76,a)+repeat(3,i=>dot(76+i*12,94,2,n));
 case '9':return tilt(-6,144,76,paper(81,19,130,111)+rows(100,38,3,75)+rows(99,100,2,61)+line('M97 78h18m8-5 11 11m0-11-11 11m21-11h18m-18 10h18','none',b,3))+dot(198,75,38,'#a2e9deeb')+line('M227 102l30 27','none',n,12)+line('M185 62l26 26m0-26-26 26','none','#b44227',7)+spark(235,33,12,g);
 case '11':return tilt(-6,135,68,paper(65,24,158,92)+box(65,24,158,20,b)+repeat(3,i=>dot(77+i*10,34,3,[r,g,a][i],w,1))+line('M81 60l10 8-10 8m19 0h19','none',n,4)+rows(80,91,2,70))+bubble(166,77,g)+rows(171,91,2,33)+pencil(237,73,23);
 case '17':return tilt(-9,132,76,line('M57 39h61l15 15h92v70H57Z',g)+paper(72,22,141,84,w)+box(84,36,40,22,a)+rows(132,39,3,68)+line('M57 124l16-55h166l-14 55Z',r))+dot(216,78,39,b)+line('M203 70V60a13 13 0 0 1 26 0v10','none',n,8)+line('M203 70V60a13 13 0 0 1 26 0v10','none',w,4)+box(195,68,42,32,g)+dot(216,81,4,n)+line('M216 81v9');
 case 'math':return tilt(-10,160,78,line('M53 130L152 22v108ZM93 112l40-46v46Z',g)+line('M53 130L152 22v108ZM93 112l40-46v46Z','none',n)+repeat(10,i=>line('M'+(62+i*9)+' 130v-'+(i%2?6:10))))+line('M148 110q38 46 106-1M195 30l-42 103 52-86 42 85-32-102Z',w)+dot(205,32,12,b)+dot(205,32,4,w)+line('M168 80h71m-36-6v13','none',n,3);
 case 'computer':return box(72,11,160,100,a,12)+box(84,11,160,100,w,12)+box(95,22,135,67,n,7)+line('M116 41l13 13-13 13m26 0h28','none',a,5)+dot(220,100,4,r)+line('M84 112h161l16 24H66Z',g)+repeat(3,i=>line('M95 '+(118+6*i)+'h137','none',n,1.5))+line('M186 47l8 36 8-9 14 17 6-6-14-16 13-3Z',w);
 default:return tilt(7,160,76,paper(100,17,120,116)+rows(116,39,4,85)+dot(186,99,19,g)+line('M176 99l7 7 13-14','none',n,3));
 }};
 return '<svg aria-hidden="true" class="drawing" viewBox="0 0 320 154" stroke-linejoin="round" stroke-linecap="round"><g class="glints">'+spark(37,44,8,g)+spark(278,98,9)+spark(265,24,6,w)+dot(31,110,4,w)+dot(289,59,4,g)+'</g><g class="cutout">'+ink()+'</g></svg>'
}
