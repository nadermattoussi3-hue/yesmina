/* ===== Pastel background: drifting petals, hearts, blossoms and soft dots ===== */
(()=>{
const sky=document.createElement("div"),cv=document.createElement("canvas"),g=cv.getContext("2d");
sky.id="sky";cv.id="drift";sky.setAttribute("aria-hidden","true");cv.setAttribute("aria-hidden","true");
document.body.prepend(sky,cv);
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const colors=["#ffb3c6","#ffc8dd","#cdb4f6","#b5d8ff","#bdeccf","#ffd6a5","#fff1a8"];
const rnd=(a,b)=>a+Math.random()*(b-a);
let W,H,items,last=0;
const make=i=>{const near=Math.random();return{type:i%4,c:colors[i%colors.length],x:rnd(0,W),y:rnd(-20,H),s:5+near*9,v:16+near*34,a:rnd(0,6),spin:rnd(-.8,.8),ph:rnd(0,6),o:.55+near*.4}};
function size(){const d=Math.min(2,devicePixelRatio||1),old=W;W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);
  if(old!==W)items=Array.from({length:Math.min(80,Math.round(W*H/8000))},(_,i)=>make(i));}
function shape(p){const s=p.s;g.beginPath();
  if(p.type===0){g.moveTo(0,s);g.bezierCurveTo(-s*1.2,0,-s*.7,-s,0,-s*.55);g.bezierCurveTo(s*.7,-s,s*1.2,0,0,s);g.fill();}
  else if(p.type===1){g.moveTo(0,s*.8);g.bezierCurveTo(-s*1.5,-s*.2,-s*.5,-s*1.2,0,-s*.35);g.bezierCurveTo(s*.5,-s*1.2,s*1.5,-s*.2,0,s*.8);g.fill();}
  else if(p.type===2){for(let k=0;k<5;k++){const a=k*1.2566;g.moveTo(0,0);g.ellipse(Math.cos(a)*s*.55,Math.sin(a)*s*.55,s*.55,s*.38,a,0,7);}g.fill();
    g.beginPath();g.fillStyle="#fff6c9";g.arc(0,0,s*.25,0,7);g.fill();}
  else{g.arc(0,0,s*.45,0,7);g.fill();}}
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;g.clearRect(0,0,W,H);
  for(const p of items){p.y+=p.v*dt;p.a+=p.spin*dt;p.ph+=dt;
    if(p.y>H+20){p.y=-20;p.x=rnd(0,W);}
    g.save();g.globalAlpha=p.o;g.fillStyle=p.c;g.translate(p.x+Math.sin(p.ph*.9)*22,p.y);g.rotate(p.a);
    if(p.type===0)g.scale(.35+Math.abs(Math.cos(p.ph*1.4))*.65,1);
    shape(p);g.restore();}
  if(!still)requestAnimationFrame(frame);}
size();addEventListener("resize",()=>{size();if(still)frame(last)});requestAnimationFrame(frame);
})();
