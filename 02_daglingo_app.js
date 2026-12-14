let path3DState=null,cup3DState=null,birdMood='calm',birdMoodUntil=0;
let lessonBirdState=null,birchBarkTexture=null,roadTexture=null;
function makeMat(color,roughness=.65,metalness=0){return new THREE.MeshStandardMaterial({color,roughness,metalness})}

function getBirchBarkTexture(T){
 if(birchBarkTexture)return birchBarkTexture;
 const c=document.createElement('canvas');
 c.width=256;c.height=512;
 const ctx=c.getContext('2d');
 ctx.fillStyle='#faf8f3';
 ctx.fillRect(0,0,c.width,c.height);
 ctx.fillStyle='#101010';
 const marks=[
  [24,42,74,13,-0.03],
  [144,78,84,15,0.02],
  [48,132,68,12,0.02],
  [156,178,76,14,-0.02],
  [18,228,82,15,0.03],
  [132,276,72,13,-0.02],
  [56,332,78,14,0.02],
  [148,386,66,12,-0.03],
  [32,438,76,13,0.02]
 ];
 marks.forEach(([x,y,w,h,rot])=>{
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.roundRect(0,0,w,h,6);
  ctx.fill();
  ctx.restore();
 });
 birchBarkTexture=new T.CanvasTexture(c);
 birchBarkTexture.wrapS=T.RepeatWrapping;
 birchBarkTexture.wrapT=T.RepeatWrapping;
 birchBarkTexture.repeat.set(1,1);
 birchBarkTexture.colorSpace=T.SRGBColorSpace;
 return birchBarkTexture;
}

function getRoadTexture(T){
 if(roadTexture)return roadTexture;
 const c=document.createElement('canvas');
 c.width=256;c.height=256;
 const ctx=c.getContext('2d');
 ctx.fillStyle='#e5d1a6';
 ctx.fillRect(0,0,c.width,c.height);
 for(let i=0;i<260;i++){
  const x=(i*73)%c.width;
  const y=(i*137)%c.height;
  ctx.fillStyle=i%2?'rgba(198,171,122,0.34)':'rgba(255,248,229,0.32)';
  ctx.beginPath();
  ctx.arc(x,y,(i%3)+1,0,Math.PI*2);
  ctx.fill();
 }
 roadTexture=new T.CanvasTexture(c);
 roadTexture.wrapS=T.RepeatWrapping;
 roadTexture.wrapT=T.RepeatWrapping;
 roadTexture.repeat.set(2,18);
 roadTexture.colorSpace=T.SRGBColorSpace;
 return roadTexture;
}

function makeBird(group){
 const bodyMat=makeMat(0x76c459,.78),
       wingMat=makeMat(0x5fb048,.78),
       crestMat=makeMat(0x88d468,.76),
       bellyMat=makeMat(0xf7efe0,.95),
       bellyShadeMat=makeMat(0xe8dcc6,.95),
       cheekMat=makeMat(0xf59d94,.85),
       beakTopMat=makeMat(0xf6b63f,.52),
       beakBotMat=makeMat(0xe59d2c,.58),
       feetMat=makeMat(0xe6a136,.65),
       eyeWhiteMat=makeMat(0xfffdf8,.42),
       eyeMat=makeMat(0x163b30,.28),
       shineMat=makeMat(0xffffff,.15);
 const sphere=(material,scale,position,parent=group,segments=32)=>{
  const mesh=new THREE.Mesh(new THREE.SphereGeometry(1,segments,24),material);
  mesh.scale.set(...scale);mesh.position.set(...position);parent.add(mesh);return mesh;
 };
 const body=sphere(bodyMat,[.43,.51,.36],[0,.49,0]);
 const chest=sphere(bellyMat,[.215,.25,.14],[0,.455,.235],group,32);
 chest.rotation.x=.14;
 const chestBottom=sphere(bellyShadeMat,[.175,.13,.115],[0,.355,.255],group,24);
 chestBottom.rotation.x=.22;
 const head=new THREE.Group();head.position.set(0,1.0,.035);group.add(head);
 sphere(bodyMat,[.395,.375,.35],[0,0,0],head,40);
 const tuft1=sphere(crestMat,[.065,.13,.065],[-.045,.39,-.02],head,20);
 tuft1.rotation.z=.22;tuft1.rotation.x=-.15;
 const tuft2=sphere(crestMat,[.055,.105,.055],[.055,.375,-.035],head,20);
 tuft2.rotation.z=-.24;tuft2.rotation.x=-.22;
 const eyes=[];
 for(const x of [-.15,.15]){
  const eye=new THREE.Group();eye.position.set(x,.02,.295);head.add(eye);
  sphere(eyeWhiteMat,[.122,.152,.046],[0,0,0],eye);
  sphere(eyeMat,[.076,.112,.041],[0,-.005,.038],eye);
  sphere(shineMat,[.028,.035,.015],[-.025,.048,.074],eye,20);
  sphere(shineMat,[.012,.015,.009],[.032,-.034,.076],eye,16);
  eyes.push(eye);
  const cheek=sphere(cheekMat,[.078,.048,.025],[x*1.24,-.075,.31],head,20);
  cheek.rotation.y=x<0?-.28:.28;
 }
 sphere(beakTopMat,[.095,.046,.078],[0,-.082,.355],head,28);
 sphere(beakBotMat,[.072,.034,.06],[0,-.122,.345],head,24);
 const wings=[];
 for(const x of [-.36,.36]){
  const wing=new THREE.Mesh(new THREE.SphereGeometry(1,28,20),wingMat);
  wing.scale.set(.12,.215,.09);wing.position.set(x,.44,.015);
  wing.rotation.z=x<0?-.22:.22;group.add(wing);wings.push(wing);
 }
 const tail=sphere(wingMat,[.115,.09,.145],[0,.39,-.325],group,24);
 tail.rotation.x=.22;
 for(const x of [-.135,.135]){
  const leg=new THREE.Mesh(new THREE.CylinderGeometry(.022,.025,.075,14),feetMat);
  leg.position.set(x,.005,.015);group.add(leg);
  sphere(feetMat,[.055,.028,.075],[x,-.026,.085],group,20);
  sphere(feetMat,[.035,.024,.06],[x-.042,-.028,.078],group,16);
  sphere(feetMat,[.035,.024,.06],[x+.042,-.028,.078],group,16);
 }
 group.userData.wings=wings;group.userData.head=head;group.userData.eyes=eyes;
 group.userData.body=body;group.userData.bodyBaseY=body.scale.y;group.userData.tail=tail;
 return group;
}

function makeGrassTuft(T,scale=1){
 const group=new T.Group();
 const bladeMats=[
  new THREE.MeshStandardMaterial({color:0x4ea344,roughness:.82,metalness:0,flatShading:true,side:THREE.DoubleSide}),
  new THREE.MeshStandardMaterial({color:0x69bf52,roughness:.82,metalness:0,flatShading:true,side:THREE.DoubleSide}),
  new THREE.MeshStandardMaterial({color:0x86d464,roughness:.8,metalness:0,flatShading:true,side:THREE.DoubleSide})
 ];
 const blades=[
  [0,0,0,.048,.28,.16,.1,0],
  [-.055,.01,.035,.042,.24,-.22,.16,1],
  [.06,.01,-.025,.044,.26,.24,-.14,2],
  [-.03,.01,-.055,.04,.22,-.15,-.22,1],
  [.035,.01,.055,.042,.23,.14,.2,0],
  [0,.02,0,.046,.32,.08,-.08,2],
  [-.07,.005,-.02,.038,.2,-.28,.05,0],
  [.07,.005,.025,.038,.21,.26,-.06,1]
 ];
 blades.forEach(([x,y,z,w,h,rx,rz,mIdx])=>{
  const geom=new THREE.ConeGeometry(w,h,4);
  geom.scale(1,1,.28);
  geom.translate(0,h*.5,0);
  const blade=new THREE.Mesh(geom,bladeMats[mIdx%bladeMats.length]);
  blade.position.set(x,y,z);
  blade.rotation.set(rx,mIdx*.6,rz);
  blade.castShadow=true;
  blade.receiveShadow=true;
  group.add(blade);
 });
 group.scale.setScalar(scale);
 return group;
}

function makeNeatTree(T,kind='leafy'){
 const tree=new T.Group();
 if(kind==='birch'){
  const barkMat=new THREE.MeshStandardMaterial({map:getBirchBarkTexture(T),roughness:.78,metalness:0});
  const crownA=new THREE.MeshStandardMaterial({color:0xd8f09c,roughness:.82,metalness:0,flatShading:true});
  const crownB=new THREE.MeshStandardMaterial({color:0xc7e584,roughness:.82,metalness:0,flatShading:true});

  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.072,.098,.64,12),barkMat);
  trunk.position.set(0,.28,0);trunk.castShadow=true;trunk.receiveShadow=true;tree.add(trunk);

  const leftBranch=new THREE.Mesh(new THREE.CylinderGeometry(.046,.066,.54,10),barkMat);
  leftBranch.position.set(-.13,.74,0);leftBranch.rotation.z=.38;leftBranch.castShadow=true;tree.add(leftBranch);

  const rightBranch=new THREE.Mesh(new THREE.CylinderGeometry(.048,.068,.58,10),barkMat);
  rightBranch.position.set(.14,.76,0);rightBranch.rotation.z=-.35;rightBranch.castShadow=true;tree.add(rightBranch);

  [[-.24,1.06,0,.32,crownA],[.24,1.09,.02,.38,crownB],[.04,1.27,-.03,.26,crownA]].forEach(([px,py,pz,r,mat])=>{
   const puff=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),mat);
   puff.scale.set(1.02,1.12,.92);puff.position.set(px,py,pz);puff.castShadow=true;puff.receiveShadow=true;tree.add(puff);
  });
  return tree;
 }
 const woodMat=new THREE.MeshStandardMaterial({color:0x7d583a,roughness:.85,metalness:0,flatShading:true});
 const leafMatA=new THREE.MeshStandardMaterial({color:0x78c458,roughness:.82,metalness:0,flatShading:true});
 const leafMatB=new THREE.MeshStandardMaterial({color:0x5ca949,roughness:.82,metalness:0,flatShading:true});

 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.082,.11,.52,8),woodMat);
 trunk.position.set(0,.23,0);trunk.castShadow=true;trunk.receiveShadow=true;tree.add(trunk);

 [[-.15,.63,.02,.042,.4,.38,0],[.16,.65,-.02,.044,.44,-.36,0],[.03,.8,-.08,.035,.34,-.22,.35]].forEach(([bx,by,bz,rad,len,rz,rx])=>{
  const branch=new THREE.Mesh(new THREE.CylinderGeometry(rad*.72,rad,len,7),woodMat);
  branch.position.set(bx,by,bz);branch.rotation.set(rx,0,rz);branch.castShadow=true;tree.add(branch);
 });

 [[-.26,.92,.04,.3,leafMatA],[.26,.96,-.03,.35,leafMatB],[.02,1.14,-.06,.27,leafMatA],[-.07,.84,-.18,.2,leafMatB]].forEach(([cx,cy,cz,rad,mat])=>{
  const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(rad,1),mat);
  crown.position.set(cx,cy,cz);crown.castShadow=true;crown.receiveShadow=true;tree.add(crown);
 });
 return tree;
}

function initLessonBird(){
 const host=$('#lesson-bird'),canvas=$('#lesson-bird-canvas'),fallback=$('.lesson-bird__fallback',host||document);
 if(!host||!canvas)return;
 if(lessonBirdState?.raf)cancelAnimationFrame(lessonBirdState.raf);
 if(lessonBirdState?.observer)lessonBirdState.observer.disconnect();
 if(lessonBirdState?.renderer){lessonBirdState.renderer.dispose();lessonBirdState=null}
 if(!window.THREE){canvas.hidden=true;if(fallback)fallback.hidden=false;host.classList.add('lesson-bird--fallback');return}
 const T=window.THREE;
 let renderer;
 try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});}
 catch(error){canvas.hidden=true;if(fallback)fallback.hidden=false;host.classList.add('lesson-bird--fallback');console.warn('3D-птичка в уроке недоступна:',error);return}
 if(fallback)fallback.hidden=true;
 canvas.hidden=false;host.classList.remove('lesson-bird--fallback');
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setClearColor(0x000000,0);
 const scene=new T.Scene();
 const camera=new T.PerspectiveCamera(34,1,.1,30);camera.position.set(0,1.25,4.7);camera.lookAt(0,.82,0);
 scene.add(new T.HemisphereLight(0xffffff,0x66866b,2.2));
 const key=new T.DirectionalLight(0xfff4dc,2.5);key.position.set(-3,5,5);scene.add(key);
 const fill=new T.DirectionalLight(0xb9edc7,1.1);fill.position.set(3,2,-3);scene.add(fill);
 const bird=new T.Group();makeBird(bird);bird.scale.setScalar(.82);bird.position.y=-.32;scene.add(bird);
 const resize=()=>{const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};
 resize();
 const headAim={x:0,y:0,targetX:0,targetY:0},lessonScreen=$('#screen-lesson');
 if(lessonScreen){lessonScreen.onpointermove=e=>{const rect=lessonScreen.getBoundingClientRect();if(!rect.width||!rect.height)return;headAim.targetX=Math.max(-1,Math.min(1,((e.clientX-rect.left)/rect.width)*2-1));headAim.targetY=Math.max(-1,Math.min(1,((e.clientY-rect.top)/rect.height)*2-1))};lessonScreen.onpointerleave=()=>{headAim.targetX=0;headAim.targetY=0}}
 lessonBirdState={renderer,scene,camera,bird,canvas,headAim,frame:0};
 if(window.ResizeObserver){lessonBirdState.observer=new ResizeObserver(resize);lessonBirdState.observer.observe(canvas)}
 const animate=()=>{
  if(!lessonBirdState||lessonBirdState.renderer!==renderer)return;
  const state=lessonBirdState,calm=!!userSettings.calm,t=performance.now()*.001;
  const mood=Date.now()<birdMoodUntil?birdMood:'calm';
  const happy=mood==='happy'||mood==='celebrate',oops=mood==='oops';
  bird.position.y=-.32+(calm?0:Math.sin(t*2.1)*.035)+(happy&&!calm?Math.abs(Math.sin(t*7))*.12:0);
  bird.rotation.z=calm?0:Math.sin(t*1.35)*.025+(happy?Math.sin(t*7)*.055:0)+(oops?-.07:0);
  bird.rotation.y=calm?0:Math.sin(t*.75)*.11;
  bird.userData.wings.forEach((wing,i)=>{const base=i===0?-.22:.22;wing.rotation.z=calm?base:base+Math.sin(t*(happy?10:3.8))*(happy?.72:.12)*(i===0?-1:1)});
  if(bird.userData.head){const aim=state.headAim;aim.x+=(aim.targetX-aim.x)*.09;aim.y+=(aim.targetY-aim.y)*.09;bird.userData.head.rotation.y=calm?0:Math.sin(t*.85)*.13+aim.x*.28;bird.userData.head.rotation.x=calm?0:Math.sin(t*1.15)*.035-aim.y*.16+(happy?-.08:0)+(oops?.13:0)}
  const blink=Math.pow(Math.max(0,Math.sin(t*.62+1.2)),30);bird.userData.eyes?.forEach(eye=>{eye.scale.y=1-.82*blink});
  renderer.render(scene,camera);state.raf=requestAnimationFrame(animate);
 };
 animate();
}

function showPathFallback(canvas){
 const world=canvas?.parentElement;if(!world)return;
 canvas.hidden=true;
 world.classList.add('path-world--fallback');
 const fallback=world.querySelector('.path-world__fallback');if(fallback)fallback.hidden=false;
 world.querySelectorAll('.path-stop').forEach(stop=>{
  if(stop.dataset.fallbackLeft)stop.style.left=stop.dataset.fallbackLeft;
  if(stop.dataset.fallbackTop)stop.style.top=stop.dataset.fallbackTop;
 });
}

function initPath3D(canvas,lessons,progress){
 if(!canvas)return;
 if(!window.THREE){showPathFallback(canvas);return}
 if(path3DState?.raf)cancelAnimationFrame(path3DState.raf);
 if(path3DState?.observer)path3DState.observer.disconnect();
 if(path3DState?.renderer){path3DState.renderer.dispose();path3DState=null}
 const T=window.THREE,scene=new T.Scene();scene.background=new T.Color(0xe9f3e9);scene.fog=new T.Fog(0xe9f3e9,13,30);
 const camera=new T.PerspectiveCamera(37,1,.1,100);camera.position.set(0,7.5,12.8);camera.lookAt(0,0,-3.5);
 let renderer;
 try{renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false})}
 catch(e){showPathFallback(canvas);console.warn('3D-маршрут недоступен в этом браузере:',e);return}
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 scene.add(new T.HemisphereLight(0xffffff,0x819b78,2.1));
 const sun=new T.DirectionalLight(0xfff1d4,2.4);sun.position.set(-5,10,7);sun.castShadow=true;scene.add(sun);
 const ground=new T.Mesh(new T.PlaneGeometry(40,32),makeMat(0x8bbd83));ground.rotation.x=-Math.PI/2;ground.position.set(0,-.36,-3);ground.receiveShadow=true;scene.add(ground);

 const points=[new T.Vector3(0,.02,2.4),new T.Vector3(-2,.02,.1),new T.Vector3(-2.1,.02,-2.3),new T.Vector3(1.9,.02,-4.6),new T.Vector3(1.8,.02,-7.1),new T.Vector3(0,.02,-9.5)];
 const curve=new T.CatmullRomCurve3(points);
 const roadBorder=new T.Mesh(new T.TubeGeometry(curve,110,.25,12,false),makeMat(0xa8926a,.92));
 roadBorder.scale.y=.38;roadBorder.position.y=-.16;roadBorder.receiveShadow=true;scene.add(roadBorder);

 const roadSurfaceMat=new T.MeshStandardMaterial({map:getRoadTexture(T),roughness:.86,metalness:0});
 const road=new T.Mesh(new T.TubeGeometry(curve,110,.21,12,false),roadSurfaceMat);
 road.scale.y=.42;road.position.y=-.13;road.receiveShadow=true;scene.add(road);

 const grassSpots=[
  [-1.15,-.14,2.3,1.25],[1.15,-.14,2.1,1.15],[-.75,-.14,1.65,1.1],[.8,-.14,1.35,1.2],
  [-2.85,-.14,.55,1.3],[-1.35,-.14,.25,1.15],[-2.55,-.14,-.65,1.25],[-1.15,-.14,-1.05,1.15],
  [-2.95,-.14,-2.85,1.3],[-1.15,-.14,-2.45,1.2],[.95,-.14,-3.65,1.25],[2.65,-.14,-3.95,1.15],
  [2.85,-.14,-5.35,1.3],[1.05,-.14,-5.45,1.2],[2.55,-.14,-6.85,1.25],[.9,-.14,-7.35,1.15],
  [-1.15,-.14,-8.6,1.25],[1.25,-.14,-8.9,1.3],[-.65,-.14,-9.8,1.15],[.75,-.14,-9.9,1.2],
  [-5.2,-.14,1.8,1.45],[-4.3,-.14,1.1,1.3],[5.3,-.14,1.1,1.4],[4.3,-.14,.5,1.25],
  [-5.6,-.14,-1.8,1.5],[-4.6,-.14,-1.4,1.35],[5.4,-.14,-2.4,1.45],[4.4,-.14,-2.8,1.3],
  [-5.1,-.14,-4.5,1.4],[-4.2,-.14,-5.2,1.3],[5.1,-.14,-5.6,1.4],[4.2,-.14,-6.1,1.3],
  [-4.7,-.14,-7.8,1.45],[-3.6,-.14,-8.7,1.3],[4.7,-.14,-8.2,1.45],[3.6,-.14,-9.1,1.3]
 ];
 grassSpots.forEach(([gx,gy,gz,sc])=>{
  const tuft=makeGrassTuft(T,sc);tuft.position.set(gx,gy,gz);scene.add(tuft);
 });

 const positions=[new T.Vector3(0,0,2.4),new T.Vector3(-2,0,-2.3),new T.Vector3(1.9,0,-4.6),new T.Vector3(0,0,-9.5)];
 const platformMat=makeMat(0xebd7aa,.8),edgeMat=makeMat(0x967c52,.82),innerRingMat=makeMat(0xd6be8d,.85);
 positions.forEach((pos)=>{
  const platform=new THREE.Mesh(new THREE.CylinderGeometry(.78,.9,.28,32),platformMat);
  platform.position.copy(pos);platform.position.y=-.02;platform.castShadow=true;platform.receiveShadow=true;scene.add(platform);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.78,.045,10,36),edgeMat);
  rim.rotation.x=Math.PI/2;rim.position.set(pos.x,.13,pos.z);scene.add(rim);
  const innerRing=new THREE.Mesh(new THREE.RingGeometry(.46,.54,32),innerRingMat);
  innerRing.rotation.x=-Math.PI/2;innerRing.position.set(pos.x,.125,pos.z);scene.add(innerRing);
 });
 const bird=new T.Group();makeBird(bird);bird.scale.setScalar(1.08);scene.add(bird);
 const completed=lessons.filter(x=>progress.completedLessons.includes(x.id)).length;
 const birdIndex=Math.max(0,Math.min(completed,3));bird.position.copy(positions[birdIndex]);bird.position.y=.2;bird.rotation.y=0;
 const glowLayers=[
  {mesh:new T.Mesh(new THREE.CircleGeometry(.94,64),new THREE.MeshBasicMaterial({color:0x9cffbd,transparent:true,opacity:.16,depthWrite:false,side:T.DoubleSide})),scale:1.25},
  {mesh:new THREE.Mesh(new THREE.CircleGeometry(.62,64),new THREE.MeshBasicMaterial({color:0xd7ffd0,transparent:true,opacity:.23,depthWrite:false,side:T.DoubleSide})),scale:1.1}
 ];
 glowLayers.forEach(({mesh,scale},i)=>{mesh.rotation.x=-Math.PI/2;mesh.position.set(positions[birdIndex].x,.018+i*.008,positions[birdIndex].z);mesh.scale.set(scale,scale*.76,1);scene.add(mesh)});
 const birdGlow=glowLayers[0].mesh;
 const lockedMist=[];positions.forEach((pos,i)=>{if(i>=completed+1){for(let j=0;j<3;j++){const m=new THREE.Mesh(new THREE.SphereGeometry(.48+j*.12,18,12),new THREE.MeshBasicMaterial({color:0xf4f7ef,transparent:true,opacity:.16,depthWrite:false}));m.scale.y=.34;m.position.set(pos.x+(j-1)*.34,.28+j*.035,pos.z+(j%2?.18:-.18));scene.add(m);lockedMist.push({mesh:m,phase:j*.9+i*.5})}}});

 [
  {x:-3.45,z:1.9,scale:1.26,kind:'birch'},{x:3.4,z:1.3,scale:1.34,kind:'leafy'},
  {x:-3.7,z:-1.1,scale:1.3,kind:'birch'},{x:3.65,z:-2.2,scale:1.28,kind:'leafy'},
  {x:-3.55,z:-4.8,scale:1.32,kind:'birch'},{x:3.5,z:-6.2,scale:1.26,kind:'leafy'},
  {x:-2.85,z:-8.3,scale:1.24,kind:'birch'},{x:2.95,z:-8.6,scale:1.3,kind:'leafy'}
 ].forEach(spot=>{
  const tree=makeNeatTree(T,spot.kind);
  tree.position.set(spot.x,-.08,spot.z);tree.scale.setScalar(spot.scale);scene.add(tree);
 });

 canvas.parentElement.classList.add('path-world--3d');
 const headAim={x:0,y:0,targetX:0,targetY:0};
 const pointerTarget=canvas.parentElement;
 const updateHeadAim=e=>{
  const rect=pointerTarget.getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  headAim.targetX=Math.max(-1,Math.min(1,((e.clientX-rect.left)/rect.width)*2-1));
  headAim.targetY=Math.max(-1,Math.min(1,((e.clientY-rect.top)/rect.height)*2-1));
 };
 const resetHeadAim=()=>{headAim.targetX=0;headAim.targetY=0};
 pointerTarget.addEventListener('pointermove',updateHeadAim,{passive:true});
 pointerTarget.addEventListener('pointerleave',resetHeadAim,{passive:true});
 path3DState={renderer,scene,camera,bird,birdGlow,lockedMist,canvas,headAim,frame:0};
 const resize=()=>{const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};
 resize();if(window.ResizeObserver){path3DState.observer=new ResizeObserver(resize);path3DState.observer.observe(canvas)}
 const animate=()=>{
  if(!path3DState||path3DState.renderer!==renderer)return;
  path3DState.frame+=(userSettings.calm ? 0.006 : 0.035);
  const t=path3DState.frame,happy=birdMood==='happy'&&Date.now()<birdMoodUntil,oops=birdMood==='oops'&&Date.now()<birdMoodUntil,calm=!!userSettings.calm;
  bird.position.y=.2+(calm?0:Math.sin(t*2)*.055+(happy?Math.abs(Math.sin(t*5))*.055:0)-(oops?.025:0));
  glowLayers.forEach(({mesh},i)=>{mesh.material.opacity=(i===0?.16:.23)+(calm?0:Math.sin(t*2.1+i*.7)*.045+(happy?.045:0));const pulse=calm?1:1+Math.sin(t*1.6+i)*.055;mesh.scale.set((i===0?1.25:1.1)*pulse,(i===0?.95:.84)*pulse,1)});
  path3DState.lockedMist.forEach(({mesh,phase})=>{mesh.position.y=.28+(calm?0:Math.sin(t+phase)*.055);mesh.material.opacity=.13+(calm?0:Math.sin(t*.8+phase)*.05)});
  bird.rotation.z=calm?0:Math.sin(t*1.4)*.035+(happy?Math.sin(t*5)*.035:0)+(oops?-.045:0);
  bird.rotation.y=calm?0:Math.sin(t*.8)*.09;
  bird.userData.body.scale.y=bird.userData.bodyBaseY*(calm?1:1+Math.sin(t*2.4)*.018);
  bird.userData.wings.forEach((w,i)=>{w.rotation.z=calm?(i===0?-.22:.22):(i===0?-.22:.22)+Math.sin(t*(happy?7:4.2))*(i===0?-.62:.62);w.rotation.x=calm?0:Math.sin(t*4.2+i)*.12+(oops?.12:0)});
  if(Array.isArray(bird.userData.tail)){bird.userData.tail.forEach((tail,i)=>{tail.rotation.x=calm?.22:.22+Math.sin(t*2.3+i*.4)*.12})}else if(bird.userData.tail){bird.userData.tail.rotation.x=calm?.22:.22+Math.sin(t*2.3)*.12}
  if(bird.userData.head){const aim=path3DState.headAim;aim.x+=(aim.targetX-aim.x)*.085;aim.y+=(aim.targetY-aim.y)*.085;bird.userData.head.rotation.y=Math.sin(t*1.15)*.035+(calm?0:aim.x*.58);bird.userData.head.rotation.x=calm?0:Math.sin(t*1.7)*.018-aim.y*.3+(happy?-.055:0)+(oops?.12:0);bird.userData.head.rotation.z=calm?0:-aim.x*.055}
  const blink=Math.pow(Math.max(0,Math.sin(t*.72+1.1)),28);bird.userData.eyes?.forEach(e=>{e.scale.y=1-.82*blink});
  renderer.render(scene,camera);path3DState.raf=requestAnimationFrame(animate);
 };
 animate();
}

function initCup3D(){
 const host=$('#reward-cup-3d');if(!host||!window.THREE)return;
 if(cup3DState?.raf)cancelAnimationFrame(cup3DState.raf);
 if(cup3DState?.renderer){cup3DState.renderer.dispose();cup3DState=null}
 host.replaceChildren();const canvas=document.createElement('canvas');canvas.className='cup-canvas';host.appendChild(canvas);
 const T=window.THREE,scene=new T.Scene();scene.background=null;
 const camera=new T.PerspectiveCamera(32,1,.1,30);camera.position.set(0,1.65,5.8);camera.lookAt(0,1.25,0);
 let renderer;try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})}catch(e){host.replaceChildren(Object.assign(document.createElement('span'),{textContent:'🏆'}));console.warn('3D-кубок недоступен в этом браузере:',e);return}
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setClearColor(0x000000,0);
 if(T.SRGBColorSpace)renderer.outputColorSpace=T.SRGBColorSpace;
 scene.add(new T.HemisphereLight(0xffffff,0x3c525e,2.15));
 const keyLight=new T.DirectionalLight(0xfff5dc,2.85);keyLight.position.set(-2.8,4.6,4.8);scene.add(keyLight);
 const rimLight=new T.DirectionalLight(0x9ce8f7,1.45);rimLight.position.set(3.2,2.5,-2.6);scene.add(rimLight);

 const trophyGroup=new T.Group();
 trophyGroup.position.y=-.12;
 scene.add(trophyGroup);

 const tier=appState.lastTrophy?.tier||'gold';
 const palette={
  bronze:{main:0xd48c52,dark:0x7d4924,gem:0x66c7d8},
  silver:{main:0xd8e1ea,dark:0x6e7d8e,gem:0x48b8d0},
  gold:{main:0xf2c249,dark:0x996916,gem:0x22a6b3},
  special:{main:0xf6d365,dark:0x8c5b14,gem:0x147d8c}
 }[tier]||{main:0xf2c249,dark:0x996916,gem:0x22a6b3};

 const metalMat=new T.MeshStandardMaterial({color:palette.main,metalness:.78,roughness:.24});
 const trimMat=new T.MeshStandardMaterial({color:palette.dark,metalness:.72,roughness:.3});
 const gemMat=new T.MeshStandardMaterial({color:palette.gem,metalness:.25,roughness:.18,emissive:palette.gem,emissiveIntensity:.22});

 const bowlPts=[
  new T.Vector2(.14,1.18),
  new T.Vector2(.24,1.25),
  new T.Vector2(.36,1.42),
  new T.Vector2(.54,1.66),
  new T.Vector2(.64,1.90),
  new T.Vector2(.67,1.98),
  new T.Vector2(.60,1.98),
  new T.Vector2(.56,1.88),
  new T.Vector2(.45,1.65),
  new T.Vector2(.28,1.43),
  new T.Vector2(.12,1.26)
 ];
 const bowl=new T.Mesh(new T.LatheGeometry(bowlPts,64),metalMat);
 trophyGroup.add(bowl);

 const collar=new T.Mesh(new T.CylinderGeometry(.15,.20,.14,36),trimMat);
 collar.position.y=1.14;
 trophyGroup.add(collar);

 const belt=new T.Mesh(new T.TorusGeometry(.53,.022,14,64),trimMat);
 belt.rotation.x=Math.PI/2;
 belt.position.y=1.64;
 trophyGroup.add(belt);

 [-1,1].forEach(side=>{
  const curve=new T.CatmullRomCurve3([
   new T.Vector3(side*.56,1.82,0),
   new T.Vector3(side*.86,1.84,0),
   new T.Vector3(side*.90,1.56,0),
   new T.Vector3(side*.52,1.38,0)
  ]);
  const handle=new T.Mesh(new T.TubeGeometry(curve,36,.042,16,false),metalMat);
  trophyGroup.add(handle);
 });

 const stemPts=[
  new T.Vector2(.11,1.08),
  new T.Vector2(.075,.92),
  new T.Vector2(.08,.74),
  new T.Vector2(.16,.58),
  new T.Vector2(.28,.50)
 ];
 const stem=new T.Mesh(new T.LatheGeometry(stemPts,48),metalMat);
 trophyGroup.add(stem);

 const baseUpper=new T.Mesh(new T.CylinderGeometry(.34,.40,.13,48),trimMat);
 baseUpper.position.y=.43;
 trophyGroup.add(baseUpper);

 const baseLower=new T.Mesh(new T.CylinderGeometry(.46,.49,.14,48),metalMat);
 baseLower.position.y=.29;
 trophyGroup.add(baseLower);

 const emblem=new T.Mesh(new T.OctahedronGeometry(.095,0),gemMat);
 emblem.scale.set(1,1.15,.65);
 emblem.position.set(0,1.64,.55);
 trophyGroup.add(emblem);

 const aura=new T.Mesh(
  new T.CircleGeometry(1.12,48),
  new T.MeshBasicMaterial({color:palette.gem,transparent:true,opacity:.14,depthWrite:false})
 );
 aura.position.set(0,1.22,-.45);
 trophyGroup.add(aura);

 const resize=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};
 resize();
 const spin=()=>{
  if(!cup3DState||cup3DState.renderer!==renderer)return;
  const t=performance.now()*.001;
  trophyGroup.rotation.y=userSettings.calm?0:Math.sin(t*.7)*.28;
  trophyGroup.position.y=userSettings.calm?-.12:-.12+Math.sin(t*1.8)*.03;
  renderer.render(scene,camera);
  cup3DState.raf=requestAnimationFrame(spin);
 };
 cup3DState={renderer,scene};spin();
}

function renderPath(k){
 const l=VOCABULARY[k];if(!l)return showScreen('home');
 const p=getLanguageProgress(k),c=$('.path-container');
 $('#path-title').textContent=`${l.name}: твой путь`;
 $('#path-subtitle').textContent='';$('#path-subtitle').hidden=true;c.replaceChildren();
 const world=document.createElement('div');world.className='path-world';
 const fallback=document.createElement('div');fallback.className='path-world__fallback';fallback.hidden=true;fallback.setAttribute('aria-hidden','true');
 fallback.innerHTML=`<svg class="path-fallback-art" viewBox="0 0 1000 610" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="fbsky" x2="0" y2="1"><stop stop-color="#e9f8e9"/><stop offset="1" stop-color="#c9e8d1"/></linearGradient><linearGradient id="fbgrass" x2="0" y2="1"><stop stop-color="#a9df75"/><stop offset=".7" stop-color="#78c45a"/><stop offset="1" stop-color="#8d785b"/></linearGradient><linearGradient id="fbroad" x2="0" y2="1"><stop stop-color="#fff4dc"/><stop offset="1" stop-color="#d7c39e"/></linearGradient></defs><rect width="1000" height="610" fill="url(#fbsky)"/><g fill="#fff" opacity=".4"><ellipse cx="145" cy="90" rx="80" ry="22"/><ellipse cx="820" cy="105" rx="70" ry="20"/></g><g fill="#8e795b"><path d="M-80 440Q-40 340 120 355T340 405L330 610H-50Z"/><path d="M275 430Q320 330 460 340T710 405L680 610H340Z"/><path d="M645 270Q690 175 830 190T1050 260L1010 410H700Z"/><path d="M350 175Q390 90 500 105T660 165L635 245H390Z"/></g><g fill="url(#fbgrass)"><ellipse cx="125" cy="415" rx="235" ry="90"/><ellipse cx="490" cy="400" rx="220" ry="88"/><ellipse cx="850" cy="270" rx="215" ry="83"/><ellipse cx="505" cy="160" rx="155" ry="70"/></g><path d="M150 440C240 430 280 240 370 238S520 130 610 134S770 300 860 256" fill="none" stroke="#b59d75" stroke-width="45" stroke-linecap="round" opacity=".4"/><path d="M150 430C240 420 280 230 370 228S520 120 610 124S770 290 860 246" fill="none" stroke="url(#fbroad)" stroke-width="34" stroke-linecap="round"/><g><g transform="translate(90 320)"><path d="M0 25v45" stroke="#8a674a" stroke-width="12"/><circle r="42" fill="#69b75e"/><circle cx="-18" cy="-10" r="25" fill="#8bd174"/></g><g transform="translate(310 300)"><path d="M0 25v42" stroke="#8a674a" stroke-width="10"/><circle r="34" fill="#75bd63"/></g><g transform="translate(690 150)"><path d="M0 25v42" stroke="#8a674a" stroke-width="11"/><circle r="42" fill="#69b65d"/><circle cx="-18" cy="-10" r="25" fill="#8bd174"/></g><g transform="translate(940 145)"><path d="M0 30v50" stroke="#8a674a" stroke-width="12"/><circle r="48" fill="#72bd62"/><circle cx="-18" cy="-12" r="28" fill="#91d575"/></g></g><g fill="#aeb5a5"><ellipse cx="420" cy="420" rx="20" ry="11"/><ellipse cx="448" cy="414" rx="13" ry="8"/><ellipse cx="750" cy="292" rx="18" ry="10"/></g></svg><div class="path-fallback-bird"><svg viewBox="0 0 150 170"><ellipse cx="75" cy="153" rx="43" ry="8" fill="#557d4b" opacity=".2"/><ellipse cx="75" cy="103" rx="42" ry="49" fill="#69bd54"/><ellipse cx="75" cy="111" rx="27" ry="34" fill="#fff2dc"/><ellipse cx="75" cy="54" rx="47" ry="43" fill="#7bd45d"/><ellipse cx="54" cy="58" rx="14" ry="20" fill="#fff"/><ellipse cx="96" cy="58" rx="14" ry="20" fill="#fff"/><ellipse cx="57" cy="61" rx="8" ry="13" fill="#174d3c"/><ellipse cx="93" cy="61" rx="8" ry="13" fill="#174d3c"/><circle cx="54" cy="53" r="4" fill="#fff"/><circle cx="90" cy="53" r="4" fill="#fff"/><ellipse cx="75" cy="83" rx="10" ry="7" fill="#f3b43e"/><ellipse cx="56" cy="148" rx="13" ry="6" fill="#e9a83b"/><ellipse cx="94" cy="148" rx="13" ry="6" fill="#e9a83b"/><ellipse cx="34" cy="111" rx="12" ry="24" fill="#5bab49" transform="rotate(22 34 111)"/><ellipse cx="116" cy="111" rx="12" ry="24" fill="#5bab49" transform="rotate(-22 116 111)"/></svg><span>Привет! Продолжим путь?</span></div>`;
 const canvas=document.createElement('canvas');canvas.className='path-world__canvas';canvas.setAttribute('aria-label','Трёхмерная дорожка DagLingo');
 const markers=document.createElement('div');markers.className='path-world__markers';
 const positions=[{x:50,y:82},{x:30,y:59},{x:69,y:36},{x:47,y:13}],fallbackPositions=[{x:15,y:72},{x:37,y:39},{x:61,y:22},{x:86,y:42}];
 l.lessons.forEach((lesson,i)=>{const done=p.completedLessons.includes(lesson.id),unlocked=done||i===0||p.completedLessons.includes(l.lessons[i-1].id);const b=document.createElement('button');b.type='button';b.className=`path-stop${done?' is-completed':''}${!unlocked?' is-locked':''}`;if(appState.justUnlockedLesson===lesson.id)b.classList.add('is-newly-unlocked');b.disabled=!unlocked;b.dataset.lessonId=String(lesson.id);b.style.left=positions[i].x+'%';b.style.top=positions[i].y+'%';b.dataset.fallbackLeft=fallbackPositions[i].x+'%';b.dataset.fallbackTop=fallbackPositions[i].y+'%';const icon=document.createElement('span');icon.className='path-stop__icon';icon.textContent=done?'✓':unlocked?'★':'🔒';const title=document.createElement('strong');title.textContent=`${i+1}. ${lesson.title}`;const state=document.createElement('small');state.textContent=done?'Пройдено':unlocked?'Начать этап':'Скоро откроется';b.append(icon,title,state);markers.appendChild(b)});
 if(appState.justUnlockedLesson){appState.justUnlockedLesson=null;saveState();setBirdMood('happy');playUiSound('unlock')}
 world.append(fallback,canvas,markers);c.appendChild(world);showScreen('path');initPath3D(canvas,l.lessons,p);
}

function createWordCard(w){
 const c=document.createElement('article');c.className='word-card';
 const n=document.createElement('div');n.className='word-card__native';n.textContent=w.native;
 const t=document.createElement('div');t.className='word-card__translation';t.textContent=w.translation;
 c.append(n,t);
 if(w.note||w.dialect){
  const p=document.createElement('p');p.className='word-card__note';
  p.textContent=[w.dialect?'Диалектный вариант.':'',w.note||''].filter(Boolean).join(' ');
  c.appendChild(p);
 }
 if(typeof w.source==='string'&&/^https:\/\//i.test(w.source)){
  const a=document.createElement('a');
  a.className='word-card__source';
  a.href=w.source;
  a.target='_blank';
  a.rel='noopener noreferrer';
  a.textContent='Открыть словарный источник ↗';
  c.appendChild(a);
 }
 return c;
}

function startLesson(k,l){
 currentLessonData={langKey:k,lesson:l};quizState=null;
 $('#lesson-title').textContent=l.title;
 $('#lesson-subtitle').textContent=l.subtitle;
 $('#lesson-step-label').textContent='Шаг 1 из 2 · Изучение';
 $('#lesson-progress').style.width='45%';
 $('#cards-study-area').replaceChildren(...l.words.map(createWordCard));
 $('#study-panel').hidden=false;$('#quiz-panel').hidden=true;$('#lesson-result').hidden=true;
 $('#btn-start-quiz').textContent=`Перейти к проверке · ${l.words.length} ${pluralize(l.words.length,'вопрос','вопроса','вопросов')}`;
 showScreen('lesson');setBirdMood('calm');initLessonBird();
}
function shuffle(a){const c=[...a];for(let i=c.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[c[i],c[j]]=[c[j],c[i]]}return c}

function startQuiz(){
 if(!currentLessonData)return;stopSpeedTimer();matchChosen=null;matchPairs=0;
 const modeVal=['choice','typing','matching','speed'].includes($('#quiz-mode')?.value)?$('#quiz-mode').value:'choice';
 const targetCount=quizState?.isReview?Math.min(4,currentLessonData.lesson.words.length):4;
 quizState={
  index:0,
  correct:0,
  answered:false,
  lastAnswerCorrect:false,
  mode:modeVal,
  answerStreak:0,
  bestStreak:0,
  isReview:!!currentLessonData.lesson.isReview,
  targetCount,
  sessionMistakes:[]
 };
 $('#study-panel').hidden=true;$('#quiz-panel').hidden=false;$('#lesson-result').hidden=true;
 $('#lesson-step-label').textContent=quizState.isReview?'Повтор сложных слов':'Шаг 2 из 2 · Проверка';
 renderQuizQuestion();if(quizState.mode==='speed')startSpeedTimer();
}

function buildOptions(q,k){
 const pool=getLanguageWords(k).filter(w=>w.native!==q.native&&w.translation!==q.translation);
 const unique=[...new Set(pool.map(w=>w.translation))];
 return shuffle([q.translation,...shuffle(unique).slice(0,3)]);
}

function renderQuizQuestion(){
 if(!quizState||!currentLessonData)return;setBirdMood('calm');
 const words=currentLessonData.lesson.words,q=words[quizState.index%words.length],mode=quizState.mode||'choice';
 const target=quizState.targetCount||4;
 $('#quiz-counter').textContent=`Вопрос ${quizState.index+1} из ${target} · Верно ${quizState.correct} из ${target}`;
 $('#quiz-native').textContent=q.native;
 $('#quiz-feedback').textContent='';$('#quiz-feedback').className='quiz-feedback';
 $('#quiz-options').replaceChildren();$('#quiz-extra').replaceChildren();
 $('#lesson-progress').style.width=`${45+(quizState.correct/target)*55}%`;
 $('#quiz-timer').hidden=mode!=='speed';
 if(mode==='choice'||mode==='speed'){
  buildOptions(q,currentLessonData.langKey).forEach(o=>{
   const b=document.createElement('button');b.type='button';b.className='quiz-option';
   b.textContent=o;b.dataset.answer=o;$('#quiz-options').appendChild(b);
  });
 }
 $('#btn-next-question').hidden=true;
}

function answerQuestion(selected){
 if(!quizState||!currentLessonData||quizState.answered)return;
 const words=currentLessonData.lesson.words,q=words[quizState.index%words.length],correct=selected===q.translation;
 const target=quizState.targetCount||4;
 quizState.answered=true;quizState.lastAnswerCorrect=correct;
 if(correct){
  quizState.correct++;
  quizState.answerStreak=(quizState.answerStreak||0)+1;
  quizState.bestStreak=Math.max(quizState.bestStreak||0,quizState.answerStreak);
  if(quizState.isReview)clearWordMistake(currentLessonData.langKey,q);
  setBirdMood('happy');
 }else{
  quizState.answerStreak=0;
  recordWordMistake(currentLessonData.langKey,q,currentLessonData.lesson);
  setBirdMood('oops');
 }
 soundAnswer(correct);
 $$('.quiz-option').forEach(b=>{b.disabled=true;if(b.dataset.answer===q.translation)b.classList.add('is-correct');else if(b.dataset.answer===selected)b.classList.add('is-wrong')});
 const f=$('#quiz-feedback');
 f.textContent=correct?'Верно! Отличная работа — ответ засчитан.':`Не совсем! Правильный ответ: ${q.translation}. Попробуй ещё раз — ошибка не засчитывается.`;
 f.classList.add(correct?'is-correct':'is-wrong');
 $('#btn-next-question').hidden=false;
 $('#btn-next-question').textContent=correct?(quizState.correct>=target?'Завершить проверку':'Следующий вопрос'):'Попробовать ещё раз';
}

function nextQuestion(){
 if(!quizState||!quizState.answered)return;
 const target=quizState.targetCount||4;
 if(!quizState.lastAnswerCorrect){quizState.answered=false;renderQuizQuestion();return}
 if(quizState.correct>=target){finishQuiz();return}
 quizState.index++;quizState.answered=false;renderQuizQuestion();
}

function finishQuiz(){
 const {langKey,lesson}=currentLessonData,target=quizState.targetCount||4,passed=quizState.correct>=target;
 stopSpeedTimer();if(passed)setBirdMood('celebrate');
 $('#quiz-panel').hidden=true;$('#lesson-result').hidden=false;
 $('#lesson-progress').style.width='100%';
 $('#lesson-result-title').textContent=passed?'Проверка пройдена!':'Нужно немного повторить';

 const p=getLanguageProgress(langKey);
 const alreadyCompleted=!quizState.isReview&&p.completedLessons.includes(lesson.id);

 if(!passed){
  $('#lesson-result-text').textContent=`Правильных ответов: ${quizState.correct} из ${target}. Повтори карточки и попробуй ещё раз.`;
 }else if(quizState.isReview){
  $('#lesson-result-text').textContent=`Правильных ответов: ${quizState.correct} из ${target}. Отлично! Сложные слова повторены.`;
 }else if(alreadyCompleted){
  $('#lesson-result-text').textContent=`Правильных ответов: ${quizState.correct} из ${target}. Этот урок уже пройден — награда за этап уже получена!`;
 }else{
  $('#lesson-result-text').textContent=`Правильных ответов: ${quizState.correct} из ${target}. Все ответы верны — урок можно завершить!`;
 }

 $('#btn-retry-quiz').hidden=passed;
 $('#btn-complete-lesson').hidden=!passed||!!quizState.isReview;
 $('#btn-review-done').hidden=!passed||!quizState.isReview;

 const mistakesBox=$('#lesson-mistakes-box');
 const reviewBtn=$('#btn-review-mistakes');
 const sessionMistakes=quizState.sessionMistakes||[];
 if(sessionMistakes.length){
  mistakesBox.hidden=false;
  const heading=document.createElement('p');
  heading.className='mistake-review__title';
  heading.textContent=`Слова, на которых были ошибки (${sessionMistakes.length}):`;
  renderMistakeChips(mistakesBox,sessionMistakes);
  mistakesBox.prepend(heading);
  reviewBtn.hidden=false;
 }else{
  mistakesBox.hidden=true;
  mistakesBox.replaceChildren();
  reviewBtn.hidden=true;
 }

 if(passed&&!quizState.isReview){
  if(!p.completedLessons.includes(lesson.id)){
   p.completedLessons.push(lesson.id);p.wordsLearned+=lesson.words.length;p.cups=p.completedLessons.length;
   if(lesson.id<4)appState.justUnlockedLesson=lesson.id+1;
   const oldTotal=getTotalXp(),oldLevel=Math.floor(oldTotal/500)+1,streakBonus=Math.max(0,Math.min(4,quizState.bestStreak||0)-1)*5;
   const earnedXp=100+streakBonus;
   p.xp=(p.xp||0)+earnedXp;
   appState.lastRewardXp=earnedXp;appState.lastLevelBefore=oldLevel;appState.lastLevelAfter=Math.floor(getTotalXp()/500)+1;
   const trophy=trophyAward(langKey,p.completedLessons.length);
   appState.lastTrophy=trophy||null;appState.lastLanguageAchievement=langKey;
  }else{
   p.cups=p.completedLessons.length;
   appState.lastRewardXp=0;
   appState.lastTrophy=null;
   appState.lastLevelBefore=null;
   appState.lastLevelAfter=null;
  }
  if(!appState.achievements.includes('first_step'))appState.achievements.push('first_step');
  if(Object.keys(VOCABULARY).every(key=>getLanguageProgress(key).completedLessons.length>0)&&!appState.achievements.includes('polyglot_start'))appState.achievements.push('polyglot_start');
  saveState();
 }
}

function getTotalXp(){return Object.keys(VOCABULARY).reduce((sum,k)=>sum+(getLanguageProgress(k).xp||0),0)}
function trophyAward(langKey,completed){
 const tiers=[{at:1,tier:'bronze',title:'Бронзовый кубок'},{at:2,tier:'silver',title:'Серебряный кубок'},{at:4,tier:'gold',title:'Золотой кубок'}];
 let latest=null;appState.trophies=Array.isArray(appState.trophies)?appState.trophies:[];
 tiers.forEach(t=>{const id=`${langKey}_${t.tier}`;if(completed>=t.at&&!appState.trophies.some(x=>x.id===id)){latest={id,tier:t.tier,title:`${t.title} · ${VOCABULARY[langKey].name}`};appState.trophies.push(latest)}});
 const allDone=Object.keys(VOCABULARY).every(k=>getLanguageProgress(k).completedLessons.length===VOCABULARY[k].lessons.length);
 if(allDone&&!appState.trophies.some(x=>x.id==='all_languages_special')){latest={id:'all_languages_special',tier:'special',title:'Кубок мастера языков'};appState.trophies.push(latest)}
 if(latest)appState.lastTrophy=latest;return latest;
}
function getBirdGreetingName(){
 const raw=typeof userProfile?.name==='string'?userProfile.name.trim():'';
 return raw?`, ${raw}`:'';
}
function setBirdMood(mood){
 birdMood=mood;birdMoodUntil=Date.now()+(mood==='celebrate'?4200:2600);
 const host=$('#lesson-bird'),message=$('#lesson-bird-message');
 if(host){host.dataset.mood=mood;host.classList.toggle('is-happy',mood==='happy'||mood==='celebrate');host.classList.toggle('is-oops',mood==='oops')}
 if(message){
  const namePart=getBirdGreetingName();
  const lines={
   calm:`Я рядом${namePart}! Давай учиться.`,
   happy:`Ура${namePart}! Правильно! ✨`,
   oops:`Ничего страшного${namePart}, попробуем ещё раз.`,
   celebrate:`Ты справился${namePart}! Отличная работа! 🎉`
  };
  message.textContent=lines[mood]||lines.calm;
 }
 if(mood==='happy'||mood==='celebrate')playUiSound('bird');
}
function syncTrophyCollection(){const before=(appState.trophies||[]).length;Object.keys(VOCABULARY).forEach(k=>trophyAward(k,getLanguageProgress(k).completedLessons.length));return (appState.trophies||[]).length!==before}
function renderRewardProgress(){
 const xp=getTotalXp(),level=Math.floor(xp/500)+1;
 const earned=appState.lastRewardXp||0;
 $('#reward-xp-value').textContent=`+${earned} XP`;
 $('#reward-level-label').textContent=`Уровень ${level} · ${xp%500} / 500 XP до уровня ${level+1}${earned?' (включая бонус за серию)':''}`;
 $('#reward-xp-progress').style.width=`${(xp%500)/5}%`;
 const levelNote=$('#reward-level-up');
 if(levelNote){const raised=appState.lastLevelBefore!=null&&appState.lastLevelAfter!=null&&appState.lastLevelAfter>appState.lastLevelBefore;levelNote.hidden=!raised;if(raised)levelNote.textContent=`Новый уровень · ${appState.lastLevelAfter}`}
 const trophyLabel=$('#reward-trophy-label');
 if(trophyLabel)trophyLabel.textContent=appState.lastTrophy?.title||(earned?'Опыт начислен':'Повторное прохождение');
 const rewardMistakesBtn=$('#btn-reward-mistakes');
 if(rewardMistakesBtn){
  const hasSessionMistakes=!!(quizState?.sessionMistakes?.length);
  rewardMistakesBtn.hidden=!hasSessionMistakes;
 }
}

function renderProfile(){
 let cups=0,words=0,lessons=0;
 Object.keys(VOCABULARY).forEach(k=>{const p=getLanguageProgress(k);words+=p.wordsLearned||0;lessons+=p.completedLessons.length;cups+=p.completedLessons.length});
 const totalXp=getTotalXp();
 $('#stat-xp').textContent=totalXp;$('#stat-level').textContent=Math.floor(totalXp/500)+1;
 $('#stat-cups').textContent=cups;$('#stat-words').textContent=words;$('#stat-lessons').textContent=lessons;

 const mistakesWrap=$('#profile-mistakes');
 const profileReviewBtn=$('#btn-profile-review-mistakes');
 if(mistakesWrap&&profileReviewBtn){
  mistakesWrap.replaceChildren();
  const allMistakes=getAllMistakes();
  profileReviewBtn.hidden=!allMistakes.length;
  if(!allMistakes.length){
   const empty=document.createElement('p');
   empty.className='empty-state';
   empty.textContent='Ошибок пока нет — сложные слова появятся здесь после проверки.';
   mistakesWrap.appendChild(empty);
  }else{
   for(const [langKey,langData] of Object.entries(VOCABULARY)){
    const langItems=mistakesStore[langKey]||[];
    if(!langItems.length)continue;
    const group=document.createElement('div');
    group.className='profile-mistakes__group';
    const head=document.createElement('div');
    head.className='profile-mistakes__head';
    const strong=document.createElement('strong');
    strong.textContent=langData.name;
    const info=document.createElement('small');
    info.textContent=`${langItems.length} ${pluralize(langItems.length,'слово','слова','слов')}`;
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='btn btn--secondary';
    btn.textContent='Повторить';
    btn.onclick=()=>startMistakeReview(langItems,langKey,`Сложные слова · ${langData.name}`,'Повторяем слова, в которых были ошибки');
    head.append(strong,info,btn);
    group.appendChild(head);
    renderMistakeChips(group,langItems);
    mistakesWrap.appendChild(group);
   }
  }
 }

 const c=$('#profile-languages');c.replaceChildren();
 Object.entries(VOCABULARY).forEach(([k,l])=>{
  const p=getLanguageProgress(k),r=document.createElement('div');r.className='profile-language';
  const n=document.createElement('strong');n.textContent=l.name;
  const d=document.createElement('span');d.textContent=`${p.completedLessons.length} из ${l.lessons.length} уроков`;
  const track=document.createElement('div');track.className='profile-language__track';
  const fill=document.createElement('span');fill.style.width=`${p.completedLessons.length/l.lessons.length*100}%`;
  track.appendChild(fill);r.append(n,d,track);c.appendChild(r);
 });
 const a=$('#achievements-list');a.replaceChildren();
 const labels={first_step:'🏆 Первый урок',polyglot_start:'🌍 Начало большого пути',four_lessons:'🎖️ Четыре урока',word_collector:'📚 Коллекционер слов',persistent:'💪 Восемь уроков',three_day_streak:'🔥 Три дня подряд',language_kumyk:'Кумыкский · завершён',language_dargin:'Даргинский · завершён',language_avar:'Аварский · завершён',language_lezgin:'Лезгинский · завершён'};
 if(!appState.achievements.length){const e=document.createElement('p');e.className='empty-state';e.textContent='Пройди первый урок, чтобы получить достижение.';a.appendChild(e)}
 else appState.achievements.forEach(x=>{const b=document.createElement('span');b.className='achievement-badge';b.textContent=labels[x]||x;a.appendChild(b)});
}

