(function(){
var FR=document.documentElement.lang==='fr';
var R=[[FR?"Tiers critique":"Critical third party",[4,5],[2,3]],[FR?"Accès privilégiés":"Privileged access",[4,4],[2,2]],[FR?"Modèle IA":"AI model",[3,5],[1,4]],
 [FR?"Continuité d'activité":"Business continuity",[5,3],[3,2]],[FR?"Cloud public":"Public cloud",[5,4],[3,3]],[FR?"Clés de chiffrement":"Encryption keys",[3,4],[1,2]]];
var col=function(s){return s>=20?'#C4492F':s>=15?'#E27B4A':s>=10?'#E3A83B':s>=5?'#EBD08A':'#A9CDB9'};
var mx=document.getElementById('mx2'),b1=document.getElementById('b1'),b2=document.getElementById('b2');if(!mx)return;
for(var i=5;i>=1;i--)for(var p=1;p<=5;p++){var c=document.createElement('div');c.className='cell';c.style.background=col(p*i);mx.appendChild(c)}
var pts=R.map(function(r,k){var d=document.createElement('div');d.className='pt';d.textContent=k+1;mx.appendChild(d);return d});
document.getElementById('lg').innerHTML=R.map(function(r,k){return '<li><i>'+(k+1)+'</i>'+r[0]+'</li>'}).join('');
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
var S=pts.map(function(){return{x:0,y:0,vx:0,vy:0,tx:0,ty:0,drag:false}});
var cx=function(p){return(p-.5)*20},cy=function(i){return(5-i+.5)*20};
var k=Math.pow(2*Math.PI/.5,2),cc=2*Math.sqrt(k);var last=0,run=false;
function paint(){pts.forEach(function(d,n){d.style.left=S[n].x+'%';d.style.top=S[n].y+'%'})}
function tick(t){var dt=Math.min((t-last)/1000,.032);last=t;var moving=false;
 S.forEach(function(o){if(o.drag)return;['x','y'].forEach(function(a){var T=o['t'+a],v='v'+a;var acc=-k*(o[a]-T)-cc*o[v];o[v]+=acc*dt;o[a]+=o[v]*dt;
  if(Math.abs(o[a]-T)>.05||Math.abs(o[v])>.05)moving=true;else{o[a]=T;o[v]=0}})});
 paint();if(moving)requestAnimationFrame(tick);else run=false}
function go(){if(RM){S.forEach(function(o){o.x=o.tx;o.y=o.ty;o.vx=o.vy=0});paint();return}
 if(!run){run=true;last=performance.now();requestAnimationFrame(tick)}}
function show(res){R.forEach(function(r,n){var q=r[res?2:1];S[n].tx=cx(q[0]);S[n].ty=cy(q[1])});
 b1.setAttribute('aria-pressed',!res);b2.setAttribute('aria-pressed',res);go()}
S.forEach(function(o,n){var q=R[n][1];o.x=o.tx=cx(q[0]);o.y=o.ty=cy(q[1])});paint();
var rb=function(o){return(o*100*.55)/(100+.55*o)};
var lim=function(v){return v<0?-rb(-v):v>100?100+rb(v-100):v};
pts.forEach(function(d,n){var o=S[n],hist=[],gx=0,gy=0;
 d.tabIndex=0;d.setAttribute('role','button');d.setAttribute('aria-label',R[n][0]+(FR?', déplacer':', move'));
 d.addEventListener('pointerdown',function(e){d.setPointerCapture(e.pointerId);var r=mx.getBoundingClientRect();o.drag=true;d.classList.add('drag');
  gx=(e.clientX-r.left)/r.width*100-o.x;gy=(e.clientY-r.top)/r.height*100-o.y;hist=[[performance.now(),e.clientX,e.clientY]];o.vx=o.vy=0});
 d.addEventListener('pointermove',function(e){if(!o.drag)return;var r=mx.getBoundingClientRect();
  o.x=lim((e.clientX-r.left)/r.width*100-gx);o.y=lim((e.clientY-r.top)/r.height*100-gy);
  hist.push([performance.now(),e.clientX,e.clientY]);if(hist.length>6)hist.shift();paint()});
 var end=function(){if(!o.drag)return;o.drag=false;d.classList.remove('drag');
  var r=mx.getBoundingClientRect(),h=hist[0],l=hist[hist.length-1],dt=Math.max((l[0]-h[0])/1000,.016);
  var vx=(l[1]-h[1])/dt/r.width*100,vy=(l[2]-h[2])/dt/r.height*100;
  var proj=function(v){return(v/1000)*.998/(1-.998)};
  var px=Math.max(0,Math.min(100,o.x+proj(vx))),py=Math.max(0,Math.min(100,o.y+proj(vy)));
  var p=Math.max(1,Math.min(5,Math.round(px/20+.5))),i=Math.max(1,Math.min(5,Math.round(5.5-py/20)));
  o.tx=cx(p);o.ty=cy(i);o.vx=vx;o.vy=vy;go()};
 d.addEventListener('pointerup',end);d.addEventListener('pointercancel',end);
 d.addEventListener('keydown',function(e){var m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!m)return;e.preventDefault();
  var p=Math.max(1,Math.min(5,Math.round(o.tx/20+.5)+m[0])),i=Math.max(1,Math.min(5,Math.round(5.5-o.ty/20)+m[1]));o.tx=cx(p);o.ty=cy(i);go()})});
b1.onclick=function(){show(false)};b2.onclick=function(){show(true)};
if(!RM)setTimeout(function(){show(true)},1600);
})();
