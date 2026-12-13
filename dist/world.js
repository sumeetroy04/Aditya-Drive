import {MAP,routes,circlesData,blocks,poi,mango,lake,greens,extra} from './layout.js';
import * as T from './three.js';
import {buildSports} from './sports.js';
import {buildTransit} from './transit.js';

export function campus(scene){
const pi=Math.PI,{sin,cos}=Math,roads=[],zones=[],colliders=[],spots=[],walks=[],circles=[],chunks=new Map(),primitives={},mats={},marks=[];
let seed=21213;const courtyards=[],polygons=[],buses=[],frames=[];
let frame=null;
function at(x,z,a=0){frame=new T.Matrix4().makeRotationY(a).setPosition(x,0,z)}
function polygon(points,c,kind){polygons.push({points,c,kind})}
function inside([x,z],points){
 let odd=false;
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  let a=points[i],b=points[j];
  if((a[1]>z)!==(b[1]>z)&&x<a[0]+(z-a[1])*(b[0]-a[0])/(b[1]-a[1]))odd=!odd
 }
 return odd
}
function pave(points,color,y=.015){
 let pts=points.map(([x,z])=>new T.Vector2(x,-z));
 const g=new T.ShapeGeometry(new T.Shape(pts)).rotateX(-pi/2).translate(0,y,0);addGeo(g,color)
}
const random=()=>((seed=seed*16807%2147483647)/2147483647),choice=a=>a[Math.floor(random()*a.length)],vec=(...p)=>new T.Vector3(...p);
const white=0xfff8e7,steel=0x344958,gold=0xffba20,navy=0x142e54,black=0x253038,green=0x658b2a;
function block(x,z,w,d){
 if(frame){let p=vec(x,0,z).applyMatrix4(frame);x=p.x;z=p.z}
 colliders.push({x,z,w,d})
}
function zone(x,z,w,d,c,kind='building'){zones.push({x,z,w,d,c,kind})}
function place(name,group,ax,az,x,z,bearing,title,estimated=false){
 spots.push({name,group,ax,az,x,z,bearing,title,estimated})
}
for(const entry of poi)place(...entry);
function material(c){return '#'+new T.Color(c).getHexString()}
function canvasTex(w,h,draw){
 let v=document.createElement('canvas');v.width=w;v.height=h;draw(v.getContext('2d'),w,h);
 const t=new T.CanvasTexture(v);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 t.wrapS=t.wrapT=T.RepeatWrapping;return t
}
function surface(c,basic=false){return new (basic?T.MeshBasicMaterial:T.MeshLambertMaterial)({map:c,side:T.DoubleSide})}
function mesh(g,m,cast=true,range=0){
 if(frame&&m!==baseMat)g.applyMatrix4(frame);let obj=new T.Mesh(g,m);obj.castShadow=cast;obj.receiveShadow=true;obj.userData={fixed:true,range};scene.add(obj);obj.updateMatrix();obj.matrixAutoUpdate=false;return obj
}
const baseMat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
const pos=vec(),scl=vec(),axis=vec(0,1,0),rot=new T.Quaternion(),matrix=new T.Matrix4(),norm=new T.Matrix3(),col=new T.Color(),pt=vec();
function addGeo(g,c,x=0,y=0,z=0,w=1,h=1,d=1,q=0){
 const a=g.attributes;
 let gx=x||a.position.getX(0),gz=z||a.position.getZ(0),key=Math.floor(gx/49)+','+Math.floor(gz/49);
 if(frame)key='landmark'+frame.elements[12];let b=chunks.get(key);
 if(b&&b.p.length/3+a.position.count>=61000){flush(b);chunks.delete(key);b=null}
 if(!b){b={p:[],n:[],c:[],i:[]};chunks.set(key,b)}
 if(!a.normal)g.computeVertexNormals();
 const o=b.p.length/3;
 if(typeof q==='number')q=rot.setFromAxisAngle(axis,q);
 matrix.compose(pos.set(x,y,z),q,scl.set(w,h,d));if(frame)matrix.premultiply(frame);norm.getNormalMatrix(matrix);col.set(c);
 for(let i=0;i<a.position.count;i++){
   pt.fromBufferAttribute(a.position,i).applyMatrix4(matrix);
   b.p.push(pt.x,pt.y,pt.z);
   pt.fromBufferAttribute(a.normal,i).applyNormalMatrix(norm);
   b.n.push(pt.x,pt.y,pt.z);b.c.push(col.r,col.g,col.b)
 }
 if(g.index){for(const i of g.index.array)b.i.push(i+o)}
 else for(let i=0;i<a.position.count;i++)b.i.push(o+i)
}
function flush(b){
 let g=new T.BufferGeometry();for(const [key,data] of [['position',b.p],['normal',b.n],['color',b.c]])g.setAttribute(key,new T.Float32BufferAttribute(data,3));
 g.setIndex(b.i);mesh(g,baseMat,true,295)
}
const unitBox=new T.BoxGeometry(),ico=new T.IcosahedronGeometry(1,0),ball=new T.SphereGeometry(1,12,8);
function box(x,y,z,w,h,d,c,yaw=0){addGeo(unitBox,c,x,y,z,w,h,d,yaw)}
function lump(x,y,z,w,h,d,c,yaw=0){addGeo(ico,c,x,y,z,w,h,d,yaw)}
function cylinder(a,b,n){let k=a+'/'+b+'/'+n;return primitives[k]??=new T.CylinderGeometry(a,b,1,n)}
function cyl(x,y,z,a,b,h,c,n=12){addGeo(cylinder(a,b,n),c,x,y,z,1,h,1)}
function line(x,y,z,u,v,r,radius,c,n=6){
 const direction=vec(u-x,v-y,r-z),length=direction.length();
 addGeo(cylinder(1,1,n),c,(x+u)*.5,(y+v)*.5,(z+r)*.5,radius,length,radius,rot.setFromUnitVectors(axis,direction.normalize()))
}
function panel(x,y,z,w,h,mat,yaw=0){let g=new T.PlaneGeometry(w,h).rotateY(yaw).translate(x,y,z);mesh(g,mat,false,190)}
function label(x,y,z,w,h,text,bg,fg,yaw=0){
 const key=text+bg+fg;
 if(!mats[key])mats[key]=surface(canvasTex(768,Math.min(512,Math.round(768*h/w)),(ctx,W,H)=>{
  ctx.fillStyle=material(bg);ctx.fillRect(0,0,W,H);
  ctx.fillStyle=material(fg);ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font='bold '+Math.round(H*.62)+'px Arial';ctx.fillText(text,W/2,H*.53,W*.94)
 }),true);
 panel(x,y,z,w,h,mats[key],yaw)
}
function ground(x,z,w,d,y,m,repeat=1,yaw=0){
 const g=new T.PlaneGeometry(w,d).rotateX(-pi/2).rotateY(yaw).translate(x,y,z),a=g.attributes.uv;
 for(let i=0;i<a.count;i++)a.setXY(i,a.getX(i)*w/repeat,a.getY(i)*d/repeat);
 mesh(g,m,false)
}
function pattern(kind){
 const isGrass=kind==='grass',side=kind==='side';
 return surface(canvasTex(512,512,(ctx,w,h)=>{
  ctx.fillStyle=side?'#d4916a':isGrass?'#85ac45':'#53575e';ctx.fillRect(0,0,w,h);
  if(side){
   for(let j=0;j<16;j++)for(let i=-1;i<8;i++){
    ctx.fillStyle=choice(['#d39874','#ce8164','#d5845e','#d68461','#e8ad85']);ctx.fillRect(i*64+j%2*32,j*32,62,30)
   }
  }else if(!isGrass){
    for(let i=0;i<45;i++){
     ctx.fillStyle='rgba(16,18,22,.018)';ctx.fillRect(random()*512,0,3+random()*23,512)
    }
  }
  let p=ctx.getImageData(0,0,w,h);
  for(let i=0;i<p.data.length;i+=4){
    let v=(random()+random()-1)*(isGrass?25:18);
    p.data[i]+=v;p.data[i+1]+=v;p.data[i+2]+=v
  }
  ctx.putImageData(p,0,0)
 }))
}
const grass=pattern('grass'),asphalt=pattern('road'),tile=pattern('side');
for(let x=-300;x<1050;x+=150)for(let z=-300;z<1200;z+=150)ground(x+75,z+75,150,150,0,grass,8);
for(let [w,...path] of routes)for(let i=1;i<path.length;i++){
 const [x,z]=path[i-1],[X,Z]=path[i],dx=X-x,dz=Z-z,dist=Math.hypot(dx,dz);
 roads.push({x,z,X,Z,w,dist,dx,dz,ux:dz/dist,uz:-dx/dist})
}
function distance(o,x,z){
 let p=Math.max(0,Math.min(1,((x-o.x)*o.dx+(z-o.z)*o.dz)/(o.dist*o.dist)));
 return Math.hypot(x-o.x-o.dx*p,z-o.z-o.dz*p)
}
function inRoad(x,z,pad=0){return roads.some(o=>distance(o,x,z)<o.w*.5+pad)||circles.some(t=>Math.hypot(x-t.x,z-t.z)<t.r+pad)}
function circle(x,z,r,internal){
 circles.push({x,z,r,internal});
 const g=new T.CircleGeometry(r,84).rotateX(-pi/2).translate(x,.066,z),a=g.attributes.uv;
 for(let i=0;i<a.count;i++)a.setXY(i,a.getX(i)*r/4,a.getY(i)*r/4);
 mesh(g,asphalt,false);
 cyl(x,.14,z,internal,internal,.25,white,68);
 cyl(x,.27,z,internal-.34,internal-.34,.14,0x81b236,68);
 for(let j=0;j<56;j++){
  let a=j*pi/28;
  box(x+sin(a)*internal,.209,z+cos(a)*internal,internal*.113,.31,.38,j%2?black:white,a)
 }
 colliders.push({x,z,r:internal});
}
for(const args of circlesData)circle(...args);
// A paved turning area keeps both approaches to the monument connected.
const P={x:569,z:531};
circle(P.x,P.z,15.65,10.1);
for(const o of roads){
 const {x,z,X,Z,w,dist,dx,dz,ux,uz}=o,yaw=Math.atan2(dx,dz);
 const pt=(s,t)=>[x+dx*s/dist+ux*t,z+dz*s/dist+uz*t];
 const strip=(s,t,h,B,D,c,H=.009)=>{let [a,b]=pt(s,t);box(a,h,b,B,H,D,c,yaw)};
 ground((x+X)/2,(z+Z)/2,w,dist+1.5,.038+(roads.indexOf(o)%6)*.00085,asphalt,8,yaw);
 const junction=(a,b,pad=0)=>roads.some(v=>v!==o&&distance(v,a,b)<v.w*.5+pad)||circles.some(t=>Math.hypot(a-t.x,b-t.z)<t.r+pad);
 if(w>=7.5)for(let s=3;s<dist-1.7;s+=6.5){
  if(!junction(...pt(s,0),.5))strip(s,0,.055,.155,3.15,0xfff8df)
 }
 for(const k of [-1,1]){
  for(let s=1.1;s<dist;s+=2.2){
   let [a,b]=pt(s,(w*.5+.15)*k);
   if(junction(a,b,1.25)||spots.some(v=>Math.hypot(a-v.x,b-v.z)<5.6))continue;
   strip(s,(w*.5+.13)*k,.079,.3,2.202,Math.round((s-1.1)/2.2)%2?white:black,.15);
   strip(s,(w*.5-.35)*k,.054,.105,2.21,0xffe8ac)
  }
  let [a,b]=pt(dist/2,(w*.5+1.23)*k);
  ground(a,b,2.23,dist,.031,tile,4.5,yaw);
  if(dist>36&&w>7.1){
   let [u,v]=pt(9,(w*.5+1.22)*k),[q,r]=pt(dist-9,(w*.5+1.22)*k);
   walks.push({x:u,z:v,X:q,Z:r})
  }
 }
}
const api={box,cyl,line,zone,polygon,block,label,T,addGeo};
buildSports(api);buildTransit({...api,block:(x,z,w,d)=>{
 if(w===10.95||d===10.95)buses.push({x,z,w,d});block(x,z,w,d)
}});
const logo=surface(canvasTex(1024,512,(ctx,W,H)=>{
 ctx.fillStyle='#fffcf4';ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#f47314';ctx.beginPath();ctx.arc(512,133,75,pi,pi*2);ctx.fill();
 for(let i=0;i<=14;i++){
  let a=pi*i/14;
  ctx.beginPath();ctx.moveTo(512+cos(a)*81,133-sin(a)*81);ctx.lineTo(512+cos(a+.05)*116,133-sin(a+.05)*116);ctx.lineTo(512+cos(a+.105)*81,133-sin(a+.105)*81);ctx.fill()
 }
 ctx.textAlign='center';ctx.font='900 229px Black, Arial';ctx.fillStyle='#152c60';ctx.fillText('ADITYA',512,323,921);
 ctx.font='900 116px Black, Arial';ctx.fillStyle='#ed670b';ctx.fillText('UNIVERSITY',512,441,922)
}),true);
const stripes=surface(canvasTex(256,512,(ctx,W,H)=>{
 ctx.fillStyle='white';ctx.fillRect(0,0,W,H);
 ctx.strokeStyle='#183049';ctx.lineWidth=11;
 for(let i=-5;i<23;i++){ctx.beginPath();ctx.moveTo(0,i*29);ctx.bezierCurveTo(130,i*29+78,110,i*29-100,256,i*29-41);ctx.stroke()}
}));
const mosaic=surface(canvasTex(512,768,(ctx,W,H)=>{
 for(let i=0;i<24;i++)for(let j=0;j<33;j++){
  let c=choice(['#ed5415','#ff9204','#ffbb06','#ffcc14','#fb6515','#ff9b00']);
  if(j===0||i%7===1&&j<3)c='#df591d';
  ctx.fillStyle=c;ctx.fillRect(i*W/24,j*H/33,23,25)
 }
}));
// Pencil Ground near the pharmacy blocks. Approximate location, distinct from the three traffic circles.
at(P.x,P.z,pi);
cyl(0,.115,0,10,10,.23,white,48);cyl(0,.245,0,9.7,9.7,.17,0x87ab33,48);
block(0,0,17,9);
for(const s of [-1,1]){
 let x=s*7.35,z=-1;
 cyl(x,.65,z,1.35,1.5,.68,0xf6d299,24);
 cyl(x,1.9,z,.92,.89,2.6,0x283d52,24);
 for(let i=0;i<10;i++)cyl(x+cos(i*.628)*.87,2.65,z+sin(i*.628)*.87,.085,.085,3.6,navy,6);
 cyl(x,4.2,z,1.49,.92,2,0x214c9c,32);
 cyl(x,5.22,z,1.55,1.5,.24,0x192d66,32);
 mesh(new T.CylinderGeometry(1.52,1.52,9.25,32,1,false).translate(x,9.95,z),mosaic);
 cyl(x,14.62,z,1.5,1.53,.18,0xe55415,32);
 cyl(x,16.32,z,.47,1.53,3.38,0xffefe2,32);
 cyl(x,18.81,z,.045,.48,1.72,0x132550,32);
 box(s*5.37,2.98,2.81,1.57,4.64,1.17,white);
 panel(s*5.37,2.98,3.415,1.58,4.64,stripes);
 panel(0,3.21,2.8+s*.61,9.2,4.62,logo,s===1?0:pi);
}
box(0,3.22,2.8,9.3,4.74,1.2,white);
box(0,.68,2.8,12.6,.68,1.7,0xeecda2);
box(0,.42,2.8,13.4,.22,2.4,white);
function bed(x,z,w,d){
 box(x,.45,z,w,.67,d,0x43832f);
 for(let i=0;i<Math.floor(w*d*3);i++)lump(x+(random()-.5)*w,.85+random()*.16,z+(random()-.5)*d,.19,.18,.2,choice([0xff6443,0xffc024,0xf2364b,0xff7d17]))
}
for(let i=0;i<74;i++){
 let a=i*pi/37,x=sin(a)*8.91,z=cos(a)*8.91;
 lump(x,.62,z,1,.49,.97,choice([0x3f892e,0x488422,0x5d9d29]));
 for(let k=0;k<3;k++)lump(x+random()*.53-.24,.93+random()*.17,z+random()*.6-.3,.18,.16,.18,choice([0xffcc09,0xf34e23,0xff9530]))
}
frame=null;

place('Pencil Towers','Landmarks',P.x,P.z,P.x,494,pi,'Pencil Towers',true);
for(const [x,z,r,inner] of circlesData){
 cyl(x,.5,z,inner-.9,inner-.78,.54,0x53882b,32);cyl(x,1.08,z,1.18,1.53,1.28,white);
 cyl(x,1.83,z,.9,1.4,.36,gold);
 if(x===324){
  cyl(x,8,z,.085,.142,13,steel);addGeo(ball,gold,x,14.6,z,.2,.2,.2);
  for(let j=0;j<3;j++)box(x+1.82,14.05-j*.74,z,3.64,.74,.052,[0xf58a1b,0xffffff,0x248347][j]);
  addGeo(new T.CircleGeometry(.28,20),navy,x+1.82,13.31,z+.031);
 }else{
  cyl(x,2.01,z,1,1.4,.41,navy,24);addGeo(ball,0xffb618,x,3.36,z,1.31,1.31,1.31)
 }
 for(let i=0;i<28;i++){let a=i*pi/14;lump(x+(inner-1.23)*cos(a),.81,z+(inner-1.23)*sin(a),.49,.46,.49,i%2?0xfbaa19:0xf86230)}
}
function palm(x,z,h=11,detail=0){
 const bend=(random()-.5)*1.15,top=x+bend;
 for(let i=0;i<5;i++){
  let t=i/5,v=t+.2;
  line(x+bend*t*t,t*h,z,x+bend*v*v,v*h,z,.237-.079*t,[0x805c3b,0x93724d,0x73563e,0x90835a,0x717140][i],7);
  cyl(x+bend*v*v,v*h,z,.229-.06*t,.249-.06*t,.13,0xb5a071,7)
 }
 for(let i=0;i<5;i++)lump(top+.31*cos(i*1.26),h-.28,z+.31*sin(i*1.26),.23,.33,.23,0x99a528);
 const start=random()*6.28;
 for(let i=0;i<(detail?14:10);i++){
  let a=start+i*2.399,u=cos(a),v=sin(a),len=(2.5+random()*1.5)*Math.min(1,h/8),lift=i%3===0?2.45:i%3===1?1.6:.66,fall=i%3===0?-.6:i%3===1?1.3:2.15;
  let p=[],id=[],n=detail?11:6,prev=0;
  const emit=(t,side,dy)=>p.push(top+u*len*t+v*side,h+lift*3.6*t*(1-t)-fall*t+dy,z+v*len*t-u*side);
  for(let j=0;j<=n;j++){
    let t=j/n,w=(.035+.48*Math.pow(sin(pi*t),.64))*(i%3===0?.82:1);
    let b=p.length/3;emit(t,0,0);
    for(let s of [-1,1])emit(t+w*.2,w*s,-.39*w);
    if(j){
     id.push(prev,prev+1,b,prev+1,b+1,b,prev,b,prev+2,prev+2,b,b+2);
     if(detail&&j>1&&j<n){
       for(let s of [-1,1]){
        let idx=p.length/3;emit(t+.04,w*1.39*s,-.66*w);emit(t+.103,w*1.13*s,-.74*w);
        let edge=b+(s<0?1:2),past=prev+(s<0?1:2);id.push(past,idx,edge,past,idx+1,edge)
       }
     }
    }
   prev=b;
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();
  addGeo(g,choice([0x316c26,0x628f1e,0x568525,0x77a21f,0x286f2d,0x53881a]))
 }
 colliders.push({x,z,r:.24,small:true})
}
function tree(x,z,h=7){
 let color=choice([0x37732e,0x51902e,0x639e29,0x317043,0x487d2b,0x86a92d,0x3a7521]);
 let w=h*(.34+random()*.17);
 cyl(x,h*.32,z,.18,.32,h*.67,0x735337,6);
 lump(x,h*.72,z,w,h*.4,w,color);
 for(let i=0;i<4;i++){
  let a=i*1.57+random(),u=x+cos(a)*w*.69,v=z+sin(a)*w*.69;
  lump(u,h*(.68+random()*.25),v,w*.75,w*.62,w*.7,i%2?color:choice([0x458138,0x4e8622,0x70a729]),a)
 }
 colliders.push({x,z,r:.25,small:true})
}
function lamp(x,z,side,banner=false){
 cyl(x,3.48,z,.067,.13,6.96,steel,8);cyl(x,.36,z,.21,.25,.73,black,8);
 line(x,6.48,z,x-side*1.45,7.45,z,.068,steel);
 box(x-side*1.55,7.46,z,1.08,.14,.36,steel);box(x-side*1.62,7.38,z,.88,.055,.31,0xfff5ce);
 if(banner){
  for(let a of [3.28,5.8])box(x+side*.63,a,z,1.35,.064,.08,black);
  let tex=surface(canvasTex(256,512,(ctx,W,H)=>{
   ctx.fillStyle=side>0?'#f76d13':'#12366f';ctx.fillRect(0,0,W,H);ctx.fillStyle='#ffffff';ctx.textAlign='center';ctx.font='100px Black, Arial';ctx.fillText('AU',128,131);
   ctx.font='bold 32px Arial';ctx.fillText('ADITYA',128,202);ctx.fillText('UNIVERSITY',128,247,223);
   for(let j=0;j<4;j++){ctx.beginPath();ctx.moveTo(0,403+j*39);ctx.lineTo(256,299+j*39);ctx.lineTo(256,322+j*39);ctx.lineTo(0,426+j*39);ctx.fill()}
  }),true);
  panel(x+side*.66,4.54,z,1.12,2.5,tex)
 }
}
// Entrance just beyond the lower edge of the supplied image.
const gate={x:251,z:710,bearing:-.32};
at(gate.x,gate.z,gate.bearing);
// Main gate piers, globes, gate leaves and stone lettering.
for(let s of [-1,1]){
 let x=s*9.7;
 box(x,3.48,0,3.65,6.96,3.7,0xac5136);
 for(let y of [.56,5.88,6.37,6.92])box(x,y,0,4.23,.3,4.32,white);
 addGeo(ball,0xb87b31,x,8.61,0,1.56,1.56,1.56);
 for(let j=0;j<5;j++)cyl(x,8.61+.48*(j-2),0,Math.sqrt(2.56-((j-2)*.48)**2),Math.sqrt(2.56-((j-2)*.48)**2),.04,gold,24);
 block(x,0,4,4);box(x*2.4,1.32,0,24,2.65,1.38,0x744b3d);for(let n=-11;n<=11;n+=2)block(x*2.4+n,0,2.35,1.82);
 label(x*2.4,1.5,.71,20,1.95,'ADITYA UNIVERSITY',0x744b3d,white);
 for(let i=0;i<17;i++)box(s*7.78,1.34,0-i*.28,.08,2.6+.3*cos(i*.36),.078,steel);
 for(let y of [.4,2.2])box(s*7.78,y,-2.25,.1,.12,4.61,steel);
 for(let i=0;i<5;i++){cyl(x*1.26+s*5.5*i,2.88,0,.086,.11,.5,steel);addGeo(ball,white,x*1.26+s*5.5*i,3.28,0,.34,.34,.34)}
}


frame=null;
place('Main Gate','Landmarks',gate.x,gate.z,243.2,739,-.274,'Main Gate',true);
function building(name,x,z,w,d,floors,kind='Academic',type='standard',yaw=0){
 const hostel=kind==='Hostels',isGlass=type==='glass',isTall=type==='library',isSmall=floors<3;
 const height=floors*3.48+.45,C=Math.round(cos(yaw)),S=Math.round(sin(yaw)),front=d*.5;
 const q=(u,v)=>[x+C*u+S*v,z-S*u+C*v];
 function b(u,y,v,A,H,B,c){let [X,Z]=q(u,v);box(X,y,Z,A,H,B,c,yaw)}
 const bw=C?w:d,bd=C?d:w;
 block(x,z,bw,bd);zone(x,z,bw,bd,hostel?0xa69684:0xe0daca,hostel?'hostel':'building');
 const glass=hostel?0x395066:choice([0x267285,0x385a70,0x37627b,0x29667e]);
 const wall=hostel?0xead6ac:0xf8f5e9;
 const accent=hostel?0xbc7042:isSmall?0xeca03b:0x174c7b;
 const open=kind==='Academic'&&d>=40&&w>=43;
 const iw=w*(type==='glass'?.59:.56),id=d*(name==='Ramanujan Bhavan'?.63:.53),opening=4.7;
 const footprint=zones.at(-1);
 footprint.name=name;footprint.court=open;footprint.entry=yaw;footprint.iw=C?iw:id;footprint.id=C?id:iw;
 if(open){
  const precinct={x,z,name,q,yaw,w,d,iw,id,opening};
  courtyards.push(precinct);
  colliders.at(-1).court=precinct;
  const wing=(X,Z,A,B,base=0)=>{
    b(X,(height+base)/2,Z,A,height-base,B,wall);
    b(X,height+.22,Z,A+.4,.51,B+.39,white);
    b(X,height+.54,Z,A,.18,B,0xbab7ad)
  };
  for(let k of [-1,1]){
    wing(k*(w+iw)/4,0,(w-iw)/2,d);
    wing(k*(iw+opening*2)/4,(d+id)/4,iw/2-opening,(d-id)/2);
    for(let j=0;j<floors;j++){
     let y=j*3.48+1.96;
     b(k*(iw/2-.09),y,0,.24,1.93,id,glass);
     b(k*(iw/2-.51),y-1,0,1.06,.2,id,white);
     if(j||k<0){
      b(0,y,k*(id/2-.08),iw,1.9,.18,glass);
      b(0,y-1,k*(id/2-.51),iw,.2,1.06,white)
     }
    }
    for(let h=0;h<9;h++){
     b(k*(iw/2-.53),height/2,(h-4)*id/9,1.2,height,.47,white);
     if(k===1&&Math.abs(h-4)*iw/9<opening+.45)continue;
     b((h-4)*iw/9,height/2,k*(id/2-.53),.47,height,1.2,white)
    }
    b(k*(opening-.15),1.73,front+1.09,.52,3.46,2.36,white);
    b(k*3.37,2.02,(id+d)/4,.48,3.36,(d-id)/2,0xc6bba7);
    for(let n=0;n<3;n++)b(k*3.1,2.34,id/2+1+n*(d-id)/5,.14,1.1,.42,0xffecaf);
    let [u,v]=q(k*(iw/2-4),-id*.24);palm(u,v,7.1);
    let [E,F]=q(k*(iw/2-4),id*.22);tree(E,F,5.8)
  }
  wing(0,-(d+id)/4,iw,(d-id)/2);
  wing(0,(d+id)/4,opening*2,(d-id)/2,3.45);
  let [A,B]=q(0,(id+d)*.25);ground(A,B,8,(d-id)*.5+3,.043,tile,4,yaw);
  ground(x,z,iw,id,.025,tile,4,yaw);
  const rad=Math.min(iw,id)*.238;
  cyl(x,.18,z,rad,rad+.1,.31,0xddc798,40);
  cyl(x,.36,z,rad-.23,rad-.23,.14,0x76a336,40);
  for(let j=0;j<34;j++){
    let a=pi*j/17;lump(x+(rad-.67)*sin(a),.69,z+(rad-.67)*cos(a),.83,.59,.83,j%2?0x4a831e:0x528e23)
  }
  cyl(x,.7,z,1.28,1.75,1,white);
  if(name==='Cotton Bhavan'){
    cyl(x,8,z,.08,.15,16,steel);
    for(let j=0;j<3;j++)box(x+1.82,15.42-j*.75,z,3.64,.75,.052,[0xf58a1b,0xffffff,0x248347][j]);
  }else{
    cyl(x,1.38,z,1.62,1.8,.33,0x338aab,28);cyl(x,2.13,z,.28,.37,1.48,white);
    cyl(x,2.94,z,.88,.38,.27,white,16);addGeo(ball,gold,x,3.52,z,.52,.52,.52)
  }
  colliders.push({x,z,r:rad});
  let [i,j]=q(0,-id/2+1.21);label(i,4.27,j,14,1.5,name.toUpperCase(),navy,white,yaw)
 }else{
  b(0,height/2,0,w,height,d,wall);
  b(0,.32,0,w+.5,.62,d+.5,0x887d73);
  b(0,height+.22,0,w+1,.51,d+1,white);b(0,height+.54,0,w-.28,.18,d-.28,0xbab7ad)
 }
 for(let k of [-1,1]){
  b(0,height+.94,k*(d/2-.13),w,.82,.29,wall);b(k*(w/2-.13),height+.94,0,.29,.82,d,wall);
  for(let j=0;j<floors;j++){
   let y=j*3.48+1.96;
   if(open&&k===1&&j===0){
    for(let side of [-1,1])b(side*(w+10)/4,y,front+.07,(w-12)/2,1.96,.18,glass);continue
   }
   b(0,y,k*(d/2+.045),w-1.65,1.96,.15,glass);
   b(0,y-.99,k*(d/2+.38),w-.8,.22,.95,white);
   b(0,y+1.1,k*(d/2+.33),w-.68,.28,.99,white);
   b(0,y+.38,k*(d/2+.136),w-1.67,.064,.06,0x83b9c3);
   b(k*(w/2+.065),y,0,.17,1.91,d-1.5,glass);
   b(k*(w/2+.25),y-1,0,.61,.25,d-.78,white);
   if(hostel)b(0,y-.7,k*(d/2+.7),w-1,.7,.23,white)
  }
  let count=Math.round(w/(hostel?3.25:4.25));
  for(let j=0;j<=count;j++){
   let p=-w/2+1.08+(w-2.16)*j/count;
   if(open&&k>0&&Math.abs(p)<opening+2.33)continue;
   b(p,height/2,k*(d/2+.3),j%3===0?.68:.33,height,.75,wall);
   if(j<count)b(p+(w-2.16)/count/2,height/2,k*(d/2+.15),.12,height,.12,0xcedcd7)
  }
  let n=Math.ceil(d/3.85);
  for(let j=0;j<=n;j++)b(k*(w/2+.16),height/2,-d*.5+1+(d-2)*j/n,.5,height,j%3===1?1:.51,wall)
 }
 const mid=Math.min(w*.47,13.4),over=Math.min(4.4,d*.26);
 const door=open?3.52:0;
 b(0,height*.5+.65+door*.5,front+.82,mid,height+1.45-door,1.51,isSmall?accent:wall);
 b(0,height*.49+door*.5,front+1.62,mid-1.54,height-.41-door,.14,isGlass?0x156489:0x26485b);
 for(let i=-2;i<=2;i++)b(i*mid*.164,(height+door)*.5,front+1.75,.11,height-door,.18,white);
 for(let i=1;i<floors;i++)b(0,i*3.48,front+1.78,mid-.9,.14,.34,0xaecfd1);
 for(let s of [-1,1]){
  b((mid/2-.21)*s,height*.51,front+1,.74,height+1.14,2.18,white);
  b(s*(mid*.5-.73),1.9,front+over+.26,.57,3.8,.57,wall)
 }
 b(0,3.88,front+over*.5+.34,mid+1.4,.48,over+1.7,white);
 b(0,4.22,front+over*.5+.36,mid+1.5,.22,over+1.8,accent);
 let [a,bz]=q(0,front+over+1.29);
 label(a,3.93,bz,mid+1.09,.99,name.toUpperCase(),navy,white,yaw);
 for(let j=0;j<4;j++){
   if(!open)b(0,.17*j+.11,front+over+2.46-j*.47,mid,.2,.49,0xd1c5b1);
   else for(let k of [-1,1])b(k*(mid/4+1.23),.17*j+.11,front+over+2.46-j*.47,mid/2-2.46,.2,.49,0xd1c5b1)
 }
 for(let k of [-1,1])if(w>31&&!hostel){
  b(k*(mid*.5+2.33),.24,front+7,1.68,.42,8.8,white);
  for(let i=0;i<9;i++){
   let [X,Z]=q(k*(mid*.5+2.33),front+3+i);
   lump(X,.72,Z,.92,.77,.93,i%2?0x448129:0x699523);
   lump(X,1.28,Z,.24,.21,.26,i%2?0xf5644c:0xffbf18)
  }
 }
 [a,bz]=q(0,front+1.82);label(a,height+.62,bz,mid+1.8,1.78,isGlass?'ADITYA UNIVERSITY':name.toUpperCase(),0xfff9ef,isGlass?0x143886:navy,yaw);
 if(type==='kalam'||isTall){
  let [u,v]=q(0,front+1);
  for(let j=1;j<=floors;j++){
   cyl(u,j*3.48-.02,v,5.26,5.26,.35,white,24);
   if(j>1)cyl(u,j*3.48-1.52,v,4.79,4.79,2.78,0x387384,24)
  }
 }
 if(isGlass){
  const [xx,zz]=q(0,front+1.93);panel(xx,height-1.86,zz,6.38,3.17,logo,yaw);
  for(let s of [-1,1]){
   b(s*mid*.7,height*.5,front+1.14,1.87,height,1.31,white);
   b(s*mid*.7,height*.5,front+1.82,1.34,height*.82,.11,s>0?0x1e6084:0xefa927)
  }
 }
 if(open){
  for(let k of [-1,1]){
   b(k*w*.387,height+1.08,0,w*.176,.32,d*.89,0x233e5b);
   b(0,height+1.08,d*.39*k,w*.53,.33,d*.18,0x233e5b);
   for(let j=-6;j<=6;j++){
     b(k*w*.387,height+1.26,d*.068*j,w*.176,.04,.09,0x7395a7);
     b(j*w*.041,height+1.27,d*.39*k,.1,.04,d*.18,0x7395a7)
   }
  }
 }else if(!isSmall){
  for(let k=-1;k<=1;k++){
   b(0,height+1.08,d*.245*k,w*.86,.32,d*.179,0x273f5c);
   for(let j=-3;j<=3;j++)b(w*.115*j,height+1.26,d*.245*k,.08,.02,d*.179,0x7395a7)
  }
  b(w*.34,height+1.66,-d*.23,4.1,2.68,4,wall)
 }
 [a,bz]=q(0,front+2.16);block(a,bz,C?mid:4.3,C?4.3:mid);if(open)colliders.at(-1).court=courtyards.at(-1);
 [a,bz]=q(0,front+9.3);ground(a,bz,mid+2,18,.022,tile,4,yaw);
 [a,bz]=q(0,front+13);

}
for(const [name,[l,t,r,b],floors,type,yaw,group] of blocks){
 const swap=Math.abs(sin(yaw))>.5;
 building(name,(l+r)*.5,(t+b)*.5,swap?b-t:r-l,swap?r-l:b-t,floors,group||'Academic',type,yaw)
}
// Roofs and supporting wings visible without a label.
for(let [l,t,r,b,n] of extra){
 const h=3.45*n,x=(l+r)/2,z=(t+b)/2,w=r-l,d=b-t;
 block(x,z,w,d);zone(x,z,w,d,0xcfc5aa,'annex');box(x,h/2,z,w,h,d,0xf2ebd6);
 box(x,h+.12,z,w+.56,.32,d+.56,white);
 box(x,h+.41,z,w*.86,.18,d*.76,0x334c64);
 for(let s of [-1,1]){
  for(let i=0;i<n;i++){
    box(x,1.85+i*3.45,z+s*d*.5,w-1.36,1.72,.17,0x305567);
    box(x+s*w*.5,1.85+i*3.45,z,.17,1.72,d-1.36,0x305567);
    box(x,2.85+i*3.45,z+s*d*.5,w,.19,.86,white)
  }
  for(let j=1;j<w/4;j++)box(l+j*4,h/2,z+s*d*.5,.36,h,.5,white)
 }
}

// Grove, pond and open plots.
polygon(mango,0x54934e,'grove');pave(mango,0x699837);
polygon(lake,0x389ec2,'water');pave(lake,0x3d93a2,.037);
for(let i=0;i<lake.length;i++){
 const [x,z]=lake[i],[a,b]=lake[(i+1)%lake.length];
 line(x,.16,z,a,.16,b,.27,0xd8bb8b,6)
}
block(376,60,90,50);
for(let i=0;i<94;i++)box(340+random()*72,.05,39+random()*40,1+random()*4,.008,.13,0x94cacc);
for(let i=0;i<greens.length;i++){
 const p=greens[i];let shade=[0x87a944,0xbca06a,0xbea674,0x74993f,0x7baf4e,0x6e9b35,0xc7a378][i];
 polygon(p,shade,'garden');pave(p,shade)
}
function clear(x,z,pad=1){
 if(inRoad(x,z,pad))return false;
 if(spots.some(s=>Math.hypot(s.x-x,s.z-z)<6.6+pad))return false;
 if(colliders.some(b=>b.r?Math.hypot(x-b.x,z-b.z)<pad+b.r:Math.abs(x-b.x)<b.w/2+pad&&Math.abs(z-b.z)<b.d/2+pad))return false;
 if(zones.some(b=>Math.abs(b.x-x)<b.w/2+pad&&Math.abs(b.z-z)<b.d/2+pad))return false;
 return !polygons.some(p=>p.kind==='parking'&&inside([x,z],p.points))
}
for(let x=201;x<419;x+=10)for(let z=280;z<379;z+=9){
 const a=x+random()*3,b=z+random()*3;
 if(inside([a,b],mango)&&clear(a,b,3)&&Math.abs(a-310)>4&&Math.abs(b-324)>4)tree(a,b,6+random()*5.6)
}
ground(310,324,3.3,113,.032,tile,4);ground(305,325,212,3.7,.032,tile,4);
for(let x=201;x<275;x+=7)for(let z=157;z<214;z+=8)if(clear(x,z,3.1))tree(x,z,5.5+random()*1.6);
for(let z=405;z<483;z+=12.1){
 for(let k of [-1,1]){
  let x=191+9.17*k;
  if(clear(x,z,1.9))palm(x,z,8.4+random()*2.55,true)
 }
}
for(let z of [399,426,451,477,505,536,363,325,274,214,171]){
 let x=z<260?184:z<390?189:191;
 lamp(x+6.2,z,1,true);lamp(x-6.2,z,-1,true)
}
for(let z of [412,465,476])bed(181.7,z,1.2,9);
for(let o of roads){
 const {x,z,dx,dz,ux,uz,w,dist}=o;
 for(let t=7;t<dist-4;t+=w>9?12.5:17.2){
  for(let s of [-1,1]){
   let a=x+dx*t/dist+s*ux*(w*.5+3.8),b=z+dz*t/dist+s*uz*(w*.5+3.8);
   if(!clear(a,b,2.82))continue;
   if(b>701&&b<737)continue;
   if(w>10||random()<.25)palm(a,b,7.5+random()*3.8,w>10&&b>585);
   else tree(a,b,5.6+random()*4)
  }
 }
}
for(let j=0;j<525;j++){
 let x=29+random()*672,z=13+random()*647;
 if(clear(x,z,6.3))tree(x,z,6.4+random()*5.1)
}
for(let i=0;i<60;i++){
 for(let [x,z] of [[i*12,-4],[i*12,686],[12,i*11],[717,i*11]])if(clear(x,z,8))tree(x,z,7.7+random()*4);
}
for(let x of [236,304,369,395,454])if(clear(x,668,4))palm(x,668,8.5);
function directory(x,z,text,second,yaw=0){
 at(x,z,yaw);
 for(let s of [-1,1])cyl(s*1.85,1.46,0,.075,.092,2.92,steel);
 box(0,2.71,0,4.68,1.75,.17,white);
 label(0,3.11,.096,4.54,.77,text,0x13584a,white);label(0,2.29,.096,4.54,.77,second,0x13584a,white);
 frame=null
}
directory(181.3,421,'‹  Bill Gates Bhavan','CV Raman  ↑');
directory(200.4,420,'Bus Ground  ›','Mango Garden  ↑');
directory(204,550,'‹  KL Rao Bhavan','Bill Gates  ↑',pi/2);
directory(346,558,'‹  Main Gate','Girls’ Hostel  ›',pi);
directory(441,391,'BPD Block  ›','Boys’ Hostel  ↑');
directory(458,455,'‹  Bus Ground','Abdul Kalam  ›');
directory(581,477,'Pencil Towers  ↑','Pasteur Bhavan  ›',pi);
for(let [x,z] of [[191,399],[191,478],[193,553],[469,482],[190,280]])for(let i=0;i<10;i++)box(x-4.5+i,.069,z,.52,.013,2.55,0xfff7ec);
for(let b of chunks.values())flush(b);chunks.clear();
return {roads,zones,spots,colliders,circles,walks,inRoad,courtyards,polygons,buses}
}
