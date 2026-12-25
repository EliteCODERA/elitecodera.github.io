(()=>{"use strict";
const projects = [
{
id:"multibot", name:"MULTIBOT-R V2", group:"Robotics", title:"Disaster inspection rover",
stage:"Design package", tools:["ESP32-WROVER","ESP32-CAM","FastAPI","Python"],
idea:"What could a small rover tell us before someone enters a damaged building? MULTIBOT-R is a four-wheel-drive student project for a simulated collapse site.",
work:"Anandhu S and I worked on the original Arduino rover. For V2, I split the camera and motion control between two ESP32 boards. The design brings distance, gas and motion readings into a FastAPI dashboard, while the drive controller handles local stops.",
check:"The V2 package includes firmware, wiring notes, printable parts and an assembly guide. The complete rover still needs hardware testing in a mock environment.",
icon:'<path d="M5 23v-5l5-5h15l6 6v4M3 23h30M13 13V8h10v5M18 8V5m-3 0h6M11 18h3m4 0h6M12 27h12"/><circle cx="8" cy="27" r="4"/><circle cx="28" cy="27" r="4"/>'
},
{
id:"buzzo", name:"BUZZO", group:"Robotics", title:"Magnetic whiteboard cleaner",
stage:"Bench prototype", tools:["ESP32","N20 motors","TB6612FNG","PETG"],
idea:"A board cleaner needs enough grip to climb, but too much pressure makes it harder for the wheels to turn. BUZZO is my attempt to balance those forces on a steel-backed whiteboard.",
work:"I chose a back-and-forth cleaning path, two geared motors and a snap-fit shell. The V7 design has six magnet pockets and two circular displays. I revised the shell fit and added small test pieces so I can check the latch before printing a whole body.",
check:"I ran the motors on the bench and saw steadier motion after adding capacitors. Grip, edge detection and a complete vertical cleaning run still need testing. The 3D viewer uses the V7 CAD file with illustrative finishes and eyes.",
icon:'<rect x="3.5" y="9" width="29" height="21" rx="6"/><path d="M18 9V5M2 17v5m32-5v5M13 25h10"/><circle cx="18" cy="4.5" r="1.5"/><circle cx="12" cy="18" r="2.6"/><circle cx="24" cy="18" r="2.6"/>'
},
{
id:"titan", name:"Titan", group:"AI & Software", title:"Desktop voice assistant",
stage:"Desktop build", tools:["Python","NVIDIA Nemotron","Flutter"],
idea:"I wanted to talk to my computer while working with both hands, then switch back to typing without changing assistants.",
work:"I built the desktop experience around voice and text input, then worked on clearer speech, microphone handling and interruptions. A separate mobile gateway explores phone access with its own chat session.",
check:"I’ve used the desktop voice and text modes. The phone interface is a preview, and the Android build still needs an end-to-end test.",
icon:'<path d="M2.5 15.5v5M7 11v14m4.5-18v22M16 13v10m4.5-20v30M25 9v18m4.5-14v10m4-8v6"/>'
},
{
id:"northstar", name:"NORTHSTAR", group:"Web", title:"Smash-burger diner website",
stage:"Interactive demo", tools:["HTML","CSS","JavaScript","GSAP"],
idea:"A fictional Kochi burger diner gave me a place to experiment with a bold restaurant identity, motion and mobile navigation.",
work:"I designed the menu around category filters, added a gallery and built a reservation flow. On desktop, the cursor and images respond to movement. On touchscreens, the menu and filters work without a hover state.",
check:"The site is a frontend demo for GitHub Pages. The reservation form checks entries locally. Bookings stay in the browser.",
icon:'<path d="M4 16C4 3 32 3 32 16H4Zm0 10h28a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM3 20l5 2 5-2 5 2 5-2 5 2 5-2M12 11h1m4-2h1m5 2h1"/>'
},
{
id:"follower", name:"Line Follower", group:"Robotics", title:"Competition track robot",
stage:"Competition build", tools:["STM32 Blue Pill","L298N","IR array","C++"],
idea:"I wanted a small robot to follow a strip of tape through turns without wasting speed on straight sections.",
work:"I paired eight infrared sensors with a Blue Pill controller and a 3D-printed chassis. The firmware estimates how far the line is from the centre and uses that error to adjust left and right motor speeds.",
check:"I prepared versions for serial calibration and automatic start. The competition setup can start after a three-second delay without a laptop connected.",
icon:'<path d="M6 30V20a6 6 0 0 1 6-6h12a5 5 0 1 0-5-5M3 27h6m-6-4h6M18 24h14M19 21v7m4-7v7m4-7v7m4-7v7"/>'
},
{
id:"marketmind", name:"MarketMind AI", group:"AI & Software", title:"Stock research assistant",
stage:"Phase 1", tools:["Python","SQLite","SQLAlchemy","yfinance"],
idea:"I wanted one local research database for Indian and US stocks, with any future order requiring my approval.",
work:"I started with the data layer. It validates daily price records, converts timestamps to UTC, keeps the original currencies and updates a matching record when the same interval is imported again.",
check:"Phase 1 covers ingestion and storage. Local sample checks passed for timestamp and market validation, and the same record inserted twice produced one row. Broker connections and order execution are outside this build.",
icon:'<path d="M4 4v27h28M11 12v14m7-20v17m7-13v18M8 16h6v6H8zm7-6h6v8h-6zm7 5h6v8h-6z"/>'
},
{
id:"castle", name:"Castle Rental Bot", group:"AI & Software", title:"Discord equipment rentals",
stage:"Version 1", tools:["discord.py","Python","SQLite","Wispbyte"],
idea:"In our game community, valuable gear moved between players faster than we could keep track of it. I built a Discord bot to make borrowing easier to manage.",
work:"The bot records rentals and displays current activity in a live dashboard. I added a priority leaderboard and worked through a bug where fractional activity values were being handled incorrectly.",
check:"I built the first version and set up hosting on Wispbyte. The rental service has since closed.",
icon:'<path d="M4 31h28M6 31V18l-2-3V6h5v5h5V6h8v5h5V6h5v9l-2 3v13M6 18h24M14 31v-5a4 4 0 1 1 8 0v5"/>'
},
{
id:"warehouse", name:"Modular AMR", group:"Robotics", title:"Reconfigurable warehouse robot",
stage:"Team proposal", tools:["ROS","SLAM","RFID","CAD"],
idea:"Could a warehouse use the same mobile base to move boxes, lift a load and scan inventory?",
work:"With Team CODEX, I explored a shared drive platform and a physical docking interface for interchangeable tools. RFID and visual markers would identify the attached module so the controller could choose the right behaviour.",
check:"Our Smart India Hackathon 2026 proposal for SIH26112 describes the architecture and a staged prototype. Physical docking and autonomous navigation are design goals.",
icon:'<path d="m18 3 11 6v12l-11 6-11-6V9zm0 12 11-6M18 15 7 9m11 6v12M4 23v3l14 7 14-7v-3M12 6l11 6"/>'
},
{
id:"blink", name:"Project B L I N K", group:"AI & Software", title:"Mini assistant powered by Titan",
stage:"Titan integration", tools:["Titan","AI assistants"],
idea:"B L I N K is a smaller way to use Titan, my desktop AI assistant.",
workLabel:"How they fit together",
work:"I designed B L I N K as the part you interact with. Titan handles the requests behind it. That lets me work on a compact assistant without building a second AI system.",
related:"titan",
icon:'<path d="M3 18c4-7 9-10 15-10s11 3 15 10c-4 7-9 10-15 10S7 25 3 18Z"/><circle cx="18" cy="18" r="5"/><path d="M18 3v2M9 5l1.5 2M27 5l-1.5 2M18 31v2"/>'
},
{
id:"satellite", name:"Super Satellite Antenna", group:"Electronics", title:"Light-based satellite communication",
stage:"System design", tools:["Optical communication","Arduino Uno R3","LDR"],
idea:"Could a ground station read a satellite signal by measuring changes in light?",
workLabel:"Signal path",
work:"My design converts an electrical signal into pulses of light. At the receiving end, a light-dependent resistor senses changes in brightness. An Arduino Uno reads those changes and displays the values on a serial monitor.",
icon:'<g transform="rotate(-38 18 18)"><rect x="13" y="11" width="10" height="14" rx="2"/><path d="M13 18h-3m13 0h3M2 12h8v12H2zm24 0h8v12h-8zM6 12v12m24-12v12M2 18h8m16 0h8M18 11V8m-5-4a5 5 0 0 0 10 0M16 25v4h4v-4M15 32h6"/></g>'
},
{
id:"saver", name:"Automatic Electricity Saver", group:"Electronics", title:"ESP32 and circuit breakers",
stage:"Automation design", tools:["ESP32","Circuit breakers","Energy management"],
idea:"I wanted a way to cut unnecessary electricity use when equipment is left on.",
workLabel:"Control design",
work:"My design pairs an ESP32 controller with circuit breakers. The goal is for the controller to identify when power is no longer needed and request a shutoff automatically.",
icon:'<path d="M19 3 7 20h10l-1 13 13-19H19zM11 5a15 15 0 0 0-7 19m21 7a15 15 0 0 0 7-19"/>'
},
{
id:"ble", name:"Bluetooth Serial Monitor", group:"AI & Software", also:["Web","Electronics"], title:"Browser-based electronics tool",
stage:"Web prototype", tools:["Web Bluetooth","JavaScript","Arduino"],
idea:"I wanted to read serial messages from a microcontroller without opening the full Arduino development environment.",
work:"I worked on a browser interface that connects to a compatible Bluetooth Low Energy board and presents incoming serial data on screen.",
check:"The prototype targets BLE hardware such as an ESP32 or HM-10 and a browser with Web Bluetooth support. Classic Bluetooth serial modules use a different protocol.",
icon:'<path d="M9 9l18 17-9 6V4l9 6L9 27M4 14q-3 4 0 8m27-8q3 4 0 8"/>'
}
];
;
"use strict";
const $ = (q, root = document) => root.querySelector(q);
const $$ = (q, root = document) => Array.from(root.querySelectorAll(q));
const lowMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const svg = name => '<svg aria-hidden="true" class="icon"><use href="#icon-' + name + '"/></svg>';
const glyph = p => '<svg class="line-icon" aria-hidden="true" viewBox="0 0 36 36">' + p.icon + '</svg>';
const plus = '<svg class="icon plus" aria-hidden="true"><use href="#icon-plus"/></svg>';
const clock = new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});
function setClock(){
const time = clock.format(new Date());
$("#clock").textContent = time;
$("#clock").dateTime = time;
}
setClock();
setInterval(setClock,1000);

const menu = $(".menu-toggle");
function expandNav(show) {
menu.setAttribute("aria-expanded",show);
menu.setAttribute("aria-label",show?"Close menu":"Open menu");
$(".top").classList.toggle("expanded",show);
}
menu.onclick = () => expandNav(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", e=>{if(!menu.contains(e.target))expandNav(false)});
document.addEventListener("keydown", e=>{
if(e.key==="Escape" && menu.getAttribute("aria-expanded")==="true"){expandNav(false);menu.focus()}
});
const links = $$("nav a");
const sections = links.map(a=>$(a.hash));
let scrollQueued = false;
function showPosition(){
scrollQueued=false;
let index = 0;
sections.forEach((s,i)=>{ if(s.getBoundingClientRect().top <= innerHeight*.32) index=i });
if(scrollY+innerHeight>document.documentElement.scrollHeight-5) index=sections.length-1;
links.forEach((a,i)=>{ if(index===i) a.setAttribute("aria-current","location");else a.removeAttribute("aria-current") });
}
function onScroll(){if(!scrollQueued){scrollQueued=true;requestAnimationFrame(showPosition)}}
addEventListener("scroll",onScroll,{passive:true});
addEventListener("resize",onScroll);
showPosition();

const selected = projects.slice(0,3);
$("#selected").innerHTML = selected.map(p=>`<button class="pick" data-open="${p.id}">${glyph(p)}<span><strong>${p.name}</strong><small>${p.title}</small></span>${plus}</button>`).join("");
const filters = ["All","Robotics","AI & Software","Electronics","Web"];
const list = $("#work-list");
const filterBar = $("#filters");
let visible = projects;
filters.forEach((f,i)=>{
const b=document.createElement("button");
b.textContent=f;
b.setAttribute("aria-pressed",i===0);
b.onclick=()=>{
if(b.getAttribute("aria-pressed")==="true")return;
$$("#filters button").forEach(button=>button.setAttribute("aria-pressed",button===b));
visible=i===0?projects:projects.filter(p=>p.group===f||p.also?.includes(f));
displayProjects();
list.dispatchEvent(new Event("projects-rendered"));
};
filterBar.append(b);
});
function displayProjects(){
$("#count").textContent=visible.length+(visible.length===1?" project":" projects");
list.innerHTML=visible.map(p=>`
<button class="project-card" data-open="${p.id}">
<span class="card-top">${glyph(p)}${plus}</span>
<span class="project-title">${p.name}</span>
<span class="tagline">${p.title}</span>
<span class="stage">${p.stage}</span>
</button>`).join("");
}
displayProjects();
const projectDialog = $("#project-dialog");
function projectMedia(id) {
if (id==="northstar") return `<figure class="sample">
<a href="assets/northstar.png" target="_blank" rel="noopener" title="Open full-size image">
<img src="assets/northstar.png" alt="NORTHSTAR burger diner homepage concept">
<span>${svg("expand")}<span class="sr-only">Open full-size image in a new tab</span></span>
</a>
<figcaption>Homepage concept</figcaption>
</figure>`;
return "";
}
function projectExtra(id) {
if (id==="follower") return `<figure class="sample reel">
<video src="assets/line.mp4" poster="assets/line.jpg" preload="metadata" controls muted playsinline aria-label="Chasing the Line. Silent animation of a line follower steering with two motors."></video>
<figcaption>Chasing the Line · A steering animation by Cerevon Industries</figcaption>
</figure>`;
return "";
}
projectDialog.addEventListener('close',()=>{$("video",projectDialog)?.pause()});
let cycle=[], current;
function showProject(id,sequence){
current=projects.find(p=>p.id===id);
if(!current)return;
cycle=sequence;
$("#next").hidden=cycle.length<2;
const p=current;
$("#case-category").innerHTML='<i class="red-slash"></i>'+p.group;
let action="";
if(id==="buzzo")action='<a class="btn bare" id="see-3d" href="#model">'+svg("layers")+"Explore 3D model</a>";
if(p.related){
const related=projects.find(item=>item.id===p.related);
if(related)action='<button class="btn bare" data-open="'+related.id+'">Explore '+related.name+svg("plus")+'</button>';
}
$("#case-body").innerHTML=`
<div class="case-icon">${id==="titan"?'<img src="assets/titan.png" width="78" height="78" alt="">':glyph(p)}<span class="stage">${p.stage}</span></div>
<h2 id="case-title">${p.name}</h2><p class="case-tagline">${p.title}</p>
${projectMedia(id)}
<p>${p.idea}</p>
<h3>${p.workLabel||"My work"}</h3><p>${p.work}</p>
${p.check?"<h3>Current status</h3><p>"+p.check+"</p>":""}
${projectExtra(id)}
<div class="tools">${p.tools.map(t=>'<span>'+t+'</span>').join("")}</div>
${action}`;
if(!projectDialog.open)projectDialog.showModal();
projectDialog.scrollTop=0;
$(".dismiss",projectDialog).focus({preventScroll:true});
if($("#see-3d"))$("#see-3d").onclick=()=>{projectDialog.close();requestAnimationFrame(()=>$("#model").scrollIntoView({block:"center"}))};
}
document.addEventListener("click",e=>{
const toggle=e.target.closest("[data-open]");
if(toggle)showProject(toggle.dataset.open,toggle.closest("#work-list")?visible:projectDialog.contains(toggle)?cycle:projects);
});
$("#next").onclick=()=>showProject(cycle[(cycle.indexOf(current)+1)%cycle.length].id,cycle);
$(".portrait-open").onclick=()=>$("#photo").showModal();
$$("dialog").forEach(d=>{
$$(".dismiss",d).forEach(el=>el.onclick=()=>d.close());
d.onclick=e=>{
if(e.target===d){
const r=d.getBoundingClientRect();
if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)d.close();
}
};
});
let clearFeedback;
$("#copy").onclick=async()=>{
const email=$(".email-group a").textContent.trim();
let copied=false;
try{await navigator.clipboard.writeText(email);copied=true}
catch{
const field=document.createElement("textarea");
field.value=email;field.style.cssText="position:fixed;top:0;left:0;opacity:0;font-size:16px";
document.body.append(field);field.select();field.setSelectionRange(0,email.length);
try{copied=document.execCommand("copy")}catch{}
field.remove();$("#copy").focus({preventScroll:true});
}
$("#feedback").textContent=copied?"Email address copied":"Select the address above to copy it.";
$("#copy span").textContent=copied?"Copied":"Copy";
clearTimeout(clearFeedback);
clearFeedback=setTimeout(()=>{$("#feedback").textContent="";$("#copy span").textContent="Copy"},2500);
};
;
(() => {
'use strict';
const canvas=document.getElementById('viewer'), wrap=canvas.parentElement;
const explode=document.getElementById('explode'), reset=document.getElementById('reset');
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
const ctx=canvas.getContext('2d',{alpha:true});
let mesh, pos, norm, ids, faces, nx, ny, nz, vx, vy, vz;
let yaw=-.46, pitch=-.44, open=0, targetOpen=0, dragging=null, pending=0, timer=0, tween=0, loaded=false;
const colors=[
[255,154,78],[255,154,78],[255,154,78],[255,154,78],[255,154,78],[255,154,78],
[245,61,49],[192,193,198],[229,226,210],[192,193,198],[229,226,210],[181,191,203],[59,63,73],
[190,190,192],[190,190,192],[34,34,37],[34,34,37],[240,185,106],[240,185,106],[43,48,61],[18,112,105],[229,230,222],
[10,14,18],[10,14,18],[178,182,192],[178,182,192],[178,182,192],[178,182,192],[178,182,192],[178,182,192]
];
const offsets=colors.map((c,i)=>{
if(i===6)return [0,0,85];
if(i===22||i===23)return [0,0,56];
if(i===12)return [0,0,-46];
if(i<6)return [0,0,-9];
if(i>=24)return [0,0,-25];
if(i===21||i===11)return [0,0,i===21?-75:-57];
if(i===17||i===18)return [i===17?-10:10,0,8];
if(i===19||i===20)return [0,0,17];
if(i===13||i===14)return [i===13?-31:31,0,0];
if(i===15||i===16)return [i===15?-49:49,0,0];
return [0,0,i===7||i===9?-15:26];
});
function load(){
if(loaded)return;
loaded=true;
const script=document.createElement('script');
script.src='assets/assembly.js';
script.onerror=()=>{
$('#model-hint span').textContent='Model unavailable';
explode.hidden=true;
reset.textContent='Retry loading';
reset.onclick=()=>{loaded=false;load()};
};
script.onload=()=>{
const s=atob(window.buzzoMesh), bytes=new Uint8Array(s.length);
for(let i=0;i<s.length;i++)bytes[i]=s.charCodeAt(i);
delete window.buzzoMesh;
mesh=new DataView(bytes.buffer).getUint32(0,true);
const shorts=new Int16Array(bytes.buffer,4,mesh*6), signed=new Int8Array(bytes.buffer,4,mesh*12);
faces=mesh<65536?new Uint16Array(bytes.buffer,4+mesh*12):new Uint32Array(bytes.buffer,4+mesh*12);
pos=new Float32Array(mesh*3);norm=new Float32Array(mesh*3);ids=new Uint8Array(mesh);
for(let i=0;i<mesh;i++){
for(let j=0;j<3;j++){pos[i*3+j]=shorts[i*6+j]/256;norm[i*3+j]=signed[i*12+6+j]/127}
ids[i]=signed[i*12+9];
}
[vx,vy,vz,nx,ny,nz]=Array.from({length:6},()=>new Float32Array(mesh));
explode.hidden=false;
$('#model-hint span').textContent='Drag to rotate';
reset.innerHTML='<svg class="icon"><use href="#icon-replay"/></svg>Reset';
reset.onclick=resetView;
queue(true);
};
document.body.append(script);
}
function draw(detail){
pending=0;
const cw=canvas.clientWidth,ch=canvas.clientHeight;
if(!cw||!ch||!mesh)return;
const ratio=Math.min(detail?Math.max(1.5,devicePixelRatio):1,Math.sqrt((detail?1240000:244000)/(cw*ch)));
const w=Math.round(cw*ratio),h=Math.round(ch*ratio);
if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
const pixels=ctx.createImageData(w,h), data=pixels.data;
const depth=new Float32Array(w*h);depth.fill(-1e4);
const ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch);
let x0=1e3,x1=-1e3,y0=1e3,y1=-1e3;
for(let i=0;i<mesh;i++){
const p=3*i,shift=offsets[ids[i]];
const x=pos[p]+open*shift[0],y=pos[p+1]+open*shift[1],z=pos[p+2]-24.7+open*shift[2];
const hZ=ca*z-sa*x;
const xR=vx[i]=ca*x+sa*z,yR=vy[i]=sb*hZ-cb*y;
vz[i]=sb*y+cb*hZ;
x0=Math.min(x0,xR);x1=Math.max(x1,xR);y0=Math.min(y0,yR);y1=Math.max(y1,yR);
const u=norm[p],v=norm[p+1],j=norm[p+2],zN=ca*j-sa*u;
nx[i]=ca*u+sa*j;ny[i]=cb*v-sb*zN;nz[i]=sb*v+cb*zN;
}
const scale=Math.min((cw*.82)/(x1-x0),(ch-135)/(y1-y0),Math.min(cw,ch)/176)*ratio;
const mx=w/2-(x1+x0)*.5*scale,my=h/2-(y1+y0)*.5*scale-8*ratio;
for(let i=0;i<mesh;i++){vx[i]=vx[i]*scale+mx;vy[i]=vy[i]*scale+my}
for(let f=0;f<faces.length;f+=3){
const a=faces[f],b=faces[f+1],c=faces[f+2],ax=vx[a],ay=vy[a],bx=vx[b],by=vy[b],cx=vx[c],cy=vy[c];
const det=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
if(det>=-.000001)continue;
const left=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),right=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)));
const top=Math.max(0,Math.ceil(Math.min(ay,by,cy))),bottom=Math.min(h-1,Math.floor(Math.max(ay,by,cy)));
if(right<left||bottom<top)continue;
const k=ids[a],color=colors[k],eye=(k===22||k===23);
const ux=(cy-ay)/det,uy=(ax-cx)/det,vx1=(ay-by)/det,vy1=(bx-ax)/det;
for(let y=top;y<=bottom;y++){
let u=(left-ax)*ux+(y-ay)*uy, v=(left-ax)*vx1+(y-ay)*vy1;
let i=y*w+left;
for(let x=left;x<=right;x++,i++,u+=ux,v+=vx1){
const t=1-u-v;
if(u<-.000005||v<-.000005||t<-.000005)continue;
const z=vz[a]*t+vz[b]*u+vz[c]*v;
if(z<depth[i])continue;
depth[i]=z;
let X=nx[a]*t+nx[b]*u+nx[c]*v,Y=ny[a]*t+ny[b]*u+ny[c]*v,Z=nz[a]*t+nz[b]*u+nz[c]*v;
const length=1/Math.sqrt(X*X+Y*Y+Z*Z+.00001);X*=length;Y*=length;Z*=length;
const lit=Math.max(0,-.48*X+.65*Y+.57*Z);
const shiny=Math.max(0,-.27*X+.395*Y+.88*Z);
const rim=Math.max(0,.91*X+.34*Y+.22*Z);
const side=Math.max(0,.38*X-.6*Y+.35*Z);
let light=.33+.64*lit+.12*side+.46*rim;
let shine=26*Math.pow(shiny,14)+20*Math.pow(rim,5)+9*Math.pow(1-Math.max(0,Z),2);
if(k===6){
const localZ=pos[3*a+2]*t+pos[3*b+2]*u+pos[3*c+2]*v;
if(localZ>47.2 && localZ<47.7){light*=.48;shine*=.3}
if(localZ>49)light*=.68;
}
let r=color[0]*light+shine,g=color[1]*light+shine,bl=color[2]*light+shine;
if(eye && pos[3*a+2]>45 && pos[3*b+2]>45 && pos[3*c+2]>45){
const ex=pos[a*3]*t+pos[b*3]*u+pos[c*3]*v-(k===22?-33.5:33.5);
const ey=pos[3*a+1]*t+pos[b*3+1]*u+pos[c*3+1]*v-16;
if(ex*ex+ey*ey<75){r=50;g=220;bl=233}
if((ex+3)*(ex+3)+(ey-3)*(ey-3)<4.8){r=241;g=254;bl=255}
}
const index=i*4;
data[index]=r;data[index+1]=g;data[index+2]=bl;data[index+3]=255;
}
}
}
if(detail){
const d=Math.max(1,Math.round(scale*1.45)), di=d*w;
const samples=[-d,d,-di,di,2*d+di,-2*d+di,-2*di-d,-2*di+d,3*d-3*di,-3*d-3*di];
for(let i=0;i<depth.length;i++){
if(depth[i]<-1000)continue;
let occ=0;
for(const j of samples){
const dist=depth[i+j]-depth[i];
if(dist>.5 && dist<26)occ+=Math.min(1,dist/4)*(1-dist/28);
}
const k=1-.074*occ, p=i*4;
data[p]*=k;data[p+1]*=k;data[p+2]*=k;
}
}
ctx.putImageData(pixels,0,0);
}
function queue(detail=false){
if(pending && !detail)return;
cancelAnimationFrame(pending);
pending=requestAnimationFrame(()=>draw(detail));
clearTimeout(timer);
if(!detail)timer=setTimeout(()=>queue(true),150);
}
function move(endY,endP,dest){
cancelAnimationFrame(tween);
targetOpen=dest;
explode.setAttribute('aria-pressed',String(!!dest));
$('#explode span').textContent=dest?'Reassemble':'Explode view';
const y0=yaw,p0=pitch,d0=open, start=performance.now();
const diff=Math.atan2(Math.sin(endY-y0),Math.cos(endY-y0));
function tick(now){
const t=motion.matches?1:Math.min(1,Math.max(0,(now-start)/720));
const a=t*t*(3-2*t);
open=d0+(dest-d0)*a;yaw=y0+diff*a;pitch=p0+(endP-p0)*a;
queue(t===1);
if(t<1)tween=requestAnimationFrame(tick);
}
tween=requestAnimationFrame(tick);
}
function resetView(){move(-.46,-.44,0)}
reset.onclick=resetView;
explode.onclick=()=>targetOpen?resetView():move(-.64,-.94,1);
function rotate(dx,dy){
cancelAnimationFrame(tween);open=targetOpen;
yaw+=dx;pitch=Math.max(-1.55,Math.min(1.55,pitch+dy));queue();
}
canvas.addEventListener('pointerdown',e=>{
if(dragging||e.button!==0)return;
canvas.setPointerCapture(e.pointerId);
dragging={id:e.pointerId,x:e.clientX,y:e.clientY};
});
canvas.addEventListener('pointermove',e=>{
if(!dragging||dragging.id!==e.pointerId)return;
rotate((e.clientX-dragging.x)*.012,(e.clientY-dragging.y)*.012);
dragging.x=e.clientX;dragging.y=e.clientY;
});
canvas.addEventListener('lostpointercapture',()=>{dragging=null;queue(true)});
canvas.addEventListener('keydown',e=>{
const moves={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,-.16],ArrowDown:[0,.16]};
if(moves[e.key]){e.preventDefault();rotate(...moves[e.key])}
if(e.key==="Home"){e.preventDefault();resetView()}
});
new ResizeObserver(()=>queue(true)).observe(wrap);
const lazy=new IntersectionObserver(entries=>{
if(entries.some(entry=>entry.isIntersecting)){load();lazy.disconnect()}
},{rootMargin:"800px"});
lazy.observe(wrap);
})();
;
(() => {
"use strict";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const fine = matchMedia("(any-pointer: fine)");
const trail = document.createElement("div");
trail.className = "cursor-layer";
trail.setAttribute("aria-hidden","true");
const ring = document.createElement("i");
ring.className="cursor-ring";
trail.append(ring);
document.body.append(trail);
let last = null, x = 0, y = 0, animate = 0, fade = 0;
let focus = null;
function vanish(){
cancelAnimationFrame(animate);animate=0;clearTimeout(fade);
last=null;trail.classList.remove("awake","active");
if(focus)focus.classList.remove("pointer-focus");
focus=null;
}
function follow(){
if(!last)return;
const dx=last.x-x,dy=last.y-y;
x+=dx*.34;y+=dy*.34;
ring.style.transform="translate3d("+x+"px,"+y+"px,0)";
animate=(dx*dx+dy*dy)>.03?requestAnimationFrame(follow):0;
}
function animatedNode(parent,css,style,frames,options){
const child=document.createElement('span');
child.className=css;
child.style.cssText=style;
parent.append(child);
const a=child.animate(frames,options);
a.onfinish=a.oncancel=()=>child.remove();
return a;
}
const action="a,button,canvas";
const row=".pick,.project-card";
document.addEventListener("pointermove",e=>{
if(reduced.matches||!fine.matches||e.pointerType!=="mouse"||!e.target.closest||!Element.prototype.animate)return;
const d=e.target.closest('dialog');
const surface=d||document.body;
if(surface!==trail.parentElement){surface.append(trail);vanish()}
if(e.target.closest("canvas,video")){vanish();return}
const point={x:e.clientX,y:e.clientY};
if(!last){x=point.x;y=point.y}
last=point;
const hovered=e.target.closest(row);
if(focus!==hovered){
if(focus)focus.classList.remove("pointer-focus");
focus=hovered;
if(focus)focus.classList.add("pointer-focus");
}
trail.classList.add("awake");
trail.classList.toggle("active",!!e.target.closest(action));
if(!animate)animate=requestAnimationFrame(follow);
clearTimeout(fade);fade=setTimeout(()=>trail.classList.remove("awake"),1050);
},{passive:true});
document.addEventListener("pointerdown",e=>{
if(reduced.matches||!Element.prototype.animate||e.target.closest("canvas,video"))return;
if(e.pointerType!=="mouse"&&!e.target.closest(action))return;
const parent=e.target.closest("dialog")||document.body;
const at="left:"+e.clientX+"px;top:"+e.clientY+"px";
animatedNode(parent,'touch-pulse',at,[{opacity:.93,transform:'translate(-50%,-50%) scale(.3)'},{opacity:0,transform:'translate(-50%,-50%) scale(1.6)'}],{duration:380,easing:'ease-out'});
},{passive:true});
document.documentElement.addEventListener("pointerleave",vanish);
addEventListener("blur",vanish);
addEventListener("scroll",vanish,{passive:true});
document.querySelectorAll("dialog").forEach(dialog=>dialog.addEventListener("scroll",vanish,{passive:true}));
document.addEventListener("close",()=>{vanish();document.body.append(trail)},true);
reduced.addEventListener?.("change",vanish);

})();
;
(() => {
"use strict";
const root = document.documentElement;
const layer = $("#build-fx"), headerLayer = $("#header-fx");
const replay = $("#replay");
const palette = ["#ff7064", "#88e9d4", "#cda2ff", "#ffc37b", "#78bfff"];
const jobs = new Set();
const ink = window.CSS?.highlights && window.Highlight ? new Highlight() : null;
if (ink) CSS.highlights.set("pending-ink", ink);
let animation = 0, scene = false, ready = false, observer, generation = 0;
let width = innerWidth, height = innerHeight;
const clamp = v => Math.max(0, Math.min(1, v));
const ease = t => t*t*(3-2*t);
const mix = (a,b,t) => a+(b-a)*t;
const lerp = (a,b,t) => ({x:mix(a.x,b.x,t),y:mix(a.y,b.y,t)});
const at = (el,x,y) => {el.style.transform = "translate3d("+x+"px,"+y+"px,0)"};
const bounds = (el,fixed=false) => {
const b = el.getBoundingClientRect();
return {x:b.left, y:b.top+(fixed?0:scrollY), w:b.width, h:b.height};
};
const waiting = el => el.classList.add("to-build");
const show = el => el.classList.remove("to-build");
function piece(parent,css) {
const el = document.createElement("div");
el.className=css;
parent.append(el);
return el;
}

function editor(job) {
const plane = job.fixed ? headerLayer : layer;
const box = piece(plane,"art-frame"), cursor = piece(plane,"art-cursor");
box.innerHTML = "<i></i><i></i><i></i><i></i><span class='art-size'></span>";
const label=box.lastElementChild;
const caret = piece(plane,"art-caret");
cursor.innerHTML = '<svg viewBox="0 0 24 24"><path d="M2 2 21 12.9 12.7 14.1 8.2 21.4Z"/></svg>';
cursor.style.color = palette[job.color%palette.length];
box.hidden = caret.hidden = true;
let previous = "", clickKey;
const move = (p,scale=1,opacity=1) => {
at(cursor,p.x,p.y);
cursor.firstChild.style.transform="scale("+scale+")";
cursor.style.opacity=opacity;
job.tip=p;
};
function click(key) {
if (clickKey===key) return;
clickKey=key;
cursor.classList.add("click");
}
cursor.addEventListener("animationend",()=>cursor.classList.remove("click"));
function frame(b,wash,alpha=1,tag=1) {
box.hidden=false;
at(box,b.x,b.y);
box.style.width=b.w+"px";
box.style.height=b.h+"px";
box.style.setProperty("--wash",wash);
box.style.opacity=alpha;
label.style.opacity=tag;
if (tag>0) {
const size=Math.round(b.w)+" × "+Math.round(b.h);
if (size!==previous) {label.textContent=previous=size}
const cx=b.x+b.w/2;
label.style.marginLeft=(Math.max(44,Math.min(innerWidth-44,cx))-cx)+"px";
box.classList.toggle("above",b.y+b.h-(job.fixed?0:scrollY)>innerHeight-32 && b.y>32);
}
}
job.tool={box,cursor,caret,move,frame,click,remove(){box.remove();cursor.remove();caret.remove()}};
}


function textRun(el, fixed) {
const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
const words=[];
let n;
while ((n=w.nextNode())) {
if (n.data.trim() && !n.parentElement.closest("svg,.sr-only,time,[aria-hidden=true]"))
words.push(n);
}
const chars=[], range=document.createRange(), scroll=fixed?0:scrollY;
for (const node of words) {
let pos=0;
for(const char of node.data) {
const start=pos;
pos+=char.length;
range.setStart(node,start);
range.setEnd(node,pos);
const r=range.getBoundingClientRect();
if (r.height && r.width>.01)
chars.push({node,start,end:pos,x:r.left,y:r.top+scroll,h:r.height,right:r.right});
}
}
if (!chars.length) return null;
el.classList.add("writing");
const first=chars[0],last=chars[chars.length-1];
const rest=document.createRange();
const copies=[];
let prev=-1;
if (ink) {
rest.setStart(first.node,first.start);
rest.setEnd(last.node,last.end);
ink.add(rest);
} else {

for (const node of words) {
const wrap=document.createElement("span"), tail=document.createElement("span");
const head=document.createTextNode("");
tail.className="ink-waiting";
tail.textContent=node.data;
node.replaceWith(wrap);
wrap.append(head,tail);
copies.push({node,wrap,head,tail});
}
}
return {
count:chars.length, start:{x:first.x,y:first.y+first.h*.78},
reveal(i) {
const c=chars[Math.max(0,i-1)];
if(i!==prev){
prev=i;
if(ink){
if (i===chars.length) ink.delete(rest);
else if (i) rest.setStart(c.node,c.end);
} else {
let after=i===0;
for(const copy of copies){
const {node,head,tail}=copy;
const cut=after?0:node===c.node?c.end:node.length;
head.data=node.data.slice(0,cut);
tail.textContent=node.data.slice(cut);
if(node===c.node)after=true;
}
}
}
return {x:i?c.right:c.x,y:c.y+c.h*.08,h:c.h*.84};
},
done(){
el.classList.remove("writing");
if(ink) ink.delete(rest);
copies.forEach(({wrap,node})=>wrap.replaceWith(node));
}
};
}
function wordmarkRun(el) {
const letters=$$(".mast-word path",el);
const pos=letters.map(p=>bounds(p));
letters.forEach(waiting);
return {
count:pos.length, start:{x:pos[0].x,y:pos[0].y+pos[0].h*.78},
reveal(i){
for(let k=0;k<i;k++) show(letters[k]);
const b=pos[Math.max(0,i-1)];
return {x:b.x+(i?b.w:0)+2,y:b.y,h:b.h};
},
done(){letters.forEach(show)}
};
}

function drawBox(job,t) {
const {el,b,draw,type,back,tool,run,tail,kind}=job;
const {move,frame,click,caret}=tool;
const p=clamp(t/draw), drag=ease(p);
const w=Math.min(5,b.w)+(b.w-Math.min(5,b.w))*drag;
const h=Math.min(5,b.h)+(b.h-Math.min(5,b.h))*ease(Math.pow(p,1.12));
const corner={x:b.x+w,y:b.y+h};
const since=t-draw;
const fade=clamp(1-(since-back-type-tail*.25)/(tail*.75));
const alpha=job.next?1:fade;
click(1);
frame({...b,w,h},(.36-.33*clamp(since/150)),fade,clamp(p*5)*clamp(1-since/145));
if (since<0) {
move(corner,.81+.14*drag);
return;
}
show(el);
if (kind==="photo") {
placePhoto(job,since,alpha);
return;
}
if (!run) {
move(corner,1,alpha);
return;
}
if(since<back){
move(lerp(corner,run.start,ease(clamp((since-42)/(back-42)))));
return;
}
click(2);
const q=clamp((since-back)/type);
const count=Math.min(run.count,Math.floor(q*(run.count+1)));
const pt=run.reveal(count);
caret.hidden=false;
caret.style.height=pt.h+"px";
caret.style.opacity=fade;
at(caret,pt.x,pt.y);
move({x:pt.x+1,y:pt.y+pt.h*.84},.82,alpha);
}


function placePhoto(job,t,alpha) {
const {b,photo,tool,tail,type}=job;
const {click,move,frame}=tool;
const {img,outline,guideV,guideH}=photo;
const base={x:b.x+b.w/2,y:b.y+b.h};
const dx=b.w*.235,dy=-b.h*.205;
const shift=ease(clamp((t-310)/350));
const scale=mix(.415,1,ease(clamp((t-845)/(type-875))));
const tx=dx*(1-shift),ty=dy*(1-shift);
const pos={x:base.x+tx+(outline.x-base.x)*scale,y:base.y+ty-outline.h*scale,
w:outline.w*scale,h:outline.h*scale};
const grip={x:pos.x+pos.w*.56,y:pos.y+pos.h*.56};
const corner={x:pos.x+pos.w,y:pos.y};
const visible=clamp((t-70)/110);
const fade=clamp((type+tail-t)/(tail*.75));
img.style.transform="translate("+tx+"px,"+ty+"px) scale("+scale+")";
img.style.opacity=visible;
if (t>=70) {
show(img);
frame(pos,0,visible*fade,clamp((t-810)/90)*clamp((type+55-t)/120));
}
guideV.style.opacity=clamp((t-570)/70)*.85*fade;
guideH.style.opacity=clamp((t-585)/70)*.8*clamp(1-(t-940)/150);
if (t<310) {
move(lerp({x:b.x+b.w,y:b.y+b.h},grip,ease(clamp((t-55)/238))));
} else if (t<660) {
click(2);
move(grip,.82);
} else if (t<845) {
move(lerp(grip,corner,ease(clamp((t-660)/185))));
} else {
click(3);
move(corner,.89+.11*clamp((t-type+35)/80),alpha);
}
}
function prepPhoto(job) {
const img=$(".photo-layer"), b=job.b;
const cut=bounds($(".cutout"));
const outline={x:cut.x+cut.w*.146,w:cut.w*.69,h:cut.h*.96};
const guideV=piece(layer,"art-guide vertical"),guideH=piece(layer,"art-guide horizontal");
at(guideV,b.x+b.w/2,b.y+b.h-outline.h-14);
at(guideH,b.x-18,b.y+b.h);
guideV.style.height=(outline.h+35)+"px";
guideH.style.width=(b.w+36)+"px";
guideV.style.opacity=guideH.style.opacity=0;
job.photo={img,outline,guideV,guideH};
}
function prepStroke(job){
const paths=$$("path",job.el), matrix=paths[0].getScreenCTM(),y=scrollY;
let length=0;
const strokes=paths.map(path=>{
const size=path.getTotalLength(), start=length;
length+=size;
path.style.strokeDasharray=path.style.strokeDashoffset=size;
return {path,start,size};
});
const pointAt = t=>{
const distance=t*length;
const part=strokes.find(s=>distance<=s.start+s.size)||strokes.at(-1);
const p=part.path.getPointAtLength(distance-part.start).matrixTransform(matrix);
return {x:p.x,y:p.y+y};
};
job.stroke={strokes,length,pointAt};
}
function drawStroke(job,t) {
const {strokes,length,pointAt}=job.stroke;
const q=clamp(t/job.draw);
show(job.el);
job.tool.click(1);
for(const {path,start,size} of strokes){
path.style.strokeDashoffset=size*(1-clamp((q*length-start)/size));
}
job.tool.move(pointAt(q),.85,job.next?1:clamp(1-(t-job.draw)/job.tail));
}

function prepare(job){
const {el,kind,fixed}=job;
const b=job.b=bounds(el,fixed);
if(!b.w || !b.h)return false;
if(kind==="photo")prepPhoto(job);
if(kind==="stroke")prepStroke(job);
if(job.type && kind!=="photo") job.run=kind==="wordmark"?wordmarkRun(el):textRun(job.textTarget||el,fixed);
editor(job);
job.begin=job.stroke?job.stroke.pointAt(0):{x:b.x,y:b.y};
const prev=job.prev;
if (prev?.tip) {
job.from={x:prev.tip.x,y:prev.tip.y+((prev.fixed?1:0)-(fixed?1:0))*scrollY};
} else if(job.intro && !prev && !job.late) {
const a=job.color*2*Math.PI/5, r=Math.min(28,innerWidth*.052);
job.from={x:innerWidth*.5+Math.cos(a)*r,y:Math.min(innerHeight*.4,$(".hero-stage").offsetHeight*.55)+Math.sin(a)*r};
} else {
job.from={x:b.x+Math.min(32,b.w*.29),y:b.y+Math.min(16,b.h*.32)};
}
return true;
}
function schedule(el,options){
if(!el)return null;
const job=Object.assign({el,kind:"text",color:0,fixed:!!el.closest(".top"),
intro:false,start:performance.now(),flight:120,draw:305,back:142,type:540,tail:175},options);
if (!job.type || job.kind==="photo") job.back=0;
job.end=job.start+job.flight+job.draw+job.back+job.type+job.tail;
waiting(el);
if(job.kind==="photo")waiting($(".photo-layer"));
jobs.add(job);
if(!animation)animation=requestAnimationFrame(render);
return job;
}
function finish(job) {
show(job.el);
if (job.kind==="photo"){
const img=$(".photo-layer");
show(img);
img.style.transform=img.style.opacity="";
job.photo?.guideV.remove();
job.photo?.guideH.remove();
}
if(job.stroke) {
for(const {path} of job.stroke.strokes)path.style.strokeDasharray=path.style.strokeDashoffset="";
}
job.run?.done();
job.tool?.remove();
jobs.delete(job);
}
function finishIntro(){
for(const job of jobs) if(job.intro)finish(job);
scene=false;
root.classList.remove("preparing","making-intro");
replay.classList.remove("floating");
replay.style.removeProperty("--skip-top");
$(".hero-foot").style.removeProperty("--skip-width");
$("span",replay).textContent="Replay intro";
}
function reset() {
generation++;
observer?.disconnect();
cancelAnimationFrame(animation);
animation=0;
finishIntro();
for(const job of jobs)finish(job);
$$(".to-build").forEach(show);
ink?.clear();
layer.replaceChildren();
headerLayer.replaceChildren();
}
function fail(err) {
console.error("Page construction stopped",err);
reset();
}
function render(now){
animation=0;
try {
let onStage=false;
for(const job of jobs) {
const t=now-job.start;
if (!job.el.isConnected || now>=job.end) {
finish(job);
continue;
}
if(job.intro)onStage=true;
if(t<0)continue;
if(!job.tool && !prepare(job)) {finish(job);continue}
if(!job.intro && (job.b.y+job.b.h<scrollY || job.b.y>scrollY+innerHeight)) {finish(job);continue}
if(t<job.flight){
const q=clamp(t/job.flight);
job.tool.move(lerp(job.from,job.begin,ease(q)),1-.17*clamp((q-.82)/.18),job.prev?1:clamp(q*6));
continue;
}
if(job.stroke)drawStroke(job,t-job.flight);
else drawBox(job,t-job.flight);
}
if(scene&&!onStage)finishIntro();
if(jobs.size)animation=requestAnimationFrame(render);
} catch(err){fail(err)}
}


function intro(){
const start=performance.now(), small=innerWidth<=760;
const assigned=new Set();
function track(color,actions,delay=0) {
let prev=null;
for(const [selector,draw,type,kind="text",flight,back=140,tail=135] of actions) {
const el=typeof selector==="string"?$(selector):selector;
if (!el || !el.getClientRects().length)continue;
assigned.add(el);
const job=schedule(el,{color,draw,type,kind,intro:true,prev,back,tail,
late:delay>0,flight:flight??(prev?170:delay?140:450),start:prev?prev.end:start+delay});
if(prev)prev.next=true;
prev=job;
}
}
scene=true;
const rb=replay.getBoundingClientRect();
replay.style.setProperty("--skip-top",rb.top+"px");
$(".hero-foot").style.setProperty("--skip-width",rb.width+"px");
replay.classList.toggle("floating",rb.bottom>innerHeight-6);
$("span",replay).textContent="Skip intro";
root.classList.add("making-intro");
const banner=[".billboard",660,745,"wordmark",460,205,185];
const image=[".hero-art",530,1470,"photo",240,0,210];
const greeting=[".hello",340,455], name=["h1",410,590,"text",155,165,155];
const brand=[".brand",280,305], time=[".time",270,280];
const role=[".role",235,410,"text",215];
const bio=[".intro-details p",330,1250,"text",130,155,210];
const actions=[[".actions .light",250,315,"text",220],[".actions .bare",250,315]];
const picks=[$(".picks h2"),...$$(".pick")].filter(el=>el.getBoundingClientRect().top<innerHeight-20)
.map((el,i)=>i?[el,280,475,"text",140,135,110]:[el,220,265,"text",200,135,120]);
if(small) {
track(0,[banner,role,bio]);
track(1,[brand,greeting,name]);
track(2,[[".menu-toggle",220,0],image]);
track(3,[time]);
track(4,actions,2790);
if (picks.length)track(3,picks,3130);
} else {
track(0,[banner]);
track(1,[greeting,name,...actions]);
track(2,[brand,[".doodle",490,0,"stroke",240,0,100],role,bio]);
track(3,[time,...picks]);
track(4,[["nav",360,510],image]);
}
return assigned;
}

const waitingForScroll=new Map();
function observe(el,options) {
waiting(el);
waitingForScroll.set(el,options);
observer.observe(el);
}
function registerCards(filtered=false) {
$$(".project-card").forEach((el,i)=>observe(el,{
color:(i+1)%5, kind:"card",draw:filtered?200:300,type:filtered?360:630,filtered
}));
}
function registerScroll(assigned){
waitingForScroll.clear();
if(!("IntersectionObserver" in window))return;
const version=generation;
observer=new IntersectionObserver(entries=>{
if(version!==generation || lowMotion.matches)return;
const now=performance.now();
const batch=entries.filter(e=>e.isIntersecting && waitingForScroll.has(e.target));
const rowCount=new Map();
let order=0,cardOrder=0;


batch.sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top || a.boundingClientRect.left-b.boundingClientRect.left);
for(const entry of batch) {
const el=entry.target;
observer.unobserve(el);
const opt=waitingForScroll.get(el);
waitingForScroll.delete(el);
if(entry.boundingClientRect.bottom<50 || !el.isConnected){show(el);continue}
let stagger=Math.min(1220,order*155);
if(opt.kind==="card"){
const row=Math.round(entry.boundingClientRect.top);
const col=rowCount.get(row)||0;
if(innerWidth<=760){
stagger=cardOrder*(opt.filtered?115:210);
}else{
stagger=rowCount.size-(rowCount.has(row)?1:0);
stagger=stagger*(opt.filtered?370:640)+col*90;
}
if(order>0)stagger+=190;
cardOrder++;
rowCount.set(row,col+1);
} else {
order++;
}
if(el.closest(".stage3d") && el.id!=="model" && $("#model").classList.contains("to-build")){
stagger=Math.max(stagger,el.matches(".model-hint")?780:940);
}
const count=el.textContent.trim().length;
const type=Math.min(1230,Math.max(310,count*10.5));
const start=now+stagger;
schedule(el,{type,start,draw:count>60?315:245,flight:110,back:132,tail:170,...opt});
}
},{rootMargin:"0px 0px -12px 0px",threshold:.045});
const targets=$$(".picks h2,.pick,.section .kicker,.section .heading,.bio p,.award,.facts>div,.startup>div,#model,.model-hint,.model-buttons,.spot-info>*,#filters,#count,.contact-inner>p,.email-group>a,#copy,.insta,footer>span,footer>a");
targets.forEach((el,i)=>{
if(assigned.has(el))return;
const opt={color:i%5};
if(el.matches(".heading"))Object.assign(opt,{draw:320,type:540});
if(el.matches("#model"))Object.assign(opt,{kind:"surface",draw:540,type:310,back:205,textTarget:$(".model-label")});
if(el.matches(".model-buttons,.model-hint"))Object.assign(opt,{draw:180,type:285});
if(el.matches(".pick"))Object.assign(opt,{type:490});
if(el.matches("#filters"))Object.assign(opt,{draw:250,type:440});
if(el.matches(".kicker"))Object.assign(opt,{draw:180,type:215});
if(el.matches("#copy"))Object.assign(opt,{draw:195,type:150});
observe(el,opt);
});
registerCards();
}
$("#work-list").addEventListener("projects-rendered",()=>{
if (!observer || lowMotion.matches)return;
for(const el of waitingForScroll.keys()){
if(!el.isConnected){observer.unobserve(el);waitingForScroll.delete(el)}
}
for(const job of jobs)if(!job.el.isConnected || job.el.matches("#count,#contact *,footer *"))finish(job);
registerCards(true);
});

function startScene(play){
reset();
if(lowMotion.matches)return;
try {
const assigned=play?intro():new Set();
registerScroll(assigned);
} catch(err){fail(err)}
}
const interrupt = el=>{
if(!el || replay.contains(el))return;
if(scene && el.closest("button,a,canvas,dialog"))finishIntro();
for(let ancestor=el.closest(".to-build");ancestor;ancestor=ancestor.parentElement?.closest(".to-build")){
if(waitingForScroll.delete(ancestor)){
observer?.unobserve(ancestor);
show(ancestor);
}
}
for (const job of jobs)if(job.el.contains(el))finish(job);
};
document.addEventListener("pointerdown",e=>interrupt(e.target),true);
document.addEventListener("focusin",e=>interrupt(e.target),true);
document.addEventListener("click",e=>interrupt(e.target),true);
document.addEventListener("keydown",e=>{
if(e.key==="Escape" || e.key==="Tab"){
if(scene)finishIntro();
for(const job of jobs)finish(job);
}
});
replay.addEventListener("click",()=>{
if(scene){finishIntro();return}
window.scrollTo({top:0,behavior:"instant"});
startScene(true);
});
window.addEventListener("resize",()=>{
if(innerWidth!==width || (innerWidth>760 && height!==innerHeight)) {
finishIntro();
for(const job of jobs)finish(job);
}
width=innerWidth;
height=innerHeight;
});
window.addEventListener("scroll",()=>{if(scene && scrollY>65)finishIntro()},{passive:true});
lowMotion.addEventListener?.("change",()=>startScene(false));
window.addEventListener("pagehide",()=>{if(scene)finishIntro();for(const job of jobs)finish(job)});
window.addEventListener("beforeprint",reset);
const run=()=>{
if(ready)return;
ready=true;
const play=root.classList.contains("preparing") && scrollY<18 && !document.querySelector("dialog[open]") &&
document.activeElement===document.body;
startScene(play);
};
if(lowMotion.matches)run();
else {


const fonts=Promise.allSettled(["700 52px Ink","700 90px Condensed","400 16px Mono",
"400 16px DM","700 16px DM"].map(font=>document.fonts.load(font)));
Promise.race([fonts,new Promise(resolve=>setTimeout(resolve,800))]).then(run);
}
})();
})();
