/* AniRare sounds: everything is synthesised here, no audio files. */
(function(){
const SR=32000,KEY="anirare-snd";
let mode=2;try{const v=localStorage.getItem(KEY);if(v!==null)mode=Math.max(0,Math.min(2,+v||0))}catch(e){}
let ctx=null,mus=null,fx=null,cur=null,scene="main",nextBomb=0,lastTick=-1,lastTurn="",lastEnd=0;
const bufs={},f=m=>440*Math.pow(2,(m-69)/12);
function env(w,a,d){const n=w.length,r=.004*SR;for(let i=0;i<n;i++){const t=i/SR;w[i]*=Math.min(1,t/a)*Math.exp(-t/d)*Math.min(1,(n-i)/r)}return w}
function tone(fr,dur,kind,d,duty,to,a){const n=Math.floor(dur*SR),w=new Float32Array(n),amp=[];let p=0;
 for(let k=1;k<12;k++)amp.push(fr*k<SR/2?Math.sin(Math.PI*k*(duty||.5))/k*.9:0);
 for(let i=0;i<n;i++){p+=(to?fr*Math.pow(to/fr,i/n):fr)/SR;let v=0;
  if(kind==="sq"){for(let k=1;k<12;k++)if(amp[k-1])v+=Math.sin(2*Math.PI*k*p)*amp[k-1]}
  else if(kind==="tri")v=2*Math.abs(2*(p%1)-1)-1;else v=Math.sin(2*Math.PI*p);
  w[i]=v}
 return env(w,a||.003,d)}
function noise(dur,d,lp){const n=Math.floor(dur*SR),w=new Float32Array(n);lp=lp||1;const h=[];let s=0;
 for(let i=0;i<n;i++){const x=Math.random()*2-1;h.push(x);s+=x;if(h.length>lp)s-=h.shift();w[i]=s/Math.sqrt(lp)}return env(w,.002,d)}
const hat=()=>{const w=noise(.05,.015);for(let i=w.length-1;i>0;i--)w[i]-=w[i-1];return w};
function put(b,t,w,g,wrap){let i=Math.floor(t*SR);const L=b.length;for(let k=0;k<w.length;k++,i++){if(i>=L){if(!wrap)return;i-=L}b[i]+=w[k]*g}}
function done(b,g){const o=ctx.createBuffer(1,b.length,SR),c=o.getChannelData(0);for(let i=0;i<b.length;i++)c[i]=Math.tanh(b[i]*g);return o}

/* ---- music: the three tracks from the videos ---- */
const Z=n=>Array(n).fill(0);
const TRK={
 main:{bpm:126,ch:[[57,60,64,69],[53,57,60,65],[55,59,62,67],[52,55,59,64]],duty:.25,busy:1,dr:1,
  ld:[76,0,0,74,0,0,72,0,69,0,72,0,74,0,0,0,72,0,0,69,0,0,67,0,69,0,0,0,0,0,0,0]},
 party:{bpm:138,ch:[[50,53,57,62],[50,53,57,62],[46,50,53,58],[45,49,52,57]],duty:.25,busy:1,dr:1,ld:[...Z(8),74,0,73,0,74,0,0,0]},
 wordle:{bpm:100,ch:[[57,60,64,67],[62,65,69,72],[55,59,62,65],[60,64,67,71]],duty:.5,busy:0,dr:0,
  ld:[76,0,0,0,72,0,74,0,0,0,69,0,0,0,0,0,77,0,0,0,76,0,72,0,0,0,0,0,0,0,0,0]}};
function track(k){if(bufs["m_"+k])return bufs["m_"+k];const T=TRK[k],s=60/T.bpm/4,N=128,b=new Float32Array(Math.round(N*s*SR)),c={},
 n=(id,mk)=>c[id]||(c[id]=mk()),K=n("k",()=>tone(150,.22,"sin",.09,0,45)),H=n("h",hat),S=noise(.16,.05,2),S2=tone(190,.16,"sin",.05);
 for(let i=0;i<N;i++){const t=i*s,ch=T.ch[(i>>4)%4],q=i%16;
  if((T.busy?[0,3,6,8,11,14]:[0,6,8,14]).includes(q))put(b,t,n("b"+ch[0],()=>tone(f(ch[0]-12),s*2,"tri",.2)),.5,1);
  if(i%2===0){const a=ch[(i>>1)%4]+12;put(b,t,n("a"+a,()=>tone(f(a),s*2,"sq",.09,.25)),.1,1)}
  const m=i>=64&&i<96?0:T.ld[i%T.ld.length];if(m)put(b,t,n("l"+m,()=>tone(f(m),s*3.5,"sq",.22,T.duty)),.17,1);
  if(T.dr){if(q===0||q===8||q===10)put(b,t,K,.75,1);if(q===4||q===12){put(b,t,S,.28,1);put(b,t,S2,.14,1)}if(i%2===0)put(b,t,H,.16,1)}}
 return bufs["m_"+k]=done(b,.6)}

/* ---- effects ---- */
const seq=(b,t,ns,st,g,d)=>ns.forEach((n,k)=>put(b,t+k*st,tone(f(n),.4,"sq",d||.14),g));
const FX={
 key:[.05,b=>{put(b,0,noise(.03,.006),.32);put(b,0,tone(1500,.03,"sq",.006),.2)}],
 click:[.08,b=>put(b,0,tone(f(76),.06,"sq",.02),.3)],
 s10:[.6,b=>seq(b,0,[60,55],.13,.5)],
 s25:[.6,b=>seq(b,0,[64,69],.09,.42)],
 s40:[.65,b=>seq(b,0,[67,72],.09,.44)],
 s60:[.7,b=>seq(b,0,[69,72,76],.08,.45)],
 s80:[.8,b=>seq(b,0,[69,72,76,81],.075,.45,.2)],
 s100:[1.5,b=>{seq(b,0,[69,72,76,81,84,88],.065,.45,.25);put(b,.39,tone(f(93),.9,"sq",.4,.25),.3)}],
 bad:[.6,b=>seq(b,0,[50,49],.12,.5)],
 miss:[.9,b=>seq(b,0,[64,60,57],.16,.42)],
 low:[.06,b=>put(b,0,tone(1050,.05,"sq",.015),.32)],
 pass:[.55,b=>seq(b,0,[74,81],.08,.38)],
 heart:[.8,b=>seq(b,0,[76,81,85,88],.07,.38,.2)],
 turn:[.5,b=>seq(b,0,[81,81],.1,.3,.06)],
 tick:[.04,b=>put(b,0,tone(2100,.03,"sq",.007),.38)],
 boom:[1.5,b=>{put(b,0,noise(1.3,.32,12),1);put(b,0,tone(120,.9,"sin",.3,0,28),1.3);seq(b,.75,[64,60,57],.16,.35)}],
 win:[1.4,b=>{seq(b,0,[72,76,79,84],.08,.45,.3);put(b,.34,tone(f(88),.9,"sq",.35,.25),.25)}],
 end:[1.6,b=>{put(b,0,tone(f(81),.8,"sq",.3,.25),.3);put(b,.1,tone(f(88),1.2,"sq",.45,.25),.3)}]};
for(let k=0;k<6;k++)FX["flip"+k]=[.17,b=>put(b,0,tone(f(64+k),.16,"tri",.06),.5)];
function play(n,at,g){if(!ctx||!mode||!FX[n]||ctx.state!=="running")return;
 if(!bufs[n]){const b=new Float32Array(Math.floor(FX[n][0]*SR));FX[n][1](b);bufs[n]=done(b,.9)}
 const s=ctx.createBufferSource();s.buffer=bufs[n];const o=ctx.createGain();o.gain.value=g||1;s.connect(o);o.connect(fx);s.start(at||0);A.log.push(n);if(A.log.length>60)A.log.shift()}
function duck(sec){if(!cur)return;const t=ctx.currentTime,g=mus.gain;g.cancelScheduledValues(t);g.setTargetAtTime(.02,t,.03);g.setTargetAtTime(MV,t+sec,.4)}
const MV=.22;
function music(){if(!ctx)return;const want=mode===2?scene:null;if(cur&&cur.k===want)return;
 if(cur){const c=cur;c.g.gain.setTargetAtTime(0,ctx.currentTime,.12);c.s.stop(ctx.currentTime+.8);cur=null}
 if(!want||ctx.state!=="running")return;
 const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=track(want);s.loop=true;g.gain.value=0;g.gain.setTargetAtTime(1,ctx.currentTime,.25);s.connect(g);g.connect(mus);s.start();cur={k:want,s,g}}
function unlock(){if(!mode)return;
 if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ctx=new C();mus=ctx.createGain();mus.gain.value=MV;fx=ctx.createGain();fx.gain.value=.5;mus.connect(ctx.destination);fx.connect(ctx.destination)}
 if(ctx.state!=="running"&&!document.hidden)ctx.resume().then(()=>setTimeout(music,30)).catch(()=>{});else if(!cur)music()}
["pointerup","keydown","touchend"].forEach(e=>document.addEventListener(e,unlock,{capture:true,passive:true}));
document.addEventListener("visibilitychange",()=>{if(!ctx)return;if(document.hidden)ctx.suspend().catch(()=>{});else if(mode)ctx.resume().then(music).catch(()=>{})});

/* ---- hooks called by the game ---- */
function A(ev,v){
 if(ev==="scene"){lastTick=-1;scene=v==="wordle"?"wordle":v==="pPlay"||v==="pBoom"?"party":"main";music();
  if(v==="end"||v==="pBoom"){const n=performance.now();if(n-lastEnd>1500)play(v==="end"?"end":"win");lastEnd=n}return}
 if(!ctx)return;const t=ctx.currentTime;
 if(ev==="score")play("s"+(v>=100?100:v>=80?80:v>=60?60:v>=40?40:v>=25?25:10));
 else if(ev==="low"){if(v!==lastTick&&v>0){lastTick=v;play("low")}}
 else if(ev==="bomb"){if(nextBomb<t)nextBomb=t;while(nextBomb<t+.17){play("tick",nextBomb,.8);nextBomb+=Math.max(.16,.55-v*.018)}}
 else if(ev==="turn"){if(v!==lastTurn){lastTurn=v;play("turn")}}
 else if(ev==="boom"){duck(1.6);play("boom")}
 else if(ev==="flip"){for(let k=0;k<v.n;k++)play("flip"+Math.min(5,k),t+.2+k*.12);if(v.done){duck(v.n*.12+1.4);play(v.win?"win":"miss",t+v.n*.12+.5)}}
 else play(ev)}
A.log=[];A.state=()=>({mode,scene,playing:cur&&cur.k,ctx:ctx&&ctx.state});
window.snd=A;
document.addEventListener("input",e=>{if(e.target.matches&&e.target.matches("input:not([type=checkbox]):not([type=range]),textarea"))A("key")});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button,.mcard");if(!b||b.disabled||b.dataset.snd!=null||b.dataset.k||b.type==="submit"&&b.closest("#f,#pf"))return;A("click")});

/* ---- sound button: music + effects → effects only → off ---- */
const V='<path d="M2 6h3l4-4v12l-4-4H2z"/>',IC=[V+'<path d="M11 6l4 4m0-4l-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/>',V+'<path d="M11 5.5q2 2.5 0 5" fill="none" stroke="currentColor" stroke-width="1.6"/>','<path d="M5 2l9-1.5V11a2.2 2.2 0 1 1-1.6-2.1V4L6.600 5v8a2.200 2.200 0 1 1-1.600-2.100z"/>'];
const TX={en:["Sound off","Effects only","Music and effects"],tr:["Ses kapalı","Sadece efektler","Müzik ve efektler"]};
function paint(){const l=TX[document.documentElement.lang==="tr"?"tr":"en"];document.querySelectorAll("[data-snd]").forEach(b=>{b.innerHTML='<svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true">'+IC[mode]+"</svg>";b.title=l[mode];b.setAttribute("aria-label",l[mode])})}
document.querySelectorAll("[data-snd]").forEach(b=>b.addEventListener("click",()=>{mode=(mode+2)%3;try{localStorage.setItem(KEY,mode)}catch(e){}unlock();music();paint();A("click")}));
paint();A.paint=paint;
})();
