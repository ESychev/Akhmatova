(()=>{
const $=id=>document.getElementById(id),stage=$('stage'),room=$('room');
const names=['Книга','Письмо','Перо','Свеча','Окно','Снимок','Радио'];
const markers=[],targets=[],anchors=[];
for(let i=0;i<7;i++){
 for(const id of ['objects','pins']){
  let b=document.createElement('button');b.textContent=(i+1)+(id==='objects'?' · '+names[i]:'');
  b.title=names[i];b.setAttribute('aria-label',names[i]);b.dataset.object=i;
  b.onclick=()=>window.visit(i);$(id).append(b);
  if(id==='pins'){markers.push(b);b.style.left=[19,44,62,74,23,52,86][i]+'%';b.style.top=[68,81,66,48,24,27,38][i]+'%'}
 }
}
let evening=false,era=2,update=()=>{},ac,gain,rain,playing=false,step=0,interval;
const press=(id,on)=>$(id).setAttribute('aria-pressed',String(on));
function sound(){
 if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();gain=ac.createGain();gain.connect(ac.destination);$('volume').oninput=()=>gain.gain.value=+$('volume').value/100;$('volume').oninput()}
 ac.resume()
}
$('rain').onclick=()=>{
 sound();if(rain){rain.stop();rain=null}else{
 let b=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),a=b.getChannelData(0),v=0;
 for(let i=0;i<a.length;i++){v=.91*v+.09*(Math.random()*2-1);a[i]=v*.42+(Math.random()<.0009?.29:0)}
 rain=ac.createBufferSource();rain.buffer=b;rain.loop=true;rain.connect(gain);rain.start()
 }press('rain',!!rain)
};
const notes=[[62,69,74,76,77,76,69,65],[60,67,72,76,79,74,72,67],[57,64,69,72,71,67,64,60],[53,60,65,68,72,68,65,60],[50,57,62,65,69,67,62,57],[55,62,67,71,74,76,71,67]];
function note(n,level){
 const t=ac.currentTime;[1,2.002,3.006,4.01].forEach((r,i)=>{
 let o=ac.createOscillator(),g=ac.createGain();o.frequency.value=440*2**((n-69)/12)*r;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level/[1,4,8,15][i],t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+2.9/(1+i*.45));o.connect(g);g.connect(gain);o.start();o.stop(t+3)
 })
}
function play(){let seq=notes[era];if(step%8===0)note(seq[0]-12,.16);note(seq[step++%8],.11)}
$('music').onclick=()=>{sound();playing=!playing;press('music',playing);clearInterval(interval);if(playing){play();interval=setInterval(play,620)}};
$('muteRoom').onclick=()=>{if(rain)$('rain').click();if(playing)$('music').click();if(ac)ac.suspend()};
document.addEventListener('ahm-sound',e=>{if(!e.detail)$('muteRoom').click()});
$('night').onclick=()=>{evening=!evening;document.body.classList.toggle('evening',evening);$('night').textContent=evening?'День':'Вечер';update()};
window.changeRoom=n=>{era=n;step=0;update()};
try{
const T=THREE,R=new T.WebGLRenderer({antialias:true,alpha:false});R.setPixelRatio(Math.min(devicePixelRatio,1.5));stage.append(R.domElement);
const S=new T.Scene(),cam=new T.PerspectiveCamera(36,2.12,.1,80);
const wood=0x693524,brass=0xca9856,oak=0x381e1a,cream=0xffe2ad,red=0x792f37,teal=0x20444a;
let focus=-1;
function mesh(geo,c,x,y,z){
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.72,metalness:c===brass?.47:0}));m.position.set(x,y,z);S.add(m);
 if(focus>=0){m.userData.item=focus;targets.push(m)}return m
}
function box(x,y,z,w,h,d,c){return mesh(new T.BoxGeometry(w,h,d),c,x,y,z)}
function cyl(x,y,z,r,h,c,top=r){return mesh(new T.CylinderGeometry(top,r,h,32),c,x,y,z)}
function oval(x,y,z,w,h,d,c){let m=mesh(new T.SphereGeometry(1,24,16),c,x,y,z);m.scale.set(w,h,d);return m}
function at(i,x,y,z){focus=i;anchors[i]=new T.Vector3(x,y,z)}
let dirty=true;
const tex=id=>{let m=new T.TextureLoader().load($(id).src,()=>dirty=true);return m};
function pic(x,y,z,w,h,id){let m=box(x,y,z,w,h,.02,0xffffff);m.material=new T.MeshBasicMaterial({map:tex(id)});return m}
const wall=box(0,3,-2.7,22,10,.2,teal);
for(let x=-9;x<=9;x+=.35)box(x,3,-2.58,.012,9,.012,0x796648);
for(let i=0;i<4;i++)box(0,.25+i*.4,-2.45,20,.38,.16,wood);
for(let y of [1.7,5.15,5.25])box(0,y,-2.42,21,.07,.18,brass);
box(0,0,0,20,.1,10,oak);
for(let x of [-6.3,5.4]){
 box(x,2.65,-1.85,3.6,5.3,.64,oak);
 for(let j=0;j<5;j++){
  box(x,j+1,-1.39,3.65,.08,.4,wood);
  for(let i=0;i<16;i++){
   let h=.54+((i*13+j*5)%11)*.03,xx=x-1.52+i*.2;
   box(xx,j+1.04+h/2,-1.4,.184,h,.42,[red,teal,0x9e6133,0x462832,0x314046,0x52321f][(i+j*3)%6]);
   box(xx,j+1.14,-1.18,.18,.025,.016,brass)
  }
 }
}
at(4,-2.88,3.59,-2.1);
box(-2.86,3.42,-2.29,3.45,3.05,.22,oak);
let windowPhoto=pic(-2.86,3.42,-2.15,3.19,2.84,'cityImg');
for(let x of [-4.53,-2.86,-1.19])box(x,3.42,-2.1,.087,3.04,.15,wood);
box(-2.86,3.88,-2.06,3.35,.08,.13,wood);box(-2.86,1.9,-2.02,3.73,.12,.5,wood);
const curtains=[];
for(let d of [-1,1])for(let i=0;i<5;i++)curtains.push(cyl(-2.86+d*(1.57+i*.11),3.36,-1.92,.095,3.62,red,.19));
at(5,1.44,2.6,-2.08);
box(.73,3.42,-2.3,1.99,2.34,.14,oak);box(.73,3.42,-2.19,1.85,2.2,.1,brass);box(.73,3.42,-2.12,1.71,2.07,.05,cream);
let photo=pic(.73,3.42,-2.05,1.47,1.82,'photoImg');
focus=-1;
box(0,.98,.5,10.8,.21,4.1,wood);box(0,.74,2.41,10.78,.35,.22,oak);
for(let i=-2;i<=2;i++){box(i*2,.49,2.52,1.88,.63,.08,wood);oval(i*2,.48,2.6,.16,.055,.07,brass)}
box(0,1.1,1.02,4.83,.033,2.49,0x29453f);
for(let z of [-.15,2.19])box(0,1.121,z,4.64,.006,.022,brass);
at(6,3.73,2.13,-.69);
box(3.73,1.88,-.79,2.15,1.57,.81,oak);box(3.73,1.9,-.35,2.04,1.4,.1,0xad6936);box(3.73,2.02,-.28,1.76,.89,.1,0x351c19);
for(let i=0;i<18;i++)box(2.91+.096*i,2.02,-.211,.034,.87,.04,0xb58651);
for(let i of [-1,1])cyl(3.73+i*.77,1.39,-.17,.118,.13,brass).rotation.x=Math.PI/2;
box(3.73,1.39,-.25,1.05,.18,.08,cream);
for(let i=0;i<15;i++)box(3.26+i*.067,1.38,-.2,.011,.083,.015,wood);
at(0,-2.92,1.77,.96);
const books=[];
for(let i=0;i<4;i++){
 let x=-2.95+.1*Math.sin(i*3),y=1.24+i*.27;
 books.push([box(x,y,.85,1.87,.24,1.17,cream),box(x,y,1.46,1.9,.26,.08,[red,oak,teal,red][i]),box(x,y+.13,.85,1.94,.035,1.23,[red,oak,teal,red][i]),box(x,y,1.51,.68,.08,.01,brass)]);
}
at(1,-.65,1.2,1.36);
for(let i=0;i<3;i++)box(-.62,1.15+i*.014,1.19,1.97,.01,1.33,cream).rotation.y=i*.065;
for(let i=0;i<6;i++)box(-.7,1.189,.73+i*.15,1.28+.19*Math.sin(i),.003,.014,wood).rotation.y=.13;
cyl(-.08,1.205,1.59,.135,.028,red);
at(2,1.06,1.68,1.08);
cyl(.82,1.29,1.11,.24,.34,0x191723,.154);cyl(.82,1.48,1.11,.17,.063,brass);
oval(1.11,1.96,1.1,.129,.65,.05,cream).rotation.z=-.54;
box(1.1,1.94,1.154,.019,1.42,.015,wood).rotation.z=-.54;
at(3,2.1,2.49,.26);
cyl(2.1,1.17,.26,.36,.14,brass,.19);cyl(2.1,1.62,.26,.08,.86,brass);
for(let y of [1.34,1.91,2.07])cyl(2.1,y,.26,.18,.1,brass,.23);
cyl(2.1,2.48,.26,.118,.78,cream);
const flame=oval(2.1,3.02,.26,.078,.175,.077,0xffaa29);flame.material.emissive.setHex(0xffaf27);
const light=new T.PointLight(0xffad52,2.7,6);light.position.set(2.1,3.16,.54);S.add(light);
const ambient=new T.HemisphereLight(0xffe4c6,0x985639,.81);S.add(ambient);
const sun=new T.DirectionalLight(0xffdfb8,.85);sun.position.set(-4,7,5);S.add(sun);
const portraits=['earlyImg','groupImg','photoImg','photoImg','lateImg','lateImg'].map(tex);
update=()=>{
 wall.material.color.setHex([0x677563,0x67563d,teal,0x493c43,0x495149,0x394850][era]);
 curtains.forEach(m=>m.material.color.setHex([0x4d3931,red,0x602139,0x41262a,0x49374b,0x5b3431][era]));
 books.forEach((a,i)=>a.forEach(m=>m.visible=i<=era+1));photo.material.map=portraits[era];photo.scale.x=era===1?1.05:1;photo.scale.y=era===1?.61:1;
 ambient.intensity=evening?.35:.87;sun.intensity=evening?.14:.89;windowPhoto.material.color.setHex(evening?0x485077:0xffecd2);dirty=true
};update();
let x=0,y=0,visible=false,last=0;
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(room);
new ResizeObserver(()=>{R.setSize(room.clientWidth,room.clientHeight,false);dirty=true}).observe(room);
const ray=new T.Raycaster();
function point(e){let r=room.getBoundingClientRect();return new T.Vector2((e.clientX-r.left)/r.width*2-1,1-2*(e.clientY-r.top)/r.height)}
function hit(e){ray.setFromCamera(point(e),cam);return ray.intersectObjects(targets)[0]?.object.userData.item}
stage.onpointermove=e=>{let p=point(e);x=p.x;y=p.y;dirty=true;stage.style.cursor=hit(e)!=null?'pointer':'default'};
stage.onclick=e=>{let i=hit(e);if(i!=null)window.visit(i)};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function draw(t){
 requestAnimationFrame(draw);if(!visible||document.hidden||(!dirty&&(calm||t-last<95)))return;
 last=t;dirty=false;
 if(!calm){flame.scale.y=.93+.13*Math.sin(t/81);light.intensity=2.46+.27*Math.sin(t/53)+.14*Math.cos(t/103)}
 cam.position.set(calm?0:x*.66,4.49+(calm?0:y*.25),8.62);cam.lookAt(0,2.14,0);R.render(S,cam);
 anchors.forEach((a,i)=>{let p=a.clone().project(cam);markers[i].style.left=(1+p.x)*50+'%';markers[i].style.top=(1-p.y)*50+'%'})
}
requestAnimationFrame(draw);
}catch(e){stage.textContent='';room.title='Упрощённый режим. Выбирайте предметы по номерам.'}
})();
