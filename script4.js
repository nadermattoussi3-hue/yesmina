/* ===== Finale: time stops, and only her touch moves it again ===== */
window.finale=(()=>{
// ---- texts you can change ----
const TEXT={
  stop:["Wait…","Did you notice?","Everything just stopped.","That's what my world does when you look at me."],
  ask:"Put your finger here. Don't let go.",
  hold:["Don't let go…","Feel that? That's my heart.","It only writes while you're holding on.","Stay a little longer…"],
  wait:"It's okay. I'll wait for you. I always will.",
  moon:["Wherever you are tonight, look up.","It's the same moon I'm looking at.","So we are never really apart."],
  hint:"One more thing… touch the moon.",
  card:"Written by your touch",
  end:["You wrote that. Not me.","I had all this love and nowhere to put it,","until you touched my life."],
};
// one continuous handwritten line: "Yesmina", then the dot of the i
const NAME="M40 85C45 55 75 50 78 80C80 110 65 150 90 155C115 160 135 100 145 60C140 130 125 225 95 262C70 292 45 272 62 242C82 210 130 195 165 175"
+"C190 165 215 145 210 128C205 112 180 125 178 152C176 182 195 195 220 188C238 182 270 145 288 120C290 140 312 158 305 176C298 194 270 195 262 184C285 196 310 185 325 165"
+"C332 150 340 122 352 122C366 122 356 165 350 190C360 160 378 122 394 122C410 122 398 165 394 190C404 160 422 122 438 122C456 122 438 165 442 180C446 195 468 190 478 172"
+"C488 155 494 135 498 122C492 145 480 188 498 190C512 190 524 175 532 158C538 145 545 122 552 122C558 130 545 170 540 190C550 160 570 122 586 122C602 122 588 160 588 178C588 195 608 192 622 172"
+"C632 140 660 118 682 130C665 112 628 135 627 167C627 200 668 192 682 130C676 155 665 190 686 190C702 190 718 178 735 155";
const DOT=[508,62], MOON=new Image();
MOON.src="assets/images/image_17.webp";
const CLOUDS=new Image();
CLOUDS.src="assets/images/image_18.webp";
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const css=document.createElement("style");
css.textContent=`#fin{position:fixed;inset:0;z-index:40;background:#02030a;color:#fff3ea;opacity:0;transition:opacity 2.2s;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;overflow:hidden}
#fin.on{opacity:1}#fin canvas{position:absolute;inset:0;width:100%;height:100%}
#fin p{position:absolute;left:20px;right:20px;top:25%;font:italic 400 clamp(1.5rem,6.4vw,2.3rem)/1.3 'DM Serif Display',serif;text-shadow:0 0 18px #000;transition:opacity .6s;pointer-events:none}
#fin .touch{position:absolute;left:50%;bottom:7%;translate:-50% 0;width:136px;height:136px;padding:0;border:0;border-radius:50%;background:none;box-shadow:none;touch-action:none;opacity:0;pointer-events:none;transition:opacity 1s,scale .35s cubic-bezier(.2,1.6,.4,1)}
#fin .touch:hover{transform:none}#fin .touch:focus-visible{outline:2px solid #dcc6ff;outline-offset:8px}
#fin .touch.show{opacity:1;pointer-events:auto}
#fin .touch.down{scale:1.12}
#fin .touch>*{position:absolute;inset:0;border-radius:50%;pointer-events:none}
#fin .touch>b{background:conic-gradient(#ffc2d8,#dcc6ff,#bfe3ff,#c4f2da,#ffdcc2,#ffc2d8);filter:blur(20px);opacity:.26;animation:fpspin 6s linear infinite,fpbreathe 2.4s ease-in-out infinite}
#fin .touch.down>b{opacity:.45;animation-duration:2s,1s}
#fin .touch>i{border:1.5px solid #dcc6ff;opacity:0;animation:fpripple 3s ease-out infinite}
#fin .touch>i:nth-child(2){animation-delay:1s;border-color:#ffc2d8}#fin .touch>i:nth-child(3){animation-delay:2s;border-color:#bfe3ff}
#fin .touch.down>i{animation-duration:1.5s}#fin .touch.down>i:nth-child(2){animation-delay:.5s}#fin .touch.down>i:nth-child(3){animation-delay:1s}
#fin .touch>svg{width:100%;height:100%;overflow:visible}
#fin .touch>svg:not(.ring){inset:13px;width:110px;height:110px}
#fin .ring{fill:none;transform:rotate(-90deg)}
#fin .ring circle{stroke:rgba(220,198,255,.25);stroke-width:1.2;stroke-dasharray:.6 3;}
#fin .ring .prog{stroke:#ffc2d8;stroke-width:3;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100;filter:drop-shadow(0 0 4px #ffc2d8)}
#fin .flow path{stroke-dasharray:9 91;opacity:.85;animation:fpflow 3.2s linear infinite}
#fin .down .flow path{animation-duration:1.2s}
#fin .scan{opacity:.8;filter:drop-shadow(0 0 5px #fff);animation:fpscan 2.6s ease-in-out infinite alternate}
@keyframes fpspin{to{rotate:360deg}}@keyframes fpbreathe{50%{scale:1.18}}
@keyframes fpripple{0%{scale:.85;opacity:.7}100%{scale:1.6;opacity:0}}
@keyframes fpflow{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
@keyframes fpscan{from{translate:0 -52px}to{translate:0 52px}}
#fin .moonhit{position:absolute;width:88px;height:88px;translate:-50% -50%;padding:0;border:0;background:none;box-shadow:none;border-radius:50%}
#fin .moonhit:hover{transform:none}#fin .moonhit:focus-visible{outline:2px solid #dcc6ff}
#fin .actions{position:absolute;left:16px;right:16px;bottom:6%;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;animation:appear 1.2s}
#fin .actions button,#fin .sheet button{background:rgba(12,16,38,.75);color:#fff3ea;border-color:#ffc9a8;white-space:nowrap}
#fin .sheet{position:absolute;inset:0;z-index:2;background:rgba(2,3,10,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px;animation:appear .8s;touch-action:auto}
#fin .sheet img{max-width:100%;max-height:68%;min-height:0;border-radius:16px;border:1px solid rgba(220,198,255,.4);touch-action:auto;user-select:auto;-webkit-user-select:auto;-webkit-touch-callout:default}
#sky-again{position:fixed;top:12px;right:12px;z-index:30;width:52px;height:52px;padding:0;border:0;border-radius:50%;background:none;box-shadow:0 0 18px 4px rgba(160,185,255,.75)}
#sky-again img{display:block;width:100%;border-radius:50%}
`;
document.head.appendChild(css);

return function(ctx){
  const root=document.createElement("div"); root.id="fin"; root.setAttribute("role","dialog"); root.setAttribute("aria-modal","true");
  root.innerHTML='<canvas aria-hidden="true"></canvas><p aria-live="polite"></p><button class="touch" aria-label="Press and hold"><i></i><i></i><i></i><b></b><svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47"/><circle class="prog" cx="50" cy="50" r="47" pathLength="100"/></svg><svg viewBox="13 11 94 128" aria-hidden="true"><defs><linearGradient id="fpg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="120" y2="150"><stop offset="0" stop-color="#ffc2d8"/><stop offset=".3" stop-color="#dcc6ff"/><stop offset=".55" stop-color="#bfe3ff"/><stop offset=".78" stop-color="#c4f2da"/><stop offset="1" stop-color="#ffdcc2"/><animateTransform attributeName="gradientTransform" type="rotate" from="0 60 75" to="360 60 75" dur="7s" repeatCount="indefinite"/></linearGradient><clipPath id="fpc"><ellipse cx="60" cy="75" rx="46" ry="62"/></clipPath><clipPath id="fpf"><rect class="level" x="0" y="140" width="120" height="0"/></clipPath></defs><g clip-path="url(#fpc)" fill="none" stroke="url(#fpg)" stroke-linecap="round"><g stroke-width="2.6" opacity=".9"><path d="M36 112C50 106 70 107 82 116"/><path d="M31 121C48 113 72 114 88 126"/><path d="M36 131C50 122 70 123 84 134"/><path d="M60 76C58 80 57 85 57 90"/><path d="M50 84C51 76 53 66 60 66C66 66 68 72 67 80"/><path d="M46.5 98.7C50.2 86.7 49.2 86.5 49.2 74.5C49.2 67.7 53.7 62.8 59.3 62.8C65.4 62.8 69.4 68.1 69.4 76.5C69.4 90.5 72.4 92.7 78.4 102.7" stroke-dasharray="30 4 100 0"/><path d="M41.0 101.4C44.4 89.4 43.4 87.0 43.4 75.0C43.4 64.9 50.2 57.6 58.6 57.6C67.7 57.6 73.8 65.4 73.8 77.0C73.8 91.0 76.8 95.4 82.8 105.4" stroke-dasharray="52 4 34 4 200"/><path d="M35.5 104.1C38.6 92.1 37.6 87.5 37.6 75.5C37.6 62.1 46.7 52.4 57.9 52.4C70.1 52.4 78.2 62.8 78.2 77.5C78.2 91.5 81.2 98.1 87.2 108.1" stroke-dasharray="20 4 90 4 200"/><path d="M30.0 106.8C32.8 94.8 31.8 88.0 31.8 76.0C31.8 59.3 43.2 47.2 57.2 47.2C72.4 47.2 82.6 60.2 82.6 78.0C82.6 92.0 85.6 100.8 91.6 110.8" stroke-dasharray="88 4 46 4 200"/><path d="M24.5 109.5C27.0 97.5 26.0 88.5 26.0 76.5C26.0 56.5 39.7 42.0 56.5 42.0C74.8 42.0 87.0 57.5 87.0 78.5C87.0 92.5 90.0 103.5 96.0 113.5" stroke-dasharray="40 4 120 4 200"/><path d="M19.0 112.2C21.2 100.2 20.2 89.0 20.2 77.0C20.2 53.7 36.2 36.8 55.8 36.8C77.2 36.8 91.4 54.9 91.4 79.0C91.4 93.0 94.4 106.2 100.4 116.2" stroke-dasharray="130 4 40 4 200"/><path d="M13.5 114.9C15.4 102.9 14.4 89.5 14.4 77.5C14.4 50.9 32.7 31.6 55.1 31.6C79.5 31.6 95.8 52.3 95.8 79.5C95.8 93.5 98.8 108.9 104.8 118.9" stroke-dasharray="66 4 150 4 200"/><path d="M8.0 117.6C9.6 105.6 8.6 90.0 8.6 78.0C8.6 48.1 29.2 26.4 54.4 26.4C81.9 26.4 100.2 49.6 100.2 80.0C100.2 94.0 103.2 111.6 109.2 121.6" stroke-dasharray="170 4 60 4 300"/></g><g clip-path="url(#fpf)" stroke-width="3"><path d="M36 112C50 106 70 107 82 116"/><path d="M31 121C48 113 72 114 88 126"/><path d="M36 131C50 122 70 123 84 134"/><path d="M60 76C58 80 57 85 57 90"/><path d="M50 84C51 76 53 66 60 66C66 66 68 72 67 80"/><path d="M46.5 98.7C50.2 86.7 49.2 86.5 49.2 74.5C49.2 67.7 53.7 62.8 59.3 62.8C65.4 62.8 69.4 68.1 69.4 76.5C69.4 90.5 72.4 92.7 78.4 102.7" stroke-dasharray="30 4 100 0"/><path d="M41.0 101.4C44.4 89.4 43.4 87.0 43.4 75.0C43.4 64.9 50.2 57.6 58.6 57.6C67.7 57.6 73.8 65.4 73.8 77.0C73.8 91.0 76.8 95.4 82.8 105.4" stroke-dasharray="52 4 34 4 200"/><path d="M35.5 104.1C38.6 92.1 37.6 87.5 37.6 75.5C37.6 62.1 46.7 52.4 57.9 52.4C70.1 52.4 78.2 62.8 78.2 77.5C78.2 91.5 81.2 98.1 87.2 108.1" stroke-dasharray="20 4 90 4 200"/><path d="M30.0 106.8C32.8 94.8 31.8 88.0 31.8 76.0C31.8 59.3 43.2 47.2 57.2 47.2C72.4 47.2 82.6 60.2 82.6 78.0C82.6 92.0 85.6 100.8 91.6 110.8" stroke-dasharray="88 4 46 4 200"/><path d="M24.5 109.5C27.0 97.5 26.0 88.5 26.0 76.5C26.0 56.5 39.7 42.0 56.5 42.0C74.8 42.0 87.0 57.5 87.0 78.5C87.0 92.5 90.0 103.5 96.0 113.5" stroke-dasharray="40 4 120 4 200"/><path d="M19.0 112.2C21.2 100.2 20.2 89.0 20.2 77.0C20.2 53.7 36.2 36.8 55.8 36.8C77.2 36.8 91.4 54.9 91.4 79.0C91.4 93.0 94.4 106.2 100.4 116.2" stroke-dasharray="130 4 40 4 200"/><path d="M13.5 114.9C15.4 102.9 14.4 89.5 14.4 77.5C14.4 50.9 32.7 31.6 55.1 31.6C79.5 31.6 95.8 52.3 95.8 79.5C95.8 93.5 98.8 108.9 104.8 118.9" stroke-dasharray="66 4 150 4 200"/><path d="M8.0 117.6C9.6 105.6 8.6 90.0 8.6 78.0C8.6 48.1 29.2 26.4 54.4 26.4C81.9 26.4 100.2 49.6 100.2 80.0C100.2 94.0 103.2 111.6 109.2 121.6" stroke-dasharray="170 4 60 4 300"/></g><g class="flow" stroke="#fff" stroke-width="2.4"><path d="M50 84C51 76 53 66 60 66C66 66 68 72 67 80" pathLength="100" style="animation-delay:-0.37s"/><path d="M46.5 98.7C50.2 86.7 49.2 86.5 49.2 74.5C49.2 67.7 53.7 62.8 59.3 62.8C65.4 62.8 69.4 68.1 69.4 76.5C69.4 90.5 72.4 92.7 78.4 102.7" pathLength="100" style="animation-delay:-0.74s"/><path d="M41.0 101.4C44.4 89.4 43.4 87.0 43.4 75.0C43.4 64.9 50.2 57.6 58.6 57.6C67.7 57.6 73.8 65.4 73.8 77.0C73.8 91.0 76.8 95.4 82.8 105.4" pathLength="100" style="animation-delay:-1.11s"/><path d="M35.5 104.1C38.6 92.1 37.6 87.5 37.6 75.5C37.6 62.1 46.7 52.4 57.9 52.4C70.1 52.4 78.2 62.8 78.2 77.5C78.2 91.5 81.2 98.1 87.2 108.1" pathLength="100" style="animation-delay:-1.48s"/><path d="M30.0 106.8C32.8 94.8 31.8 88.0 31.8 76.0C31.8 59.3 43.2 47.2 57.2 47.2C72.4 47.2 82.6 60.2 82.6 78.0C82.6 92.0 85.6 100.8 91.6 110.8" pathLength="100" style="animation-delay:-1.85s"/><path d="M24.5 109.5C27.0 97.5 26.0 88.5 26.0 76.5C26.0 56.5 39.7 42.0 56.5 42.0C74.8 42.0 87.0 57.5 87.0 78.5C87.0 92.5 90.0 103.5 96.0 113.5" pathLength="100" style="animation-delay:-2.22s"/><path d="M19.0 112.2C21.2 100.2 20.2 89.0 20.2 77.0C20.2 53.7 36.2 36.8 55.8 36.8C77.2 36.8 91.4 54.9 91.4 79.0C91.4 93.0 94.4 106.2 100.4 116.2" pathLength="100" style="animation-delay:-2.59s"/><path d="M13.5 114.9C15.4 102.9 14.4 89.5 14.4 77.5C14.4 50.9 32.7 31.6 55.1 31.6C79.5 31.6 95.8 52.3 95.8 79.5C95.8 93.5 98.8 108.9 104.8 118.9" pathLength="100" style="animation-delay:-2.96s"/><path d="M8.0 117.6C9.6 105.6 8.6 90.0 8.6 78.0C8.6 48.1 29.2 26.4 54.4 26.4C81.9 26.4 100.2 49.6 100.2 80.0C100.2 94.0 103.2 111.6 109.2 121.6" pathLength="100" style="animation-delay:-3.33s"/></g><path class="scan" d="M8 75H112" stroke-width="2.5"/></g></svg></button>';
  document.body.appendChild(root); document.body.style.overflow="hidden";
  const cv=root.querySelector("canvas"), g=cv.getContext("2d"), msg=root.querySelector("p"), touch=root.querySelector(".touch"), prog=root.querySelector(".prog"), level=root.querySelector(".level");
  requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.add("on")));

  const svg=document.createElementNS("http://www.w3.org/2000/svg","path"); svg.setAttribute("d",NAME);
  const len=svg.getTotalLength(), N=640;
  const raw=Array.from({length:N},(_,i)=>{const p=svg.getPointAtLength(i/(N-1)*len);return[p.x,p.y]});

  let W,H,pts,dot,finger,motes,unit,place;
  const rnd=(a,b)=>a+Math.random()*(b-a);
  function layout(){
    if(!root.clientWidth)return;
    const d=Math.min(2,devicePixelRatio||1), ow=W, oh=H; W=root.clientWidth; H=root.clientHeight;
    cv.width=W*d; cv.height=H*d; g.setTransform(d,0,0,d,0,0);
    const s=Math.min(W*.92/735,H*.36/270), ox=(W-735*s)/2-10*s, oy=H*.5-165*s;
    const map=p=>[ox+p[0]*s,oy+p[1]*s]; place=map;
    pts=raw.map(map); dot=map(DOT); unit=s;
    if(root.querySelector(".moonhit")) setTimeout(placeHit); finger=[W/2,H*.93-68];
    if(!motes) motes=Array.from({length:150},()=>({x:rnd(0,W),y:rnd(0,H),r:rnd(.6,2.4),v:rnd(30,110),ph:rnd(0,7)}));
    else for(const m of motes){m.x*=W/ow;m.y*=H/oh}
  }
  layout(); addEventListener("resize",layout);
  // stars sitting on the letters, unevenly spaced like a real constellation
  const stars=[], decoys=[];
  { const gap=[17,23,14,21,16,25,19]; for(let i=0,k=0;i<N;i+=gap[k++%gap.length]) stars.push({i}); stars.push({i:N-1});
    let seed=7; const rand=()=>(seed=(seed*16807)%2147483647)/2147483647;
    const look=()=>({r:rand()<.1?2.3:.8+rand()*1.1,ph:rand()*7,when:3+rand()*3});
    for(const st of stars) Object.assign(st,look());
    for(let k=0;k<120;k++) decoys.push(Object.assign({u:-30+rand()*800,v:rand()*330},look())); }

  // sound: a clock that slows down, then her heartbeat
  function thump(f,vol,when=0){
    if(!ctx)return; const o=ctx.createOscillator(), a=ctx.createGain(), t=ctx.currentTime+when;
    o.type="triangle"; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f*.5,t+.18);
    a.gain.setValueAtTime(.001,t); a.gain.linearRampToValueAtTime(vol,t+.012); a.gain.exponentialRampToValueAtTime(.001,t+.25);
    o.connect(a).connect(ctx.destination); o.start(t); o.stop(t+.3);
  }
  function chime(f,vol=.05){
    if(!ctx)return; const o=ctx.createOscillator(), a=ctx.createGain(), t=ctx.currentTime;
    o.frequency.value=f; a.gain.setValueAtTime(.001,t); a.gain.linearRampToValueAtTime(vol,t+.04); a.gain.exponentialRampToValueAtTime(.001,t+2.4);
    o.connect(a).connect(ctx.destination); o.start(t); o.stop(t+2.5);
  }
  let when=0; [0,.45,.99,1.65,2.5,3.6].forEach(t=>thump(900,.06,t+.2));

  const say=t=>{ if(msg.dataset.t===t)return; msg.dataset.t=t; msg.style.opacity=0;
    clearTimeout(when); when=setTimeout(()=>{msg.textContent=t;msg.style.opacity=1},450); };
  let ready=false, down=false, done=false, p=0, released=false, t0=performance.now(), last=t0, nextBeat=0, note=0, end=0;
  TEXT.stop.forEach((t,i)=>setTimeout(()=>say(t),600+i*2300));
  setTimeout(()=>{ready=true; say(TEXT.ask); touch.classList.add("show")},600+TEXT.stop.length*2300+900);

  const press=e=>{ e.preventDefault(); if(!ready||done)return; down=true; touch.classList.add("down"); ctx&&ctx.resume();
    if(e.pointerId!==undefined) try{touch.setPointerCapture(e.pointerId)}catch(_){} };
  const lift=()=>{ if(!down)return; down=false; touch.classList.remove("down"); if(!done){released=true; say(TEXT.wait); navigator.vibrate&&navigator.vibrate(0)} };
  touch.addEventListener("pointerdown",press);
  ["pointerup","pointercancel","lostpointercapture","blur"].forEach(n=>touch.addEventListener(n,lift));
  touch.addEventListener("keydown",e=>{ if(e.key===" "||e.key==="Enter"){ if(!e.repeat)press(e); else e.preventDefault(); } });
  touch.addEventListener("keyup",lift);
  root.addEventListener("contextmenu",e=>e.preventDefault());

  // ---- after the name: the moon keeps a message, and the sky can be kept ----
  let stamp, card, hit, moonBusy=false, glow=0, glowTo=0;
  function button(text,fn,parent){ const b=document.createElement("button"); b.textContent=text; b.onclick=fn; parent.appendChild(b); return b; }
  function finish(){
    say(TEXT.hint);
    hit=document.createElement("button"); hit.className="moonhit"; hit.setAttribute("aria-label","Touch the moon"); root.appendChild(hit); placeHit();
    hit.onclick=()=>{ if(moonBusy)return; moonBusy=true; glowTo=1; navigator.vibrate&&navigator.vibrate(30);
      [784,988,1175].forEach((f,i)=>setTimeout(()=>chime(f,.05),i*260));
      TEXT.moon.forEach((t,i)=>setTimeout(()=>say(t),i*3600));
      setTimeout(()=>{glowTo=0;moonBusy=false},TEXT.moon.length*3600+800); };
    const row=document.createElement("div"); row.className="actions"; root.appendChild(row);
    button("Keep this sky",keep,row); button("Back to us",leave,row);
    makeCard();
  }
  function placeHit(){ if(hit){ hit.style.left=dot[0]+"px"; hit.style.top=(dot[1]-unit*8)+"px"; } }
  // a picture of the sky she wrote, with the night and the minute she wrote it
  function makeCard(){
    const c=document.createElement("canvas"), x=c.getContext("2d"), w=1080, h=1350; c.width=w; c.height=h;
    const k=w*.9/735, P=q=>[w/2+(q[0]-377)*k, 650+(q[1]-165)*k], m=P([DOT[0],DOT[1]-8]), R=74;
    x.fillStyle="#02030a"; x.fillRect(0,0,w,h);
    const sky=x.createRadialGradient(m[0],m[1],R,m[0],m[1],1300);
    sky.addColorStop(0,"rgba(128,156,214,.42)"); sky.addColorStop(.18,"rgba(60,84,148,.26)"); sky.addColorStop(1,"rgba(10,16,40,0)");
    x.fillStyle=sky; x.fillRect(0,0,w,h);
    if(CLOUDS.width){ const cw=w*1.25, ch=cw*CLOUDS.height/CLOUDS.width; x.globalAlpha=.7; x.drawImage(CLOUDS,(w-cw)/2,h-ch,cw,ch); x.globalAlpha=1; }
    const dotAt=(px,py,r,a)=>{ x.globalAlpha=a; x.fillStyle="#f4f7ff"; x.beginPath(); x.arc(px,py,r,0,7); x.fill(); x.globalAlpha=1; };
    for(let i=0;i<190;i++) dotAt((i*397)%w,(i*i*71)%(h*.7),1+i%3*.8,.3+i%5*.1);
    x.save(); x.strokeStyle="#ffd0e2"; x.lineWidth=5; x.lineCap=x.lineJoin="round"; x.shadowColor="#c9a8ff"; x.shadowBlur=26;
    x.beginPath(); raw.forEach((q,i)=>{const a=P(q); i?x.lineTo(a[0],a[1]):x.moveTo(a[0],a[1])}); x.stroke(); x.restore();
    x.save(); x.shadowColor="#ffc2d8"; x.shadowBlur=18; for(const st of stars){const a=P(raw[st.i]); dotAt(a[0],a[1],st.r*2.6,1)} x.restore();
    const halo=x.createRadialGradient(m[0],m[1],R*.9,m[0],m[1],R*2.8);
    halo.addColorStop(0,"rgba(205,220,255,.45)"); halo.addColorStop(1,"rgba(150,175,240,0)");
    x.fillStyle=halo; x.beginPath(); x.arc(m[0],m[1],R*2.8,0,7); x.fill(); x.drawImage(MOON,m[0]-R,m[1]-R,R*2,R*2);
    x.textAlign="center"; x.fillStyle="#fff3ea"; x.shadowColor="#000"; x.shadowBlur=14;
    x.font="italic 56px 'DM Serif Display',serif"; x.fillText(TEXT.card,w/2,975);
    x.font="34px 'DM Serif Display',serif"; x.fillStyle="#dcc6ff";
    x.fillText(stamp.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})+"  ·  "+stamp.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}),w/2,1040);
    const url=c.toDataURL("image/png"); card={url};
    c.toBlob(b=>{ card.file=new File([b],"our-sky.png",{type:"image/png"}) },"image/png");
  }
  function keep(){
    const sheet=document.createElement("div"); sheet.className="sheet"; root.appendChild(sheet);
    const img=new Image(); img.src=card.url; img.alt="Your name written in the stars"; sheet.appendChild(img);
    const row=document.createElement("div"); row.className="row"; sheet.appendChild(row);
    const download=()=>{ const a=document.createElement("a"); a.href=card.url; a.download="our-sky.png"; a.click(); };
    button("Save it",()=>{ const data={files:[card.file]};
      if(card.file&&navigator.canShare&&navigator.canShare(data)) navigator.share(data).catch(e=>{ if(e.name!=="AbortError") download(); });
      else download(); },row);
    button("Close",()=>sheet.remove(),row);
    const tip=document.createElement("small"); tip.textContent="Or press and hold the picture to save it."; sheet.appendChild(tip);
  }
  // the moon stays in the corner of the page, and brings the sky back
  let again;
  function leave(){
    root.classList.remove("on"); document.body.style.overflow="";
    setTimeout(()=>{ root.style.display="none";
      if(!again){ again=document.createElement("button"); again.id="sky-again"; again.setAttribute("aria-label","Back to our sky");
        const i=new Image(); i.src=MOON.src; i.alt=""; again.appendChild(i);
        again.onclick=()=>{ again.hidden=true; root.style.display=""; document.body.style.overflow="hidden"; layout();
          requestAnimationFrame(()=>{ root.classList.add("on"); last=performance.now(); requestAnimationFrame(frame); }); };
        document.body.appendChild(again); }
      again.hidden=false; },2200);
  }

  const ease=t=>t*t*(3-2*t), clamp=t=>Math.max(0,Math.min(1,t));
  function star(x,y,r,a,c){ g.globalAlpha=a; g.fillStyle=c; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }
  function thread(path,color,width,glow){ if(path.length<2)return; g.save(); g.globalAlpha=1; g.strokeStyle=color; g.lineWidth=width; g.lineCap=g.lineJoin="round";
    g.shadowColor=glow; g.shadowBlur=14; g.beginPath(); path.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])); g.stroke(); g.restore(); }

  function frame(now){
    if(!root.isConnected||root.style.display==="none")return;
    glow+=(glowTo-glow)*.03;
    const dt=Math.min(.05,(now-last)/1000), age=(now-t0)/1000; last=now;
    if(down&&!done){
      p=Math.min(1,p+dt/11);
      say(TEXT.hold[Math.min(TEXT.hold.length-1,p*TEXT.hold.length|0)]);
      if(now>nextBeat){ thump(95,.35); thump(80,.25,.19); navigator.vibrate&&navigator.vibrate([35,110,25]); nextBeat=now+1100-p*350; }
      const step=p*14|0; if(step>note){note=step; chime([392,440,523,587,659,784,880][step%7]*(step>6?2:1),.035)}
      if(p===1){ done=true; end=now; down=false; touch.classList.remove("show","down"); navigator.vibrate&&navigator.vibrate([60,80,200]);
        [523,659,784,988,1319].forEach((f,i)=>setTimeout(()=>chime(f,.07),900+i*140));
        TEXT.end.forEach((t,i)=>setTimeout(()=>say(t),2200+i*3200));
        stamp=new Date();
        setTimeout(finish,2200+TEXT.end.length*3200);
      }
    }
    const since=done?(now-end)/1000:0;
    prog.style.strokeDashoffset=100-p*100; prog.style.opacity=p?1:0; level.setAttribute("y",140-p*130); level.setAttribute("height",p*130);
    g.globalAlpha=1; g.clearRect(0,0,W,H);
    // the moon comes down from the top; when the name is done it shrinks onto the i and takes its light along
    const rise=still?1:ease(clamp((age-.4)/4)), go=done?ease(clamp((since-.9)/3.6)):0;
    const bigR=Math.min(W*.17,H*.085), smallR=unit*56, R=bigR+(smallR-bigR)*go;
    const top=-bigR+(H*.13+bigR)*rise;
    const mx=W/2+(dot[0]-W/2)*go, my=top+(dot[1]-unit*8-top)*go-Math.sin(Math.PI*go)*H*.03;
    const L=rise*(1-.3*go)+glow*.5;
    const sky=g.createRadialGradient(mx,my,R,mx,my,Math.hypot(W,H)*.85);
    sky.addColorStop(0,`rgba(128,156,214,${.42*L})`); sky.addColorStop(.14,`rgba(78,104,170,${.27*L})`);
    sky.addColorStop(.42,`rgba(34,50,104,${.17*L})`); sky.addColorStop(1,"rgba(10,16,40,0)");
    g.fillStyle=sky; g.fillRect(0,0,W,H);
    if(CLOUDS.complete&&CLOUDS.width){ const cw=Math.max(W*1.7,760), ch=cw*CLOUDS.height/CLOUDS.width;
      g.globalAlpha=.62*L; g.drawImage(CLOUDS,(W-cw)/2+(still?0:Math.sin(age*.05)*24),H-ch,cw,ch); }
    // dust in the air: falls, slows, freezes. Flows again (upward) once her name is written
    const flow=still?0:done?-clamp((since-1)/3)*.5:Math.pow(clamp(1-age/4.2),2);
    for(const m of motes){
      m.y+=m.v*flow*dt; if(m.y>H+5)m.y=-5; if(m.y<-5){m.y=H+5;m.x=rnd(0,W)}
      star(m.x,m.y,m.r,.35+.25*Math.sin(m.ph+(flow?age*2:age*.6)),m.r>1.7?"#ffd9b8":"#c9d4ff");
    }
    // 0-12%: the thread climbs from her finger to the first letter; 12-93%: the name; then the dot
    const reach=ease(clamp(p/.12)), written=clamp((p-.12)/.88), n=Math.floor(written*(N-1));
    if(p>0){
      g.globalAlpha=1;
      const tip=written>0?pts[n]:null;
      const goal=tip||pts[0], sway=down&&!still?Math.sin(age*3)*14:0;
      const c1=[finger[0]-W*.3+sway,finger[1]-H*.12], c2=[goal[0]+W*.18-sway,goal[1]+H*.2];
      const cord=[]; for(let i=0;i<=60*(written>0?1:reach);i++){const u=i/60,v=1-u;
        cord.push([0,1].map(k=>v*v*v*finger[k]+3*v*v*u*c1[k]+3*v*u*u*c2[k]+u*u*u*goal[k]))}
      if(since<2.5){ g.save(); thread(cord,`rgba(255,170,205,${.85*(1-clamp(since/2.5))})`,1.8,"#ffa8cc"); g.restore(); }
      if(written>0) thread(pts.slice(0,n+1),done?"#fff0f6":"#ffd0e2",Math.max(2,W/230),"#c9a8ff");
      const head=written>0?pts[n]:cord[cord.length-1];
      if(!done&&head){ g.save(); g.shadowColor="#fff"; g.shadowBlur=26; star(head[0],head[1],down?5+Math.sin(age*9):3.5,1,"#fff"); g.restore(); }
    }
    // every star looks the same until the thread touches it
    const twinkle=(st,x,y,lit,dim)=>{ const show=clamp((age-st.when)/1.4), tw=.5+.5*Math.sin(age*1.8+st.ph);
      if(!show&&!lit)return;
      const near=clamp((Math.hypot(x-mx,y-my)-R*1.3)/(R*1.6));
      g.save(); g.shadowColor=lit?"#ffc2d8":"#bfd4ff"; g.shadowBlur=lit?12:6;
      star(x,y,st.r*(lit?1.45:1)+tw*.5,(lit?1:show*(.5+.45*tw)*dim)*near,"#f4f7ff"); g.restore(); };
    const back=1-.75*clamp(p*1.2);
    for(const d of decoys){ const q=place([d.u,d.v]); twinkle(d,q[0],q[1],false,back); }
    for(const st of stars){ const q=pts[st.i]; twinkle(st,q[0],q[1],p>.12&&st.i<=n,1); }
    // the moon, with a soft natural halo
    g.save(); g.globalAlpha=rise;
    const halo=g.createRadialGradient(mx,my,R*.92,mx,my,R*2.5);
    halo.addColorStop(0,`rgba(205,220,255,${.42+glow*.3})`); halo.addColorStop(.18,"rgba(170,192,250,.17)"); halo.addColorStop(1,"rgba(150,175,240,0)");
    g.fillStyle=halo; g.beginPath(); g.arc(mx,my,R*2.5,0,7); g.fill();
    if(MOON.complete) g.drawImage(MOON,mx-R,my-R,R*2,R*2);
    g.restore();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
};
})();
