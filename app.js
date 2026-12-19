"use strict";
const el=id=>document.getElementById(id);
const all=s=>Array.from(document.querySelectorAll(s));
const canvas=el("scene"), g=canvas.getContext("2d");
const prices="https://aistudio.google.com/docs/pricing";
const changes="https://aistudio.google.com/docs/changelog";
const retirement="https://aistudio.google.com/docs/deprecations";

const money=value=>"$"+value.toFixed(2);

const clamp=(x,l,h)=>Math.min(h,Math.max(l,x));
const mix=(x,y,t)=>x+(y-x)*t;
const rad=Math.PI/180;
const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
const models=[];
function record(atomicNumber,id,input,output,color){
  const cell=elements[atomicNumber-1];
  Object.assign(cell,{id,input,output,color,rank:models.length,old:atomicNumber===18,limited:atomicNumber===22});
  for(const [key,b] of Object.entries(catalog))cell[key]=b.values[cell.rank];
  models.push(cell);
}
record(1,'gemini-4-hydrogen',1.50,7.50,[72,170,255]);
record(2,'gemini-helium',1.50,7.50,[174,133,255]);
record(6,'gemini-4-carbon',4,20,[50,234,201]);
record(10,'gemini-4-neon',3,15,[255,102,171]);
record(18,'gemini-4-argon',4,20,[255,181,77]);
record(22,'Ti',6,30,[177,237,95]);
// Direct relationships reported in DeepMind model cards. Keys are atomic numbers.
const profiles={
  1:{use:"Fast everyday tasks and multi-step workflows",date:"12 Nov",release:"introducing-gemini-4-Hydrogen/",output:"64K",thinking:"Low · Medium · High · XHigh"},
  2:{use:"High-volume tasks that need quick responses",date:"18 Dec",release:"introducing-gemini-helium/",parent:1,output:"128K",thinking:"Minimal · Low · Medium · High · XHigh"},
  6:{use:"Complex reasoning, research and verification",date:"10 Nov",release:"gemini-4-carbon-now-available/",parent:18,output:"64K",thinking:"Low · Medium · High"},
  10:{use:"Coding and reasoning with a tighter token budget",date:"18 Nov",release:"introducing-gemini-4-neon/",parent:6,output:"64K",thinking:"Low · Medium · High · XHigh"},
  18:{use:"Complex reasoning and long tasks before retirement",date:"13 Oct",release:"introducing-gemini-4-argon/",output:"64K",thinking:"Low · Medium · High"},
  22:{use:"Cyber defense for approved Fairwind Beacon partners",date:"16 Dec",release:"gemini-titanium-frontier-cyber-defense/"}
};
const parentOf=m=>elements[profiles[m.n].parent-1];
const descendants=models.filter(parentOf);
const cardUrl=m=>deepmind+"model-cards/"+m.id+"/";
const cloudDocs="https://docs.cloud.google.com/gemini/platform/models/";
let lineage=false;
const slots=[...elements,{x:-6.5,z:.75,s:"57–71",name:"Lanthanides"},{x:-6.5,z:1.75,s:"89–103",name:"Actinides"}];
let metric="score",benchmark="sec",compare=false,hover=null,spin=false;
const benchmarkName=key=>{const b=catalog[key||benchmark];return b.short||b.name};
const coverage=key=>catalog[key].values.filter(Number.isFinite).length;
const value=m=>metric==="score"?m[benchmark]:m[metric];
const reading=(m,key=benchmark)=>{
  const b=catalog[key],number=m[key];
  if(!Number.isFinite(number))return "—";
  return b.unit?number.toLocaleString("en-US"):number.toFixed(1)+"%";
};
const display=m=>metric==="score"?(value(m)==null?"N/A":reading(m)):money(value(m));
const maxValue=()=>metric==="score"?catalog[benchmark].ceiling||100:30;
const ratio=m=>value(m)==null?null:value(m)/maxValue();
const axisLabel=n=>metric!=="score"?"$"+n:catalog[benchmark].unit?n.toLocaleString("en-US"):n+"%";
const rgba=(rgb,a=1)=>'rgba('+rgb.join(',')+','+a+')';
const tint=(rgb,i=0)=>rgb.map(c=>Math.round(i>=0?mix(c,255,i):c*(1+i)));
const color=(m,l=0,a=1)=>rgba(tint(m.color,l),a);
const symbol=m=>'<span class="elem">'+m.s+'</span>';
const link=(url,copy)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+copy+'</a>';
const setPressed=(b,on)=>b.setAttribute("aria-pressed",String(on));
const ref=k=>link(references[k][1],references[k][0]);
const suffix=m=>m.old?"†":m.limited?"*":"";
const filledName=(m,key)=>reading(m,key)==="—"?"Unreported":reading(m,key)+(catalog[key].unit?" "+catalog[key].unit:"");
function populate(){
  const item=catalog[benchmark],n=coverage(benchmark);
  el("cards").dataset.active=metric;
  const label=metric==="score"?benchmarkName():metric==="input"?"Input price":"Output price";
  el("bench").textContent=benchmarkName();
  el("count").textContent=n+"/6";
  el("benchmark").setAttribute("aria-label","Choose benchmark. "+benchmarkName()+", "+n+" of 6 models scored.");
  el("heightLabel").textContent=label;
  const extent=axisLabel(0)+"–"+axisLabel(maxValue())+(metric==="score"&&item.unit?" "+item.unit:"");
  el("scaleLabel").textContent=extent;
  const hint=el("benchNote"),credit=el("aaCredit"),fromAA=aaTests.includes(benchmark);
  hint.hidden=fromAA;
  credit.hidden=!fromAA;
  if(fromAA){
    credit.href=references[item.sources[0]][1];
    credit.title=item.name+" on Artificial Analysis";
  }
  hint.textContent=metric!=="score"?"USD per 1M tokens":item.lower?"Lower is better · ASR@15":n<6?"— No comparable score":item.note+" · Higher is better";
  hint.classList.toggle("inverse",item.lower===true&&metric==="score");
  canvas.setAttribute("aria-label",(compare?"Six Gemini models side by side":"3D periodic table of Gemini models")+". Height shows "+label+". "+extent+". "+hint.textContent+". Use arrow keys to rotate, plus and minus to zoom, or R to reset. Select a model below for details.");
  all("[data-metric]").forEach(b=>setPressed(b,b.dataset.metric===metric));
  all("[data-layout]").forEach(b=>setPressed(b,(b.dataset.layout==="compare")===compare));
  models.forEach(m=>{
    if(!m.button){
      const b=m.button=document.createElement("button");
      b.className="model";
      b.style.setProperty("--rgb",m.color.join(" "));
      b.addEventListener("click",()=>showModel(m));
      b.addEventListener("pointerenter",e=>{
        if(e.pointerType==="mouse")showTip(m,local(e));
      });
      b.addEventListener("pointerleave",()=>setHover(null));
      b.addEventListener("focus",()=>setHover(m));
      b.addEventListener("blur",()=>setHover(null));
      el("cards").appendChild(b);
    }
    const name=m.name+(suffix(m)?"<sup>"+suffix(m)+"</sup>":"");
    m.button.innerHTML='<span class="model-top"><span class="mname">'+symbol(m)+'<span>'+name+'</span></span><span class="reading">'+reading(m)+'</span></span><div class="prices"><div class="in">Input <b>'+money(m.input)+'</b></div><span class="divid"></span><div class="out">Output <b>'+money(m.output)+'</b></div></div>';
    m.button.setAttribute("aria-label","Gemini "+m.name+(m.old?" (historical)":m.limited?" (approved partners only)":"")+", "+benchmarkName()+" "+filledName(m,benchmark)+", input "+money(m.input)+", output "+money(m.output)+" per million tokens. Open details.");
  });
}
const dialog=el("detail");
const historical='† Argon was deprecated on 15 December 2026. Its original scores and final standard prices are shown for comparison. Google routes existing requests to Carbon.';
const partners='* Titanium is a specialized security model. Google announced it on 16 December 2026 for approved Fairwind Beacon partners. Its rates are partner prices.';
const aaNote="Artificial Analysis used xhigh reasoning for Hydrogen, Helium and Neon, and high for Carbon and Argon. Argon’s index score used an older version. Titanium has no reported results for these five benchmarks.";
function showDialog(content,shade,wide=false){
  stopOrbit();setHover(null);
  dialog.classList.toggle("wide",wide);
  atomRenderer.stop(dialog);
  el("copy").innerHTML=content;
  dialog.style.setProperty("--rgb",shade.join(" "));
  if(!dialog.open)dialog.showModal();
  dialog.querySelector(".sheet").scrollTop=0;
  const scene=dialog.querySelector(".atomScene");
  if(scene)atomRenderer.start(scene,elements[scene.dataset.element-1]);
}
dialog.addEventListener("close",()=>atomRenderer.stop(dialog));
function sources(key){
  const list=(catalog[key].sources||[]).map(ref);
  if(aaTests.includes(key)){
    for(const m of models)if(Number.isFinite(m[key]))list.push(link(aaHome+"models/"+m.id,"AA · "+m.s));
  }
  return '<div class="links">'+list.join("")+'</div>';
}
function assessment(){
  const b=catalog[benchmark];
  return '<h3>'+b.name+' · '+b.note+'</h3><p>'+b.description+'</p>'+sources(benchmark);
}
function chemistry(m){
  const mass=m.mass?"Atomic mass "+m.mass+" u":"Isotope "+m.s+"-"+m.isotope;
  const state=m.state==="Unknown"?"State uncertain":m.state+" at 20 °C";
  return '<div class="chemistry"><strong>'+m.s+' · '+m.name+'</strong><span>Atomic number '+m.n+'</span>'+
    '<div>'+m.category+' · '+state+'</div><div>'+mass+'</div><div class="fact">'+m.fact+'</div></div>';
}
const decayNames={A:"Alpha decay","B-":"Beta-minus decay",EC:"Electron capture","EC+B+":"Electron capture / β+",SF:"Spontaneous fission"};
function stability(m){
 return m.decay?'<b class="unstable"><span aria-hidden="true">☢︎</span> Radioactive</b>':'<b class="stable">Stable</b>';
}
function decayInfo(m){
 if(!m.decay)return "";
 return '<div class="decayInfo"><strong>'+decayNames[m.decay]+'</strong><span>Half-life ≈ '+m.halfLife+'</span></div>';
}
function atomCanvas(m){
 return '<canvas class="atomScene" data-element="'+m.n+'" aria-hidden="true"></canvas>';
}
function atomView(m){
 const total=m.isotope,neutrons=total-m.n;
 const count=(kind,n)=>'<div><i class="'+kind+'"></i>'+kind+(n===1?"":"s")+'<b>'+n+'</b></div>';
 return '<section class="atom" aria-label="Neutral atom">'+
   atomCanvas(m)+
   '<div class="particles"><strong>'+m.s+'-'+total+'</strong>'+
   stability(m)+
   count("proton",m.n)+count("neutron",neutrons)+count("electron",m.n)+
   '<small>Shells '+m.shells.join(" · ")+'</small>'+
   '<button class="motionControl" type="button">'+(motion.matches?"Play":"Pause")+' motion</button></div>'+
   decayInfo(m)+
   (m.decay?'<small>Illustrative timing. The pulse shows a decay event, not its frequency. '+link("https://www-nds.iaea.org/relnsd/vcharthtml/VChartHTML.html","IAEA LiveChart")+'</small>':"")+
   '<small>Neutral atom · '+(m.n>=103?"Predicted shells. ":"")+'Stability refers to this isotope. Rings show electron counts per shell. Motion and distances are schematic.</small></section>';
}
el("copy").addEventListener("click",e=>{
 if(!e.target.matches(".motionControl"))return;
 atomRenderer.toggle(e.target.closest(".atom").querySelector("canvas"));
});
function showElement(m){
 if(m.id)return showModel(m);
 if(!m.n)return;
 showDialog('<div class="modalHead">'+symbol(m)+'<h2 id="modalTitle">'+m.name+'</h2></div>'+atomView(m)+chemistry(m),[125,195,255]);
}
function specifications(m){
  const profile=profiles[m.n],parent=parentOf(m);
  const row=(label,detail)=>'<dt>'+label+'</dt><dd>'+detail+'</dd>';
  const release=row(m.limited?"Partner launch":"Released",link(googleblog+profile.release,profile.date+" 2026"));
  if(m.limited)return '<dl class="specs">'+release+'</dl><p class="note">Google’s launch announcement does not specify context, input formats, output limits, thinking levels or a parent model.</p>';
  const children=descendants.filter(child=>parentOf(child)===m);
  const outputSource=m.old||m.n===6?cloudDocs+"guides/"+m.id:cardUrl(m);
  return '<dl class="specs">'+release+
    (parent?row("Based on",link(cardUrl(m),parent.name)):"")+
    (children.length?row("Adapted into",children.map(child=>link(cardUrl(child),child.name)).join(", ")):"")+
    row("Context","1M tokens shared by input and output")+
    row("Input","Text, images, audio and video")+
    row("Text output",link(outputSource,profile.output+" tokens")+" per standard streaming request")+
    row(link(cloudDocs+"capabilities/thinking","Thinking levels"),profile.thinking)+
    '</dl><p class="note">Longer responses can use the remaining context across multiple segments. '+link(cardUrl(m),"DeepMind model card")+'</p>';
}
function showModel(m){
  const result=(key,name,val)=>'<div class="result '+((metric==="score"?benchmark:metric)===key?'selected':'')+'"><span>'+name+'</span><strong>'+val+'</strong></div>';
  const mainScore=result(benchmark,benchmarkName(),filledName(m,benchmark));
  const table=Object.keys(catalog).filter(k=>k!==benchmark&&Number.isFinite(m[k])).map(key=>result(key,benchmarkName(key),filledName(m,key))).join("");
  const priceLink=m.limited?ref("tiBlog"):link(m.old?changes:prices+"#"+m.id,m.old?"Pricing history":"API pricing");
  const credit=aaTests.some(k=>Number.isFinite(m[k]))?'<p class="note">'+link(aaHome+"models/"+m.id,"Artificial Analysis")+' · '+([1,2,10].includes(m.n)?"xhigh":"high")+' reasoning · 19 Dec 2026</p>':"";
  showDialog('<div class="modalHead">'+symbol(m)+'<div><h2 id="modalTitle">Gemini '+m.name+'</h2><small>'+(m.limited?"Fairwind Beacon":m.id)+' &nbsp;·&nbsp; Atomic number '+m.n+'</small></div></div>'+
  '<p class="purpose">'+profiles[m.n].use+'</p>'+
  '<div class="results">'+mainScore+result("input","Input per 1M tokens",money(m.input))+result("output","Output per 1M tokens",money(m.output))+'</div>'+
  specifications(m)+chemistry(m)+atomView(m)+
  (m.old?'<p class="legacy">'+historical+'</p>':m.limited?'<p class="restricted">'+partners+'</p>':'')+
  (m[benchmark]==null?'<p class="note">No comparable '+benchmarkName()+' result was available for '+m.name+'.</p>':"")+
  '<p class="note">USD per million tokens on 19 December 2026. '+priceLink+'</p>'+
  assessment()+'<h3>Other reported scores</h3><div class="results other">'+table+'</div>'+credit,m.color);
}
el("info").onclick=()=>showDialog('<h2 id="modalTitle">Data &amp; sources</h2><p>Each model sits on its namesake element. Select a benchmark to change the height of the columns. Missing scores appear as dashes and outlined tiles.</p>'+
'<h3>Why elements?</h3><p>Gemini product lead Tulsee Doshi explained that element names make versions easier to tell apart while giving the family a playful theme. Atomic numbers indicate positions on the periodic table. They don’t rank the models. '+link("https://www.youtube.com/watch?v=sUcvhFGc4mw&t=1344s","Watch the Google Cloud interview at 22:24")+'</p>'+
'<h3>Model lineage</h3><p>Arrows point from the base model to its adaptation. DeepMind documents these links in the '+descendants.map(m=>link(cardUrl(m),m.name)).join(", ")+' model cards. Only documented connections appear here.</p>'+
'<h3>Element facts</h3><p>Hover for an animated atom or tap a tile to explore its isotope. The isotope label identifies the example shown. Other isotopes may have different stability. Amber pulses illustrate decay at a fixed animation speed. Half-lives and primary decay modes come from '+link("https://www-nds.iaea.org/relnsd/vcharthtml/VChartHTML.html","IAEA LiveChart")+'. See '+link("https://ciaaw.org/isotopic-abundances.htm","isotopic abundances")+', '+link("https://www.ciaaw.org/radioactive-elements.htm","radioactive elements")+' and '+link("https://en.wikipedia.org/wiki/Electron_configurations_of_the_elements_(data_page)","shell configurations")+'. Masses use '+link("https://ciaaw.org/abridged-atomic-weights.htm","CIAAW atomic weights")+'. Elements without a standard weight show one isotope. States refer to 20 °C at atmospheric pressure. Explore the '+link("https://periodic-table.rsc.org/","Royal Society of Chemistry periodic table")+' for more.</p>'+
assessment()+
'<h3>Comparing results</h3><p>SEC-bench Pro, CWE-bench v2 and Gray Swan IPI 2.0 cover all six models. Higher scores are better except for Gray Swan, where a lower attack success rate is better.</p>'+
'<p class="note">'+aaNote+' Other providers may use different settings. The chart keeps each provider’s results separate.</p>'+
'<h3>Prices on 19 December 2026</h3><p>Both price views use a $0–$30 scale per million text tokens. The '+link(prices,"standard paid Gemini API rates")+' include thinking tokens in output. The chart excludes caching, tools and discounts.</p>'+
'<p class="restricted">'+partners+' '+ref("tiBlog")+'</p><p class="legacy">'+historical+' '+link(retirement,"Routing details")+' · '+link(changes,"Price history")+'</p>'+
'<p class="note">Use Compare for a common baseline. Rotate with the arrow keys, zoom with + or − and press R to reset. Select a model for its other results.</p>',[115,161,255]);
function chooseBenchmark(key){
  if(!Object.hasOwn(catalog,key))return;
  benchmark=key;metric="score";
  if(dialog.open)dialog.close();
  setHover(null);populate();askFrame();
}
function scoreRow(key){
  const b=catalog[key],numbers=b.values.filter(Number.isFinite);
  const best=(b.lower?Math.min:Math.max)(...numbers);
  const cells=models.map(m=>'<span class="resultCell '+(m[key]===best?'best':m[key]==null?'unrated':'')+'" style="--rgb:'+m.color.join(" ")+'"><span class="mini-symbol">'+m.s+'</span>'+reading(m,key)+'</span>').join('');
  const summary=b.name+", "+b.note+". "+models.map(m=>m.name+" "+filledName(m,key)).join(", ");
  return '<button class="seriesRow" data-series="'+key+'" aria-pressed="'+(key===benchmark)+'" aria-label="'+summary+'"><span class="testName"><b>'+b.name+'</b><small>'+b.note+'</small></span>'+cells+'</button>';
}
function aaChoice(key){
  const b=catalog[key],n=coverage(key);
  return '<button class="aaChoice" data-series="'+key+'" aria-pressed="'+(key===benchmark)+'" aria-label="'+b.name+', '+b.note+', '+n+' of 6 models"><b>'+benchmarkName(key)+'</b><small>'+b.note+'</small><span>'+n+' of 6 models</span></button>';
}
el("benchmark").onclick=()=>{
  const highlights='<h3 class="testGroup">Artificial Analysis · 19 Dec 2026</h3><div class="aaChoices">'+aaTests.map(aaChoice).join("")+'</div>';
  const header='<div class="scoreHead"><span>Benchmark</span>'+models.map(m=>'<span style="color:'+color(m,.2)+'">'+m.s+'<small>'+m.name+suffix(m)+'</small></span>').join("")+'</div>';
  let body="";
  for(const [section,tests] of groupings)body+='<h3 class="testGroup">'+section+'</h3>'+tests.map(scoreRow).join("");
  showDialog('<h2 id="modalTitle">Benchmarks</h2><p class="matrixHelp">Choose a benchmark to plot it. In the table, color marks the best result and a dash means no comparable score.</p>'+highlights+'<p class="note">'+aaNote+'</p>'+header+body,[121,171,255],true);
};
el("copy").addEventListener("click",e=>{
  const row=e.target.closest("[data-series]");
  if(row)chooseBenchmark(row.dataset.series);
});
dialog.querySelector(".dismiss").onclick=()=>dialog.close();
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});

// The camera uses a long focal length. x runs along a period and z along a group.
let W=0,H=0,dpr=1,scale=1,cx=0,cy=0,cam,frame=0,last=0;
let view,goal,drag=null,heights=dataHeights(),surfaceHits=[],labelHits=[],pickBars=[];
function dataHeights(){return models.map(ratio)}
const small=()=>W<610;
function baseView(){
 const tall=W/H<1.6;
 return {yaw:compare?0:(tall?-31:-20)*rad,pitch:compare?20*rad:(tall?43:30)*rad,zoom:1,dx:0,dy:0};
}
function attitude(yaw,pitch){
 cam={a:Math.cos(yaw),b:Math.sin(yaw),c:Math.cos(pitch),d:Math.sin(pitch),f:compare?150:55};
}
function world(x,z,y=0){
 const u=cam.a*x-cam.b*z,v=cam.b*x+cam.a*z;
 const depth=(v*cam.c+y*cam.d),k=mix(cam.f/(cam.f-depth),1,clamp((cam.d-.957)/.043,0,1));
 return {x:u*k*(compare?1:clamp(W/H*.51,1,1.17)),y:(cam.d*v-cam.c*y)*k,k,depth};
}
function point(x,z,y=0){
 const p=world(x,z,y);
 p.x=cx+p.x*scale;p.y=cy+p.y*scale;
 return p;
}
const xy=(x,y)=>({x,y});
const offset=(p,x=0,y=0)=>xy(p.x+x,p.y+y);
const lerp=(p,q,t)=>xy(mix(p.x,q.x,t),mix(p.y,q.y,t));
const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
const corners=(x,z,h,w=.468)=>[point(x-w,z-w,h),point(x+w,z-w,h),point(x+w,z+w,h),point(x-w,z+w,h)];
const place=m=>compare?[(m.rank-(models.length-1)/2)*2.30,0]:[m.x,m.z];
const height=()=>compare?(small()?5.85:4.05):small()?5.55:W/H<1.55?4.3:3.38;
const liveCells=()=>compare?models:slots;

function fit(){
 let x0=1e5,x1=-1e5,y0=1e5,y1=-1e5;
 function add(p){x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y)}
 for(const m of liveCells()){
   const [x,z]=place(m),w=compare?.66:.495;
   for(const i of [-w,w])for(const j of [-w,w]){
     add(world(x+i,z+j,-.21));
     if(m.id)add(world(x+i,z+j,height()));
   }
 }
 const mobile=small();
 const left=mobile?20:Math.max(47,W*.053),right=mobile?(compare?20:42):Math.max(!compare&&W<965?144:109,W*.102);
 let top=compare?(mobile?97:Math.min(153,H*.27)):(mobile?104:Math.min(76,H*.139));
 let bottom=mobile?(lineage?106:58):Math.min(48,H*.08);
 const innerW=W-left-right,innerH=Math.max(100,H-top-bottom);
 const unit=Math.min(innerW/(x1-x0),innerH/(y1-y0));
 scale=unit*view.zoom;
 cx=left+innerW/2-(x0+x1)*scale/2+view.dx;
 cy=top+innerH/2-(y0+y1)*scale/2+view.dy;
}
function polygon(pts,close=true){
 g.beginPath();g.moveTo(pts[0].x,pts[0].y);
 for(let i=1;i<pts.length;i++)g.lineTo(pts[i].x,pts[i].y);
 if(close)g.closePath();
}
function face(pts,fill,edge,width=1){
 polygon(pts);g.fillStyle=fill;g.fill();
 if(edge){g.lineWidth=width;g.strokeStyle=edge;g.stroke()}
}
function line(a,b,stroke,w=1){
 g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.strokeStyle=stroke;g.lineWidth=w;g.stroke();
}
function dot(p,r,fill){g.fillStyle=fill;g.beginPath();g.arc(p.x,p.y,r,0,Math.PI*2);g.fill()}
function gradient(p,q,...stops){
 const grad=g.createLinearGradient(p.x,p.y,q.x,q.y);
 for(let i=0;i<stops.length;i++){
   const k=stops[i];
   if(Array.isArray(k))grad.addColorStop(k[0],k[1]);
   else grad.addColorStop(i/(stops.length-1),k);
 }
 return grad;
}
function glow(center,w,h,rgb,amount){
 if(w<.2||h<.2)return;
 const gr=g.createRadialGradient(0,0,0,0,0,1);
 gr.addColorStop(0,rgba(rgb,amount));gr.addColorStop(.28,rgba(rgb,amount*.56));gr.addColorStop(.68,rgba(rgb,amount*.12));gr.addColorStop(1,rgba(rgb,0));
 g.save();g.translate(center.x,center.y);g.scale(w,h);g.fillStyle=gr;g.fillRect(-1,-1,2,2);g.restore();
}
function seed(n){
 let t=Math.sin(n*12.7847+16.8461)*23758.428;
 return t-Math.floor(t);
}
function text(str,x,y,size,fill,weight=400,align="center"){
 g.font=weight+" "+size+"px DM, sans-serif";g.textAlign=align;g.textBaseline="middle";
 g.fillStyle=fill;g.fillText(str,x,y);
}
function ground(){
 const mid=point(0,0,-.34);
 glow(mid,scale*14,scale*7,[18,55,94],.32);
 const stars=Math.min(1500,W*H/1450);
 for(let i=0;i<stars;i++){
   const x=(seed(i+61)*W+Math.sin(view.yaw)*7*seed(i+50)+W)%W;
   const y=seed(i+841)*H;
   const k=.06+seed(i+522)**4*.46;
   const w=seed(i+228)>.97?1.12:.45+seed(i+82)*.36;
   dot(xy(x,y),w,rgba([162,195,247],k*Math.min(1,y/62,(H-y)/75)));
   if(w>1&&k>.35)glow(xy(x,y),5,5,[113,168,250],.25);
 }
 // Construction lines on the plane, softly fading at the perimeter.
 g.save();
 const r=scale*17, grid=g.createRadialGradient(mid.x,mid.y,0,mid.x,mid.y,Math.max(3,r));
 grid.addColorStop(0,"#5e8ecc26");grid.addColorStop(.62,"#527eba17");grid.addColorStop(1,"#5476ad00");
 g.strokeStyle=grid;g.lineWidth=.68;g.beginPath();
 for(let i=-21;i<=21;i++){
   const l=point(i+.5,-21,-.37),q=point(i+.5,21,-.37);
   const v=point(-21,i+.25,-.37),u=point(21,i+.25,-.37);
   g.moveTo(l.x,l.y);g.lineTo(q.x,q.y);g.moveTo(v.x,v.y);g.lineTo(u.x,u.y);
 }
 g.stroke();
 for(let i=-16;i<=16;i+=4)for(let j=-16;j<=16;j+=4){
   const p=point(i+.5,j+.25,-.37);
   if(p.x<0||p.y<0||p.x>W||p.y>H)continue;
   const a=clamp(.27-.016*Math.hypot(i,j),0,.22);
   line(offset(p,-2.8),offset(p,2.8),rgba([120,164,217],a));
   line(offset(p,0,-2.8),offset(p,0,2.8),rgba([120,164,217],a));
 }
 g.restore();
 for(const m of liveCells()){
   const [x,z]=place(m);
   const p=point(x,z,-.38),s=scale*p.k;
   if(compare)glow(p,2*s,.92*s,m.color,.24);
   glow(p,1.14*s,(.2+cam.d*.78)*s,[1,5,12],.9);
 }
 for(const m of models){
   const [x,z]=place(m),p=point(x,z,-.28),s=scale*p.k;
   glow(p,3.8*s,2.6*s,m.color,.29);
 }
}
function tile(m){
 const [x,z]=place(m),hot=hover===m,lit=!!m.id;
 const w=compare?.67:.464,depth=compare?.18:.19;
 const p=point(x,z),s=scale*p.k,top=corners(x,z,0,w),base=corners(x,z,-depth,w);
 if(p.x< -s||p.x>W+s||p.y< -s||p.y>H+s)return;
 const tintBlue=clamp(.5-p.y/H+.4*seed(m.n||x+z),0,1);
 let bg1=lit?color(m,-.18):rgba([44+Math.round(tintBlue*11),60+Math.round(tintBlue*14),83+Math.round(tintBlue*23)]);
 let bg2=lit?color(m,-.65):"#101b2c";
 let rim=lit?color(m,.45):"#617a9f";
 if(hot&&!lit){bg1="#516784";bg2="#243650";rim="#b6d6ff"}
 const gap=!m.n;
 if(gap){bg1="#192638";bg2="#0c1729";rim="#3f587a"}
 for(let i=0;i<4;i++){
   const j=(i+1)%4,a=top[i],b=top[j];
   if(b.x>a.x)continue;
   const l=i%2?"#1b2b40":"#28394f";
   face([a,b,base[j],base[i]],gradient(a,base[i],lit?color(m,-.35):l,lit?color(m,-.76):"#070d17"),lit?color(m,-.22,.8):"#41527480",.65);
   line(base[i],base[j],lit?color(m,.28,.7):"#43557375",.78);
 }
 const edgeW=clamp(s*.014,.5,1.6);
 const bevel=corners(x,z,-.034,w+.002);
 face(bevel,lit?color(m,-.13):"#314762",lit?color(m,.64):"#111c2c",edgeW);
 face(top,gradient(top[0],top[2],bg1,bg2),rim,edgeW);
 line(top[0],top[1],lit?color(m,.62):"#9db7d576",edgeW);
 line(top[0],top[3],lit?color(m,.44):"#9abbe74a",edgeW);
 if(!lit){
   // Diffuse reflections from the illuminated glass columns.
   for(const model of models){
     const dist=Math.hypot(model.x-x,model.z-z);
     if(dist>3.5)continue;
     const near=point(model.x,model.z),f=.37/(dist**1.65);
     const v=lerp(p,near,.55/dist),u=lerp(p,near,-.71/dist);
     face(top,gradient(v,u,color(model,0,f),color(model,0,f*.05)),color(model,0,f*.7),.76);
   }
 }
 surfaceHits.push({m,poly:top});
 if(lit&&!compare)return;
 if(cam.d<.08||s<9)return;
 // The glyphs are printed on each top surface in its local basis.
 g.save();
 let ux=lerp(top[1],top[2],.5),uz=lerp(top[2],top[3],.5);
 const flip=cam.a<0?-1:1;
 g.transform((ux.x-p.x)*flip/w,(ux.y-p.y)*flip/w,(uz.x-p.x)*flip/w,(uz.y-p.y)*flip/w,p.x,p.y);
 g.scale(.01,.01);
 if(gap){text(m.s,0,0,22,"#7189a6",700)}
 else if(!lit){
   if(s>32&&cam.d>.27)text(m.n,-36.4,-30.5,18.3,hot?"#f7faff":"#95aecb",400,"left");
   text(m.s,0,6,s<25?49:41.6,hot?"#ffffff":"#c3d4ea",700);
 }
 g.restore();
}
function unscored(m){
 const {x,z,base,sz}=m.geo;
 const rim=corners(x,z,.025,compare?.65:.46);
 g.save();
 face(rim,"#112033");
 g.setLineDash([4,3]);
 polygon(rim);g.strokeStyle=color(m,.20);g.lineWidth=1.5;g.stroke();
 g.restore();
 if(cam.d>.27)text(m.s,base.x,base.y,clamp(sz*.33,8,36),color(m,.42),700);
 pickBars.push({m,poly:rim});
}
function compareOutline(m){
 const {x,z,height:h,w,sz:s}=m.geo;
 if(compare&&h<height()-.03&&cam.d<.96){
   const outline=corners(x,z,height(),w),low=corners(x,z,h,w);
   g.save();
   polygon(outline);g.strokeStyle=color(m,.16,.21);g.lineWidth=.9;g.stroke();
   for(let j=0;j<4;j++)line(outline[j],low[j],color(m,0,.19),.8);
   g.restore();
 }
}
function column(m){
 const {x,z,cap,base,height:h,sz:s,w}=m.geo;
 const hot=hover===m,boost=hot?1.18:1;
 const top=corners(x,z,h,w),foot=corners(x,z,.015,w);
 const thick=clamp(s*.022,.86,2.4);
 const poly=[...top,...foot];
 pickBars.push({m,poly:hull(poly)});
 g.save();
 g.globalCompositeOperation="lighter";
 glow(lerp(cap,base,.51),s*1.35,distance(cap,base)*.74+s*.44,m.color,hot?.33:.17);
 glow(base,s*1.25,s*(.26+cam.d*.66),m.color,.68);
 glow(cap,s*1.5,s*.98,m.color,hot?.52:.32);
 g.restore();
 const rim=corners(x,z,.055,compare?.61:.432);
 face(rim,color(m,-.25,.5),color(m,.48,.94),thick*.8);
 for(const p of foot)line(p,top[foot.indexOf(p)],color(m,.12,.43),thick*.74);
 // Internal edges and fine ruling are seen through the tinted faces.
 for(let j=1;j<10;j++){
   const k=height()*j/10;
   if(k>=h-.04)break;
   polygon(corners(x,z,k,w*.936));g.lineWidth=.68;g.strokeStyle=color(m,.32,j===5?.63:.26);g.stroke();
 }
 for(let i=0;i<4;i++){
   const j=(i+1)%4,a=top[i],b=top[j],c=foot[j],d=foot[i];
   if(b.x>a.x)continue;
   const shade=i%2===0?.12:-.15;
   const v=gradient(a,d,color(m,.22+shade,.96),[.085,color(m,shade,.90)],[.34,color(m,-.3+shade,.83)],[.76,color(m,-.73+shade,.78)],[.94,color(m,-.45+shade,.84)],color(m,shade,.93));
   face([a,b,c,d],v,color(m,.28,.7),thick*.9);
   // Broad reflections and two narrow highlights on the facets.
   const ax=xy(a.x,0),bx=xy(b.x,0);
   face([a,b,c,d],gradient(ax,bx,"#ffffff46","#ffffff06","#0d0e210b","#ffffff0d","#f0ffff46"));
   for(let q=1;q<=7;q++){
     const l=q/8;
     line(lerp(a,b,l),lerp(d,c,l),color(m,.48,(q===1||q===7)?.23:.095),.65);
   }
   for(let q=1;q<20;q++){
     const k=height()*q/20/h;
     if(k>.975)break;
     const l=lerp(d,a,k),r=lerp(c,b,k);
     line(l,lerp(l,r,q%2?.105:.23),color(m,.76,.62),.88);
   }
   const middle=lerp(a,d,.42);
   line(a,d,gradient(a,d,color(m,.76),color(m,.13,.71),color(m,.44,.98)),thick*.93);
   line(b,c,gradient(b,c,color(m,.7),color(m,.23,.5),color(m,.46,.91)),thick*.88);
   line(lerp(a,b,.055),lerp(middle,lerp(b,c,.42),.055),color(m,.79,.34),thick);
   line(c,d,color(m,.62),thick);
 }
 g.save();g.globalCompositeOperation="lighter";
 for(let j=0;j<52;j++){
   const px=seed(121*m.n+j*3)-.5,pz=seed(74*m.n+j*2)-.5,t=seed(44*m.n+j);
   const p=point(x+px*w*1.88,z+pz*w*1.88,h*t);
   dot(p,s*(.0035+.009*seed(90+j))+.16,color(m,.46,.15+seed(788+j)*.5));
 }
 g.restore();
 // The cap has a frosted top, glass lip and light catching at the vertices.
 const lip=corners(x,z,h-.074,w*1.035);
 face(lip,color(m,0,.84),color(m,.51,.94),thick*1.25);
 face(top,gradient(top[0],top[2],color(m,.7),color(m,.32),color(m,.04)),color(m,.84),thick);
 polygon(corners(x,z,h+.005,w*.89));g.strokeStyle=color(m,.96,.58);g.lineWidth=thick*.62;g.stroke();
 g.save();g.globalCompositeOperation="lighter";
 for(let i=0;i<4;i++){
   const p=top[i];glow(p,s*.28,s*.19,m.color,.75);
   dot(p,Math.max(1,s*.017),"#edffff");
 }
 glow(top[0],s*.71,s*.056,[215,241,255],.42*boost);
 glow(top[2],s*.82,s*.045,[221,236,255],.51*boost);
 glow(base,s*1.07,s*.073,m.color,.66);
 g.restore();
 if(cam.d>.27){
   const f=cam.a<0?-1:1;
   const u=lerp(top[1],top[2],.5),v=lerp(top[3],top[2],.5);
   g.save();
   g.transform((u.x-cap.x)*f,(u.y-cap.y)*f,(v.x-cap.x)*f,(v.y-cap.y)*f,cap.x,cap.y);
   g.scale(.01,.01);text(m.s,0,4.5,108,color(m,-.78),700);
   g.restore();
 }else if(distance(cap,base)>s*.6){
   text(m.s,cap.x,cap.y+s*.33,s*.3,"#ffffff",700);
 }
 if(hot){
   g.save();g.globalCompositeOperation="lighter";glow(cap,s*1.65,s*.74,m.color,.26);g.restore();
   polygon(top);g.lineWidth=2;g.strokeStyle="#ffffff";g.stroke();
 }
}
function hull(points){
 const cross=(o,a,b)=>(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x);
 const side=list=>{let s=[];for(const p of list){while(s.length>1&&cross(s.at(-2),s.at(-1),p)<=0)s.pop();s.push(p)}s.pop();return s};
 const list=[...points].sort((a,b)=>a.x-b.x||a.y-b.y);
 return side(list).concat(side(list.reverse()));
}
function compareGrid(){
 const back=0;
 if(Math.abs(cam.a)<.16||distance(point(0,0),point(0,0,height()*.25))<20)return;
 const left=cam.a>0?-6.85:6.85;
 const right=-left;
 for(let j=0;j<=4;j++){
   const p=point(left,back,height()*j/4),q=point(right,back,height()*j/4);
   line(p,q,"#6e91be52",.8);
   dot(p,1.4,"#9fbbdd");
   const str=axisLabel(maxValue()*j/4);
   if(p.x>31&&!small())text(str,p.x-10,p.y,13,"#afc2d8",400,"right");
 }
}
function isOver(a,b,pad=0){return a.x<b.x+b.w+pad&&a.x+a.w+pad>b.x&&a.y<b.y+b.h+pad&&a.y+a.h+pad>b.y}
function localBox(div){
 const r=div.getBoundingClientRect(),s=canvas.getBoundingClientRect();
 return {x:r.x-s.x,y:r.y-s.y,w:r.width,h:r.height};
}
function callouts(){
 const compact=small(),unit=clamp(Math.min(W/1360,H/632),.83,1.31);
 const fs=compact?12:Math.round(15.5*unit),vs=compact?15:Math.round(23*unit);
 const obstacles=[localBox(el("tools")),localBox(el("settings"))];
 if(lineage)obstacles.push(localBox(el("ancestry")));
 const surface=compare?[]:surfaceHits.filter(cell=>!cell.m.id).map(cell=>lerp(cell.poly[0],cell.poly[2],.5));
 const avoid=models.map(m=>{
   const {cap:p,base:b,sz:s,w}=m.geo;
   return {x:Math.min(p.x,b.x)-s*w*.86,y:p.y-s*w*.63,w:s*w*1.72+Math.abs(p.x-b.x),h:Math.max(8,b.y-p.y)+s*w*1.09};
 });
 const order=compare?models:[models[1],models[3],models[4],models[2],models[0],models[5]];
 for(const m of order){
   if(!compare&&cam.d>.997&&hover!==m)continue;
   const {cap:p,sz:s,w}=m.geo;
   if(p.x< -10||p.x>W+10||p.y< -10||p.y>H+10)continue;
   const hot=hover===m;
   const title=compact&&(compare||W<390)?m.s+suffix(m):m.name+suffix(m),str=display(m);
   g.font="700 "+fs+"px DM, sans-serif";const tw=g.measureText(title).width;
   g.font="700 "+vs+"px DM, sans-serif";const vw=g.measureText(str).width;
   let width=Math.ceil(Math.max(tw,vw))+8,bh=vs+fs+6;
   const dy=s*w*(cam.d+.18)+(compact?12:21),dx=s*w*1.3+(compact?10:W<975?14:29);
   const upper=[0,-dy-bh*.5],upperR=[dx+width*.5,-dy-bh*.45],upperL=[-dx-width*.5,-dy-bh*.45];
   const left=[-dx-width*.5,-5],right=[dx+width*.5,-5],ll=[-dx-width*.5,dy+bh*.6],lr=[dx+width*.5,dy+bh*.6];
   let choices=[upper,upperL,upperR,left,right,ll,lr];
   if(!compare){
     if(m.n===2)choices=[upper,upperL,left,upperR,right,ll,lr];
     if(m.n===6)choices=[upperL,upper,left,upperR,right,ll,lr];
     if(m.n===10)choices=[upperR,right,upper,upperL,lr,left,ll];
     if(m.n===18)choices=metric==="input"||W<975?[right,lr,left,ll,upperR,upperL,upper]:[lr,right,left,ll,upperR,upperL,upper];
     if(m.n===1)choices=[upper,upperR,upperL,right,left,lr,ll];
     if(m.n===22)choices=[upperR,upper,upperL,right,left,lr,ll];
     if(compact&&m.n===22&&value(m)==null)choices=[[16,-55],[39,-68],upper,upperR,upperL];
     if(cam.d>.985&&Math.abs(cam.b)<.08){
       if(m.n===2)choices=[upper,upperL,upperR,right,left,ll,lr];
       if(m.n===10)choices=[right,upperR,lr,left,upper];
       if(m.n===18)choices=[lr,right,ll,upperR,left,upper];
     }
   }
   let best=Infinity,box;
   for(let k=0;k<6;k++){
     choices.forEach(([ox,oy],index)=>{
       const nx=p.x+ox*(1+k*.39),ny=p.y+oy*(1+k*.50);
       const bx=clamp(nx-width*.5,5,W-width-6),by=clamp(ny-bh*.5,6,H-bh-(compact?50:28));
       const candidate={x:bx,y:by,w:width,h:bh};
       const ex=bx+width/2,ey=by+bh/2;
       let cost=k*16+index*5+Math.hypot(ex-nx,ey-ny)*.84+Math.hypot(ex-p.x,ey-p.y)*(compact?.28:.028);
       for(const obs of obstacles){
         if(isOver(obs,candidate,7)){cost+=5000;continue}
         // Prefer leaders that reach the cap without crossing another label.
         for(let step=1;step<7;step++){
           const rx=mix(p.x,ex,step/7),ry=mix(p.y,ey,step/7);
           if(rx>obs.x-3&&rx<obs.x+obs.w+3&&ry>obs.y-4&&ry<obs.y+obs.h+4){cost+=90;break}
         }
       }
       for(const col of avoid)if(isOver(col,candidate,5))cost+=280;
       for(const spot of surface)if(spot.x>bx-7&&spot.x<bx+width+7&&spot.y>by-6&&spot.y<by+bh+7){cost+=125;break}
       if(ex<5||ey<3)cost+=1000;
       if(cost<best){box=candidate;best=cost}
     });
   }
   if(!box||best>=5000)continue;
   obstacles.push(box);labelHits.push({...box,m});
   const mid=xy(box.x+width/2,box.y+bh/2),vx=mid.x-p.x,vy=mid.y-p.y;
   let end,start,elbow,align,tx;
   if(Math.abs(vx)<width*.48){
     end=xy(mid.x,mid.y+(vy<0?1:-1)*(bh*.5+4));
     start=offset(p,0,-s*w*cam.d*.78);
     elbow=lerp(start,end,.65);align="center";tx=mid.x;
   }else{
     const side=Math.sign(vx);
     end=xy(mid.x-side*(width*.5+3),mid.y);
     start=offset(p,side*s*w*.72,Math.sign(vy)*s*w*cam.d*.51);
     elbow=offset(end,-side*clamp(Math.abs(end.x-start.x)*.46,6,26),0);
     align=side>0?"left":"right";tx=mid.x-side*(width*.5-4);
   }
   g.save();g.lineWidth=hot?1.8:1.15;
   polygon([start,elbow,end],false);g.strokeStyle=color(m,.15,.87);g.stroke();
   glow(start,8,8,m.color,.75);dot(start,2.55,"#e7faff");dot(end,1.7,color(m,.42));
   if(best>120)glow(mid,width*1.25,bh*1.35,[2,7,17],.97);
   g.shadowColor="#020711";g.shadowBlur=6;
   if(hot)glow(mid,width*1.32,bh*1.4,m.color,.16);
   text(title,tx,box.y+fs*.56,fs,"#ecf3ff",700,align);
   text(str,tx,box.y+fs+vs*.59+3,vs,color(m,hot?.46:.18),700,align);
   g.restore();
 }
}
function drawLineage(){
 g.save();
 for(const child of descendants){
   const parent=parentOf(child),a=parent.geo.cap,b=child.geo.cap;
   const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
   if(len<18)continue;
   // Bow the connectors away from the bars, even as the camera rotates.
   const bend=Math.min(65,len*.24)*(dx<0?1:-1);
   const cx=(a.x+b.x)/2-bend*dy/len,cy=(a.y+b.y)/2+bend*dx/len;
   const departure=Math.atan2(cy-a.y,cx-a.x);
   const shift=Math.min(len*.22,parent.geo.sz*parent.geo.w*.87);
   const start=offset(a,shift*Math.cos(departure),shift*Math.sin(departure));
   const angle=Math.atan2(b.y-cy,b.x-cx);
   const inset=Math.min(len*.22,Math.max(7,child.geo.sz*child.geo.w));
   const end=offset(b,-inset*Math.cos(angle),-inset*Math.sin(angle));
   const ink=color(child,.32),outline="#07111eee";
   g.beginPath();g.moveTo(start.x,start.y);g.quadraticCurveTo(cx,cy,end.x,end.y);
   g.lineWidth=5;g.strokeStyle=outline;g.stroke();
   g.lineWidth=2;g.strokeStyle=ink;g.stroke();
   dot(start,4,outline);dot(start,2.6,color(parent,.3));
   const wing=t=>offset(end,-10*Math.cos(angle+t),-10*Math.sin(angle+t));
   face([end,wing(.47),wing(-.47)],ink,outline,1);
 }
 g.restore();
}
function render(){
 const topMode=goal.pitch>Math.PI/2-.001;
 if(el("top").textContent!==(topMode?"3D":"Top")){
   el("top").textContent=topMode?"3D":"Top";
   el("top").title=topMode?"Return to 3D":"View from above";
   el("top").setAttribute("aria-label",el("top").title);
 }
 g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
 g.lineJoin="round";g.lineCap="round";
 attitude(view.yaw,view.pitch);
 fit();surfaceHits=[];labelHits=[];pickBars=[];
 ground();
 if(compare)compareGrid();
 const d=m=>{const [x,z]=place(m);return cam.b*x+cam.a*z};
 for(const m of [...liveCells()].sort((m,n)=>d(m)-d(n)))tile(m);
 for(const m of models){
   const [x,z]=place(m),h=(heights[m.rank]??0)*height();
   const w=compare?.55:.337,cap=point(x,z,h);
   m.geo={x,z,w,cap,sz:scale*cap.k,height:h,base:point(x,z)};
 }
 for(const m of [...models].sort((m,n)=>d(m)-d(n))){
   if(value(m)==null)unscored(m);
   else{compareOutline(m);column(m)}
 }
 if(lineage)drawLineage();
 callouts();
}

function askFrame(){if(!frame)frame=requestAnimationFrame(animate)}
function animate(now){
 frame=0;const dt=Math.min(60,now-last||16);last=now;
 let more=false;
 if(spin){goal.yaw-=dt*.000225;more=true}
 const factor=motion.matches?1:1-Math.exp(-dt/92);
 for(const key of Object.keys(goal)){
   if(Math.abs(view[key]-goal[key])>.00015){view[key]=mix(view[key],goal[key],factor);more=true}
   else view[key]=goal[key];
 }
 for(const m of models){
   const h=heights[m.rank],q=ratio(m);
   if(q==null||h==null){heights[m.rank]=q;continue}
   if(Math.abs(h-q)>.0005){heights[m.rank]=mix(h,q,motion.matches?1:1-Math.exp(-dt/136));more=true}
   else heights[m.rank]=q;
 }
 render();
 if(more)askFrame();
}
function resize(){
 setHover(null);
 const box=canvas.getBoundingClientRect();W=box.width;H=box.height;
 dpr=Math.min(window.devicePixelRatio||1,2.25);
 canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
 if(!view){goal=baseView();view={...goal}}
 askFrame();
}
function hit(p){
 for(const b of labelHits)if(isOver({x:p.x,y:p.y,w:1,h:1},b,5))return b.m;
 function inside(poly){
   let yes=false;
   for(let i=0,j=poly.length-1;i<poly.length;j=i++){
     const a=poly[i],b=poly[j];
     if((a.y>p.y)!==(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)yes=!yes;
   }
   return yes;
 }
 for(const group of [pickBars,surfaceHits])for(let i=group.length-1;i>=0;i--)if(inside(group[i].poly))return group[i].m;
 return null;
}
function setHover(m){
 if(m===hover)return;
 hover=m;
 for(const entry of models)entry.button.classList.toggle("lit",m===entry);
 canvas.style.cursor=m&&m.n?"pointer":"";
 atomRenderer.stop(el("tooltip"));
 el("tooltip").hidden=true;
 askFrame();
}
function stopOrbit(){
 spin=false;setPressed(el("spin"),false);el("spin").title="Auto-rotate";el("spin").textContent="Orbit";
}
function reset(overhead=false){
 stopOrbit();
 const next=baseView();
 if(overhead){next.pitch=Math.PI/2;next.yaw=0}
 next.yaw+=Math.round((view.yaw-next.yaw)/(2*Math.PI))*Math.PI*2;
 goal=next;setHover(null);askFrame();
}
function zoom(f){
 goal.zoom=clamp(goal.zoom*f,.38,5.75);askFrame();
}
let tipW=0,tipH=0;
function showTip(m,p,touch=false){
 setHover(m);
 if(!m)return;
 const tip=el("tooltip");
 if(tip.hidden){
   tip.classList.toggle("preview",!!m.n);
   if(m.n){
     tip.innerHTML='<div class="atomTitle"><strong>'+m.name+'</strong><span>'+m.s+'-'+m.isotope+'</span>'+
       stability(m)+'</div>'+
       atomCanvas(m)+'<div class="atomCounts">'+
       '<span><i class="proton"></i>'+m.n+' p⁺</span><span><i class="neutron"></i>'+(m.isotope-m.n)+' n⁰</span>'+
       '<span><i class="electron"></i>'+m.n+' e⁻</span></div>'+
       decayInfo(m)+'<div class="atomFacts">No. '+m.n+' · '+m.category+(m.mass?' · '+m.mass+' u':'')+
       (m.state==="Unknown"?'':' · '+m.state+' at 20 °C')+'</div><div class="atomFact">'+m.fact+'</div>';
   }else tip.textContent=m.name+" · "+m.s;
   if(m.id){
     tip.innerHTML+='<div class="modelSummary" style="color:'+color(m)+'">Gemini '+m.name+suffix(m)+
       ' · '+benchmarkName()+' '+filledName(m,benchmark)+'</div>';
   }
   tip.hidden=false;
   if(m.n)atomRenderer.start(tip.querySelector("canvas"),m);
   tipW=tip.offsetWidth;tipH=tip.offsetHeight;
 }
 const rect=canvas.getBoundingClientRect();
 const px=p.x+rect.left,py=p.y+rect.top,gap=touch?28:20;
 const x=px+gap+tipW<=innerWidth-8?px+gap:px-gap-tipW;
 const y=py-tipH*.48;
 tip.style.transform="translate("+clamp(x,8,innerWidth-tipW-8)+"px,"+clamp(y,8,innerHeight-tipH-8)+"px)";
}
document.addEventListener("pointerdown",e=>{
 if(e.target!==canvas)setHover(null);
});
const pointers=new Map();
const local=e=>{const r=canvas.getBoundingClientRect();return xy(e.clientX-r.left,e.clientY-r.top)};
function trackStart(p,pan,used){
 const pts=[...pointers.values()];
 drag={p,pan,used,initial:{...view},pair:pts.length===2,span:pts.length===2?distance(...pts):0,mid:pts.length===2?lerp(...pts,.5):null};
}
canvas.addEventListener("pointerdown",e=>{
 if(e.button>2||pointers.size>=2)return;
 const p=local(e);pointers.set(e.pointerId,p);
 canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);
 stopOrbit();setHover(null);
 goal={...view};
 trackStart(p,e.shiftKey||e.button!==0,pointers.size>1);
 canvas.classList.add("dragging");
});
canvas.addEventListener("pointermove",e=>{
 const p=local(e);
 if(!drag){
   if(e.pointerType!=="mouse"||spin||dialog.open)return;
   showTip(hit(p),p);
   return;
 }
 if(!pointers.has(e.pointerId))return;
 pointers.set(e.pointerId,p);
 const old=drag.initial;
 if(drag.pair){
   const pts=[...pointers.values()],mid=lerp(...pts,.5);
   goal.zoom=clamp(old.zoom*distance(...pts)/Math.max(1,drag.span),.38,5.75);
   goal.dx=old.dx+mid.x-drag.mid.x;goal.dy=old.dy+mid.y-drag.mid.y;
 }else{
   let dx=p.x-drag.p.x,dy=p.y-drag.p.y;
   if(!drag.used&&Math.hypot(dx,dy)<3)return;
   drag.used=true;
   if(drag.pan){goal.dx=old.dx+dx;goal.dy=old.dy+dy}
   else{goal.yaw=old.yaw-dx*.0068;goal.pitch=clamp(old.pitch+dy*.0058,.055,Math.PI/2)}
 }
 view={...goal};askFrame();
});
function pointerEnd(e){
 if(!pointers.has(e.pointerId))return;
 pointers.delete(e.pointerId);
 if(pointers.size){trackStart([...pointers.values()][0],false,true);return}
 const wasClick=drag&&!drag.used&&!drag.pan;
 drag=null;canvas.classList.remove("dragging");
 if(wasClick&&e.type==="pointerup"){
   const m=hit(local(e));
   if(m?.n)showElement(m);
   else if(m&&e.pointerType!=="mouse")showTip(m,local(e),true);
 }
}
["pointerup","pointercancel","lostpointercapture"].forEach(event=>canvas.addEventListener(event,pointerEnd));
canvas.addEventListener("pointerleave",e=>{if(!drag&&e.pointerType==="mouse")setHover(null)});
canvas.addEventListener("contextmenu",e=>e.preventDefault());
canvas.addEventListener("wheel",e=>{
 e.preventDefault();setHover(null);
 zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode===1?17:1),-200,200)*.00145));
},{passive:false});
canvas.ondblclick=e=>{if(!hit(local(e))?.id)reset()};
el('plus').onclick=()=>zoom(1.24);
el('minus').onclick=()=>zoom(1/1.24);
el('home').onclick=()=>reset();
el('top').onclick=()=>reset(goal.pitch<Math.PI/2-.001);
el("lineage").onclick=()=>{
 lineage=!lineage;
 setPressed(el("lineage"),lineage);
 el("lineage").title=lineage?"Hide model lineage":"Show model lineage";
 el("stage").classList.toggle("showLineage",lineage);
 const legend=el("ancestry");
 legend.hidden=!lineage;
 legend.innerHTML="";
 if(lineage){
   for(const root of models.filter(m=>!parentOf(m)&&descendants.some(c=>parentOf(c)===m))){
     const chain=document.createElement("span");
     for(let m=root;m;m=descendants.find(c=>parentOf(c)===m)){
       if(chain.childNodes.length)chain.append(" → ");
       const label=document.createElement("b");
       label.style.color=color(m,.24);label.textContent=m.name;
       chain.append(label);
     }
     legend.append(chain);
   }
 }
 setHover(null);askFrame();
};
el('spin').onclick=()=>{
 if(spin)stopOrbit();
 else{spin=true;setHover(null);setPressed(el("spin"),true);el("spin").title="Pause rotation";el("spin").textContent="Pause";askFrame()}
};

all("[data-metric]").forEach(b=>b.onclick=()=>{metric=b.dataset.metric;populate();askFrame()});
all("[data-layout]").forEach(b=>b.onclick=()=>{
 const next=b.dataset.layout==="compare";
 if(next===compare)return;
 compare=next;populate();reset();
});
document.addEventListener("keydown",e=>{
 if(dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==="SELECT")return;
 switch(e.key){
   case "ArrowUp":goal.pitch=clamp(goal.pitch+.11,.055,Math.PI/2);break;
   case "ArrowDown":goal.pitch=clamp(goal.pitch-.11,.055,Math.PI/2);break;
   case "ArrowLeft":goal.yaw+=.15;break;
   case "ArrowRight":goal.yaw-=.15;break;
   case "+":case "=":zoom(1.2);break;
   case "-":case "_":zoom(1/1.2);break;
   case "r":case "R":reset();break;
   case "Escape":stopOrbit();setHover(null);break;
   default:return;
 }
 e.preventDefault();setHover(null);askFrame();
});
function fullState(){
 const active=!!document.fullscreenElement;
 el("full").title=active?"Exit fullscreen":"Enter fullscreen";
 el("full").setAttribute("aria-label",el("full").title);
 el("full").textContent=active?"Exit":"Full screen";
}
el("full").onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{el("full").hidden=true}
};
document.addEventListener("fullscreenchange",fullState);
el("full").hidden=!document.fullscreenEnabled;
fullState();
document.querySelector(".dismiss").textContent="×";
el("spin").textContent="Orbit";
el("top").textContent="Top";
el("home").textContent="Reset";
el("plus").textContent="+";
el("minus").textContent="−";
populate();resize();
new ResizeObserver(resize).observe(canvas);
document.fonts.ready.then(askFrame);
