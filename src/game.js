
import * as THREE from 'three';

/* ============ localisation ============ */
const L={
en:{objective:'OBJECTIVE',subtitle:'ASHES OF THE NINTH WINTER',intro:'An original Norse-myth action adventure. Fight through four broken realms with Wren at your side, hurl and recall the frost axe Winterfang, light the realm seals, and face Brimjaw at the Broken Gate.',play:'BEGIN THE JOURNEY',paused:'Paused. The winter waits.',resume:'RESUME',again:'PLAY AGAIN',hits:'HITS',throw:'THROW',recall:'RECALL',wrath:'WRATH',level:'LV',shards:'shards',seals:'seals',
 objWave:'Clear the realm guardians',objWaveText:(f,s)=>`${f} foes remain · ${s}/3 realm seals lit. Seals glow gold among the stones.`,objGate:'The realm gate is open',objGateText:'Walk to the stone gate and press E to travel.',objBoss:'Defeat Brimjaw',objBossText:'Keeper of the Broken Gate. Dodge the slam ring, parry the charge, recall Winterfang through him.',gatePrompt:'Press E — travel through the gate',gateSealed:'The gate is sealed. Clear the realm first.',
 win:'THE GATE HOLDS',winText:'Brimjaw falls, the seals burn steady, and the Ninth Winter finally loosens its grip. Soren and Wren walk home under a quiet sky.',lose:'THE WINTER CLAIMS YOU',loseText:'Soren falls in the snow. Wren drags him clear — the journey can begin again.',
 hints:{start:'Wren: “Stay close, Soren. The wights smell the seals on us.”',seal:'Wren: “A seal lit. Two more and the gate will listen.”',gate:'Wren: “The gate is open. Whatever is through there, we face it together.”',axe:'Wren: “Throw Winterfang with F — call it back through them.”',low:'Wren: “You are bleeding. Dodge, block, breathe.”',boss:'Wren: “That is Brimjaw. Watch the ground when he rears up!”',realm:'Wren: “New realm, same winter. Keep your axe ready.”',parry:'Wren: “Clean parry! Now punish him.”'}},
hi:{objective:'उद्देश्य',subtitle:'नौवीं सर्दी की राख',intro:'एक मूल नॉर्स-मिथक एक्शन एडवेंचर। रेन के साथ चार टूटे लोकों में लड़ें, हिम-कुल्हाड़ी विंटरफैंग फेंकें और वापस बुलाएँ, लोक-मुहरें जलाएँ और टूटे द्वार पर ब्रिमजॉ का सामना करें।',play:'यात्रा शुरू करें',paused:'रुका हुआ है। सर्दी इंतज़ार करती है।',resume:'फिर शुरू करें',again:'फिर खेलें',hits:'वार',throw:'फेंकें',recall:'वापस',wrath:'क्रोध',level:'स्तर',shards:'शार्ड',seals:'मुहरें',
 objWave:'लोक-रक्षकों को हराएँ',objWaveText:(f,s)=>`${f} शत्रु बचे · ${s}/3 मुहरें जलीं। मुहरें पत्थरों में सुनहरी चमकती हैं।`,objGate:'लोक-द्वार खुला है',objGateText:'पत्थर के द्वार तक जाएँ और E दबाएँ।',objBoss:'ब्रिमजॉ को हराएँ',objBossText:'टूटे द्वार का रक्षक। धमाके से बचें, हमला रोकें।',gatePrompt:'E दबाएँ — द्वार से यात्रा करें',gateSealed:'द्वार बंद है। पहले लोक साफ़ करें।',
 win:'द्वार सुरक्षित है',winText:'ब्रिमजॉ गिरा, मुहरें स्थिर जलीं और नौवीं सर्दी ढीली पड़ी।',lose:'सर्दी ने आपको घेर लिया',loseText:'सोरेन बर्फ़ में गिरा। यात्रा फिर शुरू हो सकती है।',
 hints:{start:'रेन: “पास रहो, सोरेन।”',seal:'रेन: “एक मुहर जली।”',gate:'रेन: “द्वार खुला है।”',axe:'रेन: “F से कुल्हाड़ी फेंको, वापस बुलाओ।”',low:'रेन: “तुम घायल हो। बचो, रोको।”',boss:'रेन: “वह ब्रिमजॉ है। ज़मीन देखो!”',realm:'रेन: “नया लोक, वही सर्दी।”',parry:'रेन: “शानदार रोक!”'}},
ja:{objective:'目標',subtitle:'九番目の冬の灰',intro:'オリジナルの北欧神話アクション。相棒レンと四つの壊れた世界を戦い、霜の斧ウィンターファングを投げて呼び戻し、封印を灯して壊れた門のブリムジョーに挑め。',play:'旅を始める',paused:'一時停止中。冬は待っている。',resume:'再開',again:'もう一度',hits:'ヒット',throw:'投げる',recall:'回収',wrath:'怒り',level:'LV',shards:'欠片',seals:'封印',
 objWave:'世界の守護者を倒せ',objWaveText:(f,s)=>`敵あと${f}体 · 封印 ${s}/3。封印は金色に光る。`,objGate:'世界の門が開いた',objGateText:'石の門へ行き E を押そう。',objBoss:'ブリムジョーを倒せ',objBossText:'壊れた門の守護者。叩きつけを避け、突進を受け流せ。',gatePrompt:'E — 門をくぐる',gateSealed:'門は封じられている。先に世界を制圧しよう。',
 win:'門は守られた',winText:'ブリムジョーは倒れ、九番目の冬は緩んだ。',lose:'冬に呑まれた',loseText:'ソーレンは雪に倒れた。旅はやり直せる。',
 hints:{start:'レン：「近くにいて、ソーレン。」',seal:'レン：「封印が一つ灯った。」',gate:'レン：「門が開いたよ。」',axe:'レン：「Fで斧を投げて、呼び戻して。」',low:'レン：「血が出てる。避けて、守って。」',boss:'レン：「ブリムジョーだ。地面を見て！」',realm:'レン：「新しい世界、同じ冬。」',parry:'レン：「見事な受け流し！」'}},
es:{objective:'OBJETIVO',subtitle:'CENIZAS DEL NOVENO INVIERNO',intro:'Una aventura de acción original de mito nórdico. Lucha por cuatro reinos rotos con Wren, lanza y recupera el hacha de escarcha Winterfang, enciende los sellos y enfrenta a Brimjaw.',play:'COMENZAR EL VIAJE',paused:'Pausa. El invierno espera.',resume:'CONTINUAR',again:'JUGAR OTRA VEZ',hits:'GOLPES',throw:'LANZAR',recall:'RECUPERAR',wrath:'FURIA',level:'NV',shards:'fragmentos',seals:'sellos',
 objWave:'Derrota a los guardianes',objWaveText:(f,s)=>`Quedan ${f} enemigos · ${s}/3 sellos encendidos. Brillan dorados entre las piedras.`,objGate:'La puerta del reino está abierta',objGateText:'Ve a la puerta de piedra y pulsa E.',objBoss:'Derrota a Brimjaw',objBossText:'Guardián de la Puerta Rota. Esquiva el golpe al suelo y para la embestida.',gatePrompt:'Pulsa E — cruza la puerta',gateSealed:'La puerta está sellada. Limpia el reino primero.',
 win:'LA PUERTA RESISTE',winText:'Brimjaw cae y el Noveno Invierno afloja su garra.',lose:'EL INVIERNO TE RECLAMA',loseText:'Soren cae en la nieve. El viaje puede empezar de nuevo.',
 hints:{start:'Wren: «Quédate cerca, Soren.»',seal:'Wren: «Un sello encendido.»',gate:'Wren: «La puerta está abierta.»',axe:'Wren: «Lanza el hacha con F y recupérala.»',low:'Wren: «Estás sangrando. Esquiva y bloquea.»',boss:'Wren: «Es Brimjaw. ¡Mira el suelo!»',realm:'Wren: «Nuevo reino, mismo invierno.»',parry:'Wren: «¡Parada limpia!»'}},
fr:{objective:'OBJECTIF',subtitle:'CENDRES DU NEUVIÈME HIVER',intro:'Une aventure d’action originale inspirée des mythes nordiques. Traverse quatre royaumes brisés avec Wren, lance et rappelle la hache de givre Winterfang, allume les sceaux et affronte Brimjaw.',play:'COMMENCER LE VOYAGE',paused:'Pause. L’hiver attend.',resume:'REPRENDRE',again:'REJOUER',hits:'COUPS',throw:'LANCER',recall:'RAPPEL',wrath:'COLÈRE',level:'NV',shards:'éclats',seals:'sceaux',
 objWave:'Vaincs les gardiens du royaume',objWaveText:(f,s)=>`${f} ennemis restants · ${s}/3 sceaux allumés. Ils brillent en or parmi les pierres.`,objGate:'La porte du royaume est ouverte',objGateText:'Va à la porte de pierre et appuie sur E.',objBoss:'Vaincs Brimjaw',objBossText:'Gardien de la Porte Brisée. Évite l’onde de choc, pare la charge.',gatePrompt:'E — franchir la porte',gateSealed:'La porte est scellée. Nettoie d’abord le royaume.',
 win:'LA PORTE TIENT',winText:'Brimjaw tombe et le Neuvième Hiver relâche son emprise.',lose:'L’HIVER TE PREND',loseText:'Soren tombe dans la neige. Le voyage peut recommencer.',
 hints:{start:'Wren : « Reste près de moi, Soren. »',seal:'Wren : « Un sceau allumé. »',gate:'Wren : « La porte est ouverte. »',axe:'Wren : « Lance la hache avec F, rappelle-la. »',low:'Wren : « Tu saignes. Esquive, bloque. »',boss:'Wren : « C’est Brimjaw. Regarde le sol ! »',realm:'Wren : « Nouveau royaume, même hiver. »',parry:'Wren : « Parade parfaite ! »'}}
};
let lang='en';const t=k=>L[lang][k]||L.en[k]||k;

/* ============ realms (all original) ============ */
const REALMS=[
 {name:'HRIMFELL',desc:'THE SNOW FOREST · FIRST SEAL',sky:0x0b1c2e,fog:0x9fc6de,ground:0xdcecf5,foliage:0x1d4a3a,trunk:0x4a3421,rock:0x5b6b78,water:0x7fc4e8,portal:0x38bdf8,sun:0xd8ecff,hemiSky:0xbfe0f5,hemiGround:0x33475c,particle:0xffffff,foes:5,types:['wight','wight','wolf']},
 {name:'CINDERREACH',desc:'THE ASH FIELDS · SECOND SEAL',sky:0x1c0f0a,fog:0x8a5a44,ground:0x4a3a33,foliage:0x2e2119,trunk:0x241612,rock:0x3d2c26,water:0xff7a2a,portal:0xfb923c,sun:0xffc9a3,hemiSky:0xf5c9a8,hemiGround:0x3a241a,particle:0xffb37a,foes:6,types:['wight','brute','wolf']},
 {name:'MISTMERE',desc:'THE DROWNED WOODS · THIRD SEAL',sky:0x0a1a1c,fog:0x7fa8a0,ground:0x33504a,foliage:0x14403a,trunk:0x2c2a20,rock:0x44554f,water:0x2dd4bf,portal:0x2dd4bf,sun:0xc8f5e8,hemiSky:0xa8e0d4,hemiGround:0x1e3330,particle:0xb8f0e2,foes:7,types:['wraith','wight','brute']},
 {name:'STARFALL HOLLOW',desc:'THE BROKEN GATE · LAST SEAL',sky:0x120e2a,fog:0x8a7fc0,ground:0xcfd4ee,foliage:0x2a2a5e,trunk:0x33284a,rock:0x565a80,water:0xa5b4fc,portal:0xc084fc,sun:0xe4dcff,hemiSky:0xc4b5fd,hemiGround:0x2e2a4a,particle:0xe9d5ff,foes:5,types:['wraith','brute','wight']}
];

/* ============ renderer / scene ============ */
const scene=new THREE.Scene();
scene.background=new THREE.Color(REALMS[0].sky);
scene.fog=new THREE.Fog(REALMS[0].fog,26,105);
const cam=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,320);
const ren=new THREE.WebGLRenderer({antialias:true});
ren.setSize(innerWidth,innerHeight);
ren.setPixelRatio(Math.min(devicePixelRatio,1.75));
ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
document.body.prepend(ren.domElement);
const hemi=new THREE.HemisphereLight(REALMS[0].hemiSky,REALMS[0].hemiGround,1.15);scene.add(hemi);
const sun=new THREE.DirectionalLight(REALMS[0].sun,2.4);
sun.position.set(-24,38,-14);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);
sun.shadow.camera.left=-55;sun.shadow.camera.right=55;sun.shadow.camera.top=55;sun.shadow.camera.bottom=-55;
scene.add(sun);
const fill=new THREE.PointLight(0x7dd3fc,18,42);fill.position.set(0,7,10);scene.add(fill);

/* deterministic scatter */
let seed=1234567;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
const clamp=THREE.MathUtils.clamp,lerp=THREE.MathUtils.lerp;

/* ============ environment ============ */
const groundMat=new THREE.MeshStandardMaterial({color:REALMS[0].ground,roughness:.92});
{
 const g=new THREE.CircleGeometry(52,72);
 const pos=g.attributes.position;
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),d=Math.hypot(x,y);pos.setZ(i,d<9?0:Math.sin(x*.24)*Math.cos(y*.21)*1.15*smoothstep(9,34,d)+rnd()*.12)}
 function smoothstep(a,b,x){const s=clamp((x-a)/(b-a),0,1);return s*s*(3-2*s)}
 g.computeVertexNormals();
 const ground=new THREE.Mesh(g,groundMat);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 const path=new THREE.Mesh(new THREE.PlaneGeometry(5.4,86),new THREE.MeshStandardMaterial({color:0x8a97a3,roughness:1,transparent:true,opacity:.5}));
 path.rotation.x=-Math.PI/2;path.position.set(0,.03,-4);path.receiveShadow=true;scene.add(path);
}
const waterMat=new THREE.MeshStandardMaterial({color:REALMS[0].water,roughness:.15,metalness:.35,transparent:true,opacity:.82,emissive:REALMS[0].water,emissiveIntensity:.12});
const lake=new THREE.Mesh(new THREE.CircleGeometry(10,40),waterMat);
lake.rotation.x=-Math.PI/2;lake.position.set(-21,.06,13);lake.receiveShadow=true;scene.add(lake);

const foliageMat=new THREE.MeshStandardMaterial({color:REALMS[0].foliage,roughness:.95,flatShading:true});
const trunkMat=new THREE.MeshStandardMaterial({color:REALMS[0].trunk,roughness:1});
const rockMat=new THREE.MeshStandardMaterial({color:REALMS[0].rock,roughness:.95,flatShading:true});
{
 const treePts=[];
 for(let i=0;i<150;i++){const a=rnd()*Math.PI*2,r=15+rnd()*40,x=Math.cos(a)*r,z=Math.sin(a)*r;
  if(Math.abs(x)<5&&z>-42&&z<34)continue;              /* keep the path clear */
  if(Math.hypot(x+21,z-13)<12)continue;                 /* keep the lake clear */
  if(Math.hypot(x,z+36)<9)continue;                     /* keep the gate clear */
  treePts.push([x,z,.75+rnd()*.9,rnd()*Math.PI*2])}
 const trunkIM=new THREE.InstancedMesh(new THREE.CylinderGeometry(.22,.38,2.6,7),trunkMat,treePts.length);
 const coneIM=new THREE.InstancedMesh(new THREE.ConeGeometry(1.9,5.6,8),foliageMat,treePts.length);
 const cone2IM=new THREE.InstancedMesh(new THREE.ConeGeometry(1.25,4,8),foliageMat,treePts.length);
 const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),s=new THREE.Vector3();
 treePts.forEach(([x,z,sc,rot],i)=>{
  q.setFromEuler(e.set(0,rot,0));
  m.compose(v.set(x,1.3*sc,z),q,s.set(sc,sc,sc));trunkIM.setMatrixAt(i,m);
  m.compose(v.set(x,(2.6+2.4)*sc,z),q,s.set(sc,sc,sc));coneIM.setMatrixAt(i,m);
  m.compose(v.set(x,(2.6+5.1)*sc,z),q,s.set(sc,sc,sc));cone2IM.setMatrixAt(i,m);
 });
 [trunkIM,coneIM,cone2IM].forEach(o=>{o.castShadow=true;scene.add(o)});
 const rockIM=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),rockMat,80);
 for(let i=0;i<80;i++){const a=rnd()*Math.PI*2,r=9+rnd()*44,sc=.35+rnd()*1.7;
  q.setFromEuler(e.set(rnd()*3,rnd()*3,rnd()*3));
  m.compose(v.set(Math.cos(a)*r,sc*.35,Math.sin(a)*r),q,s.set(sc,sc*.75,sc));rockIM.setMatrixAt(i,m)}
 rockIM.castShadow=true;rockIM.receiveShadow=true;scene.add(rockIM);
 /* mountain ring */
 const mtnMat=new THREE.MeshStandardMaterial({color:0x40536a,roughness:1,flatShading:true});
 for(let i=0;i<18;i++){const a=i/18*Math.PI*2,h=22+rnd()*26;
  const mtn=new THREE.Mesh(new THREE.ConeGeometry(15+rnd()*10,h,6),mtnMat);
  mtn.position.set(Math.cos(a)*96,h/2-3,Math.sin(a)*96);mtn.rotation.y=rnd()*3;scene.add(mtn);
  const cap=new THREE.Mesh(new THREE.ConeGeometry(5.2,h*.3,6),new THREE.MeshStandardMaterial({color:0xeef6fc,roughness:.9,flatShading:true}));
  cap.position.set(mtn.position.x,h*.85-3,mtn.position.z);cap.rotation.y=mtn.rotation.y;scene.add(cap)}
}
/* rune standing stones */
const runeMat=new THREE.MeshStandardMaterial({color:0x2a3a4a,emissive:0x38bdf8,emissiveIntensity:.55,roughness:.8});
for(let i=0;i<10;i++){const a=i/10*Math.PI*2+.3;
 const st=new THREE.Mesh(new THREE.BoxGeometry(1.1,3.4+rnd()*1.6,.7),rockMat);
 st.position.set(Math.cos(a)*27,1.7,Math.sin(a)*27);st.rotation.y=-a;st.castShadow=true;scene.add(st);
 const rune=new THREE.Mesh(new THREE.PlaneGeometry(.16,1.7),runeMat);
 rune.position.set(Math.cos(a)*26.55,1.9,Math.sin(a)*26.55);rune.rotation.y=-a+Math.PI/2;scene.add(rune)}
/* braziers */
const flameMat=new THREE.MeshBasicMaterial({color:0xffa53a,transparent:true,opacity:.9});
const flames=[];
[[-5,-31],[5,-31],[-5,16],[5,16]].forEach(([x,z])=>{
 const bowl=new THREE.Mesh(new THREE.CylinderGeometry(.62,.3,.55,9),rockMat);bowl.position.set(x,1.25,z);bowl.castShadow=true;scene.add(bowl);
 const post=new THREE.Mesh(new THREE.CylinderGeometry(.12,.18,1.1,7),trunkMat);post.position.set(x,.55,z);scene.add(post);
 const fl=new THREE.Mesh(new THREE.ConeGeometry(.42,1.25,8),flameMat);fl.position.set(x,2.05,z);scene.add(fl);flames.push(fl);
 const li=new THREE.PointLight(0xff9a3a,14,17);li.position.set(x,2.4,z);scene.add(li)});
/* realm gate */
const gate=new THREE.Group();gate.position.set(0,0,-36);scene.add(gate);
const portalMat=new THREE.MeshBasicMaterial({color:REALMS[0].portal,transparent:true,opacity:.16,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false});
{
 const pillarGeo=new THREE.BoxGeometry(1.5,9.5,1.5);
 [-3.4,3.4].forEach(x=>{const p=new THREE.Mesh(pillarGeo,rockMat);p.position.set(x,4.75,0);p.castShadow=true;gate.add(p);
  const cap=new THREE.Mesh(new THREE.BoxGeometry(2,1,2),rockMat);cap.position.set(x,9.9,0);gate.add(cap)});
 const lintel=new THREE.Mesh(new THREE.BoxGeometry(9.6,1.5,1.7),rockMat);lintel.position.y=10.6;lintel.castShadow=true;gate.add(lintel);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(3.1,.17,12,56),new THREE.MeshStandardMaterial({color:0x22303f,emissive:REALMS[0].portal,emissiveIntensity:1.5,roughness:.5}));
 ring.position.y=4.6;gate.add(ring);gate.userData.ring=ring;
 const portal=new THREE.Mesh(new THREE.CircleGeometry(2.95,44),portalMat);portal.position.y=4.6;gate.add(portal);
 for(let i=0;i<7;i++){const st=new THREE.Mesh(new THREE.BoxGeometry(.8,2.2+rnd()*2,.6),rockMat);
  const a=(i/6-.5)*2.1;st.position.set(Math.sin(a)*8,1.1,-Math.cos(a)*2.5+1.5);st.rotation.y=a;st.castShadow=true;gate.add(st)}
}
/* aurora ribbons + stars + falling snow/ash */
const auroraMat=new THREE.MeshBasicMaterial({color:0x4ade80,transparent:true,opacity:.13,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false});
const auroras=[];
for(let i=0;i<3;i++){
 const geo=new THREE.PlaneGeometry(150,9+i*3,60,1),pos=geo.attributes.position;
 for(let j=0;j<pos.count;j++){const x=pos.getX(j);pos.setY(j,pos.getY(j)+Math.sin(x*.055+i*2)*4.2)}
 const rib=new THREE.Mesh(geo,auroraMat);rib.position.set(0,44+i*7,-72-i*9);rib.rotation.x=.32;scene.add(rib);auroras.push(rib)}
{
 const p=[];for(let i=0;i<1600;i++){const a=rnd()*Math.PI*2,r=70+rnd()*90;p.push(Math.cos(a)*r,18+rnd()*75,Math.sin(a)*r)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
 scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:.42,transparent:true,opacity:.85})))}
const SNOW_N=1700,snowPos=new Float32Array(SNOW_N*3),snowVel=new Float32Array(SNOW_N);
for(let i=0;i<SNOW_N;i++){snowPos[i*3]=(rnd()-.5)*115;snowPos[i*3+1]=rnd()*34;snowPos[i*3+2]=(rnd()-.5)*115;snowVel[i]=1.1+rnd()*2.2}
const snowGeo=new THREE.BufferGeometry();snowGeo.setAttribute('position',new THREE.BufferAttribute(snowPos,3));
const snowMat=new THREE.PointsMaterial({color:0xffffff,size:.17,transparent:true,opacity:.9});
scene.add(new THREE.Points(snowGeo,snowMat));

/* ============ character factory (original designs) ============ */
function mat(color,rough=.85,extra={}){return new THREE.MeshStandardMaterial({color,roughness:rough,...extra})}
function humanoid(o={}){
 const g=new THREE.Group();
 const bodyMat=mat(o.body??0x334155),skinMat=mat(o.skin??0xd9a37e,.7),trimMat=mat(o.trim??0x8a6a3a,.6,{metalness:.35});
 const hips=new THREE.Group();hips.position.y=1.02;g.add(hips);
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.42,.62,6,14),bodyMat);torso.position.y=.55;torso.castShadow=true;hips.add(torso);
 const belt=new THREE.Mesh(new THREE.CylinderGeometry(.45,.48,.22,14),trimMat);belt.position.y=.06;hips.add(belt);
 const chest=new THREE.Mesh(new THREE.BoxGeometry(.78,.62,.24),trimMat);chest.position.set(0,.72,.34);chest.castShadow=true;hips.add(chest);
 const headG=new THREE.Group();headG.position.y=1.42;hips.add(headG);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.34,20,18),skinMat);head.castShadow=true;headG.add(head);
 const eyeMat=new THREE.MeshBasicMaterial({color:o.eyes??0x1a1208});
 [-.12,.12].forEach(x=>{const eye=new THREE.Mesh(new THREE.SphereGeometry(.045,8,8),eyeMat);eye.position.set(x,.05,.31);headG.add(eye)});
 function limb(x,y,len,r,m){const pivot=new THREE.Group();pivot.position.set(x,y,0);
  const seg=new THREE.Mesh(new THREE.CapsuleGeometry(r,len,5,10),m);seg.position.y=-len/2-.08;seg.castShadow=true;pivot.add(seg);hips.add(pivot);return pivot}
 const armL=limb(.56,1.02,.62,.15,bodyMat),armR=limb(-.56,1.02,.62,.15,bodyMat);
 const legL=limb(.24,-.02,.72,.18,mat(o.legs??0x27313d)),legR=limb(-.24,-.02,.72,.18,mat(o.legs??0x27313d));
 [armL,armR].forEach(a=>{const hand=new THREE.Mesh(new THREE.SphereGeometry(.15,10,10),skinMat);hand.position.y=-.86;a.add(hand)});
 return {group:g,hips,headG,armL,armR,legL,legR,bodyMat,skinMat,trimMat};
}
/* hero: Soren Vale, bearded oath-keeper with fur cloak */
const hero=humanoid({body:0x3d4c5c,trim:0x9a7b46,legs:0x2c343e,skin:0xd9a37e});
scene.add(hero.group);
{
 const beard=new THREE.Mesh(new THREE.ConeGeometry(.3,.78,10),mat(0x4a3220,1));
 beard.position.set(0,-.34,.2);beard.rotation.x=.22;hero.headG.add(beard);
 const hair=new THREE.Mesh(new THREE.SphereGeometry(.365,18,12,0,Math.PI*2,0,Math.PI*.52),mat(0x3a2817,1));
 hair.position.y=.05;hero.headG.add(hair);
 const cloak=new THREE.Mesh(new THREE.ConeGeometry(.72,1.85,9,1,true),mat(0x5c4630,1,{side:THREE.DoubleSide}));
 cloak.position.set(0,.72,-.34);cloak.rotation.x=.14;cloak.castShadow=true;hero.hips.add(cloak);
 const fur=new THREE.Mesh(new THREE.TorusGeometry(.46,.17,9,18),mat(0x7a6248,1));
 fur.position.y=1.18;fur.rotation.x=Math.PI/2.25;hero.hips.add(fur);
 const strap=new THREE.Mesh(new THREE.BoxGeometry(.16,1.05,.06),mat(0x6b4a2a,.8));
 strap.position.set(0,.66,.49);strap.rotation.z=.6;hero.hips.add(strap);
}
/* companion: Wren, hooded scout with a bow */
const wren=humanoid({body:0x3f5a44,trim:0xb08a4f,legs:0x33402f,skin:0xe8b98f});
wren.group.scale.setScalar(.78);scene.add(wren.group);
{
 const hood=new THREE.Mesh(new THREE.ConeGeometry(.46,.85,12,1,true),mat(0x2f4a38,1,{side:THREE.DoubleSide}));
 hood.position.set(0,.18,-.05);wren.headG.add(hood);
 const bow=new THREE.Mesh(new THREE.TorusGeometry(.62,.045,8,22,Math.PI*1.15),mat(0x6b4a2a,.8));
 bow.position.set(.1,-.82,.14);bow.rotation.z=2.25;wren.armL.add(bow);
 const quiver=new THREE.Mesh(new THREE.CylinderGeometry(.13,.15,.72,9),mat(0x6b4a2a,.9));
 quiver.position.set(.28,.72,-.42);quiver.rotation.z=.35;wren.hips.add(quiver);
}
/* Winterfang, the recalling frost axe (original weapon) */
const axe=new THREE.Group();
{
 const haft=new THREE.Mesh(new THREE.CylinderGeometry(.05,.065,1.25,9),mat(0x5a4028,.85));haft.castShadow=true;axe.add(haft);
 const headBlock=new THREE.Mesh(new THREE.BoxGeometry(.16,.34,.3),mat(0x8fa8ba,.35,{metalness:.75}));headBlock.position.y=.52;axe.add(headBlock);
 const bladeShape=new THREE.Shape();bladeShape.moveTo(0,.34);bladeShape.quadraticCurveTo(.52,.3,.56,0);bladeShape.quadraticCurveTo(.52,-.34,0,-.4);bladeShape.lineTo(0,.34);
 const blade=new THREE.Mesh(new THREE.ExtrudeGeometry(bladeShape,{depth:.07,bevelEnabled:false}),
   mat(0xcfeaf7,.18,{metalness:.55,emissive:0x38bdf8,emissiveIntensity:.55}));
 blade.position.set(.05,.52,-.035);blade.castShadow=true;axe.add(blade);
 const spike=new THREE.Mesh(new THREE.ConeGeometry(.09,.42,8),mat(0x8fa8ba,.35,{metalness:.75}));
 spike.position.set(-.24,.52,0);spike.rotation.z=Math.PI/2;axe.add(spike);
 const rune=new THREE.Mesh(new THREE.BoxGeometry(.05,.2,.02),new THREE.MeshBasicMaterial({color:0x9fe6ff}));
 rune.position.set(.1,.52,.09);axe.add(rune);
 const wrap=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.3,9),mat(0x33475c,.9));wrap.position.y=-.42;axe.add(wrap);
}
const axeTrailMat=new THREE.LineBasicMaterial({color:0x9fe6ff,transparent:true,opacity:.0});
const axeTrailGeo=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]);
scene.add(new THREE.Line(axeTrailGeo,axeTrailMat));
function axeToHand(){hero.armR.add(axe);axe.position.set(0,-.92,.1);axe.rotation.set(.5,0,.25)}
axeToHand();
/* block shield arc */
const shield=new THREE.Mesh(new THREE.TorusGeometry(1.05,.07,10,28,Math.PI*1.15),
 new THREE.MeshBasicMaterial({color:0x9fe6ff,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false}));
shield.visible=false;scene.add(shield);
/* lock-on ring */
const lockRing=new THREE.Mesh(new THREE.TorusGeometry(1,.06,8,36),
 new THREE.MeshBasicMaterial({color:0xfbbf24,transparent:true,opacity:.9}));
lockRing.rotation.x=Math.PI/2;lockRing.visible=false;scene.add(lockRing);

/* ============ audio (procedural, no samples) ============ */
let audio=null,soundOn=true;
function ensureAudio(){if(audio)return;try{audio=new (window.AudioContext||window.webkitAudioContext)();
 const len=audio.sampleRate*2,buf=audio.createBuffer(1,len,audio.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*.5;
 const wind=audio.createBufferSource();wind.buffer=buf;wind.loop=true;
 const f=audio.createBiquadFilter();f.type='lowpass';f.frequency.value=380;
 const g=audio.createGain();g.gain.value=.028;wind.connect(f).connect(g).connect(audio.destination);wind.start();
}catch(e){audio=null}}
function tone(freq,dur=.16,type='sine',gain=.06,slideTo=null){
 if(!audio||!soundOn)return;const o=audio.createOscillator(),g=audio.createGain();
 o.type=type;o.frequency.value=freq;if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,audio.currentTime+dur);
 g.gain.setValueAtTime(gain,audio.currentTime);g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+dur);
 o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+dur)}
function whoosh(dur=.18,gain=.07){
 if(!audio||!soundOn)return;const len=audio.sampleRate*dur,buf=audio.createBuffer(1,len,audio.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
 const src=audio.createBufferSource();src.buffer=buf;
 const f=audio.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(500,audio.currentTime);
 f.frequency.exponentialRampToValueAtTime(2400,audio.currentTime+dur);
 const g=audio.createGain();g.gain.value=gain;src.connect(f).connect(g).connect(audio.destination);src.start()}

/* ============ game state ============ */
const S={playing:false,paused:false,over:false,time:0,realm:0,stage:'wave',
 hp:120,maxHp:120,stamina:100,rage:0,level:1,xp:0,shards:0,seals:0,score:0,
 combo:0,comboT:0,atkCd:0,atkAnim:0,atkType:'light',heavyCd:0,dodgeT:0,dodgeCd:0,
 blockHeld:false,blockT:0,arrowCd:0,shake:0,hintCd:0,gateHintShown:false,boss:null,lockTarget:null};
const heroPos=hero.group.position;heroPos.set(0,0,20);hero.group.rotation.y=Math.PI;
const wrenPos=wren.group.position;wrenPos.set(2.2,0,22);
let yaw=0,pitch=.22,heroVel=new THREE.Vector3(),dodgeDir=new THREE.Vector3(0,0,-1),walkPhase=0;
const keys={};let joy={x:0,y:0};
const enemies=[],pickups=[],seals=[],arrows=[],bursts=[],pendingHits=[];
const axeState={mode:'held',dir:new THREE.Vector3(),speed:34,travel:0,hitSet:new Set(),spin:0};

/* ============ fx helpers ============ */
function burst(pos,color,n=16,speed=5,up=3){
 const p=new Float32Array(n*3),v=[];
 for(let i=0;i<n;i++){p.set([pos.x,pos.y,pos.z],i*3);
  const a=Math.random()*Math.PI*2,r=Math.random()*speed;
  v.push([Math.cos(a)*r,Math.random()*up,Math.sin(a)*r])}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
 const pts=new THREE.Points(g,new THREE.PointsMaterial({color,size:.19,transparent:true,opacity:1}));
 scene.add(pts);bursts.push({pts,v,life:.65});
}
const dmgLayer=document.getElementById('dmgLayer');
function floatText(worldPos,text,color='#fff',size=19){
 const v=worldPos.clone().project(cam);if(v.z>1)return;
 const el=document.createElement('div');el.className='dmg';el.textContent=text;
 el.style.left=((v.x*.5+.5)*innerWidth)+'px';el.style.top=((-v.y*.5+.5)*innerHeight)+'px';
 el.style.color=color;el.style.fontSize=size+'px';dmgLayer.append(el);
 setTimeout(()=>el.remove(),820);
}
let subtitleTimer=null;
function sayHint(key){
 const el=document.getElementById('subtitle');
 el.innerHTML=t('hints')[key]||key;el.classList.add('show');
 clearTimeout(subtitleTimer);subtitleTimer=setTimeout(()=>el.classList.remove('show'),4200);
}
function cinematic(ms=2600){document.body.classList.add('cinematic');setTimeout(()=>document.body.classList.remove('cinematic'),ms)}

/* ============ enemies ============ */
const FOE_DEFS={
 wight:{hp:52,dmg:11,speed:3.1,range:2.15,scale:1,body:0x2e3d4a,trim:0x54687a,skin:0x9db4a8,eyes:0x7dd3fc,xp:30},
 wolf:{hp:38,dmg:9,speed:5.2,range:1.9,scale:.72,body:0x3a4149,trim:0x22282f,skin:0x6b7683,eyes:0xfbbf24,xp:24},
 brute:{hp:130,dmg:20,speed:2.2,range:2.7,scale:1.38,body:0x4a3226,trim:0x7a4a2a,skin:0xa87a5c,eyes:0xfb923c,xp:60},
 wraith:{hp:62,dmg:14,speed:3.7,range:2.3,scale:1.05,body:0x27304f,trim:0x5b6bb8,skin:0xc4cdea,eyes:0xc084fc,xp:45},
 boss:{hp:620,dmg:26,speed:2.7,range:3.6,scale:2.35,body:0x35424e,trim:0x8a5a3a,skin:0x8fa8a0,eyes:0xef4444,xp:400}
};
function spawnFoe(type,x,z){
 const d=FOE_DEFS[type],scaleHp=1+S.realm*.22;
 const c=humanoid({body:d.body,trim:d.trim,skin:d.skin,eyes:d.eyes,legs:0x222a33});
 c.group.scale.setScalar(d.scale);c.group.position.set(x,-2.4*d.scale,z);
 if(type==='wolf'){c.hips.rotation.x=.95;c.hips.position.y=.72;
  const snout=new THREE.Mesh(new THREE.ConeGeometry(.2,.55,8),mat(d.skin,.9));
  snout.position.set(0,-.08,.48);snout.rotation.x=Math.PI/2;c.headG.add(snout);
  [-.16,.16].forEach(ex=>{const ear=new THREE.Mesh(new THREE.ConeGeometry(.11,.34,6),mat(d.body,1));ear.position.set(ex,.36,0);c.headG.add(ear)});
  const tail=new THREE.Mesh(new THREE.ConeGeometry(.14,.8,7),mat(d.body,1));
  tail.position.set(0,.9,-.55);tail.rotation.x=-.9;c.hips.add(tail)}
 if(type==='wraith'){c.legL.visible=c.legR.visible=false;
  const shroud=new THREE.Mesh(new THREE.ConeGeometry(.62,1.7,10,1,true),mat(d.body,1,{transparent:true,opacity:.88,side:THREE.DoubleSide}));
  shroud.position.y=.1;c.hips.add(shroud)}
 if(type==='brute'||type==='boss'){
  [-.3,.3].forEach(ex=>{const horn=new THREE.Mesh(new THREE.ConeGeometry(.13,.72,7),mat(0xd8cdb4,.8));
   horn.position.set(ex,.34,-.05);horn.rotation.z=ex>0?-.85:.85;c.headG.add(horn)});
  const club=new THREE.Mesh(new THREE.CylinderGeometry(.09,.2,1.7,8),mat(0x4a3421,.95));
  club.position.set(0,-1.15,.15);club.castShadow=true;c.armR.add(club);
  const jaw=new THREE.Mesh(new THREE.BoxGeometry(.5,.2,.34),mat(d.skin,.9));jaw.position.set(0,-.34,.24);c.headG.add(jaw)}
 else if(type!=='wolf'){
  const sword=new THREE.Mesh(new THREE.BoxGeometry(.07,1.15,.16),mat(0xaebfcc,.35,{metalness:.7,emissive:0x223344,emissiveIntensity:.4}));
  sword.position.set(0,-1.35,.08);sword.castShadow=true;c.armR.add(sword)}
 /* health bar */
 const barG=new THREE.Group();barG.position.y=2.85;
 const bg=new THREE.Mesh(new THREE.PlaneGeometry(1.45,.17),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.62,depthTest:false}));
 const fgGeo=new THREE.PlaneGeometry(1.38,.11);fgGeo.translate(.69,0,0);
 const fg=new THREE.Mesh(fgGeo,new THREE.MeshBasicMaterial({color:type==='boss'?0xef4444:0xf59e0b,depthTest:false}));
 fg.position.set(-.69,0,.01);barG.add(bg,fg);c.group.add(barG);
 scene.add(c.group);
 const foe={type,...c,def:d,hp:d.hp*scaleHp,maxHp:d.hp*scaleHp,barG,barFg:fg,
  state:'rise',t:0,atkCd:1+Math.random(),windup:0,stun:0,frozen:0,flash:0,vel:new THREE.Vector3(),
  phase:Math.random()*9,summoned66:false,summoned33:false,abilityCd:4,chargeT:0,dead:false};
 enemies.push(foe);return foe;
}
function spawnWave(){
 const R=REALMS[S.realm];
 for(let i=0;i<R.foes;i++){
  const a=(i/R.foes)*Math.PI*2+rnd()*.7,r=15+rnd()*13;
  spawnFoe(R.types[i%R.types.length],clamp(Math.cos(a)*r,-40,40),clamp(Math.sin(a)*r-6,-40,34));
 }
 spawnSeals();
}
function spawnSeals(){
 seals.forEach(s=>scene.remove(s.group));seals.length=0;S.seals=0;
 const spots=[[-24,-18],[25,-12],[-14,26],[28,22],[0,-27],[-30,4]];
 for(let i=0;i<3;i++){
  const [x,z]=spots[(i*2+S.realm)%spots.length];
  const g=new THREE.Group();g.position.set(x,0,z);
  const stone=new THREE.Mesh(new THREE.BoxGeometry(1,2.7,.8),rockMat);stone.position.y=1.35;stone.castShadow=true;g.add(stone);
  const orb=new THREE.Mesh(new THREE.OctahedronGeometry(.42),
    new THREE.MeshStandardMaterial({color:0xffd97a,emissive:0xf59e0b,emissiveIntensity:2.4,roughness:.25}));
  orb.position.y=3.35;g.add(orb);
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.14,.3,15,10,1,true),
    new THREE.MeshBasicMaterial({color:0xfbbf24,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
  beam.position.y=9;g.add(beam);
  const li=new THREE.PointLight(0xfbbf24,10,13);li.position.y=3.4;g.add(li);
  scene.add(g);seals.push({group:g,orb,taken:false,phase:i*2.1});
 }
}
function dropPickup(pos){
 const roll=Math.random();
 const kind=roll<.3?'hp':roll<.5?'rage':'shard';
 const color=kind==='hp'?0x4ade80:kind==='rage'?0xfb923c:0x7dd3fc;
 const m=new THREE.Mesh(new THREE.OctahedronGeometry(.3),
  new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:2}));
 m.position.copy(pos).setY(1);scene.add(m);
 pickups.push({mesh:m,kind,t:0});
}

/* ============ combat ============ */
function heroForward(){return new THREE.Vector3(Math.sin(hero.group.rotation.y),0,Math.cos(hero.group.rotation.y))}
function faceToward(pos){hero.group.rotation.y=Math.atan2(pos.x-heroPos.x,pos.z-heroPos.z)}
function nearestFoe(maxDist=30){
 let best=null,bd=maxDist;
 enemies.forEach(f=>{if(f.dead)return;const d=f.group.position.distanceTo(heroPos);if(d<bd){bd=d;best=f}});
 return best;
}
function damageFoe(f,amount,opts={}){
 if(f.dead)return;
 f.hp-=amount;f.flash=.14;S.rage=clamp(S.rage+amount*.14,0,100);
 floatText(f.group.position.clone().add(new THREE.Vector3(0,2.6*f.def.scale,0)),
   Math.round(amount)+(opts.crit?'!':''),opts.crit?'#fbbf24':'#ffffff',opts.crit?25:18);
 burst(f.group.position.clone().add(new THREE.Vector3(0,1.5*f.def.scale,0)),
   opts.frost?0x9fe6ff:0xffd9a0,opts.heavy?22:12,opts.heavy?7:4.5);
 if(opts.knock){const dir=f.group.position.clone().sub(heroPos).setY(0).normalize();
  f.vel.addScaledVector(dir,opts.knock*(f.type==='boss'?.12:f.type==='brute'?.4:1))}
 if(opts.freeze)f.frozen=Math.max(f.frozen,opts.freeze);
 if(opts.stun)f.stun=Math.max(f.stun,opts.stun);
 tone(opts.heavy?120:190,.12,'triangle',.07,60);
 if(f.hp<=0)killFoe(f);
 updateHud();
}
function killFoe(f){
 f.dead=true;f.state='dead';f.t=0;S.score+=f.def.xp;S.xp+=f.def.xp;
 burst(f.group.position.clone().add(new THREE.Vector3(0,1.6,0)),0x9fe6ff,30,7,5);
 tone(90,.5,'sawtooth',.05,40);
 if(f.type!=='boss'&&Math.random()<.75)dropPickup(f.group.position);
 if(S.lockTarget===f)S.lockTarget=null;
 const need=S.level*120;
 if(S.xp>=need){S.xp-=need;S.level++;S.maxHp+=14;S.hp=clamp(S.hp+45,0,S.maxHp);
  floatText(heroPos.clone().add(new THREE.Vector3(0,3.2,0)),'LEVEL '+S.level,'#fbbf24',26);
  burst(heroPos.clone().add(new THREE.Vector3(0,1.6,0)),0xfbbf24,36,6,7);tone(523,.4,'sine',.07,1046)}
 if(f.type==='boss')setTimeout(()=>endGame(true),1400);
 else checkStageClear();
 updateObjective();updateHud();
}
function checkStageClear(){
 if(S.stage!=='wave')return;
 if(enemies.some(f=>!f.dead))return;
 if(S.seals<3)return;
 if(S.realm===3){S.stage='boss';spawnBoss()}
 else{S.stage='gate';portalMat.opacity=.55;gate.userData.ring.material.emissiveIntensity=3;
  sayHint('gate');tone(392,.7,'sine',.07,784)}
 updateObjective();
}
function spawnBoss(){
 cinematic(3200);
 S.boss=spawnFoe('boss',0,-29);
 document.getElementById('bossWrap').classList.add('show');
 const el=document.getElementById('realmTitle');
 document.getElementById('realmName').textContent='BRIMJAW';
 document.getElementById('realmDesc').textContent='KEEPER OF THE BROKEN GATE';
 el.classList.add('show');setTimeout(()=>el.classList.remove('show'),3000);
 sayHint('boss');tone(65,1.4,'sawtooth',.09,45);
}
function damagePlayer(amount,source){
 if(!S.playing||S.over||S.dodgeT>0)return;
 const toSrc=source?source.group.position.clone().sub(heroPos).setY(0).normalize():new THREE.Vector3();
 const facing=heroForward().dot(toSrc)>.1;
 if(S.blockHeld&&facing&&S.stamina>0){
  if(S.blockT<.2){ /* perfect parry */
   S.rage=clamp(S.rage+22,0,100);tone(880,.25,'square',.05,1320);
   burst(heroPos.clone().add(new THREE.Vector3(0,1.7,0)),0xfbbf24,20,6,4);
   if(source){source.stun=Math.max(source.stun,1.6);source.vel.addScaledVector(toSrc,7)}
   sayHint('parry');floatText(heroPos.clone().add(new THREE.Vector3(0,3,0)),'PARRY','#fbbf24',24);
  }else{
   S.stamina=clamp(S.stamina-amount*1.1,0,100);amount*=.18;
   tone(300,.14,'square',.05,180);S.shake=Math.max(S.shake,.18);
  }
 }
 S.hp-=amount;S.combo=0;
 document.getElementById('vignette').classList.add('hurt');
 setTimeout(()=>document.getElementById('vignette').classList.remove('hurt'),220);
 S.shake=Math.max(S.shake,.32);tone(140,.2,'triangle',.08,70);
 if(S.hp<=34&&S.hintCd<=0){sayHint('low');S.hintCd=14}
 if(S.hp<=0){S.hp=0;endGame(false)}
 updateHud();
}
function attack(kind){
 if(!S.playing||S.paused||S.over||S.dodgeT>0)return;
 if(kind==='light'){
  if(S.atkCd>0)return;
  S.combo=S.comboT>0?(S.combo%3)+1:1;S.comboT=1.15;S.atkCd=.34;S.atkAnim=.34;S.atkType='light';
  whoosh(.14,.06);
  const target=nearestFoe(7);if(target)faceToward(target.group.position);
  pendingHits.push({at:S.time+.1,kind:'light',step:S.combo});
 }else{
  if(S.heavyCd>0||S.stamina<18)return;
  S.stamina-=18;S.heavyCd=.85;S.atkCd=.6;S.atkAnim=.55;S.atkType='heavy';S.comboT=0;
  whoosh(.26,.09);
  const target=nearestFoe(8);if(target)faceToward(target.group.position);
  pendingHits.push({at:S.time+.22,kind:'heavy',step:0});
 }
 updateHud();
}
function resolveHit(hit){
 const fwd=heroForward(),axeOut=axeState.mode!=='held';
 const range=hit.kind==='heavy'?3.9:axeOut?2.5:3.4;
 let hitAny=false;
 enemies.slice().forEach(f=>{
  if(f.dead)return;
  const to=f.group.position.clone().sub(heroPos).setY(0),d=to.length();
  if(d<range+f.def.scale*.7&&to.normalize().dot(fwd)>.05){
   hitAny=true;
   const dmg=hit.kind==='heavy'?38:axeOut?11:15+hit.step*5;
   damageFoe(f,dmg,{heavy:hit.kind==='heavy',crit:hit.step===3||hit.kind==='heavy',
     knock:hit.kind==='heavy'?9:3.5,stun:hit.step===3?.55:0});
  }});
 if(hitAny){S.shake=Math.max(S.shake,hit.kind==='heavy'?.3:.14);
  if(hit.kind==='heavy')burst(heroPos.clone().addScaledVector(fwd,2.4).setY(.4),0xdcecf5,18,5,3)}
}
function throwOrRecallAxe(){
 if(!S.playing||S.paused||S.over)return;
 if(axeState.mode==='held'){
  const target=S.lockTarget&&!S.lockTarget.dead?S.lockTarget:nearestFoe(26);
  scene.attach(axe);
  if(target){faceToward(target.group.position);
   axeState.dir=target.group.position.clone().add(new THREE.Vector3(0,1.5*target.def.scale,0)).sub(axe.position).normalize()}
  else axeState.dir=new THREE.Vector3(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch)*.55,-Math.cos(yaw)*Math.cos(pitch)).normalize();
  axeState.mode='flying';axeState.travel=0;axeState.hitSet.clear();
  whoosh(.3,.08);tone(660,.3,'sine',.04,990);
 }else if(axeState.mode==='flying'||axeState.mode==='stuck'){
  axeState.mode='returning';axeState.hitSet.clear();whoosh(.25,.07);
 }
 updateHud();
}
function dodge(){
 if(!S.playing||S.paused||S.over||S.dodgeCd>0||S.stamina<14)return;
 S.stamina-=14;S.dodgeT=.42;S.dodgeCd=.72;
 const fwd=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));
 const right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
 let ix=(keys.d?1:0)-(keys.a?1:0)+joy.x,iz=(keys.w?1:0)-(keys.s?1:0)-joy.y;
 dodgeDir.copy(fwd.multiplyScalar(iz).add(right.multiplyScalar(ix)));
 if(dodgeDir.lengthSq()<.05)dodgeDir.copy(heroForward()).multiplyScalar(-1);
 dodgeDir.normalize();
 hero.group.rotation.y=Math.atan2(dodgeDir.x,dodgeDir.z);
 whoosh(.2,.05);updateHud();
}
function companionArrow(){
 if(!S.playing||S.paused||S.over||S.arrowCd>0)return;
 const target=nearestFoe(34);if(!target)return;
 S.arrowCd=5;
 const m=new THREE.Mesh(new THREE.SphereGeometry(.14,10,10),new THREE.MeshBasicMaterial({color:0xffd97a}));
 m.position.copy(wrenPos).add(new THREE.Vector3(0,1.55,0));scene.add(m);
 arrows.push({mesh:m,target,speed:36});
 wren.armL.rotation.x=-1.5;tone(990,.18,'sine',.045,660);
 updateHud();
}
function wrath(){
 if(!S.playing||S.paused||S.over||S.rage<100)return;
 S.rage=0;S.shake=.7;S.atkAnim=.6;S.atkType='heavy';
 burst(heroPos.clone().add(new THREE.Vector3(0,1,0)),0xfb923c,60,11,7);
 tone(80,.8,'sawtooth',.1,40);whoosh(.5,.12);
 enemies.slice().forEach(f=>{if(!f.dead&&f.group.position.distanceTo(heroPos)<8.5)
  damageFoe(f,55,{heavy:true,crit:true,knock:14,stun:1})});
 floatText(heroPos.clone().add(new THREE.Vector3(0,3.4,0)),t('wrath'),'#fb923c',28);
 updateHud();
}

/* ============ realms / travel ============ */
function applyRealm(idx,announce=true){
 S.realm=idx;const R=REALMS[idx];
 scene.background.set(R.sky);scene.fog.color.set(R.fog);
 groundMat.color.set(R.ground);foliageMat.color.set(R.foliage);trunkMat.color.set(R.trunk);
 rockMat.color.set(R.rock);waterMat.color.set(R.water);waterMat.emissive.set(R.water);
 portalMat.color.set(R.portal);portalMat.opacity=.16;
 gate.userData.ring.material.emissive.set(R.portal);gate.userData.ring.material.emissiveIntensity=1.5;
 sun.color.set(R.sun);hemi.color.set(R.hemiSky);hemi.groundColor.set(R.hemiGround);
 snowMat.color.set(R.particle);runeMat.emissive.set(R.portal);
 auroraMat.color.set(idx===1?0xfb923c:idx===2?0x2dd4bf:idx===3?0xc084fc:0x4ade80);
 if(announce){
  cinematic(2800);
  document.getElementById('realmName').textContent=R.name;
  document.getElementById('realmDesc').textContent=R.desc;
  const el=document.getElementById('realmTitle');el.classList.add('show');
  setTimeout(()=>el.classList.remove('show'),2900);
 }
}
function travelGate(){
 if(S.stage!=='gate')return;
 const fade=document.getElementById('fade');fade.style.opacity=1;tone(523,1,'sine',.06,1046);
 setTimeout(()=>{
  enemies.forEach(f=>scene.remove(f.group));enemies.length=0;
  pickups.forEach(p=>scene.remove(p.mesh));pickups.length=0;
  applyRealm(S.realm+1);
  S.stage='wave';S.gateHintShown=false;
  heroPos.set(0,0,22);hero.group.rotation.y=Math.PI;yaw=0;
  wrenPos.set(2.4,0,24);
  S.hp=clamp(S.hp+30,0,S.maxHp);
  spawnWave();sayHint('realm');updateObjective();updateHud();
  fade.style.opacity=0;
 },480);
}

/* ============ HUD / objective ============ */
const $=id=>document.getElementById(id);
function updateHud(){
 $('hpFill').style.width=clamp(S.hp/S.maxHp*100,0,100)+'%';
 $('stFill').style.width=clamp(S.stamina,0,100)+'%';
 $('rageFill').style.width=clamp(S.rage,0,100)+'%';
 $('levelLine').textContent=t('level')+' '+S.level;
 $('shardLine').textContent='◆ '+S.shards+' '+t('shards');
 $('sealLine').textContent='✦ '+S.seals+'/3 '+t('seals');
 const axeOut=axeState.mode!=='held';
 $('axeLine').textContent=axeOut?'🪓 '+t('recall')+' (F)':'🪓 Winterfang';
 $('abAxe').querySelector('b').textContent=axeOut?t('recall'):t('throw');
 $('abAxe').classList.toggle('ready',axeOut);
 $('abArrow').classList.toggle('cooling',S.arrowCd>0);
 $('abArrow').querySelector('small').textContent=S.arrowCd>0?Math.ceil(S.arrowCd)+'s':'R';
 $('abRage').classList.toggle('ready',S.rage>=100);
 $('combo').classList.toggle('show',S.combo>1&&S.comboT>0);
 $('comboNum').textContent=S.combo;
 if(S.boss&&!S.boss.dead)$('bossFill').style.width=clamp(S.boss.hp/S.boss.maxHp*100,0,100)+'%';
}
function updateObjective(){
 const foes=enemies.filter(f=>!f.dead).length;
 if(S.stage==='wave'){$('objTitle').textContent=t('objWave');$('objText').textContent=t('objWaveText')(foes,S.seals)}
 else if(S.stage==='gate'){$('objTitle').textContent=t('objGate');$('objText').textContent=t('objGateText')}
 else if(S.stage==='boss'){$('objTitle').textContent=t('objBoss');$('objText').textContent=t('objBossText')}
}
function applyLang(){
 document.querySelectorAll('[data-i]').forEach(el=>{const v=t(el.dataset.i);if(typeof v==='string')el.textContent=v});
 updateObjective();updateHud();
}
$('lang').onchange=e=>{lang=e.target.value;applyLang()};

/* ============ flow ============ */
function resetGame(){
 enemies.forEach(f=>scene.remove(f.group));enemies.length=0;
 pickups.forEach(p=>scene.remove(p.mesh));pickups.length=0;
 arrows.forEach(a=>scene.remove(a.mesh));arrows.length=0;
 pendingHits.length=0;
 Object.assign(S,{playing:true,paused:false,over:false,stage:'wave',hp:120,maxHp:120,stamina:100,
  rage:0,level:1,xp:0,shards:0,seals:0,score:0,combo:0,comboT:0,atkCd:0,heavyCd:0,
  dodgeT:0,dodgeCd:0,arrowCd:0,boss:null,lockTarget:null,gateHintShown:false});
 if(axeState.mode!=='held')axeToHand();axeState.mode='held';
 heroPos.set(0,0,20);hero.group.rotation.set(0,Math.PI,0);yaw=0;pitch=.22;
 wrenPos.set(2.2,0,22);
 $('bossWrap').classList.remove('show');
 applyRealm(0,true);spawnWave();updateObjective();updateHud();
}
function endGame(won){
 if(S.over)return;S.over=true;S.playing=false;
 document.exitPointerLock&&document.exitPointerLock();
 $('endTitle').textContent=won?t('win'):t('lose');
 $('endText').textContent=(won?t('winText'):t('loseText'))+`  ◆ ${S.shards} · LV ${S.level} · ${S.score}`;
 $('end').style.display='grid';cinematic(4000);
 tone(won?523:196,1.2,'sine',.07,won?1046:98);
}
function lockPointer(){if(!matchMedia('(pointer:fine)').matches)return;
 try{const p=ren.domElement.requestPointerLock&&ren.domElement.requestPointerLock();
  if(p&&p.catch)p.catch(()=>{})}catch(e){}}
$('playBtn').onclick=()=>{ensureAudio();if(audio&&audio.state==='suspended')audio.resume();
 $('start').style.display='none';document.body.classList.add('playing');resetGame();sayHint('start');lockPointer()};
$('againBtn').onclick=()=>{$('end').style.display='none';resetGame();sayHint('start')};
$('resumeBtn').onclick=()=>{S.paused=false;$('pause').style.display='none'};
$('pauseBtn').onclick=()=>{if(S.playing){S.paused=true;$('pause').style.display='grid'}};
$('soundBtn').onclick=()=>{soundOn=!soundOn;$('soundBtn').textContent=soundOn?'♪':'✕';ensureAudio()};

/* ============ input ============ */
addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();keys[k]=true;
 if([' ','arrowup','arrowdown'].includes(k))e.preventDefault();
 if(e.repeat)return;
 if(k===' ')dodge();
 if(k==='f')throwOrRecallAxe();
 if(k==='r')companionArrow();
 if(k==='v')wrath();
 if(k==='j')attack('light');
 if(k==='k')attack('heavy');
 if(k==='t'){S.lockTarget=nearestFoe(30);if(S.lockTarget)floatText(S.lockTarget.group.position.clone().add(new THREE.Vector3(0,3,0)),'◎','#fbbf24',24)}
 if(k==='e')tryGate();
 if(k==='p'||k==='escape'){if(S.playing){S.paused=!S.paused;$('pause').style.display=S.paused?'grid':'none'}}
});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
function tryGate(){
 if(heroPos.distanceTo(new THREE.Vector3(0,0,-33))<7){
  if(S.stage==='gate')travelGate();
  else floatText(heroPos.clone().add(new THREE.Vector3(0,3,0)),t('gateSealed'),'#fca5a5',16);
 }
}
let dragging=false,lastMX=0,lastMY=0;
ren.domElement.addEventListener('mousedown',e=>{
 if(!S.playing||S.paused)return;
 ensureAudio();
 if(document.pointerLockElement!==ren.domElement)lockPointer();
 if(e.button===0)attack('light');
 if(e.button===2)attack('heavy');
 dragging=true;lastMX=e.clientX;lastMY=e.clientY;
});
addEventListener('mouseup',()=>dragging=false);
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('mousemove',e=>{
 if(!S.playing||S.paused)return;
 if(document.pointerLockElement===ren.domElement){
  yaw-=e.movementX*.0024;pitch=clamp(pitch+e.movementY*.002,-.18,.62);
 }else if(dragging){
  yaw-=(e.clientX-lastMX)*.005;pitch=clamp(pitch+(e.clientY-lastMY)*.004,-.18,.62);
  lastMX=e.clientX;lastMY=e.clientY;
 }
});
/* touch: joystick + camera drag + buttons */
const joyEl=$('joy'),stick=$('stick');let joyId=null,camTouch=null,lastTX=0,lastTY=0;
joyEl.addEventListener('pointerdown',e=>{joyId=e.pointerId;joyEl.setPointerCapture(e.pointerId);moveJoy(e)});
joyEl.addEventListener('pointermove',e=>{if(e.pointerId===joyId)moveJoy(e)});
const endJoy=e=>{if(e.pointerId===joyId){joyId=null;joy={x:0,y:0};stick.style.left='42px';stick.style.top='42px'}};
joyEl.addEventListener('pointerup',endJoy);joyEl.addEventListener('pointercancel',endJoy);
function moveJoy(e){const r=joyEl.getBoundingClientRect(),x=e.clientX-r.left-62,y=e.clientY-r.top-62;
 const d=Math.min(44,Math.hypot(x,y)),a=Math.atan2(y,x);
 joy={x:Math.cos(a)*d/44,y:Math.sin(a)*d/44};
 stick.style.left=42+Math.cos(a)*d+'px';stick.style.top=42+Math.sin(a)*d+'px'}
ren.domElement.addEventListener('touchstart',e=>{
 for(const tc of e.changedTouches)if(tc.clientX>innerWidth*.42&&camTouch===null){
  camTouch=tc.identifier;lastTX=tc.clientX;lastTY=tc.clientY}
},{passive:true});
ren.domElement.addEventListener('touchmove',e=>{
 for(const tc of e.changedTouches)if(tc.identifier===camTouch){
  yaw-=(tc.clientX-lastTX)*.006;pitch=clamp(pitch+(tc.clientY-lastTY)*.005,-.18,.62);
  lastTX=tc.clientX;lastTY=tc.clientY}
},{passive:true});
const endTouch=e=>{for(const tc of e.changedTouches)if(tc.identifier===camTouch)camTouch=null};
ren.domElement.addEventListener('touchend',endTouch);ren.domElement.addEventListener('touchcancel',endTouch);
document.querySelectorAll('#touchBtns button').forEach(btn=>{
 const act=btn.dataset.act;
 btn.addEventListener('pointerdown',e=>{e.preventDefault();ensureAudio();
  if(act==='light')attack('light');if(act==='heavy')attack('heavy');
  if(act==='axe')throwOrRecallAxe();if(act==='dodge')dodge();
  if(act==='arrow')companionArrow();if(act==='block')keys.q=true;
  if(heroPos.distanceTo(new THREE.Vector3(0,0,-33))<7)tryGate();
 });
 btn.addEventListener('pointerup',()=>{if(act==='block')keys.q=false});
 btn.addEventListener('pointercancel',()=>{if(act==='block')keys.q=false});
});

/* ============ per-frame updates ============ */
function updateHero(dt){
 S.atkCd-=dt;S.heavyCd-=dt;S.dodgeCd-=dt;S.arrowCd-=dt;S.hintCd-=dt;
 if(S.comboT>0){S.comboT-=dt;if(S.comboT<=0){S.combo=0;updateHud()}}
 S.blockHeld=!!keys.q&&S.dodgeT<=0;
 S.blockT=S.blockHeld?S.blockT+dt:0;
 if(!S.blockHeld)S.stamina=clamp(S.stamina+dt*17,0,100);
 const fwd=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));
 const right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
 let ix=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x;
 let iz=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-joy.y;
 const move=new THREE.Vector3().addScaledVector(fwd,iz).addScaledVector(right,ix);
 const moving=move.lengthSq()>.01;
 if(S.dodgeT>0){
  S.dodgeT-=dt;heroPos.addScaledVector(dodgeDir,dt*13.5);
  hero.hips.rotation.x=Math.sin((.42-S.dodgeT)/.42*Math.PI*2)*1.15;
  if(S.dodgeT<=0)hero.hips.rotation.x=0;
 }else if(moving&&!S.blockHeld){
  move.normalize();
  const sprint=keys.shift&&S.stamina>2;
  if(sprint)S.stamina=clamp(S.stamina-dt*11,0,100);
  const speed=sprint?9.2:6.1;
  heroPos.addScaledVector(move,dt*speed);
  const targetRot=Math.atan2(move.x,move.z);
  let diff=targetRot-hero.group.rotation.y;
  while(diff>Math.PI)diff-=Math.PI*2;while(diff<-Math.PI)diff+=Math.PI*2;
  hero.group.rotation.y+=diff*Math.min(1,dt*13);
  walkPhase+=dt*(sprint?12.5:9.5);
 }else walkPhase+=dt*1.6;
 /* soft lock facing while attacking/blocking */
 if((S.atkAnim>0||S.blockHeld)&&S.lockTarget&&!S.lockTarget.dead)faceToward(S.lockTarget.group.position);
 const r=Math.hypot(heroPos.x,heroPos.z);
 if(r>46){heroPos.x*=46/r;heroPos.z*=46/r}
 heroPos.y=0;
 /* procedural animation */
 const sw=moving&&S.dodgeT<=0?Math.sin(walkPhase)*.62:Math.sin(S.time*1.8)*.05;
 hero.legL.rotation.x=sw;hero.legR.rotation.x=-sw;
 hero.armL.rotation.x=-sw*.75;
 hero.hips.position.y=1.02+(moving?Math.abs(Math.sin(walkPhase))*.09:Math.sin(S.time*1.8)*.025);
 hero.hips.rotation.z=moving?Math.sin(walkPhase)*.045:0;
 if(S.atkAnim>0){
  S.atkAnim-=dt;
  const total=S.atkType==='heavy'?.55:.34,p=1-Math.max(0,S.atkAnim)/total;
  const swing=Math.sin(p*Math.PI);
  if(S.atkType==='heavy'){hero.armR.rotation.x=-2.5*swing+.4;hero.hips.rotation.x=.42*swing}
  else{const dirn=S.combo===2?-1:1;
   hero.armR.rotation.x=-1.9*swing+.3;hero.armR.rotation.z=dirn*1.15*swing;
   hero.hips.rotation.y=dirn*.4*swing}
  if(S.atkAnim<=0){hero.armR.rotation.set(0,0,0);hero.hips.rotation.x=0;hero.hips.rotation.y=0}
 }else if(axeState.mode!=='held'){hero.armR.rotation.x=-.9+Math.sin(S.time*3)*.12}
 else hero.armR.rotation.x=sw*.75;
 if(S.blockHeld){hero.armL.rotation.x=-1.35;hero.armL.rotation.z=.5}
 else hero.armL.rotation.z=0;
 /* shield arc in front */
 shield.visible=S.blockHeld;
 if(S.blockHeld){
  const f=heroForward();
  shield.position.copy(heroPos).addScaledVector(f,.95).setY(1.55);
  shield.rotation.set(0,hero.group.rotation.y+Math.PI/2,Math.PI/2);
 }
 /* pending hit resolution */
 for(let i=pendingHits.length-1;i>=0;i--)
  if(S.time>=pendingHits[i].at){resolveHit(pendingHits[i]);pendingHits.splice(i,1)}
 /* gate prompt */
 const nearGate=heroPos.distanceTo(new THREE.Vector3(0,0,-33))<7;
 const prompt=$('interact');
 prompt.style.display=nearGate?'block':'none';
 if(nearGate)prompt.textContent=S.stage==='gate'?t('gatePrompt'):t('gateSealed');
}
function updateAxe(dt){
 if(axeState.mode==='held')return;
 axeState.spin+=dt*22;axe.rotation.x=axeState.spin;
 const trailPos=axeTrailGeo.attributes.position;
 if(axeState.mode==='flying'){
  axe.position.addScaledVector(axeState.dir,dt*axeState.speed);
  axeState.travel+=dt*axeState.speed;
  enemies.slice().forEach(f=>{
   if(f.dead||axeState.hitSet.has(f))return;
   if(axe.position.distanceTo(f.group.position.clone().add(new THREE.Vector3(0,1.5*f.def.scale,0)))<1.35*f.def.scale){
    axeState.hitSet.add(f);
    damageFoe(f,26,{frost:true,freeze:1.7,knock:2});
    floatText(f.group.position.clone().add(new THREE.Vector3(0,3.1*f.def.scale,0)),'FROZEN','#9fe6ff',16);
   }});
  if(axeState.travel>30||axe.position.y<.25){axeState.mode='stuck';axe.rotation.x=.7;
   if(S.hintCd<=0){sayHint('axe');S.hintCd=20}}
 }else if(axeState.mode==='returning'){
  const hand=new THREE.Vector3();hero.armR.getWorldPosition(hand);hand.y-=.85;
  const to=hand.clone().sub(axe.position),d=to.length();
  axe.position.addScaledVector(to.normalize(),dt*40);
  enemies.slice().forEach(f=>{
   if(f.dead||axeState.hitSet.has(f))return;
   if(axe.position.distanceTo(f.group.position.clone().add(new THREE.Vector3(0,1.5*f.def.scale,0)))<1.35*f.def.scale){
    axeState.hitSet.add(f);damageFoe(f,22,{frost:true,freeze:.9,knock:3})}});
  if(d<.85){axeState.mode='held';axeToHand();tone(740,.16,'sine',.05,1100);
   burst(hand,0x9fe6ff,10,3,2)}
 }
 trailPos.setXYZ(0,axe.position.x,axe.position.y,axe.position.z);
 const hand2=new THREE.Vector3();hero.armR.getWorldPosition(hand2);
 trailPos.setXYZ(1,hand2.x,hand2.y-.85,hand2.z);
 trailPos.needsUpdate=true;
 axeTrailMat.opacity=axeState.mode==='returning'?.55:.22;
}
function updateFoes(dt){
 for(let i=enemies.length-1;i>=0;i--){
  const f=enemies[i],pos=f.group.position;
  f.barG.lookAt(cam.position);
  f.barFg.scale.x=clamp(f.hp/f.maxHp,0,1);
  if(f.flash>0){f.flash-=dt;f.bodyMat.emissive=new THREE.Color(0xffffff);f.bodyMat.emissiveIntensity=f.flash*3.4}
  else f.bodyMat.emissiveIntensity=0;
  if(f.dead){
   f.t+=dt;f.group.rotation.x=-Math.min(1,f.t*2.4)*Math.PI/2;
   pos.y=-Math.max(0,f.t-.8)*1.4;
   if(f.t>1.9){scene.remove(f.group);enemies.splice(i,1)}
   continue;
  }
  if(f.state==='rise'){
   pos.y=Math.min(0,pos.y+dt*2.6);
   if(pos.y>=0){f.state='chase';burst(pos.clone().setY(.4),0xdcecf5,12,4,3)}
   continue;
  }
  const toHero=heroPos.clone().sub(pos).setY(0),dist=toHero.length();
  f.group.rotation.y=Math.atan2(toHero.x,toHero.z);
  /* knockback decay */
  pos.addScaledVector(f.vel,dt);f.vel.multiplyScalar(Math.pow(.0018,dt));
  const frozen=f.frozen>0,stunned=f.stun>0;
  if(frozen)f.frozen-=dt;if(stunned)f.stun-=dt;
  f.atkCd-=dt;
  const walk=Math.sin(S.time*7+f.phase)*.55;
  if(frozen||stunned){
   f.armL.rotation.x=f.armR.rotation.x=frozen?-.4:-1.9;
   f.bodyMat.emissive=new THREE.Color(frozen?0x38bdf8:0xfbbf24);
   f.bodyMat.emissiveIntensity=.4;
   continue;
  }
  /* boss abilities */
  if(f.type==='boss'){
   f.abilityCd-=dt;
   const frac=f.hp/f.maxHp;
   if(frac<.66&&!f.summoned66){f.summoned66=true;spawnFoe('wight',-8,-24);spawnFoe('wraith',8,-24);
    floatText(pos.clone().add(new THREE.Vector3(0,7,0)),'BRIMJAW CALLS THE HOLLOW','#fca5a5',19);updateObjective()}
   if(frac<.33&&!f.summoned33){f.summoned33=true;spawnFoe('brute',-9,-22);spawnFoe('wolf',9,-22);updateObjective()}
   if(f.chargeT>0){
    f.chargeT-=dt;pos.addScaledVector(toHero.normalize(),dt*13);
    f.hips.rotation.x=.5;
    if(dist<3.4&&f.chargeT>.12){damagePlayer(22,f);f.chargeT=0}
    continue;
   }
   f.hips.rotation.x=0;
   if(f.abilityCd<=0&&dist>9){f.abilityCd=6.5;f.chargeT=.85;
    floatText(pos.clone().add(new THREE.Vector3(0,7,0)),'CHARGE','#fca5a5',20);tone(75,.7,'sawtooth',.08,50);continue}
  }
  if(f.windup>0){
   f.windup-=dt;
   f.armR.rotation.x=-2.6*(1-f.windup/.55);
   if(f.type==='boss')f.hips.rotation.x=-.24*(1-f.windup/.55);
   if(f.windup<=0){
    f.armR.rotation.x=.7;f.hips.rotation.x=f.type==='boss'?.38:0;
    whoosh(.2,.08);S.shake=Math.max(S.shake,f.type==='boss'?.45:.16);
    if(f.type==='boss'){
     burst(pos.clone().setY(.3),0xdcecf5,34,9,4);
     const ring=new THREE.Mesh(new THREE.TorusGeometry(4.6,.16,8,44),
      new THREE.MeshBasicMaterial({color:0xef4444,transparent:true,opacity:.85}));
     ring.rotation.x=Math.PI/2;ring.position.copy(pos).setY(.18);scene.add(ring);
     setTimeout(()=>scene.remove(ring),420);
     if(dist<5.4)damagePlayer(f.def.dmg,f);
    }else if(dist<f.def.range+.85)damagePlayer(f.def.dmg,f);
    f.atkCd=f.type==='boss'?1.7:1.25+Math.random()*.8;
   }
   continue;
  }
  if(dist>f.def.range){
   const strafe=Math.sin(S.time*.9+f.phase)*.35;
   const dir=toHero.normalize();
   const side=new THREE.Vector3(-dir.z,0,dir.x).multiplyScalar(strafe*.4);
   pos.addScaledVector(dir.add(side).normalize(),dt*f.def.speed);
   f.legL.rotation.x=walk;f.legR.rotation.x=-walk;
   f.armL.rotation.x=-walk*.7;f.armR.rotation.x=walk*.7;
   f.hips.position.y=1.02+Math.abs(Math.sin(S.time*7+f.phase))*.07;
  }else{
   f.legL.rotation.x=f.legR.rotation.x=0;
   if(f.atkCd<=0){f.windup=f.type==='boss'?.72:.55;tone(f.type==='boss'?70:160,.3,'triangle',.04,55)}
  }
  /* separation */
  enemies.forEach(o=>{if(o!==f&&!o.dead){
   const d=pos.distanceTo(o.group.position);
   if(d>0&&d<2.1)pos.add(pos.clone().sub(o.group.position).setY(0).normalize().multiplyScalar(dt*2.2))}});
  const rr=Math.hypot(pos.x,pos.z);if(rr>47){pos.x*=47/rr;pos.z*=47/rr}
 }
 if(S.lockTarget&&(S.lockTarget.dead||!enemies.includes(S.lockTarget)))S.lockTarget=null;
 lockRing.visible=!!S.lockTarget;
 if(S.lockTarget){lockRing.position.copy(S.lockTarget.group.position).setY(.16);
  lockRing.scale.setScalar(S.lockTarget.def.scale*(1+Math.sin(S.time*6)*.08))}
}
function updateCompanion(dt){
 const f=heroForward(),side=new THREE.Vector3(-f.z,0,f.x);
 const desired=heroPos.clone().addScaledVector(f,-2.6).addScaledVector(side,2.1);
 const to=desired.clone().sub(wrenPos).setY(0),d=to.length();
 if(d>.4){wrenPos.addScaledVector(to.normalize(),dt*Math.min(9.5,d*2.6));
  wren.group.rotation.y=Math.atan2(to.x,to.z);
  const w=Math.sin(S.time*10)*.6;wren.legL.rotation.x=w;wren.legR.rotation.x=-w;
  wren.armR.rotation.x=-w*.7;
 }else{
  const target=nearestFoe(26);
  if(target)wren.group.rotation.y=Math.atan2(target.group.position.x-wrenPos.x,target.group.position.z-wrenPos.z);
  else wren.group.rotation.y=hero.group.rotation.y;
  wren.legL.rotation.x=wren.legR.rotation.x=0;wren.armR.rotation.x=Math.sin(S.time*1.7)*.06;
 }
 wren.hips.position.y=1.02+Math.sin(S.time*2.1)*.03;
 if(S.arrowCd<4.6)wren.armL.rotation.x=lerp(wren.armL.rotation.x,-.3,dt*5);
 /* contextual hints */
 if(S.hintCd<=0&&S.playing){
  if(S.stage==='wave'&&S.seals===1){sayHint('seal');S.hintCd=26}
  else if(axeState.mode==='held'&&enemies.filter(x=>!x.dead).length>=3&&S.time>24){sayHint('axe');S.hintCd=34}
 }
}
function updateWorld(dt){
 /* snow / ash fall */
 for(let i=0;i<SNOW_N;i++){
  snowPos[i*3+1]-=snowVel[i]*dt;
  snowPos[i*3]+=Math.sin(S.time*.8+i)*dt*.7;
  if(snowPos[i*3+1]<0){snowPos[i*3+1]=34;snowPos[i*3]=heroPos.x+(Math.random()-.5)*110;snowPos[i*3+2]=heroPos.z+(Math.random()-.5)*110}
 }
 snowGeo.attributes.position.needsUpdate=true;
 flames.forEach((fl,i)=>{fl.scale.set(1+Math.sin(S.time*11+i*2)*.18,1+Math.sin(S.time*13+i)*.28,1);
  fl.rotation.y+=dt*3});
 auroras.forEach((a,i)=>{a.position.x=Math.sin(S.time*.07+i*2)*7;a.material.opacity=.1+Math.sin(S.time*.4+i)*.045});
 gate.userData.ring.rotation.z+=dt*(S.stage==='gate'?1.5:.35);
 portalMat.opacity=S.stage==='gate'?.5+Math.sin(S.time*4)*.14:.15+Math.sin(S.time*2)*.04;
 lake.material.emissiveIntensity=.1+Math.sin(S.time*1.6)*.05;
 /* seals */
 seals.forEach(s=>{
  if(s.taken)return;
  s.orb.rotation.y+=dt*2.6;s.orb.position.y=3.35+Math.sin(S.time*2.4+s.phase)*.22;
  if(S.playing&&heroPos.distanceTo(s.group.position)<2.5){
   s.taken=true;S.seals++;S.shards+=5;S.score+=120;
   scene.remove(s.group);
   burst(s.group.position.clone().setY(3.2),0xfbbf24,34,6,6);
   floatText(s.group.position.clone().setY(4.4),'✦ '+S.seals+'/3','#fbbf24',25);
   tone(659,.55,'sine',.07,1318);sayHint('seal');
   checkStageClear();updateObjective();updateHud();
  }});
 /* pickups */
 for(let i=pickups.length-1;i>=0;i--){
  const p=pickups[i];p.t+=dt;p.mesh.rotation.y+=dt*4;
  p.mesh.position.y=1+Math.sin(S.time*3.4+i)*.24;
  const d=p.mesh.position.distanceTo(heroPos.clone().setY(1));
  if(d<4.6)p.mesh.position.lerp(heroPos.clone().setY(1.3),dt*6);
  if(d<1.15){
   if(p.kind==='hp'){S.hp=clamp(S.hp+26,0,S.maxHp);floatText(heroPos.clone().setY(3),'+26','#4ade80',19)}
   if(p.kind==='rage'){S.rage=clamp(S.rage+34,0,100);floatText(heroPos.clone().setY(3),t('wrath')+' +','#fb923c',18)}
   if(p.kind==='shard'){S.shards+=3;floatText(heroPos.clone().setY(3),'◆ +3','#7dd3fc',18)}
   tone(880,.2,'sine',.05,1320);scene.remove(p.mesh);pickups.splice(i,1);updateHud();
  }else if(p.t>26){scene.remove(p.mesh);pickups.splice(i,1)}
 }
 /* companion arrows */
 for(let i=arrows.length-1;i>=0;i--){
  const a=arrows[i];
  if(!a.target||a.target.dead){scene.remove(a.mesh);arrows.splice(i,1);continue}
  const dest=a.target.group.position.clone().add(new THREE.Vector3(0,1.6*a.target.def.scale,0));
  const to=dest.clone().sub(a.mesh.position),d=to.length();
  a.mesh.position.addScaledVector(to.normalize(),dt*a.speed);
  burst(a.mesh.position,0xffd97a,1,.4,.4);
  if(d<.8){damageFoe(a.target,17,{stun:1.25});
   floatText(dest.clone().add(new THREE.Vector3(0,1.2,0)),'WREN ➶','#ffd97a',16);
   scene.remove(a.mesh);arrows.splice(i,1)}
 }
 /* bursts */
 for(let i=bursts.length-1;i>=0;i--){
  const b=bursts[i];b.life-=dt;
  const pos=b.pts.geometry.attributes.position;
  for(let j=0;j<b.v.length;j++){
   b.v[j][1]-=dt*7.5;
   pos.setXYZ(j,pos.getX(j)+b.v[j][0]*dt,pos.getY(j)+b.v[j][1]*dt,pos.getZ(j)+b.v[j][2]*dt);
  }
  pos.needsUpdate=true;b.pts.material.opacity=Math.max(0,b.life/.65);
  if(b.life<=0){scene.remove(b.pts);b.pts.geometry.dispose();bursts.splice(i,1)}
 }
}
function updateCamera(dt){
 let desired,look;
 if(!S.playing&&!S.over){
  const a=S.time*.09;
  desired=new THREE.Vector3(Math.sin(a)*17,6.5,20+Math.cos(a)*17);
  look=new THREE.Vector3(0,2.2,8);
 }else{
  const fwd=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));
  const right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
  const dist=S.boss&&!S.boss.dead?8.2:6.7;
  desired=heroPos.clone().addScaledVector(fwd,-dist).addScaledVector(right,1.25);
  desired.y=2.5+pitch*5.2;
  look=heroPos.clone().addScaledVector(fwd,9).addScaledVector(right,.55);
  look.y=2.05-pitch*2.4;
 }
 cam.position.lerp(desired,S.playing?Math.min(1,dt*9):Math.min(1,dt*2.2));
 if(cam.position.y<.65)cam.position.y=.65;
 if(S.shake>0){
  cam.position.x+=(Math.random()-.5)*S.shake*.55;
  cam.position.y+=(Math.random()-.5)*S.shake*.55;
  S.shake=Math.max(0,S.shake-dt*1.7);
 }
 cam.lookAt(look);
 /* compass */
 const deg=Math.atan2(-Math.sin(yaw),Math.cos(yaw))*180/Math.PI;
 $('compassStrip').style.transform=`translateX(${clamp(-deg*1.55,-230,230)}px)`;
}

/* ============ main loop ============ */
applyRealm(0,false);applyLang();updateHud();
const clock=new THREE.Clock();
function loop(){
 requestAnimationFrame(loop);
 const dt=Math.min(clock.getDelta(),.05);
 S.time+=dt;
 if(S.playing&&!S.paused){
  updateHero(dt);updateAxe(dt);updateFoes(dt);updateCompanion(dt);
  if(Math.floor(S.time*4)!==Math.floor((S.time-dt)*4))updateHud();
 }else{
  hero.hips.position.y=1.02+Math.sin(S.time*1.8)*.025;
  wren.hips.position.y=1.02+Math.sin(S.time*2.1)*.03;
  hero.armR.rotation.x=Math.sin(S.time*1.8)*.05;
 }
 updateWorld(dt);
 updateCamera(dt);
 ren.render(scene,cam);
}
loop();
addEventListener('resize',()=>{
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
 ren.setSize(innerWidth,innerHeight);
});

// Theme toggle: flips data-theme, persists the choice, keeps aria-pressed honest.
(function () {
  var btn = document.getElementById('themeToggle');
  if (!btn) return;
  var KEY = 'multiverse-riftbound-theme';
  function sync() {
    var dark = document.documentElement.dataset.theme === 'dark';
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    btn.textContent = dark ? 'Light theme' : 'Dark theme';
  }
  btn.addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try { window.localStorage.setItem(KEY, next); } catch (e) {}
    sync();
  });
  sync();
})();
