"use strict";
// Schematic neutral atoms. Shell occupancy is data, trajectories are illustrative.
const atomRenderer=(()=>{
 const tau=2*Math.PI;
 const views=new WeakMap();
 const lattice=[];
 // Closest sites of a face-centred cubic lattice, in units of one sphere radius.
 for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++)for(let k=-9;k<=9;k++){
   if((i+j+k)%2===0)lattice.push([i*Math.SQRT2,j*Math.SQRT2,k*Math.SQRT2]);
 }
 const length=([x,y,z])=>Math.hypot(x,y,z);
 lattice.sort((a,b)=>length(a)-length(b));
 function cluster(m){
   const sites=lattice.slice(0,m.isotope);
   const center=[0,1,2].map(axis=>sites.reduce((sum,p)=>sum+p[axis],0)/sites.length);
   const particles=sites.map((p,i)=>({
     coordinates:p.map((v,k)=>v-center[k]),
     proton:Math.ceil((i+1)*m.n/sites.length)>Math.ceil(i*m.n/sites.length)
   }));
   const extent=1+Math.max(...particles.map(p=>length(p.coordinates)));
   return {particles,radius:Math.min(39,20+6*Math.cbrt(sites.length))/extent};
 }
 // Bake the specular highlights and edge lighting once for every view.
 function sprite(stops){
   const image=document.createElement("canvas");
   image.width=image.height=128;
   const c=image.getContext("2d");
   const paint=c.createRadialGradient(41,32,1,64,64,64);
   for(const [t,col] of stops)paint.addColorStop(t,col);
   c.fillStyle=paint;c.beginPath();c.arc(64,64,64,0,tau);c.fill();
   return image;
 }
 const warm=sprite([[0,"#fff9e2"],[.14,"#ffc5a0"],[.43,"#ff7658"],[.75,"#bd3035"],[.94,"#711632"],[1,"#ffb19d"]]);
 const cool=sprite([[0,"white"],[.15,"#e4f2ff"],[.45,"#a4b8dd"],[.77,"#52648e"],[.95,"#212950"],[1,"#b3cbff"]]);
 function start(canvas,m){
   const c=canvas.getContext("2d");
   const {particles,radius}=cluster(m);
   const badge=canvas.parentElement.querySelector(".unstable");
   const shells=m.shells.map((count,i)=>({
     count, radius:m.shells.length===1?101:62+42*i/(m.shells.length-1),
     speed:(i%2?-1:1)*1.58/(1+.24*i),angle:i*2.08-.36
   }));
   let time=0,last=0,frame=0,paused=motion.matches;
   function paint(){
     const w=canvas.clientWidth,h=canvas.clientHeight;
     if(!w||!h)return;
     const pixel=Math.min(2.5,window.devicePixelRatio||1);
     if(canvas.width!==Math.round(w*pixel)||canvas.height!==Math.round(h*pixel)){
       canvas.width=Math.round(w*pixel);canvas.height=Math.round(h*pixel);
     }
     const scale=Math.min(canvas.width/242,canvas.height/228);
     c.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2);
     c.clearRect(-canvas.width/scale,-canvas.height/scale,2*canvas.width/scale,2*canvas.height/scale);
     function circle(x,y,r,fill){
       c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=fill;c.fill();
     }
     function bloom(x,y,r,color){
       const light=c.createRadialGradient(x,y,0,x,y,r);
       light.addColorStop(0,color);light.addColorStop(1,"transparent");
       circle(x,y,r,light);
     }
     bloom(0,0,123,"#237fff4a");
     // A faint halo around each plane gives the orbit a soft edge.
     c.save();
     c.globalCompositeOperation="lighter";
     for(const [i,s] of shells.entries()){
       const minor=s.radius*(.57+.12*Math.sin(time*.56+i*1.6));
       c.beginPath();c.ellipse(0,0,s.radius,minor,s.angle+.18*Math.sin(time*.49+i),0,tau);
       c.strokeStyle="#268bee0a";c.lineWidth=7;c.stroke();
       c.strokeStyle="#64d8ff11";c.lineWidth=2.5;c.stroke();
     }
     c.restore();
     bloom(0,0,56,"#f759453d");
     // Split each orbital plane at its depth crossings so the nucleus occludes the far side.
     function orbits(front){
       for(const [i,s] of shells.entries()){
         const tilt=s.angle+.18*Math.sin(time*.49+i);
         const minor=s.radius*(.57+.12*Math.sin(time*.56+i*1.6));
         c.save();c.rotate(tilt);
         const from=front?0:Math.PI;
         c.beginPath();c.ellipse(0,0,s.radius,minor,0,from,from+Math.PI);
         c.lineWidth=front?.85:.65;c.strokeStyle=front?"#79daff80":"#81adff50";c.stroke();
         const tail=Math.min(1.32,5.6/s.count);
         for(let j=0;j<s.count;j++){
           const a=s.angle+time*s.speed+tau*j/s.count;
           const depth=Math.sin(a);
           if((depth>=0)!==front)continue;
           const x=s.radius*Math.cos(a),y=minor*depth;
           const r=(s.count>12?1.88:3.05)*(1+.27*depth);
           const direction=Math.sign(s.speed);
           for(let k=0;k<12;k++){
             c.beginPath();
             c.ellipse(0,0,s.radius,minor,0,a-direction*tail*(k+1)/12,a-direction*tail*k/12,direction<0);
             c.lineWidth=r*(1-k/13);
             c.strokeStyle="rgba(88,222,255,"+((front?.66:.38)*(1-k/12)**2)+")";c.stroke();
           }
           bloom(x,y,r*5.2,"#19bcffbb");
           circle(x,y,r,front?"#59e8ff":"#4eb8ec");circle(x,y,r*.61,front?"white":"#ceefff");
         }
         c.restore();
       }
     }
     // All isotope previews use the same illustrative clock, independent of half-life.
     const cycle=(time+.36)/2.85;
     const event=Math.floor(cycle),phase=cycle-event;
     const pulse=(.5+.5*Math.cos(tau*(phase-.09)))**5;
     if(m.decay){
       badge.style.setProperty("--pulse",pulse.toFixed(3));
       bloom(0,0,85+23*pulse,"rgba(255,131,18,"+(.36+.43*pulse)+")");
       c.save();
       c.globalCompositeOperation="lighter";
       for(let i=0;i<2;i++){
         const t=phase*1.65-i*.17;
         if(t<0||t>=1)continue;
         const radius=32+79*(1-(1-t)**1.55);
         c.globalAlpha=(1-t)**1.3*(i?.54:1);
         c.beginPath();c.arc(0,0,radius,0,tau);
         c.strokeStyle="#ff971625";c.lineWidth=7;c.stroke();
         c.strokeStyle="#ffbc5bb0";c.lineWidth=1.35;c.stroke();
       }
       c.restore();
     }
     orbits(false);
     const yaw=time*.32+.55,pitch=.42+.22*Math.sin(time*.43);
     const cos=Math.cos(yaw),sin=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
     for(const p of particles){
       const [x,y,z]=p.coordinates,d=z*cos-x*sin;
       p.x=(x*cos+z*sin)*radius;p.y=(y*cp-d*sp)*radius;p.z=(d*cp+y*sp)*radius;
     }
     particles.sort((a,b)=>a.z-b.z);
     for(const p of particles){
       const r=radius*1.075;
       c.globalAlpha=Math.min(1,.94+p.z*.009);
       c.drawImage(p.proton?warm:cool,p.x-r,p.y-r,2*r,2*r);
     }
     c.globalAlpha=1;
     orbits(true);
     if(m.decay){
       c.save();
       c.globalCompositeOperation="lighter";
       bloom(0,0,48,"rgba(255,146,26,"+(.12+.26*pulse)+")");
       // Show a single representative event, then return to the parent isotope.
       const t=phase/.34;
       if(t<1){
         const capture=m.decay==="EC"||m.decay==="EC+B+";
         const split=m.decay==="SF";
         const alpha=m.decay==="A";
         c.rotate(m.n*1.37+event*2.39996);
         c.globalAlpha=Math.min(1,t*8,(1-t)*5);
         for(let j=0;j<(split?2:1);j++){
           c.save();
           if(j)c.rotate(Math.PI);
           const x=capture?68-54*t:24+89*t;
           const tail=x+(capture?1:-1)*Math.min(38,t*92);
           const streak=c.createLinearGradient(tail,0,x,0);
           streak.addColorStop(0,"#ff800000");streak.addColorStop(.8,"#ffa329b0");streak.addColorStop(1,"#fff8ca");
           c.fillStyle=streak;
           const width=split?4:alpha?2.6:1.35;
           c.beginPath();c.moveTo(tail,0);c.lineTo(x,-width);c.lineTo(x,width);c.fill();
           bloom(x,0,15,"#ff9912eb");
           if(alpha){
             for(const dx of [-1.9,1.9])for(const dy of [-1.9,1.9])circle(x+dx,dy,1.7,"#ffefab");
           }else circle(x,0,split?4.7:2.3,"#fff9ce");
           c.restore();
         }
       }
       c.restore();
     }
   }
   function tick(now){
     if(last)time+=Math.min(64,now-last)/1000;
     last=now;paint();frame=requestAnimationFrame(tick);
   }
   const resize=new ResizeObserver(paint);
   resize.observe(canvas);
   function play(on){
     paused=!on;cancelAnimationFrame(frame);last=0;
     if(on)frame=requestAnimationFrame(tick);
     const button=canvas.parentElement.querySelector(".motionControl");
     if(button)button.textContent=(on?"Pause":"Play")+" motion";
   }
   const preference=()=>play(!motion.matches);
   motion.addEventListener("change",preference);
   views.set(canvas,{toggle:()=>play(paused),stop(){
     cancelAnimationFrame(frame);resize.disconnect();motion.removeEventListener("change",preference);
   }});
   paint();play(!paused);
 }
 return {start,stop(container){
   const canvas=container.querySelector("canvas.atomScene");
   views.get(canvas)?.stop();views.delete(canvas);
 },toggle(canvas){views.get(canvas)?.toggle()}};
})();
