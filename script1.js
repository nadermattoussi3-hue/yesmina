/* ===== CUSTOMIZE HERE ===== */
const CONFIG={
  // one reason for each of the 9 roses
  reasons:[
    "n7bk brcha",
    "n3ch9kk",
    "you are  my queen❤️",
    "you are my mozza 🍰",
    "you are 3ch9iiiii🍓",
    "you are my loverr🩷",
    "you are  mine",
    "you are freztiiiii",
    "adoree you"
  ],
  letter:"dear ilmozza\nI made this little gift especially for you, with lots of care and attention, hoping it would bring a smile to your face and make you happy. I just want you to know that you're genuinely one of my favorite people. I love how you can make me smile without even trying🥐how your little habits make my day✨and how simply talking to you can make everything feel better😭🩷 You're a whole different kind of person, and I'm really grateful to have you in my life.(il5oulasa n3ch9k) 🩷",
  herName:"my love",
  myName:"your favorite person",
};
/* ========================== */
const $=id=>document.getElementById(id);
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
document.querySelector(".her").textContent=CONFIG.herName;

function rain(sym){ if(calm)return; for(let i=0;i<35;i++){const s=el("span","fall",sym);s.style.cssText=`left:${Math.random()*100}%;animation-delay:${Math.random()}s;font-size:${16+Math.random()*24}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),4200)} }

// the shy "Not now" button runs away
let tries=0;
$("no").onclick=()=>{ const b=$("no"); tries++;
  b.style.translate=`${(tries%2?-1:1)*60}px ${tries%3*25}px`;
  b.textContent=["Are you sure?","The panda is sad","Please?","Okay, yes!"][Math.min(tries-1,3)];
  if(tries>3) $("yes").click();
};
$("yes").onclick=()=>{ $("ask").style.display="none"; $("home").style.display="grid"; rain("♥"); };

function show(title){ const d=$("inside"); d.replaceChildren(el("h2","",title)); $("box").showModal(); return d; }

function bouquet(){
  const tones={rose:["#9e2f57","#f29ab5"],blush:["#d9788f","#ffe1e6"],cream:["#d9a98c","#fff6ea"],lilac:["#7d64a8","#e6d8fa"]};
  let s='<svg viewBox="0 0 300 390" width="100%" style="max-width:340px;overflow:visible" role="img" aria-label="Bouquet of roses"><defs>';
  for(const [k,[a,b]] of Object.entries(tones)) s+=`<linearGradient id="g${k}" x1="0" y1="1" x2="0" y2="0"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  s+='<linearGradient id="leaf" x2="1" y2="1"><stop stop-color="#a9c4ab"/><stop offset="1" stop-color="#4f7560"/></linearGradient><linearGradient id="leafD" x2="0" y2="1"><stop stop-color="#6f9677"/><stop offset="1" stop-color="#2f5240"/></linearGradient><linearGradient id="wrap" x2="1"><stop stop-color="#e9bcc6"/><stop offset=".5" stop-color="#fbe4e6"/><stop offset="1" stop-color="#dca5b4"/></linearGradient></defs>';
  s+='<path d="M22 150L150 112 278 150 172 330H128Z" fill="#f3d3d9"/>';
  // eucalyptus sprigs
  [[-58,175],[-32,205],[0,218],[33,205],[60,175]].forEach(([ang,len])=>{
    s+=`<g transform="translate(150 285) rotate(${ang})"><path d="M0 0Q8 ${-len/2} 0 ${-len}" fill="none" stroke="#5f8069" stroke-width="2"/>`;
    for(let y=60,i=0;y<=len;y+=18,i++){const side=i%2?1:-1, cx=side*13; s+=`<g transform="rotate(${side*-28} ${cx} ${-y})"><ellipse cx="${cx}" cy="${-y}" rx="14" ry="8.5" fill="url(#leaf)" stroke="#44664f" stroke-width=".6"/><path d="M${cx-side*14} ${-y}Q${cx} ${-y-2} ${cx+side*11} ${-y}M${cx-side*5} ${-y-1}l${side*6} -4M${cx-side*3} ${-y}l${side*6} 4" fill="none" stroke="#e4f0e2" stroke-opacity=".7" stroke-width=".6"/></g>`;}
    s+='</g>';
  });
  // serrated rose leaves with shaded halves, veins and dew
  const edge=(L,W,side)=>{let pts=[];for(let k=0;k<=24;k++){const t=k/24, w=Math.sin(Math.PI*Math.pow(t,.75))*W*(k%2&&k<23?.86:1);pts.push(`${(side*w).toFixed(1)} ${(-t*L).toFixed(1)}`)}return pts};
  [[92,215,-82,88],[210,215,82,88],[95,150,-52,92],[207,148,54,92],[128,100,-20,85],[176,96,24,85],[108,238,-118,66],[194,238,118,66]].forEach(([x,y,ang,L],n)=>{
    const W=L*.29;
    s+=`<g transform="translate(${x} ${y}) rotate(${ang})"><path d="M0 0L${edge(L,W,-1).join("L")}L0 0Z" fill="url(#leafD)"/><path d="M0 0L${edge(L,W,1).join("L")}L0 0Z" fill="url(#leaf)"/><path d="M0 8L0 ${-L*.94}" stroke="#d5e8cf" stroke-width="1.3" fill="none"/>`;
    for(let k=1;k<7;k++){const y0=-k*L/8, w=Math.sin(Math.PI*Math.pow(k/8+.1,.75))*W*.8;
      for(const d of [-1,1]) s+=`<path d="M0 ${y0}Q${d*w*.5} ${y0-4} ${d*w} ${y0-L*.12}" fill="none" stroke="#d5e8cf" stroke-opacity=".6" stroke-width=".7"/>`;}
    if(n%2) s+=`<circle cx="${W*.4}" cy="${-L*.7}" r="2.6" fill="#e9fbff" fill-opacity=".75" stroke="#fff" stroke-width=".5"/>`;
    s+='</g>';
  });
  // baby's breath
  for(let i=0;i<70;i++){const a=i*2.4,r=40+(i*37)%85; s+=`<circle cx="${150+Math.cos(a)*r*1.1}" cy="${135+Math.sin(a)*r*.7}" r="${1.5+i%3}" fill="#fffdf6" stroke="#d8c7b5" stroke-width=".5"/>`;}
  const petal=r=>`M0 0C${-r} ${-r*.15} ${-r*.95} ${-r*.95} ${-r*.35} ${-r}Q0 ${-r*.86} ${r*.35} ${-r}C${r*.95} ${-r*.95} ${r} ${-r*.15} 0 0Z`;
  [[88,108,38,"blush"],[205,102,40,"cream"],[148,72,36,"lilac"],[66,168,32,"cream"],[232,165,34,"blush"],[118,160,46,"rose"],[188,168,43,"blush"],[152,122,40,"rose"],[150,210,34,"cream"]].forEach(([x,y,R,c],f)=>{
    s+=`<g transform="translate(${x} ${y})"><g class="bloom" style="animation-delay:${f*.22}s;filter:drop-shadow(0 4px 4px rgba(80,20,45,.3))">`;
    for(let ring=0;ring<5;ring++){const r=R*(1-ring*.17), n=ring<3?6:4;
      for(let i=0;i<n;i++){ s+=`<path d="${petal(r)}" transform="rotate(${i*360/n+ring*33+f*17})" fill="url(#g${c})" stroke="#fff" stroke-opacity=".55" stroke-width=".8"/>`; if(ring<3) s+=`<path d="M0 -3Q${-r*.15} ${-r*.45} ${-r*.34} ${-r*.8}M0 -3V${-r*.72}M0 -3Q${r*.15} ${-r*.45} ${r*.34} ${-r*.8}" transform="rotate(${i*360/n+ring*33+f*17})" fill="none" stroke="${tones[c][0]}" stroke-opacity=".3" stroke-width=".7"/>`; }}
    s+=`<path d="M-5 1C-6-7 7-8 6 0S-3 7-2 0 3-3 2 1" fill="none" stroke="${tones[c][0]}" stroke-width="1.8" stroke-linecap="round"/></g></g>`;
  });
  s+='<path d="M22 150Q95 215 162 245L128 335Z" fill="url(#wrap)" opacity=".96"/><path d="M278 150Q205 215 130 250L172 335Z" fill="url(#wrap)"/>';
  s+='<path d="M128 325H172L195 385 150 370 105 385Z" fill="url(#wrap)"/>';
  s+='<g fill="url(#grose)"><path d="M150 318C105 285 92 342 150 325C208 342 195 285 150 318Z"/><path d="M146 325L118 378 134 372 140 384 154 327ZM154 325L182 378 166 372 160 384 146 327Z"/><circle cx="150" cy="322" r="9"/></g></svg>';
  return s;
}
$("close").onclick=()=>$("box").close();
// ===== Magic touch: chimes, golden sparks, and a secret in every rose =====
let music;
// kiss sounds, one per rose tap, in turn
const KISSES=["assets/audio/kiss_1.mp3",
"assets/audio/kiss_2.mp3",
"assets/audio/kiss_3.mp3",
"assets/audio/kiss_4.mp3"];
let kisses=[];
function loadKisses(){
  kisses=[];
  KISSES.forEach((b64,i)=>{
    fetch(b64).then(r=>r.arrayBuffer()).then(data=>music.decodeAudioData(data,buf=>kisses[i]=buf,()=>{})).catch(()=>{});
  });
}
function kiss(i){
  const buf=kisses[i%KISSES.length]; if(!buf)return;
  music.resume();
  const src=music.createBufferSource(); src.buffer=buf; src.connect(music.destination); src.start();
}
// ===== soft background song =====
const BG_VOLUME=0.1; // 0 = silent, 1 = full
const BG_SONG="assets/audio/background_song.mp3";
let bg,bgGain,bgStarted=false,bgRadio=false;
function loadBg(){
  bg=new Audio(BG_SONG);
  bg.loop=true; bgGain=music.createGain(); bgGain.gain.value=0;
  music.createMediaElementSource(bg).connect(bgGain).connect(music.destination);
  bg.play().then(()=>{ if(!bgStarted)bg.pause(); }).catch(()=>{}); // unlock on the "yes" tap (iPhone)
}
// plays only after the bouquet has settled, and stays quiet while the radio is on
function bgSync(){
  if(!bgStarted)return;
  if(bgRadio||document.hidden){ bg.pause(); bgGain.gain.cancelScheduledValues(music.currentTime); bgGain.gain.value=0; return; }
  music.resume(); bg.play().catch(()=>{});
  bgGain.gain.setTargetAtTime(BG_VOLUME,music.currentTime,1.5); // slow fade in
}
document.addEventListener("visibilitychange",bgSync);
function note(freq,when=0){
  const o=music.createOscillator(), g=music.createGain(), t=music.currentTime+when;
  o.frequency.value=freq; g.gain.setValueAtTime(.001,t); g.gain.linearRampToValueAtTime(.1,t+.03);
  g.gain.exponentialRampToValueAtTime(.001,t+1.6); o.connect(g).connect(music.destination); o.start(t); o.stop(t+1.7);
}
function sparks(x,y,count,shape){
  if(calm)return;
  for(let i=0;i<count;i++){
    const a=i/count*Math.PI*2, p=el("span","spark",shape?"♥":"✦");
    const k=Math.min(innerWidth,500)/45;
    const dx=shape?16*Math.sin(a)**3*k:Math.cos(a)*(40+Math.random()*30);
    const dy=shape?-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*k:Math.sin(a)*(40+Math.random()*30);
    p.style.left=x+"px"; p.style.top=y+"px"; if(shape){p.style.color="#ff7fa8";p.style.fontSize="22px"}
    document.body.appendChild(p);
    requestAnimationFrame(()=>requestAnimationFrame(()=>p.style.transform=`translate(${dx}px,${dy}px)`));
    setTimeout(()=>p.style.opacity=0,50); setTimeout(()=>p.remove(),2800);
  }
}
function say(text){ const e=$("say"); e.textContent=text; e.classList.remove("pop"); void e.offsetWidth; e.classList.add("pop"); }
// ASCII flowers (from the joujou / joujou2 projects), dressed in the page's frame, wave and pink accent
const PAIRS=[["assets/images/image_1.png", "assets/images/image_2.jpg"], ["assets/images/image_3.png", "assets/images/image_4.jpg"]];
document.querySelectorAll(".ascii").forEach((cv,n)=>{
  const ctx=cv.getContext("2d"), SIZE=1104, RAMP=".:-=+*xoa#%&@", NOISE="01#$%&*+<>", round=cv.classList.contains("round");
  const load=src=>new Promise(done=>{const i=new Image(); i.onload=()=>done(i); i.src=src});
  const noise=()=>NOISE[Math.random()*NOISE.length|0];
  let cells, open=false, busy=true, ready=false;
  // picture -> colored characters, one per square cell, with lifted colors
  function sample(img,cols,isFlower){
    const ar=img.height/img.width, cover=round&&!isFlower;
    const fit=isFlower?(round?.84:.97):1, step=SIZE*fit/cols;
    const w=cover?Math.round(cols*Math.max(1,1/ar)):cols, h=Math.round(w*ar);
    const o=document.createElement("canvas"); o.width=w; o.height=h;
    const t=o.getContext("2d"); t.drawImage(img,0,0,w,h);
    const d=t.getImageData(0,0,w,h).data, list=[], ox=(cv.width-w*step)/2, oy=(cv.height-h*step)/2;
    const lift=v=>Math.round(Math.min(255,255*Math.pow(v/255,.72)+14)/8)*8;
    for(let y=0;y<h;y++) for(let x=0;x<w;x++){
      const i=(y*w+x)*4, r=d[i], g=d[i+1], b=d[i+2], l=(.3*r+.59*g+.11*b)/255;
      if(isFlower && (d[i+3]<128 || Math.min(r,g,b)>228)) continue;
      const px=ox+(x+.5)*step, py=oy+(y+.5)*step;
      if(cover && Math.hypot(px-cv.width/2,py-cv.height/2)>SIZE/2-step) continue;
      list.push({x:px, y:py, s:step, ch:RAMP[Math.min(RAMP.length-1,Math.sqrt(l)*RAMP.length|0)], color:`rgb(${lift(r)},${lift(g)},${lift(b)})`});
    }
    return list;
  }
  let size=0;
  function put(ch,x,y,s,color){
    const f=Math.round(s*1.45*2)/2;
    if(f!==size){ size=f; ctx.font=`bold ${f}px monospace`; }
    ctx.fillStyle=color; ctx.fillText(ch,x,y);
  }
  function base(){
    ctx.fillStyle="#140a10"; ctx.fillRect(0,0,cv.width,cv.height);
    ctx.textAlign="center"; ctx.textBaseline="middle";
  }
  function animate(ms,draw){
    busy=true; const start=performance.now();
    const frame=now=>{ const q=calm?1:Math.max(0,Math.min(1,(now-start)/ms)); base(); draw(q);
      if(q<1) requestAnimationFrame(frame); else busy=false; };
    requestAnimationFrame(frame);
  }
  // a pink wave of characters paints the flower
  const paint=()=>animate(2800,q=>{
    const line=q*cv.height;
    for(const c of cells){ const p=c.a; if(c.ea||p.y>line)continue; put(p.ch,p.x,p.y,p.s,p.color); }
    if(q<1) for(let i=0;i<260;i++) put(noise(),Math.random()*cv.width,line+Math.random()*70,11,"#ff9dbd");
  });
  // the characters scatter, then gather into the other picture
  function toggle(){
    if(!ready||busy)return;
    open=!open;
    animate(2900,q=>{
      for(const c of cells){
        const k=Math.max(0,Math.min(1,q*1.5-c.delay)), e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2, boom=Math.sin(Math.PI*e);
        const from=open?c.a:c.b, to=open?c.b:c.a;
        if((k>=1&&(open?c.eb:c.ea))||(k<=0&&(open?c.ea:c.eb)))continue;
        const p=e<.5?from:to;
        put(boom>.4?noise():p.ch, from.x+(to.x-from.x)*e+c.dx*boom, from.y+(to.y-from.y)*e+c.dy*boom,
          from.s+(to.s-from.s)*e, boom>.6?"#ff9dbd":p.color);
      }
    });
  }
  Promise.all(PAIRS[n].map(load)).then(([flower,girl])=>{
    cv.width=SIZE;
    cv.height=round?SIZE:Math.round(SIZE*girl.height/girl.width);
    const A=sample(flower,96,true), B=sample(girl,round?108:96,false); B.sort(()=>Math.random()-.5);
    cells=Array.from({length:Math.max(A.length,B.length)},(_,i)=>({a:A[i%A.length], b:B[i%B.length], ea:i>=A.length, eb:i>=B.length,
      dx:(Math.random()-.5)*cv.width*.6, dy:(Math.random()-.5)*cv.height*.45, delay:Math.random()*.5}));
    base();
    new IntersectionObserver((e,o)=>{ if(e[0].isIntersecting){o.disconnect(); ready=true; paint()} },{threshold:.3}).observe(cv);
  });
  cv.onclick=toggle;
  cv.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); toggle(); } };
});

function petalFall(){
  if(calm||document.hidden)return;
  const p=el("span","petal"), sec=6+Math.random()*5;
  p.style.cssText=`left:${Math.random()*100}%;background:linear-gradient(135deg,#ffd3de,${["#d9648a","#b83b66","#f29ab5"][Math.random()*3|0]});animation-duration:${sec}s;scale:${.6+Math.random()*.8}`;
  document.body.appendChild(p); setTimeout(()=>p.remove(),sec*1000);
}
$("yes").addEventListener("click",()=>{
  scrollTo(0,0); $("home").classList.add("intro");
  $("bq").innerHTML=bouquet();
  const parts=[...$("bq").querySelector("svg").children].filter(e=>e.tagName!=="defs");
  const roses=parts.filter(e=>e.querySelector(".bloom")), first=parts.indexOf(roses[0]), last=parts.indexOf(roses[roses.length-1]);
  parts.forEach((e,i)=>{
    if(roses.includes(e)){ e.firstElementChild.style.animationDelay=(3+roses.indexOf(e)*.45)+"s"; return; }
    e.style.animation=`appear .9s ${i<first ? 2+i/first*1.8 : 7.4+(i-last)*.25}s backwards`;
  });
  // only after it is complete: move aside, then reveal the letter and photos
  setTimeout(()=>{ $("home").classList.remove("intro"); $("stage").classList.add("side");
    setTimeout(()=>{ window.bqSettled=true; bg.currentTime=0; bgStarted=true; bgSync(); },1200); }, calm?800:9800);
});
$("yes").addEventListener("click",()=>{
  music=new (window.AudioContext||window.webkitAudioContext)();
  loadKisses(); loadBg();
  document.body.classList.add("dim");
  const roses=[...$("bq").querySelectorAll(".bloom")].map(b=>b.parentNode), scale=[523,587,659,784,880,1047,1175,1319,1568];
  if(!calm) roses.forEach((r,i)=>note(scale[i],3+i*.45));
  let found=0;
  setTimeout(()=>{
    document.body.classList.remove("dim");
    say("Every rose is hiding something. Tap one.");
    roses.forEach((r,i)=>{
      r.classList.add("rose"); r.setAttribute("tabindex",0); r.setAttribute("role","button"); r.setAttribute("aria-label","Rose "+(i+1));
      const open=()=>{
        const b=r.getBoundingClientRect(); sparks(b.x+b.width/2,b.y+b.height/2,12); kiss(i);
        say(CONFIG.reasons[i]);
        if(r.classList.contains("seen"))return;
        r.classList.add("seen");
        if(++found===roses.length) setTimeout(()=>finale(music),2600);
      };
      r.addEventListener("click",open); r.addEventListener("keydown",e=>{ if(e.key==="Enter")open(); });
    });
  }, calm?900:9900);
});
let typing;
$("env").onclick=()=>{
  $("env").classList.add("open");
  setTimeout(()=>{
    const d=show("For you"), p=el("p","paper"), chars=Array.from(CONFIG.letter+"\n\n- "+CONFIG.myName); let i=0;
    d.appendChild(p); clearInterval(typing);
    typing=setInterval(()=>{p.textContent=chars.slice(0,++i).join(""); if(i>=chars.length)clearInterval(typing)},35);
    p.onclick=()=>i=chars.length;
  },850);
};
$("box").addEventListener("close",()=>$("env").classList.remove("open"));
