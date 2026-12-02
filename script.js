const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],rm=matchMedia('(prefers-reduced-motion: reduce)').matches,G=()=>window.gsap&&window.ScrollTrigger&&!rm;
let ringP=1;
const done=new Set();
function mark(k){if(done.has(k))return;done.add(k);const sec=$('#'+k);if(!sec)return;
 const s=document.createElement('span');s.className='stamp';s.textContent='Done';s.setAttribute('aria-hidden','true');sec.appendChild(s);
 if(window.gsap&&!rm)gsap.from(s,{scale:2.4,opacity:0,rotation:-24,duration:.45,ease:'back.out(2.2)'})}

/* drill 1: password stress test */
const pw=$('#pw'),CM=['password','qwerty','letmein','iloveyou','admin','welcome','monkey','dragon','football','cricket','colombo','lanka','school','123456','abc123'];
function fmt(s){const p=(n,u)=>n+' '+u+(n==1?'':'s'),y=s/3.15e7;
 if(s<1)return'instantly';if(s<60)return p(Math.round(s),'second');if(s<3600)return p(Math.round(s/60),'minute');if(s<86400)return p(Math.round(s/3600),'hour');
 if(y<1)return p(Math.round(s/86400),'day');if(y<1e3)return p(Math.round(y),'year');if(y<1e6)return Math.round(y/1e3)+' thousand years';
 if(y<1e9)return Math.round(y/1e6)+' million years';if(y<4.5e9)return Math.round(y/1e9)+' billion years';return'longer than the Earth has existed'}
function upd(){const v=pw.value;let b=0,pat=false;
 if(v){let n=0;/[a-z]/.test(v)&&(n+=26);/[A-Z]/.test(v)&&(n+=26);/\d/.test(v)&&(n+=10);/[^a-zA-Z0-9]/.test(v)&&(n+=32);
  b=v.length*Math.log2(n);const l=v.toLowerCase(),cm=CM.some(w=>l.includes(w));
  pat=cm||/(.)\1\1|0123|1234|2345|abcd|qwer|asdf|zxcv/.test(l);
  if(cm)b=Math.min(b,22);else if(pat)b*=.6;
  if(/^[a-z ]+$/i.test(v))b=Math.min(b,v.length*2.6)}
 $('#t').textContent=v?fmt(Math.pow(2,b-1)/1e10):'Waiting for a password';
 $('#m').style.transform='scaleX('+Math.min(b/80,1)+')';
 $('#bits').textContent=v?'About '+Math.round(b)+' bits of guesswork.':'';
 const ok=[v.length>=14,(/[a-z]/.test(v)&&/[A-Z]/.test(v)&&/[\d\W]/.test(v))||v.length>=20,v&&!pat];
 $$('#ck li').forEach((li,i)=>li.classList.toggle('ok',!!ok[i]));if(b>=60)mark('lock')}
pw.addEventListener('input',upd);
$('#gen').onclick=()=>{try{const c='abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%&*?',a=crypto.getRandomValues(new Uint32Array(16));pw.value=[...a].map(n=>c[n%c.length]).join('');upd();pw.focus()}catch(e){$('#bits').textContent='This browser blocked secure random numbers.'}};

/* drill 2: scam triage */
const CL=[['The sender','Real couriers have a name, not a random number.'],
['The deadline','The rush is the point. It stops you thinking.'],
['The link','Read links from the end. No courier lives at .top.'],
['The code request','An OTP is your key. Nobody real asks for it.']],
DC=['The fee','This bit sounds normal. That’s the trick.'];
let found=0;
$$('.c').forEach(b=>b.onclick=()=>{if(b.dataset.s)return;b.dataset.s=1;const i=b.dataset.i,d=i==='d',[t,x]=d?DC:CL[i];
 b.classList.add(d?'miss':'found');$('#lg').insertAdjacentHTML('afterbegin','<li><b>'+t+'.</b> '+x+'</li>');
 if(!d){found++;$('#sc').textContent=found+' of 4 hooks found';
  if(found==4){$('#vd').textContent='Got them all. Don’t reply. Open the real app, then block and report.';mark('click')}}});

/* drill 3: screen-time ring */
const s1=$('#s1'),s2=$('#s2');
function bal(){const h=+s1.value,c=Math.min(+s2.value,h),S=120,C=h*15;
 $('#o1').textContent=h;$('#o2').textContent=c;$('#rv').textContent=h+' h';
 const s=S*ringP,e=(S+C)*ringP;$('#ring').style.background='radial-gradient(circle,#e9e0c9 0 57%,transparent 57.5%),conic-gradient(rgba(22,19,15,.2) 0 '+s+'deg,#cf3a21 '+s+'deg '+e+'deg,transparent '+e+'deg)';
 $('#res').textContent='That’s '+Math.round(h*365/24)+' whole days a year. Take '+c+' h back and you win '+Math.round(c*365/24)+' days.'}
s1.addEventListener('input',bal);s2.addEventListener('input',()=>{bal();mark('balance')});

/* drill 4: the vow */
const date=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
function vow(){const p=$$('#rl input:checked'),n=$('#nm').value.trim();
 $$('#rl input:not(:checked)').forEach(i=>i.disabled=p.length>=3);
 $('#cn').textContent=n?n+'’s':'My';$('#cdt').textContent=date;
 $('#co').innerHTML=p.map(i=>'<li>'+i.parentElement.textContent+'</li>').join('')||'<li>Pick three rules to begin.</li>';
 if(p.length==3)mark('vow');
 try{localStorage.setItem('bdb',JSON.stringify({n,p:p.map(i=>i.value)}))}catch(e){}}
try{const o=JSON.parse(localStorage.getItem('bdb')||'null');if(o){$('#nm').value=o.n||'';$$('#rl input').forEach(i=>i.checked=(o.p||[]).includes(i.value))}}catch(e){}
$('#rl').addEventListener('change',vow);$('#nm').addEventListener('input',vow);
$('#cpy').onclick=async()=>{const b=$('#cpy'),t=$('#cn').textContent+' digital rules\n'+$$('#co li').map((l,i)=>(i+1)+'. '+l.textContent).join('\n');
 try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch(e){b.textContent='Copy blocked, select the card instead'}
 setTimeout(()=>b.textContent='Copy my rules',2200)};
upd();bal();vow();



/* ---- hero headline: a marker note on tape, then one big line that literally bends ---- */
const hl=$('#hl');let wide;
/* letters sit on an arc: lifted in the middle, each one tilted along the curve */
const arc=(line,cls)=>{const ch=[...line],n=ch.length-1;
 return ch.map((c,i)=>{const t=n?i/n:.5,y=(-Math.sin(Math.PI*t)*.14).toFixed(3),r=(-Math.cos(Math.PI*t)*7).toFixed(2);
  return c===' '?'<span class="sp"></span>':'<span class="ch'+(cls&&cls(i)?' r':'')+'" style="--y:'+y+'em;--r:'+r+'deg">'+c+'</span>'}).join('')};
function rows(){const w=innerWidth/innerHeight>1.1;if(w===wide)return false;wide=w;
 const full='Bend, don’t break.',brk=full.indexOf('break');
 const lines=w?[[full,i=>i>=brk]]:[['Bend,'],['don’t break.',i=>i>=6]];
 hl.innerHTML='<div class="row tag"><span class="tape">Phone buzzing?</span></div>'+lines.map(([l,c])=>'<div class="row big"><div class="pc">'+arc(l,c)+'</div></div>').join('');return true}
/* every big line gets the same size: whichever line is tightest decides */
function fit(){const bw=hl.clientWidth*.96,R=$$('#hl .row.big');
 const f=Math.min(...R.map(r=>{const pc=r.querySelector('.pc');pc.style.fontSize='100px';return Math.min(100*bw/(pc.offsetWidth+8),100*r.clientHeight/(pc.offsetHeight*1.2+10))}));
 R.forEach(r=>r.querySelector('.pc').style.fontSize=f+'px')}
rows();fit();document.fonts&&document.fonts.ready.then(()=>{fit();window.ScrollTrigger&&ScrollTrigger.refresh()});

/* ---- band ---- */
(()=>{const P=['Pause.','Read the link.','Open the app yourself.','Report, don’t forward.','Sleep first.'];let h='';
 for(let k=0;k<3;k++)P.forEach((p,i)=>h+='<span class="strip'+(i%3===1?' r':i%3===2?' k':'')+'">'+p+'</span>');$('#track').innerHTML=h})();

/* ---- torn-sheet stacking, typewriter manifesto, bending strips ---- */
let peel;
function setupPeel(){if(!G())return;peel&&peel.scrollTrigger&&peel.scrollTrigger.kill();peel&&peel.kill();
 const rs=$$('#hl .row');peel=gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.4}});
 rs.forEach((r,i)=>peel.to(r,{x:(i%2?1:-1)*innerWidth*(.35+.12*i),y:-innerHeight*(.08+.05*i),rotation:(i%2?1:-1)*(8+4*i),ease:'power1.in'},0));
 peel.to('.meta',{y:-60,opacity:0,ease:'none'},0)}
addEventListener('resize',()=>{if(rows()){setupPeel();if(G()){intro(true);ScrollTrigger.refresh()}}fit()});

/* the tape is laid down, then the letters drop onto the curve one by one */
function intro(instant){const d=instant?0:1;
 gsap.fromTo('#hl .tape',{scaleX:0},{scaleX:1,duration:.45*d,ease:'power2.out',clearProps:'transform'});
 gsap.fromTo('#hl .ch',{yPercent:-90,opacity:0},{yPercent:0,opacity:1,duration:.5*d,delay:.3*d,stagger:.035*d,ease:'back.out(2.2)',clearProps:'transform,opacity'})}

if(G()){
 gsap.registerPlugin(ScrollTrigger);
 intro(false);
 setupPeel();
 gsap.to('#bg',{scale:1.14,yPercent:-4,ease:'none',scrollTrigger:{trigger:'main',start:'top top',end:'bottom bottom',scrub:true}});

 /* manifesto: typed by the scroll while its card bends back to centre */
 const mf=$('#mf'),mk=$('#mk');
 const walk=n=>{if(n.nodeType===3){const f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}
   const s=document.createElement('span');s.className='wd';[...w].forEach(c=>{const i=document.createElement('i');i.className='ch';i.style.fontStyle='normal';i.textContent=c;s.append(i)});f.append(s)});n.replaceWith(f)}
  else if(n.nodeType===1&&n.tagName!=='svg')[...n.childNodes].forEach(walk)};
 [...mf.childNodes].forEach(walk);
 mf.setAttribute('aria-label',mf.textContent.replace(/\s+/g,' ').trim());
 const chs=$$('#mf .ch');gsap.set(chs,{opacity:.13});
 const len=mk.getTotalLength();gsap.set(mk,{strokeDasharray:len,strokeDashoffset:len});
 gsap.timeline({scrollTrigger:{trigger:'.man',start:'top top',end:'+=170%',pin:true,scrub:.4}})
  .fromTo('#mcard',{rotation:-5,xPercent:-6,y:30},{rotation:0,xPercent:0,y:0,ease:'power2.out',duration:1},0)
  .to(chs,{opacity:1,stagger:{each:1/chs.length,ease:'none'},duration:.02,ease:'none'},0)
  .to(mk,{strokeDashoffset:0,duration:.12,ease:'none'},'>');

 /* band slides with the scroll */
 gsap.fromTo('#track',{xPercent:0},{xPercent:-33.33,ease:'none',scrollTrigger:{trigger:'.band',start:'top bottom',end:'bottom top',scrub:.6}});

 /* headings: strips slap down once */
 $$('h2').forEach(h=>{const t=h.textContent.trim();h.setAttribute('aria-label',t);
  h.innerHTML=t.split(/\s+/).map(w=>'<span class="strip" aria-hidden="true">'+w+'</span>').join('');
  gsap.from(h.children,{scale:1.6,opacity:0,rotation:()=>gsap.utils.random(-14,14),duration:.5,ease:'back.out(2)',stagger:.1,clearProps:'transform,opacity',scrollTrigger:{trigger:h,start:'top 82%',once:true}})});

 /* sheets stack: each one is held while the next slides over it */
 const sh=$$('.sheet');
 sh.forEach((s,i)=>{const nx=sh[i+1];if(!nx)return;
  const st=ScrollTrigger.create({trigger:s,start:()=>s.offsetHeight<=innerHeight?'top top':'bottom bottom',endTrigger:nx,end:'top top',pin:true,pinSpacing:false});
  /* a control focused while the next sheet covers it: bring this sheet back into full view */
  s.addEventListener('focusin',()=>{if(st.isActive&&scrollY>st.start+4)scrollTo({top:st.start,behavior:'smooth'})});
  gsap.timeline({scrollTrigger:{trigger:nx,start:'top bottom',end:'top top',scrub:true}})
   .to(s.querySelector('.in'),{scale:.93,rotation:i%2?1.2:-1.2,ease:'none'},0)
   .to(s,{'--dim':.55,ease:'none'},0)});
 sh.forEach(s=>gsap.from(s.querySelector('.in'),{y:60,ease:'none',scrollTrigger:{trigger:s,start:'top bottom',end:'top 30%',scrub:true}}));

 /* the hand rises once */
 const pt=gsap.timeline({paused:true,defaults:{ease:'power3.out'}});
 pt.from('.disc',{scale:0,transformOrigin:'50% 50%',duration:.7})
  .from('.hand',{yPercent:70,rotation:-14,scale:.8,opacity:0,transformOrigin:'60% 100%',duration:1.1},'<.15')
  .from('.pl',{x:70,opacity:0,stagger:.18,duration:.6},'-=.6');
 let played=false;const play=()=>{if(!played){played=true;pt.play()}};
 ScrollTrigger.create({trigger:'#pop',start:'top 55%',once:true,onEnter:play});
 if('IntersectionObserver' in window){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){play();io.disconnect()}},{threshold:.35});io.observe($('#pop'))}

 /* screen-time ring sweeps in once */
 ringP=0;bal();const rp={p:0};
 ScrollTrigger.create({trigger:'#ring',start:'top 75%',once:true,onEnter:()=>gsap.to(rp,{p:1,duration:1.4,ease:'power2.inOut',onUpdate:()=>{ringP=rp.p;bal()}})});

 /* pasted pieces land once */
 $$('.msg,.ringwrap,.card').forEach(e=>gsap.from(e,{y:50,rotation:gsap.utils.random(-7,7),opacity:0,duration:.7,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:e,start:'top 85%',once:true}}));

 /* bend, don't break: every cut strip skews with scroll speed and springs back */
 const bend=$$('#hl .pc, h2, .track'),px={v:0},set=bend.map(el=>gsap.quickSetter(el,'skewX','deg')),cl=gsap.utils.clamp(-11,11);
 ScrollTrigger.create({onUpdate:self=>{const v=cl(self.getVelocity()/-260);if(Math.abs(v)>Math.abs(px.v)){px.v=v;gsap.to(px,{v:0,duration:.9,ease:'elastic.out(1,.35)',overwrite:true,onUpdate:()=>set.forEach(f=>f(px.v))})}}});

 ScrollTrigger.sort();
 addEventListener('load',()=>ScrollTrigger.refresh());
}
