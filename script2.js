/* ===== Each butterfly flies to the rose of its own color and becomes it ===== */
(()=>{
const L=a=>a.map(u=>{const i=new Image();i.src=u;return i});
const sets={rose:L(['assets/images/image_5.webp', 'assets/images/image_6.webp', 'assets/images/image_7.webp']),blush:L(['assets/images/image_8.webp', 'assets/images/image_9.webp', 'assets/images/image_10.webp']),cream:L(['assets/images/image_11.webp', 'assets/images/image_12.webp', 'assets/images/image_13.webp']),lilac:L(['assets/images/image_14.webp', 'assets/images/image_15.webp', 'assets/images/image_16.webp'])};
// same order and colors as the roses in bouquet()
const colors=["blush","cream","lilac","cream","blush","rose","blush","rose","cream"];
$("yes").addEventListener("click",()=>{
  if(calm)return;
  const roses=[...$("bq").querySelectorAll(".bloom")].map(b=>b.parentNode);
  const cv=el("canvas"), g=cv.getContext("2d"), W=innerWidth, H=innerHeight, d=Math.min(2,devicePixelRatio||1);
  cv.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;z-index:5;pointer-events:none";
  cv.width=W*d; cv.height=H*d; document.body.appendChild(cv);
  const rnd=(a,b)=>a+Math.random()*(b-a), ease=t=>t*t*(3-2*t);
  const flies=roses.map((r,i)=>{const side=i%2?1:-1;
    return {r, set:sets[colors[i]], c:colors[i], T:3+i*.45, sx:W/2+side*(W/2+100), sy:rnd(0,H),
      cx:W/2-side*rnd(0,W*.4), cy:rnd(-H*.1,H*.6), ph:rnd(0,6), x:null, y:0, a:0, dust:[]}});
  const t0=performance.now();
  const frame=now=>{
    const t=(now-t0)/1000;
    g.setTransform(d,0,0,d,0,0); g.clearRect(0,0,W,H);
    for(const f of flies){
      const m=f.r.getScreenCTM(); if(!m)continue;
      const tx=m.e, ty=m.f, size=m.a*112;
      const u=Math.max(0,Math.min(1,(t-f.T+3)/2.55)), k=ease(u), v=1-k;
      const morph=ease(Math.max(0,Math.min(1,(t-f.T)/1)));
      const dt=Math.min(.05,t-(f.last||0)); f.last=t; f.ph+=dt*(u<.85?13:u<1?8:4.5);
      const x=v*v*f.sx+2*v*k*f.cx+k*k*tx+Math.sin(t*2.3+f.ph)*34*v;
      const y=v*v*f.sy+2*v*k*f.cy+k*k*ty+(Math.sin(t*3.7+f.ph)*22+Math.sin(t*8+f.ph)*5)*v;
      f.a+=((f.x===null?0:Math.max(-.5,Math.min(.5,(x-f.x)*.07)))*v-f.a)*.1; f.x=x; f.y=y;
      // wing beat: fast while flying, slow when landing, closing as it turns into the rose
      const beat=Math.sin(f.ph), angle=(u<1?.2+beat*1.05:.35+beat*.6)*(1-morph)+.1*morph;
      const open=Math.max(.08,Math.cos(angle)), lift=Math.sin(angle)*.32;
      if(morph<1&&u>0){
        const s=size*(.8+.35*Math.sin(u*Math.PI))*(1-.45*morph), hh=s/1.5;
        g.save(); g.globalAlpha=1-morph; g.translate(x,y); g.rotate(f.a);
        g.shadowColor="rgba(20,0,15,.35)"; g.shadowBlur=10; g.shadowOffsetY=14*v+4;
        for(const j of [0,1]){ g.save(); g.transform(open,j?-lift:lift,0,1,0,0);
          if(f.set[j].complete) g.drawImage(f.set[j],-s/2,-hh/2,s,hh); g.restore(); }
        if(f.set[2].complete) g.drawImage(f.set[2],-s/2,-hh/2,s,hh);
        g.restore();
      }
      // petals of the same color burst out as the rose opens
      if(t>=f.T&&!f.dust.length) for(let i=0;i<14;i++) f.dust.push({a:i*.45+rnd(0,.3),v:rnd(.5,1.1),s:rnd(3,7)});
      const q=(t-f.T)/1.3;
      if(q>0&&q<1){ g.save(); g.globalAlpha=1-q; g.fillStyle={rose:"#d55f88",blush:"#ffc3cf",cream:"#ffe8d2",lilac:"#c9b4ee"}[f.c];
        for(const p of f.dust){ g.beginPath(); g.ellipse(tx+Math.cos(p.a)*p.v*size*q, ty+Math.sin(p.a)*p.v*size*q+q*q*40, p.s, p.s*.6, p.a+q*5, 0, 7); g.fill(); }
        g.restore(); }
    }
    if(t<8.2) requestAnimationFrame(frame); else cv.remove();
  };
  requestAnimationFrame(frame);
});
})();
