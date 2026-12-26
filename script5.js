/* ===== Radio Yesmina: stations that only play for her ===== */
(()=>{
// ---- texts you can change ----  f = frequency, tune = the little melody (Hz, 0 = silence)
const STATIONS=[
  {f:89.5,name:"Good Morning FM",text:"Good morning. Before the coffee, before the news, before anything: I hope you slept well.",beat:330,tune:[523,659,784,659,880,784,659,0,587,698,880,698,784,0,0,0]},
  {f:94.3,name:"Rest Here FM",text:"Put everything down for a minute. You don't have to be strong on this station.",beat:620,tune:[392,0,494,587,0,494,440,0,330,0,440,523,0,440,392,0]},
  {f:99.7,name:"Missing You FM",text:"Close your eyes. I'm probably thinking about you right now. I usually am.",beat:500,tune:[440,523,659,0,587,523,494,0,392,494,587,0,523,0,440,0]},
  {f:104.9,name:"Breaking News FM",text:"Breaking news: the best sound in the country has been found. Experts confirm it is your laugh.",beat:230,tune:[659,659,0,784,659,0,523,587,659,0,880,784,0,659,0,0]},
];
const SECRET={f:107.2,name:"The Station I Never Told You About",text:"No jokes here. If I could tune through the whole world, I would still stop at you.",beat:560,tune:[523,0,784,0,1047,988,784,0,880,0,698,659,587,0,523,0]};

const css=document.createElement("style");
css.textContent=`#radio{width:100%;max-width:440px;margin:56px auto 0;position:relative;z-index:2}
#home.intro #radio{display:none}
#radio .set{margin-top:14px;padding:18px;border-radius:30px;background:linear-gradient(165deg,#ffd9e4,#e6d8fb 55%,#cfe8ff);border:2px solid #fffdf8;box-shadow:0 18px 40px rgba(120,60,110,.28),inset 0 -8px 0 rgba(120,70,130,.14);color:#5b3544}
#radio canvas{display:block;width:100%;height:96px;border-radius:18px;background:#2a1a33}
#radio .dial{position:relative;margin-top:14px;padding:8px 10px 4px;border-radius:14px;background:#fff8ee;box-shadow:inset 0 2px 8px rgba(120,70,90,.25)}
#radio .nums{display:flex;justify-content:space-between;font:700 .95rem Caveat,cursive}
#radio input{-webkit-appearance:none;appearance:none;width:100%;height:40px;margin:0;cursor:ew-resize;touch-action:none;background:repeating-linear-gradient(90deg,#b98a9e 0 1px,transparent 1px 5%) center/100% 14px no-repeat}
#radio input::-webkit-slider-thumb{-webkit-appearance:none;width:12px;height:40px;border-radius:8px;border:2px solid #fff;background:#e0567f;box-shadow:0 2px 8px rgba(150,40,80,.5)}
#radio input::-moz-range-thumb{width:8px;height:36px;border-radius:8px;border:2px solid #fff;background:#e0567f}
#radio .bar{display:flex;align-items:center;justify-content:space-between;margin-top:14px;gap:10px}
#radio .freq{font:italic 1.5rem 'DM Serif Display',serif;min-width:5.6em;text-align:left}
#radio .lamps{display:flex;gap:8px}#radio .lamps i{width:11px;height:11px;border-radius:50%;background:#fff;opacity:.6;transition:.5s}
#radio .lamps i.on{opacity:1;background:#ff7fa8;box-shadow:0 0 10px #ff7fa8}
#radio .power{background:#fffdf8;color:#5b3544;padding:6px 18px;white-space:nowrap}
#radio h3{font:italic 400 1.35rem 'DM Serif Display',serif;color:var(--pink);margin-top:18px;min-height:1.5em}
#radio .msg{min-height:4.2em;padding:6px 8px 0}`;
document.head.appendChild(css);

const box=document.createElement("section"); box.id="radio";
box.innerHTML=`<h2>Radio Yesmina</h2><p>Some stations only play for you. Turn it on and find them.</p>
<div class="set"><canvas aria-hidden="true"></canvas>
<div class="dial"><div class="nums"><span>88</span><span>92</span><span>96</span><span>100</span><span>104</span><span>108</span></div>
<input type="range" min="88" max="108" step="0.1" value="91.8" aria-label="Tune the radio"></div>
<div class="bar"><span class="freq"></span><span class="lamps"><i></i><i></i><i></i><i></i></span><button class="power" aria-pressed="false">Turn on</button></div></div>
<h3 aria-live="polite"></h3><p class="msg" aria-live="polite"></p>`;
document.getElementById("home").appendChild(box);
const q=s=>box.querySelector(s), cv=q("canvas"), g=cv.getContext("2d"), dial=q("input"), power=q(".power"), title=q("h3"), msg=q(".msg"), lamps=box.querySelectorAll(".lamps i");

let ac, hiss, music, on=false, timer, step=0, next=0, locked=null, typing;
const found=new Set();
const all=()=>found.size===STATIONS.length?[...STATIONS,SECRET]:STATIONS;
function nearest(){ const f=+dial.value; let best=null,s=0; for(const st of all()){const v=Math.max(0,1-Math.abs(f-st.f)/1.2); if(v>s){s=v;best=st}} return {st:best,s}; }

function build(){
  ac=new (window.AudioContext||window.webkitAudioContext)();
  const buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate), d=buf.getChannelData(0);
  for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*(Math.random()<.002?3:.7);
  const src=ac.createBufferSource(), band=ac.createBiquadFilter(); src.buffer=buf; src.loop=true; band.type="bandpass"; band.frequency.value=1800; band.Q.value=.6;
  hiss=ac.createGain(); music=ac.createGain(); hiss.gain.value=music.gain.value=0;
  src.connect(band).connect(hiss).connect(ac.destination); music.connect(ac.destination); src.start();
}
// ===== النص الذي يظهر تحت الراديو لكل أغنية: غيّر ما بين علامتي التنصيص =====
const TXT={
  hayfa:"🎵 🎧",
  k:"wlh lee n3rf kfh 😔",
  rajel:"🎵 🎧",
  adele:"🎵 🎧",
  however:"Near or far, this one is still for you 🤍",
  baddi:"Layl w nhar, had l ghneya lik 🤍",
  ayni:"3ayni 3yni 3lik🤙🏻"
};
// all the clips; each visit picks 5 at random: 4 stations + the secret one
const CLIPS=[[TXT.hayfa,"assets/audio/hayfa.mp3"],
[TXT.k,"assets/audio/k.mp3"],
[TXT.rajel,"assets/audio/rajel.mp3"],
[TXT.adele,"assets/audio/adele.mp3"],
[TXT.however,"assets/audio/however.mp3"],
[TXT.baddi,"assets/audio/baddi.mp3"],
[TXT.ayni,"assets/audio/ayni.mp3"]];
const SONGS=(()=>{
  const c=[...CLIPS];
  for(let i=c.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [c[i],c[j]]=[c[j],c[i]]; }
  return c.slice(0,5);
})();
let players=[];
function loadSongs(){
  players=SONGS.map(([,b64])=>{
    const a=new Audio(b64);
    a.loop=true; ac.createMediaElementSource(a).connect(music); return a;
  });
}
// only the tuned station plays; the others wait where they stopped
function sync(){
  const {st}=nearest(), cur=on&&st?[...STATIONS,SECRET].indexOf(st):-1;
  players.forEach((a,i)=>{ if(i!==cur)a.pause(); else if(a.paused)a.play().catch(()=>{}); });
}
function update(){
  const {st,s}=nearest(), f=+dial.value;
  q(".freq").textContent=f.toFixed(1)+" FM"; dial.setAttribute("aria-valuetext",f.toFixed(1)+" FM");
  sync();
  if(on){ hiss.gain.setTargetAtTime(.09*(1-s)+.003,ac.currentTime,.05); music.gain.setTargetAtTime(s*s,ac.currentTime,.05); }
  const hit=on&&s>.78?st:null;
  if(hit===locked)return;
  locked=hit; clearInterval(typing);
  const words=hit?Array.from(SONGS[[...STATIONS,SECRET].indexOf(hit)][0]):[];
  if(!hit){ title.textContent=on?"…searching…":""; msg.textContent=""; return; }
  title.textContent=hit.name; navigator.vibrate&&navigator.vibrate(25);
  let i=0; typing=setInterval(()=>{ msg.textContent=words.slice(0,++i).join(""); if(i>=words.length){clearInterval(typing); keep(hit)} },32);
}
// a station counts once its whole message has been heard
function keep(st){
  if(st===SECRET||found.has(st))return;
  found.add(st); lamps[STATIONS.indexOf(st)].classList.add("on");
  if(found.size===STATIONS.length) setTimeout(()=>{ msg.textContent+="\n\nSomething new just appeared near 107…"; },900);
}
function turn(v){
  if(v===on)return; on=v; bgRadio=v; bgSync(); power.textContent=v?"Turn off":"Turn on"; power.setAttribute("aria-pressed",v);
  if(v){ if(!ac){ build(); loadSongs(); players.forEach(a=>a.play().catch(()=>{})); } ac.resume(); }
  else { hiss.gain.setTargetAtTime(0,ac.currentTime,.05); music.gain.setTargetAtTime(0,ac.currentTime,.05); }
  locked=undefined; update();
}
power.onclick=()=>turn(!on);
dial.oninput=()=>{ if(!on&&!ac)turn(true); update(); };
document.addEventListener("visibilitychange",()=>{ if(document.hidden)turn(false) });
new IntersectionObserver(e=>{ if(!e[0].isIntersecting)turn(false) }).observe(box);

// the speaker screen: noise when lost, a clear wave when a station is found
let visible=false;
function draw(now){
  if(!visible)return;
  const d=Math.min(2,devicePixelRatio||1), w=cv.clientWidth, h=cv.clientHeight;
  if(cv.width!==Math.round(w*d)){cv.width=Math.round(w*d);cv.height=h*d}
  g.setTransform(d,0,0,d,0,0); g.clearRect(0,0,w,h);
  const s=on?nearest().s:0, t=matchMedia("(prefers-reduced-motion: reduce)").matches?0:now/1000;
  [["#ffc2d8",0],["#cdb4f6",1.9],["#b5d8ff",3.8]].forEach(([c,ph])=>{
    g.strokeStyle=c; g.lineWidth=2; g.globalAlpha=on?.9:.3; g.beginPath();
    for(let x=0;x<=w;x+=4){ const env=Math.sin(Math.PI*x/w), wave=Math.sin(x*.045+t*4+ph)*24*s, noise=on?(Math.random()-.5)*46*(1-s):0;
      const y=h/2+(wave+noise)*env; x?g.lineTo(x,y):g.moveTo(x,y); }
    g.stroke(); });
  requestAnimationFrame(draw);
}
new IntersectionObserver(e=>{ const was=visible; visible=e[0].isIntersecting; if(visible&&!was)requestAnimationFrame(draw) }).observe(cv);
msg.style.whiteSpace="pre-line";
update();
})();
