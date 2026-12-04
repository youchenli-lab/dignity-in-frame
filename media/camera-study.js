/* Perspective drawing of the same market worker from a moving camera. */
(()=>{
const canvas=document.querySelector('#angle-scene'),ctx=canvas.getContext('2d');
const slider=document.querySelector('#angle'),readout=document.querySelector('#angle-label'),copy=document.querySelector('#angle-copy'),play=document.querySelector('#angle-play');
const faces=[];
function face(points,color,lit=true){faces.push({points,color,lit})}
function box(x,y,z,w,h,d,col){
 const a=[x-w/2,x+w/2],b=[y-h/2,y+h/2],c=[z-d/2,z+d/2];
 const v=[[a[0],b[0],c[0]],[a[1],b[0],c[0]],[a[1],b[1],c[0]],[a[0],b[1],c[0]],[a[0],b[0],c[1]],[a[1],b[0],c[1]],[a[1],b[1],c[1]],[a[0],b[1],c[1]]];
 for(const f of [[3,2,1,0],[4,5,6,7],[0,4,7,3],[5,1,2,6],[7,6,2,3],[0,1,5,4]])face(f.map(i=>v[i]),col);
}
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),mul=(a,s)=>a.map(v=>v*s);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.sqrt(dot(a,a))||1));
function rings(levels,col,n=16){
 let prev;
 for(const [x,y,z,w,d] of levels){
 const ring=Array.from({length:n},(_,i)=>{const a=(i+.5)*2*Math.PI/n;return [x+w*Math.sin(a),y,z+d*Math.cos(a)]});
 if(prev)for(let i=0;i<n;i++)face([prev[i],prev[(i+1)%n],ring[(i+1)%n],ring[i]],col);
 else face([...ring].reverse(),col);
 prev=ring;
 }face(prev,col);
}
function oval(x,y,z,w,h,d,col,n=14){rings([-1,-.78,-.42,0,.42,.78,1].map(t=>[x,y+t*h,z,w*Math.sqrt(1-t*t),d*Math.sqrt(1-t*t)]),col,n)}
function limb(a,b,r,s,col){const axis=unit(sub(b,a)),u=unit(cross(axis,[0,0,1])),v=cross(axis,u);
 let ring=(p,k)=>Array.from({length:10},(_,i)=>add(p,add(mul(u,k*Math.cos(i*.62832)),mul(v,k*Math.sin(i*.62832)))));
 let ra=ring(a,r),rb=ring(b,s);for(let i=0;i<10;i++)face([ra[i],ra[(i+1)%10],rb[(i+1)%10],rb[i]],col);face(rb,col)}
const ink='#354441',shirt='#e8d5a9',skin='#bd8163',apron='#a54b34',hair='#322d2a';
for(const side of [-1,1]){
 let x=side*.17,z=side*.038;
 limb([x,.91,0],[x*1.22,.115,z],.135,.098,ink);
 oval(x*1.22,.09,z+.055,.12,.084,.195,'#3d3028');
}
rings([[0,.81,0,.27,.175],[0,1.06,0,.29,.19],[0,1.4,0,.36,.20],[0,1.49,0,.29,.16],[0,1.52,0,.14,.115]],shirt);
rings([[0,.66,.015,.305,.215],[0,1.08,.015,.295,.20]],apron);
face([[-.238,1.08,.169],[.238,1.08,.169],[.176,1.424,.176],[-.176,1.424,.176]],apron,false);
for(const k of [-1,1])limb([k*.16,1.39,.167],[k*.13,1.505,.093],.024,.024,apron);
oval(0,1.55,0,.117,.145,.115,skin);
rings([[0,1.58,.035,.085,.09],[0,1.63,.02,.148,.143],[0,1.76,0,.185,.164],[0,1.90,-.009,.18,.162],[0,1.97,-.015,.122,.118]],skin);
for(const k of [-1,1]){
 oval(k*.181,1.755,0,.031,.05,.025,skin);
 oval(k*.075,1.794,.15,.022,.012,.012,hair,10);
 limb([k*.047,1.828,.158],[k*.103,1.834,.139],.011,.01,hair);
}
oval(0,1.75,.174,.034,.049,.035,skin);
limb([-.046,1.682,.15],[.003,1.675,.16],.007,.007,'#724635');
limb([.003,1.675,.16],[.049,1.687,.153],.007,.007,'#724635');
rings([[0,1.856,-.016,.193,.163],[0,1.93,-.023,.201,.179],[0,2.006,-.035,.151,.126],[0,2.03,-.04,.065,.055]],'#566858');
oval(0,1.874,.123,.202,.023,.155,'#566858');
for(const k of [-1,1]){
 limb([k*.292,1.398,0],[k*.352,1.147,.095],.117,.092,shirt);
 limb([k*.352,1.146,.095],[k*.301,1.035,.344],.083,.058,skin);
 oval(k*.307,1.048,.347,.063,.067,.056,skin);
}
box(0,1.005,.354,.56,.12,.285,'#74513c');
for(let j=0;j<2;j++)for(let i=0;i<4;i++)oval((i-1.5)*.131,1.088,.29+j*.128,.069,.065,.068,(i+j)%2?'#e79643':'#ce6e34',12);
for(const z of [.202,.507])box(0,1.056,z,.59,.069,.023,'#bc895c');
for(const x of [-.285,.285])box(x,1.055,.354,.02,.07,.31,'#b48458');
const light=unit([-.46,.78,.47]);
function paint(){
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 const d=Math.min(devicePixelRatio||1,2);if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}ctx.setTransform(d,0,0,d,0,0);
 const t=Number(slider.value)/100,angle=(45-68*t)*Math.PI/180,dist=4.35-.95*t,yaw=.18;
 const target=[0,1.03+.35*t,0],eye=add(target,[dist*Math.cos(angle)*Math.sin(yaw),dist*Math.sin(angle),dist*Math.cos(angle)*Math.cos(yaw)]);
 const f=unit(sub(target,eye)),right=unit(cross(f,[0,1,0])),up=cross(right,f),focus=h*1.48;
 function project(p){let q=sub(p,eye),z=dot(q,f);return [w*.5+dot(q,right)*focus/z,h*.53-dot(q,up)*focus/z,z]}
 const grad=ctx.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#b2c4b6');grad.addColorStop(1,'#eee3c7');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
 function path(pts,col){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=.65;ctx.stroke()}
 // The horizon moves with the camera. Large distant tiles stay behind the subject.
 for(let j=-16;j<=5;j++)for(let i=-9;i<=9;i++){
 let p=[[i,0,j],[i+1,0,j],[i+1,0,j+1],[i,0,j+1]].map(project);if(p.every(q=>q[2]>.12))path(p,(i+j)%2?'#d1c1a1':'#d5c6a7')}
 const shadow=Array.from({length:38},(_,i)=>project([.11+.43*Math.cos(i*2*Math.PI/38),.007,-.07+.24*Math.sin(i*2*Math.PI/38)]));path(shadow,'#ad9e82');
 const queue=faces.map(({points,color,lit})=>{const p=points.map(project),normal=unit(cross(sub(points[1],points[0]),sub(points[2],points[0])));const k=lit?.85+.16*dot(normal,light):1;const rgb=[1,3,5].map(i=>Math.min(255,Math.round(parseInt(color.slice(i,i+2),16)*k)));return [p.reduce((s,q)=>s+q[2],0)/p.length,p,'rgb('+rgb.join(',')+')']}).sort((a,b)=>b[0]-a[0]);for(const [,p,col] of queue)path(p,col);
 const label=t<.43?'High angle':t>.75?'Low angle':'At eye level';readout.textContent=label;slider.setAttribute('aria-valuetext',label);
 copy.textContent=t<.43?'From above, the floor fills the frame. The figure can appear small or vulnerable.':t>.75?'From below, shoulders and cap rise against the sky. The same worker can appear monumental.':'At eye level, the gaze meets yours. Notice the expression and the crate of fruit.';
}
let raf=0;function stop(){cancelAnimationFrame(raf);raf=0;play.textContent='Play camera move'}
slider.addEventListener('input',()=>{stop();paint()});
play.onclick=()=>{if(raf){stop();return}let start=performance.now();play.textContent='Pause';function step(now){let t=Math.min(1,(now-start)/5800);slider.value=100*(.5-.5*Math.cos(Math.PI*t));paint();if(t<1)raf=requestAnimationFrame(step);else stop()}raf=requestAnimationFrame(step)};
new ResizeObserver(paint).observe(canvas);paint();
})();
