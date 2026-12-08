/* Visual Fisika: canvas 2D + Three.js (r128). Digambar hanya saat babnya tampil; tanpa loop animasi. */
(function(){
var live=[];
function css(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}
var SL={lup:['f lup (cm)',3,15,1,5],muai:['ΔT (K)',0,200,10,50],z:['T CO₂ (K)',320,800,10,320],carnot:['ΔT = Th − Tc (K)',5,30,1,5],lensa3d:['indeks bias n',1.3,1.9,.05,1.5],mol3d:['0 air, 1 etanol, 2 benzena',0,2,1,0]};
function kit(g){
 var fg=css('--fg'),ac=css('--accent'),mu=css('--muted');
 var k={ac:ac,mu:mu,fg:fg,
  L:function(pts,col,dash){g.beginPath();g.setLineDash(dash?[4,4]:[]);g.strokeStyle=col||fg;g.lineWidth=1.8;pts.forEach(function(p,i){g[i?'lineTo':'moveTo'](p[0],p[1])});g.stroke();g.setLineDash([])},
  A:function(x,y,X,Y,col){var t=Math.atan2(Y-y,X-x);k.L([[x,y],[X,Y]],col||ac);[.45,-.45].forEach(function(d){k.L([[X,Y],[X-8*Math.cos(t+d),Y-8*Math.sin(t+d)]],col||ac)})},
  T:function(s,x,y){g.fillStyle=fg;g.font='11px sans-serif';g.fillText(s,x,y)},
  C:function(x,y,r){g.beginPath();g.fillStyle=ac;g.arc(x,y,r,0,7);g.fill()},
  axes:function(x,y){k.A(35,170,35,10,fg);k.A(35,170,350,170,fg);k.T(y,14,16);k.T(x,340,188)}};
 return k}
var D={
 lup:function(k,f){var x=180-f*8;k.L([[10,120],[350,120]],k.mu,1);k.L([[180,20],[190,60],[190,150],[180,190],[170,150],[170,60],[180,20]],k.ac);
  k.A(x,120,x,85,k.fg);[(155-120)/(180-x),0].forEach(function(m){var y=m?85:120;k.L([[x,85],[180,y]],k.ac);var s=(120-85)/(180-x);k.A(180,y,310,y+130*s)});
  k.C(x,120,3);k.T('benda di F',x-25,138);k.T('mata rileks',290,25);k.T('f = '+f+' cm, M = 25/f = '+(25/f).toFixed(2)+'×',10,15)},
 kalor:function(k){k.L([[20,70],[95,70],[95,120],[20,120],[20,70]]);k.A(5,95,115,95);k.T('panas → dingin, lewat L',12,140);
  k.L([[135,140],[230,140]]);[150,182,214].forEach(function(x){k.A(x,135,x,60)});k.T('Ts, fluida T∞',145,157);
  k.C(262,95,18);k.C(340,95,11);k.A(284,95,325,95);['Konduksi: kAΔT/L','Konveksi: hAΔT','Radiasi: eσAΔ(T⁴)'].forEach(function(s,i){k.T(s,10+i*125,188)})},
 muai:function(k,d){var e=d*.35;[[40,230],[115,230+e]].forEach(function(r){k.L([[30,r[0]],[30+r[1],r[0]],[30+r[1],r[0]+25],[30,r[0]+25],[30,r[0]]],k.ac)});
  k.L([[260,40],[260,175]],k.mu,1);k.T('L₀ = 1 m, baja α = 12×10⁻⁶ /K',40,30);k.T('ΔL = '+(12e-3*d).toFixed(2)+' mm (diperbesar di gambar)',40,165)},
 fase:function(k){k.axes('T','P');k.L([[40,168],[80,158],[110,140],[130,120]],k.ac);k.L([[130,120],[150,20]],k.ac);k.L([[130,120],[180,108],[230,85],[280,50]],k.ac);
  k.L([[280,170],[280,50],[35,50]],k.mu,1);k.C(130,120,4);k.C(280,50,4);k.T('PADAT',60,80);k.T('CAIR',180,70);k.T('GAS',210,145);k.T('titik tripel',137,134);k.T('titik kritis',285,45);k.T('superkritis',290,25)},
 z:function(k,T){k.axes('P (atm)','Z');var y=function(z){return 170-z*80},pts=[];for(var v=20;v>.055;v*=.98){var P=.082*T/(v-.0427)-3.64/v/v;if(P>600)break;pts.push([35+P/2,y(P*v/(.082*T))])}
  k.L([[35,y(1)],[340,y(1)]],k.mu,1);k.L(pts,k.ac);k.T('ideal Z = 1',280,y(1)-5);k.T('vdW CO₂, T = '+T+' K',120,15);k.T('600',328,184)},
 carnot:function(k,d){k.axes('S','T');var h=135-d*3;[[100,135,270,135],[270,135,270,h],[270,h,100,h],[100,h,100,135]].forEach(function(s){k.A(s[0],s[1],s[2],s[3])});
  var c=298/d;k.T('Qout di Th = '+(298+d)+' K',130,h-6);k.T('Qin di Tc = 298 K',130,150);k.T('COP maks = '+c.toFixed(1),140,(h+135)/2+4);k.T('W min (5000 BTU/jam) = '+(1465/c).toFixed(1)+' W',80,15)}
};
function three(cv,name,val,w,h){
 var R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(devicePixelRatio||1);R.setSize(w,h,false);
 var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,w/h,.1,100),G=new THREE.Group(),col=new THREE.Color(css('--accent')),ry=.5,rx=.25,z=11,drag;
 sc.add(G,new THREE.HemisphereLight(0xffffff,0x334455,1.2));
 var mat=function(op){return new THREE.MeshLambertMaterial({color:col,transparent:op<1,opacity:op})};
 var line=function(pts){G.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.map(function(p){return new THREE.Vector3(p[0],p[1],p[2])})),new THREE.LineBasicMaterial({color:col})))};
 var ball=function(r,x,y,q,op){var m=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),mat(op||1));m.position.set(x,y,q);G.add(m);return m};
 function build(v){G.children.slice().forEach(function(o){o.geometry.dispose();o.material.dispose();G.remove(o)});
  if(name==='lensa3d'){var f=2/(v-1)-0;ball(2,-2,0,0,.3).scale.set(.2,1,1);for(var i=0;i<8;i++){var a=i*Math.PI/4,y=1.4*Math.cos(a),q=1.4*Math.sin(a);line([[-6,y,q],[-2,y,q],[-2+f,0,0],[-2+f*1.4,-.4*y,-.4*q]])}ball(.15,-2+f,0,0);line([[-6,0,0],[6,0,0]])}
  else{var r=[.28,.45,.56][v];G.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(5,5,5)),new THREE.LineBasicMaterial({color:col})));for(var n=0;n<27;n++)ball(r,(n%3-1)*1.6,(Math.floor(n/3)%3-1)*1.6,(Math.floor(n/9)-1)*1.6)}
  draw()}
 function draw(){G.rotation.set(rx,ry,0);cam.position.z=z;R.render(sc,cam)}
 cv.onpointerdown=function(e){drag=e;cv.setPointerCapture(e.pointerId)};cv.onpointerup=cv.onpointercancel=function(){drag=null};
 cv.onpointermove=function(e){if(!drag)return;ry+=(e.clientX-drag.clientX)/100;rx+=(e.clientY-drag.clientY)/100;drag=e;draw()};
 cv.onwheel=function(e){e.preventDefault();z=Math.max(6,Math.min(18,z+e.deltaY/100));draw()};
 build(val);return{set:build,end:function(){R.dispose();R.forceContextLoss()}}}
function info(n,v){return n==='lensa3d'?'R = 2: f = R/(n−1) = '+(2/(v-1)).toFixed(2)+'. Seret untuk memutar, gulir untuk zoom.':n==='mol3d'?['Air: a 5,5; b 0,030','Etanol: a 12; b 0,084','Benzena: a 18; b 0,12'][v]+' (skematis, seret untuk memutar)':''}
function mount(el){var n=el.dataset.v,s=SL[n],is3=/3d$/.test(n),val=s?s[4]:0,h3;
 el.innerHTML='<canvas></canvas>'+(s?'<label>'+s[0]+' <input type="range" min="'+s[1]+'" max="'+s[2]+'" step="'+s[3]+'" value="'+val+'"> <output>'+val+'</output></label>':'')+'<p></p>';
 var cv=el.firstChild,w=el.clientWidth||340,h=w*(is3?.65:200/360),d=devicePixelRatio||1,note=el.lastChild;
 cv.style.height=h+'px';note.textContent=info(n,val);
 function d2(){cv.width=w*d;cv.height=h*d;var g=cv.getContext('2d');g.scale(w*d/360,h*d/200);D[n](kit(g),val)}
 if(!is3)d2();else if(window.THREE){try{h3=three(cv,n,val,w,h);live.push(h3)}catch(e){note.textContent='WebGL tidak tersedia. '+info(n,val)}}else note.textContent='Three.js gagal dimuat (cek internet). '+info(n,val);
 if(s)el.querySelector('input').oninput=function(e){val=+e.target.value;el.querySelector('output').textContent=val;note.textContent=info(n,val);if(h3)h3.set(val);else if(!is3)d2()}}
var t;
function refresh(){live.forEach(function(x){x.end()});live=[];document.querySelectorAll('.viz').forEach(function(el){el.innerHTML='';if(!el.closest('section').hidden)mount(el)})}
function later(){clearTimeout(t);t=setTimeout(refresh,150)}
document.addEventListener('DOMContentLoaded',function(){refresh();addEventListener('hashchange',refresh);var W=innerWidth;addEventListener('resize',function(){if(innerWidth!==W){W=innerWidth;later()}});
 new MutationObserver(later).observe(document.documentElement,{attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme: dark)').addEventListener('change',later)});
})();
