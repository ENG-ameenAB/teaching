// Project a sampled parametric surface. Sorting by depth hides the far side.
function sculpture(root, ar){
 const c=root.querySelector('canvas'), g=c.getContext('2d'), ctl=root.querySelector('.plate');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const names=ar?['سطح سرجي','شريط موبيوس','موجة دائرية']:['Saddle surface','Möbius strip','Circular wave'];
 const labels=['z = x² − y²','u = 0 … 2π','r² = x² + y²'];
 let fig=0,yaw=.44,tilt=.41,clock=0,play=!motion.matches,active=false,frame=0,last=0,drag=null,drift=0;
 const {cos,sin,PI,abs}=Math;
 function draw(){
  const W=620,H=510,s=Math.max(1,Math.min(devicePixelRatio||1,2)),w=Math.round(c.clientWidth*s);
  if(!w)return;
  if(c.width!==w){c.width=w;c.height=Math.round(w*H/W)}
  g.setTransform(w/W,0,0,c.height/H,0,0);g.clearRect(0,0,W,H);
  let a=yaw+.135*sin(clock*.48),b=tilt+.043*sin(clock*.63),C=cos(a),S=sin(a),cb=cos(b),sb=sin(b);
  const ring=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill()};
  // The rear and front halves of the ellipse sandwich the surface.
  const orbit=(front)=>{
   g.save();g.translate(310,249);g.rotate(-.52);
   g.strokeStyle='#2149bd99';g.lineWidth=1.25;g.setLineDash([5,6]);g.beginPath();
   g.ellipse(0,0,292,112,0,front?0:PI,front?PI:PI*2);g.stroke();
   let t=(.24*clock+.55)%(2*PI);
   if((t<PI)===front){let x=292*cos(t),y=112*sin(t);ring(x,y,10,'#fcf9ed');ring(x,y,7.2,'#ff7444')}
   g.restore();
  };
  orbit(false);
  // A warm sun, its lower edge passing behind the blue surface.
  ring(452,118+6*sin(clock*.65),63,'#ffc24c');
  g.save();g.beginPath();g.arc(452,118+6*sin(clock*.65),63,0,PI*2);g.clip();
  g.strokeStyle='#ee822780';g.lineWidth=.7;
  for(let j=0;j<36;j++){g.beginPath();g.moveTo(368,103+j*3.3);g.lineTo(527,64+j*3.3);g.stroke()}g.restore();
  const grid=[],faces=[],n=fig===1?80:fig===2?60:32,m=fig===1?16:fig===2?27:32;
  function point(i,j){
   let u=i/n,v=j/m,x,y,z;
   if(fig===0){x=(2*u-1)*171;y=(2*v-1)*171;z=(x*x-y*y)/206}
   if(fig===1){let t=u*PI*2,w=(2*v-1)*79;x=(154+w*cos(t/2))*cos(t);y=(154+w*cos(t/2))*sin(t);z=w*sin(t/2)+sin(t*2)*57}
   if(fig===2){let t=u*PI*2,r=244*v;x=r*cos(t);y=r*sin(t);z=84*cos(r/36+clock*.6)*(1-.41*v)}
   const f=x*S+y*C;
   return [310+x*C-y*S,259+f*sb-z*cb+4*sin(clock),f*cb+z*sb,z];
  }
  for(let i=0;i<=n;i++){
   grid[i]=[];
   for(let j=0;j<=m;j++){
    grid[i][j]=point(i,j);if(i===0||j===0)continue;
    let p=grid[i-1][j-1],q=grid[i][j-1],r=grid[i][j],s=grid[i-1][j];
    const cross=(q[0]-p[0])*(s[1]-p[1])-(s[0]-p[0])*(q[1]-p[1]);
    let intensity= Math.min(1,abs(cross)/(fig===0?111:fig===1?144:137));
    const tint=Math.round(cross<0?172+intensity*32:212+intensity*31);
    faces.push({p,q,r,s,depth:p[2]+q[2]+r[2]+s[2],col:'rgb('+(tint-13)+','+tint+',255)',edge:(j===m||j===1||fig===0&&(i===1||i===n))})
   }
  }
  g.lineJoin='round';g.strokeStyle='#193ebe';
  faces.sort((a,b)=>a.depth-b.depth);
  for(const {p,q,r,s,col,edge} of faces){
   g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.lineTo(r[0],r[1]);g.lineTo(s[0],s[1]);g.closePath();
   g.fillStyle=col;g.fill();g.lineWidth=edge?1.75:1.16;g.stroke()
  }
  orbit(true);
  for(const [x,y,r] of [[134,72,16],[111,103,6],[536,376,13],[558,347,6]]){
   g.save();g.translate(x,y);g.rotate(.22+sin(clock*.6)*.1);g.fillStyle='#132a55';g.beginPath();g.moveTo(0,-r);
   for(let j=0;j<4;j++){g.quadraticCurveTo(1,-1,r,0);g.rotate(PI/2)}g.fill();g.restore()
  }
 }
 function playFrame(time){
  frame=0;if(!active||!c.isConnected||document.hidden)return;
  if(time-last>38){clock+=Math.min((time-last)/1000,.1);last=time;if(!drag){yaw+=drift;drift*=.91}draw()}
  if(play&&!drag)frame=requestAnimationFrame(playFrame)
 }
 const run=()=>{if(!frame&&active&&play)frame=requestAnimationFrame(playFrame)};
 function update(){
  ctl.querySelector('b').textContent=names[fig];ctl.querySelector('small').textContent='0'+(fig+1)+' / 03';
  root.querySelector('.formula').textContent=labels[fig]; c.setAttribute('aria-label',names[fig]+(ar?'، استخدم الأسهم للتدوير':'. Use the arrow keys to rotate.'));
  const btn=root.querySelector('#pause');btn.innerHTML=icon(play?'pause':'play');btn.setAttribute('aria-label',play?tr('Pause motion','إيقاف الحركة'):tr('Play motion','تشغيل الحركة'));draw();run()
 }
 function change(d){fig=(fig+d+3)%3;yaw=.44;tilt=fig===1?.64:.41;drift=0;update();if(!motion.matches)c.animate([{opacity:.4,transform:'scale(.955)'},{opacity:1,transform:'scale(1)'}],{duration:370})}
 root.querySelector('#pause').onclick=()=>{play=!play;update()};
 root.querySelector('#next').onclick=()=>change(1);root.querySelector('#prev').onclick=()=>change(-1);
 c.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;c.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY];drift=0};
 const clamp=v=>Math.max(.18,Math.min(.98,v));
 c.onpointermove=e=>{if(!drag||!e.isPrimary)return;const m=4/c.clientWidth,dx=(e.clientX-drag[0])*m;yaw+=dx;drift=Math.max(-.07,Math.min(.07,dx*.57));tilt=clamp(tilt+(e.clientY-drag[1])*m);drag=[e.clientX,e.clientY];draw()};
 c.onlostpointercapture=c.onpointercancel=()=>{drag=null;run()};
 c.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();yaw+=e.key==='ArrowLeft'?-.15:e.key==='ArrowRight'?.15:0;tilt=clamp(tilt+(e.key==='ArrowUp'?-.1:e.key==='ArrowDown'?.1:0));draw()};
 const resize=new ResizeObserver(draw);resize.observe(c);
 const watch=new IntersectionObserver(([e])=>{active=e.isIntersecting;run()});watch.observe(c);
 const vis=()=>{if(!document.hidden)run()};document.addEventListener('visibilitychange',vis);update();
 return ()=>{watch.disconnect();resize.disconnect();cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',vis)}
}

