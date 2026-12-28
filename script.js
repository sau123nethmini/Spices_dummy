/* =====================================================================
   SUVANDA showcase
   1. Settings and products   <- edit these
   2. Page content            3. 3D models and jar
   4. Scroll story            5. Drying slider
   6. Cards, detail, powder transition
   ===================================================================== */
{
/* ---------- 1. Settings and products ---------- */
// WhatsApp number in international format, digits only, e.g. "94771234567".
// While empty, the buttons open WhatsApp and let the visitor choose a chat.
const WHATSAPP = "";

// soft = card colour, deep = hover/detail colour, on = text on deep, lab = [label, sun, text]
const PRODUCTS = [
  {id:"cinnamon",type:"spice",name:"Cinnamon",si:"කුරුඳු",soft:"#f6dccb",deep:"#c9652c",on:"#2a0716",lab:["#7a2a16","#f7b80c","#fff"],about:"Thin layers of bark rolled into quills. Sweet, light and warm.",uses:["Tea","Rice","Desserts"]},
  {id:"pepper",type:"spice",name:"Pepper",si:"ගම්මිරිස්",soft:"#e6e1e4",deep:"#f7b80c",on:"#360a20",lab:["#2c1420","#c81e2c","#fff"],about:"Whole black peppercorns with a sharp, clean heat.",uses:["Black curry","Eggs","Grilled meat"]},
  {id:"cardamom",type:"spice",name:"Cardamom",si:"එනසාල්",soft:"#e4efcf",deep:"#2f7a45",on:"#fff",lab:["#d6e58f","#17603f","#17341f"],about:"Green pods with a cool, sweet perfume. Crush just before use.",uses:["Milk tea","Biryani","Watalappan"]},
  {id:"clove",type:"spice",name:"Cloves",si:"කරාබු නැටි",soft:"#f7d3d3",deep:"#c81e2c",on:"#fff",lab:["#c81e2c","#f9a9c6","#fff"],about:"Dried flower buds. Strong and warm, so a few go a long way.",uses:["Yellow rice","Curry powder","Baking"]},
  {id:"mango",type:"fruit",name:"Mango",si:"අඹ",soft:"#ffe5bd",deep:"#ff9d1e",on:"#360a20",lab:["#ff9d1e","#c81e2c","#360a20"],about:"Soft, chewy strips of ripe mango.",uses:["Snacking","Muesli","Yoghurt"]},
  {id:"pineapple",type:"fruit",name:"Pineapple",si:"අන්නාසි",soft:"#fff2ae",deep:"#ffd21f",on:"#360a20",lab:["#ffd21f","#17603f","#17341f"],about:"Whole rings, tangy at first and then very sweet.",uses:["Snacking","Fruit cake","Cocktails"]},
  {id:"banana",type:"fruit",name:"Banana",si:"කෙසෙල්",soft:"#f7edcf",deep:"#f9a9c6",on:"#360a20",lab:["#fbe9a8","#c81e2c","#5b1230"],about:"Coins of ripe banana with a caramel taste.",uses:["Cereal","Trail mix","Baking"]},
  {id:"papaya",type:"fruit",name:"Papaya",si:"පැපොල්",soft:"#ffd9cc",deep:"#f0532d",on:"#2a0716",lab:["#f9a9c6","#f0532d","#5b1230"],about:"Bright, soft chunks with a mellow sweetness.",uses:["Snacking","Ice cream","Fruit salad"]},
  {id:"gourd",type:"veg",name:"Bitter gourd",si:"කරවිල",soft:"#dcefc6",deep:"#8fc93f",on:"#17341f",lab:["#17603f","#c4e36a","#fff"],about:"Crisp rings, ready to fry for a karawila sambol.",uses:["Sambol","Curry","Stir-fry"]},
  {id:"carrot",type:"veg",name:"Carrot",si:"කැරට්",soft:"#ffdfc4",deep:"#f27a1a",on:"#2a0716",lab:["#f27a1a","#17603f","#2a0716"],about:"Thin coins that turn tender in hot water.",uses:["Soup","Fried rice","Noodles"]},
  {id:"beet",type:"veg",name:"Beetroot",si:"බීට්රූට්",soft:"#f6d0df",deep:"#8f1747",on:"#fff",lab:["#8f1747","#f9a9c6","#fff"],about:"Deep red chips with an earthy, sweet taste.",uses:["Curry","Salad","Snacking"]},
  {id:"moringa",type:"veg",name:"Moringa",si:"මුරුංගා කොළ",soft:"#d3e8d8",deep:"#17603f",on:"#fff",lab:["#c4e36a","#17603f","#17341f"],about:"Murunga leaves dried on the stem, ready to crumble.",uses:["Mallung","Soup","Omelette"]}
];
// One entry per scroll stage: background, giant word colour, jar label
const STAGES = [
  {bg:"#f7b80c",word:"#d2232c",lab:["#360a20","#f7b80c","#fff","Island pantry","සුවඳ"]},
  {bg:"#c81e2c",word:"#8a0d1f",lab:["#f7b80c","#c81e2c","#360a20","Whole spices","කුළුබඩු"]},
  {bg:"#f9a9c6",word:"#ffdbe7",lab:["#ff9d1e","#c81e2c","#360a20","Dried fruits","පලතුරු"]},
  {bg:"#17603f",word:"#0d4229",lab:["#c4e36a","#17603f","#17341f","Dried vegetables","එළවළු"]},
  {bg:"#f7b80c",word:"#ffd65c",lab:["#360a20","#f7b80c","#fff","Island pantry","සුවඳ"]}
];

const $ = (q,r=document)=>r.querySelector(q), $$ = (q,r=document)=>[...r.querySelectorAll(q)];
const clamp = (v,a=0,b=1)=>Math.min(b,Math.max(a,v)), mix = (a,b,t)=>a+(b-a)*t;
const smooth = (v,a=0,b=1)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const waLink = t=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
let seed = 7; const rnd = ()=>{seed=(seed*16807)%2147483647;return seed/2147483647};

/* ---------- 2. Page content ---------- */
$$("[data-wa]").forEach(a=>{a.href=waLink(a.dataset.wa);a.target="_blank";a.rel="noopener"});
$$("[data-list]").forEach(ul=>ul.innerHTML=PRODUCTS.filter(p=>p.type===ul.dataset.list)
  .map(p=>`<li><button data-open="${p.id}">${p.name}<span lang="si">${p.si}</span></button></li>`).join(""));
const SPOTS = [[14,16],[84,12],[92,46],[8,52],[20,88],[80,86]];
const bits = (p,spots=SPOTS)=>p.bit?spots.map(([x,y],i)=>`<img class="bit" alt="" src="${p.bit}" style="left:${x}%;top:${y}%;--i:${i};--r:${i*67-90}deg">`).join(""):"";
const jarImg = p=>p.jar?`<img class="jar" alt="" src="${p.jar}">`:"";
$("#rail").innerHTML = PRODUCTS.map(p=>`<button class="card" data-open="${p.id}" data-type="${p.type}" style="--soft:${p.soft};--deep:${p.deep};--on:${p.on}"><strong>${p.name}</strong><span lang="si">${p.si}</span></button>`).join("");

const words = $$("#words b");
function fitWords(){words.forEach(w=>{w.style.fontSize="200px";w.style.fontSize=Math.min(200*innerWidth*.95/w.offsetWidth,innerHeight*.86)+"px"})}

/* ---------- 3. 3D models and jar ---------- */
const T = window.THREE;
let three = null;

function build3D(){
  const col = h=>new T.Color(h);
  const n3 = (x,y,z)=>Math.sin(x*3.1+y*1.7)*Math.sin(y*2.7-z*2.1)*Math.sin(z*3.3+x*1.3);
  // Move every point with fn, then colour it with cfn
  function shape(g,move,cfn){
    const p=g.attributes.position,c=new Float32Array(p.count*3),v=new T.Vector3(),o=new T.Vector3();
    for(let i=0;i<p.count;i++){o.fromBufferAttribute(p,i);v.copy(o);move&&move(v,o);p.setXYZ(i,v.x,v.y,v.z);const k=cfn(o,v);c[i*3]=k.r;c[i*3+1]=k.g;c[i*3+2]=k.b}
    g.setAttribute("color",new T.BufferAttribute(c,3));if(move)g.computeVertexNormals();return g}
  function merge(list){
    const gs=list.map(g=>g.index?g.toNonIndexed():g),out=new T.BufferGeometry();
    for(const [k,n] of [["position",3],["normal",3],["color",3]]){
      const a=new Float32Array(gs.reduce((s,g)=>s+g.attributes[k].array.length,0));let at=0;
      gs.forEach(g=>{a.set(g.attributes[k].array,at);at+=g.attributes[k].array.length});out.setAttribute(k,new T.BufferAttribute(a,n))}
    return out}
  const tone = (a,b)=>{const A=col(a),B=col(b);return t=>A.clone().lerp(B,clamp(t))};
  // Flat slice with wavy edge: used for fruit and vegetable rings
  function slice(rin,rout,thick,edge,buckle,cfn){
    const pts=[],N=9;for(let i=0;i<=N;i++)pts.push(new T.Vector2(mix(rin,rout,i/N),thick/2*(i==N?.4:1)));
    for(let i=N;i>=0;i--)pts.push(new T.Vector2(mix(rin,rout,i/N),-thick/2*(i==N?.4:1)));if(rin)pts.push(pts[0].clone());
    const g=new T.LatheGeometry(pts.reverse(),84);
    shape(g,(v)=>{const a=Math.atan2(v.z,v.x),r=Math.hypot(v.x,v.z)/rout,e=mix(1,edge(a),r);v.x*=e;v.z*=e;v.y+=buckle*r*r*Math.sin(a*3+1)+buckle*.35*Math.sin(a*7)*r},
      o=>cfn(Math.hypot(o.x,o.z)/rout,Math.atan2(o.z,o.x)));
    g.rotateX(Math.PI/2);return g}
  const M = {
    cinnamon(){const s=new T.Shape(),A=[],B=[];for(let i=0;i<=70;i++){const a=i/70*Math.PI*4.4,r=mix(.27,.07,i/70);A.push([Math.cos(a)*r,Math.sin(a)*r]);B.push([Math.cos(a)*(r-.027),Math.sin(a)*(r-.027)])}
      [...A,...B.reverse()].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));
      const g=new T.ExtrudeGeometry(s,{depth:1.7,steps:14,bevelEnabled:false});g.translate(0,0,-.85);const t=tone("#7d3614","#c97a3f");
      shape(g,null,o=>t(.45+.5*n3(o.x*9,o.y*9,o.z*1.2)+(Math.abs(o.z)>.84?.4:0)));g.rotateX(Math.PI/2);return g},
    pepper(){const g=new T.SphereGeometry(.24,40,28),t=tone("#120b0c","#5a4038");
      return shape(g,v=>v.multiplyScalar(1+.13*Math.abs(n3(v.x*17,v.y*17,v.z*17))-.05),o=>t(1.1*Math.abs(n3(o.x*17,o.y*17,o.z*17))))},
    cardamom(){const g=new T.SphereGeometry(.24,48,28),t=tone("#6f8f3a","#c3d68c");
      return shape(g,v=>{const y=v.y/.24,a=Math.atan2(v.z,v.x),k=(1+.09*Math.cos(a*3)+.035*Math.cos(a*18))*(1-.25*y*y);v.x*=k;v.z*=k;v.y*=2.1},o=>t(.5+.5*Math.cos(Math.atan2(o.z,o.x)*18)))},
    clove(){const t=tone("#4a2010","#8a4a26"),c=o=>t(.4+n3(o.x*14,o.y*7,o.z*14)),L=[];
      L.push(shape(new T.CylinderGeometry(.095,.05,.72,16,6),null,c));
      const b=new T.SphereGeometry(.125,20,14);b.translate(0,.47,0);const t2=tone("#8f5429","#c98a4e");L.push(shape(b,null,o=>t2(.5+n3(o.x*15,o.y*15,o.z*15))));
      for(let i=0;i<4;i++){const k=new T.ConeGeometry(.065,.24,10);k.translate(0,.12,0);k.rotateZ(-1);k.translate(.07,.34,0);k.rotateY(i*Math.PI/2);L.push(shape(k,null,c))}return merge(L)},
    mango(){const g=new T.SphereGeometry(1,64,32),t=tone("#e06d08","#ffb52e");
      return shape(g,v=>{const x=v.x;v.x*=.66;v.y*=.23*(1+.18*Math.sin(x*4+1));v.z=v.z*.06+.13*Math.sin(x*2.4)+.025*Math.sin(x*13+v.y*20)},o=>t(.55+.5*Math.sin(o.x*11+o.y*3)*.6))},
    papaya(){const g=new T.SphereGeometry(1,44,32),t=tone("#e23f16","#ff8a4d"),q=v=>Math.sign(v)*Math.pow(Math.abs(v),.42);
      return shape(g,v=>{const k=1+.09*n3(v.x*4,v.y*4,v.z*4);v.set(q(v.x)*.3*k,q(v.y)*.21*k,q(v.z)*.21*k)},o=>t(.5+n3(o.x*6,o.y*6,o.z*6)))},
    pineapple(){const a=col("#b8690c"),b=col("#ffd23a"),c=col("#f3a512");return slice(.17,.58,.12,q=>1+.08*Math.abs(Math.cos(q*7)),.055,(r,q)=>r>.94?a:b.clone().lerp(c,clamp(.4+.6*Math.sin(q*46)*(.4+r*.6))))},
    banana(){const rim=col("#b97a26"),f=tone("#f5db8c","#dba645"),d=col("#4d2a12");return slice(0,.4,.11,q=>1+.05*Math.sin(q*5),.03,(r,q)=>r>.93?rim:(r>.12&&r<.42&&Math.cos(q*3)>.72)?d:f(r*.9+.2*Math.sin(q*24)*r))},
    gourd(){const rim=col("#3f7d1f"),f=tone("#cfe08d","#86b83e");return slice(.2,.5,.13,q=>1+.13*Math.cos(q*10)+.04*Math.cos(q*23),.045,r=>r>.88?rim:f((r-.4)*1.8))},
    carrot(){const rim=col("#c44a08"),f=tone("#ffa63d","#f0700f");return slice(0,.4,.09,q=>1+.06*Math.sin(q*9)+.03*Math.sin(q*4),.06,(r,q)=>r>.92?rim:r<.42?f(.1+.3*Math.sin(q*12)*r):f(.75+.3*Math.sin(q*30)))},
    beet(){const A=col("#5e0a2c"),B=col("#b02a60");return slice(0,.46,.08,q=>1+.06*Math.sin(q*6),.07,r=>A.clone().lerp(B,.5+.5*Math.sin(r*27)))},
    moringa(){const L=[],t=tone("#2d6a22","#7fb341"),s=new T.CylinderGeometry(.014,.024,1.25,8);L.push(shape(s,null,()=>col("#7d9440")));
      const leaf=(x,y,rot,k)=>{const g=new T.SphereGeometry(1,20,14);shape(g,v=>{v.x*=.1*k;v.z=v.z*.014+.25*v.x*v.x*8;v.y*=.17*k},o=>t(.5+.5*o.y-Math.exp(-90*o.x*o.x)*.35));g.translate(0,.2*k,0);g.rotateZ(rot);g.translate(x,y,0);L.push(g)};
      for(let i=0;i<5;i++){const y=-.35+i*.2,k=1.1-i*.09;leaf(0,y,1.05,k);leaf(0,y+.05,-1.05,k)}leaf(0,.6,0,1);return merge(L)}
  };
  const GEO={};PRODUCTS.forEach(p=>GEO[p.id]=M[p.id]());
  const FILL={cinnamon:.5,pepper:.62,cardamom:.62,clove:.62,mango:.48,papaya:.62,pineapple:.58,banana:.66,gourd:.62,carrot:.66,beet:.6,moringa:.5};
  const CORE={spice:"#4a2212",fruit:"#d9790f",veg:"#4d6b1f"};
  const food=new T.MeshStandardMaterial({vertexColors:true,roughness:.62,envMapIntensity:.8,side:T.DoubleSide});

  // Same material for pieces inside a jar, but squeezed so nothing pokes through the glass
  const packed=food.clone();packed.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace("#include <project_vertex>",`
    vec4 mvPosition=instanceMatrix*vec4(transformed,1.);
    float lim=mix(.9,.73,clamp((mvPosition.y-.62)/.34,0.,1.)),far=length(mvPosition.xz);
    if(far>lim-.12)mvPosition.xz*=(lim-.12*exp(-(far-lim+.12)/.12))/far;
    mvPosition.y=clamp(mvPosition.y,-1.12,1.1);
    mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`)};
  function envFor(r){ // small light studio, so glass and metal have something to reflect
    const s=new T.Scene();s.background=col("#8c8078");
    const box=(x,y,z,w,h,d,i)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(i,i,i)}));m.position.set(x,y,z);s.add(m)};
    box(-6,2,3,.3,7,3,9);box(6,1,2,.3,8,1.2,7);box(0,7,0,7,.3,7,4);box(0,-6,0,9,.3,9,.4);
    const g=new T.PMREMGenerator(r),t=g.fromScene(s,.03).texture;g.dispose();return t}
  function lights(s){const k=new T.DirectionalLight("#fff4e0",2.1);k.position.set(-3,4,5);s.add(k,new T.AmbientLight("#fff",.55))}

  // Paint a jar label. The design is repeated on the front and the back.
  const LW=2048,LH=424;
  function label([bg,sun,ink,name,si]){
    const c=document.createElement("canvas");c.width=LW;c.height=LH;const x=c.getContext("2d");x.fillStyle=bg;x.fillRect(0,0,LW,LH);
    for(const cx of [0,LW/2,LW]){
      x.save();x.beginPath();x.rect(cx-LW/4,0,LW/2,LH);x.clip();x.translate(cx,LH);x.fillStyle=sun;
      x.save();x.beginPath();x.arc(0,0,118,Math.PI,0);x.fill();
      for(let i=0;i<=14;i++){x.save();x.rotate(-Math.PI/2+i*Math.PI/14);x.beginPath();x.moveTo(-9,-138);x.lineTo(9,-138);x.lineTo(20,-(i%2?186:210));x.lineTo(-20,-(i%2?186:210));x.fill();x.restore()}x.restore();
      x.fillStyle=ink;x.textAlign="center";x.font='800 172px "Gemunu Libre",sans-serif';x.fillText("Suvanda",0,-262,560);
      x.fillStyle=ink;const pw=430;x.fillStyle=bg;x.beginPath();x.roundRect(-pw/2,-112,pw,92,46);x.fill();
      x.fillStyle=ink;x.font='700 54px "Gemunu Libre",sans-serif';x.fillText(name,0,-62,pw-40);x.font='600 29px "Yaldevi",sans-serif';x.fillText(si,0,-31,pw-40);x.restore()}
    return c}
  const texOf=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=T.RepeatWrapping;return t};

  // Pieces packed against the inside of the glass, lowest first
  function filling(ids,core){
    const N=150,g=new T.Group(),slots=[];
    for(let i=0;i<N;i++)slots.push({y:mix(-1.0,.86,Math.pow(i/N,.95)),a:i*2.39996+rnd()*.5,id:i%ids.length,q:new T.Quaternion().setFromEuler(new T.Euler(rnd()*6.3,rnd()*6.3,rnd()*6.3)),f:rnd()});
    const ms=ids.map((id,k)=>{const m=new T.InstancedMesh(GEO[id],packed,slots.filter(s=>s.id==k).length);m.frustumCulled=false;g.add(m);return m});
    const cm=new T.Mesh(new T.CylinderGeometry(.62,.62,1,28),new T.MeshStandardMaterial({color:core,roughness:1}));g.add(cm);
    const mat=new T.Matrix4(),p=new T.Vector3(),s=new T.Vector3();let last=-1;
    g.level=l=>{if(l===last)return;last=l;g.visible=l>.004;const at=ids.map(()=>0);
      slots.forEach((o,i)=>{const k=clamp((l*(N+6)-i)/6),id=ids[o.id],sc=FILL[id]*(.85+.3*o.f)*k,rr=(o.y>.6?.5:.68)+.05*o.f-(FILL[id]>.6?0:.06);
        p.set(Math.cos(o.a)*rr,o.y+(1-k)*.5,Math.sin(o.a)*rr);s.setScalar(sc||1e-4);ms[o.id].setMatrixAt(at[o.id]++,mat.compose(p,o.q,s))});
      ms.forEach(m=>m.instanceMatrix.needsUpdate=true);const h=Math.max(.001,l*1.8);cm.scale.y=h;cm.position.y=-1.1+h/2};
    g.level(1);return g}

  const V=(x,y)=>new T.Vector2(x,y);
  const glassG=new T.LatheGeometry([V(0,-1.17),V(.8,-1.17),V(.9,-1.14),V(.945,-1.05),V(.95,-.9),V(.95,.66),V(.93,.78),V(.86,.9),V(.8,.98),V(.79,1.2)],72);
  const lidG=shape(new T.LatheGeometry([V(.8,0),V(.875,0),V(.885,.03),V(.875,.06),V(.875,.27),V(.855,.31),V(.8,.33),V(.72,.32),V(0,.32)],180),v=>{const r=Math.hypot(v.x,v.z);if(r>.86&&v.y>.05&&v.y<.28){const k=1+.012*Math.cos(Math.atan2(v.z,v.x)*60);v.x*=k;v.z*=k}},()=>col("#fff"));
  const labG=new T.CylinderGeometry(.962,.962,1.25,96,1,true);
  function jar(tex){
    const j=new T.Group();
    const gm=new T.MeshPhysicalMaterial({color:"#fff",transparent:true,opacity:.2,roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.5,depthWrite:false});
    const back=new T.Mesh(glassG,gm.clone());back.material.side=T.BackSide;back.material.opacity=.12;back.renderOrder=1;
    const front=new T.Mesh(glassG,gm);front.renderOrder=3;
    const lab=new T.Mesh(labG,new T.MeshStandardMaterial({map:tex,roughness:.55,envMapIntensity:.55,side:T.DoubleSide}));lab.rotation.y=Math.PI;lab.position.y=-.2;
    const lid=new T.Mesh(lidG,new T.MeshStandardMaterial({color:"#4b1230",metalness:.75,roughness:.28,envMapIntensity:1.5,side:T.DoubleSide}));lid.position.y=.98;
    j.add(back,front,lab,lid);j.lid=lid;return j}

  /* Main stage */
  const r=new T.WebGLRenderer({canvas:$("#stage"),alpha:true,antialias:true,powerPreference:"high-performance"});
  r.setPixelRatio(Math.min(devicePixelRatio,innerWidth<800?1.75:2));
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,60);cam.position.z=9.2;scene.environment=envFor(r);lights(scene);
  const root=new T.Group();scene.add(root);
  const labels=STAGES.map(s=>label(s.lab)),live=document.createElement("canvas");live.width=LW;live.height=LH;
  const lx=live.getContext("2d"),tex=texOf(live),J=jar(tex);root.add(J);
  const types=["spice","fruit","veg"],fills=types.map(t=>{const g=filling(PRODUCTS.filter(p=>p.type===t).map(p=>p.id),CORE[t]);J.add(g);return g});

  // Loose pieces that float around the jar and fly into it
  const RING=[[-2.75,1.35],[2.65,1.5],[-3.35,-.1],[3.3,.25],[-1.2,-1.95],[1.05,-2],[-1.5,1.9],[1.35,2],[-4,1.2],[4.05,1.35],[-4.1,-.45],[4.1,-.5]];
  const flyers=[];types.forEach((t,c)=>PRODUCTS.filter(p=>p.type===t).forEach((p,k)=>{for(let d=0;d<3;d++){
    const m=new T.Mesh(GEO[p.id],food),i=d*4+k,home=d==0?RING[(k*3+c)%12]:[(rnd()-.5)*9,(rnd()-.5)*4];
    m.userData={c,i,main:d==0,home:new T.Vector3(home[0],home[1],d==0?-.2+rnd()*.9:-1),rot:[rnd()*6,rnd()*6],sp:.15+rnd()*.3,size:.8+rnd()*.35};root.add(m);flyers.push(m)}}));
  const mouth=new T.Vector3(0,1.75,0),far=new T.Vector3(),tmp=new T.Vector3();
  function placeFlyer(m,s,t,narrow){
    const u=m.userData,c=u.c,h=tmp.copy(u.home);if(narrow){h.x*=.42;h.y*=1.12}
    if(!calm)h.y+=Math.sin(t*.7+u.i*1.9+c)*.09;
    far.copy(u.home).multiplyScalar(2.6);far.y+=u.home.y>=0?2:-2;
    let sc=u.size,vis=true;const lag=u.i/12*.35;
    const enter=k=>{if(k<.6){const q=smooth(k/.6);m.position.lerpVectors(m.position,mouth,q);m.position.y+=Math.sin(q*Math.PI)*.55;sc*=mix(1,.55,q)}else{const q=(k-.6)/.4;m.position.set(0,mix(mouth.y,.3,q*q),0);sc*=mix(.55,.36,q);vis=k<1}};
    if(s>=3.5){m.position.copy(h);vis=u.main&&(u.home.x>-1||u.home.y>1.6)}
    else if(s<c){m.position.copy(h).lerp(far,smooth(s*1.7));vis=u.main&&s<.65}
    else if(s<c+1){const p=s-c,k=clamp((p-.12-lag)/.5);if(c===0&&u.main)m.position.copy(h);else m.position.copy(far).lerp(h,smooth(p*3.4));vis=u.main||p>.02;if(vis)enter(k)}
    else{const e=clamp((s-c-1-.16-lag*.4)/.4);vis=e>0&&e<1;m.position.set(u.home.x*e*1.3,mix(.6,1.75,clamp(e*4))+e*e*4.5,u.home.z*e+e);sc*=mix(.36,.95,e)}
    m.visible=vis;m.scale.setScalar(sc*(narrow?.62:.86));const w=calm?0:t*u.sp;m.rotation.set(u.rot[0]*.12+w*.6+s*2,u.rot[1]*.2+w+s*3,u.rot[0])}

  let lastWipe="";
  function wipe(s){const a=Math.floor(s),k=smooth(s-a,.2,.75),key=a+":"+k.toFixed(3);if(key===lastWipe)return;lastWipe=key;
    lx.drawImage(labels[a],0,0);if(k>0&&labels[a+1]){const w=LW*k;lx.drawImage(labels[a+1],0,0,w,LH,0,0,w,LH)}tex.needsUpdate=true}
  let W=0,H=0;
  function size(){W=innerWidth;H=$("#stage").clientHeight||innerHeight;r.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
  function draw(s,t,mx,my){
    const f=s%1,a=Math.floor(s),narrow=W<800,end=smooth(s,3.5,4),hero=1-smooth(s,0,.6);
    const open=s<3?smooth(f,.05,.25)*(1-smooth(f,.82,.98)):0;
    J.rotation.y=s*Math.PI*2+mx*.35-.12+(calm?0:Math.sin(t*.5)*.08);J.rotation.x=my*.12+.09;J.rotation.z=-.2*hero+.14*end;
    J.lid.position.set(open*1.05,.98+open*.95,0);J.lid.rotation.z=-open*.7;
    fills[0].level(s<1?mix(.5,1,smooth(s,.5,.95)):s<3.5?1-smooth(s,1.12,1.5):.0);
    fills[1].level(s<2?smooth(s,1.5,1.95):s<3.5?1-smooth(s,2.12,2.5):0);
    fills[2].level(s<3.5?smooth(s,2.5,2.95):1);
    flyers.forEach(m=>placeFlyer(m,s,t,narrow));
    const base=narrow?Math.min(.72,W/H*1.35):1.12;root.scale.setScalar(base);
    root.position.set(narrow?0:end*Math.min(1.75,W/H*.95),(narrow?.92:.12)-(narrow?0:open*.28)+(calm?0:Math.sin(t*.9)*.04),0);
    wipe(s);r.render(scene,cam)}

  /* Photograph each product jar and ingredient once, for the cards */
  async function photos(){
    const pr=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true}),ps=new T.Scene();ps.environment=envFor(pr);lights(ps);
    const pc=new T.PerspectiveCamera(24,1,.1,40),shot=()=>new Promise(ok=>pr.domElement.toBlob(b=>ok(URL.createObjectURL(b)),"image/webp",.92));
    for(const p of PRODUCTS){
      const j=jar(texOf(label([...p.lab,p.name,p.si]))),fl=filling([p.id],CORE[p.type]);j.add(fl);j.rotation.set(.1,-.1,0);ps.add(j);
      pr.setSize(560,720);pc.aspect=560/720;pc.position.z=7;pc.updateProjectionMatrix();pr.render(ps,pc);p.jar=await shot();ps.remove(j);
      const m=new T.Mesh(GEO[p.id],food);m.rotation.set(.35,.45,.5);const b=new T.Box3().setFromObject(m),q=b.getBoundingSphere(new T.Sphere());m.position.sub(q.center);ps.add(m);
      pr.setSize(300,300);pc.aspect=1;pc.position.z=q.radius/Math.sin(Math.PI/15);pc.updateProjectionMatrix();pr.render(ps,pc);p.bit=await shot();ps.remove(m);
      const card=$(`.card[data-open="${p.id}"]`);card.insertAdjacentHTML("beforeend",bits(p)+jarImg(p));
      await new Promise(ok=>setTimeout(ok,20))}
    pr.dispose();pr.forceContextLoss()}
  size();return {draw,size,photos}
}

/* ---------- 4. Scroll story ---------- */
const stageEls=$$("[data-stage]"),toneEls=$$("[data-tone]");
let stops=[],s=0,target=0,mx=0,my=0,tx=0,ty=0;
function measure(){
  stops=stageEls.map(e=>({top:e.offsetTop,end:e.offsetTop+Math.max(0,e.offsetHeight-innerHeight)}));
  fitWords();three&&three.size()}
function stageAt(y){
  for(let i=0;i<stops.length-1;i++){const a=stops[i],b=stops[i+1];if(y<=a.end)return i;
    if(y<b.top){ if(i===3)return y>$("#products").offsetTop-innerHeight*.2?4:3; return i+(y-a.end)/(b.top-a.end)}}
  return stops.length-1}
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const blend=(a,b,t)=>{a=hex(a);b=hex(b);return `rgb(${a.map((v,i)=>Math.round(mix(v,b[i],t)))})`};
const leaving=$$(".hero-in,.harvest .pin").slice(0,3);
let then=0;
function frame(ms){
  requestAnimationFrame(frame);const dt=Math.min(.25,(ms-then)/1000);then=ms;const y=scrollY;target=stageAt(y);
  if(calm||Math.abs(target-s)>1.5)s=target;else s+=(target-s)*(1-Math.exp(-dt*7));if(Math.abs(target-s)<.0005)s=target;
  mx+=(tx-mx)*.06;my+=(ty-my)*.06;
  const tone=toneEls.find(e=>{const b=e.getBoundingClientRect();return b.top<=40&&b.bottom>40});$("#top").classList.toggle("light",tone?tone.dataset.tone==="light":true);
  // The solid drying and product sections hide the stage, so rest while they fill the screen
  const d=$("#drying").getBoundingClientRect(),p=$("#products").getBoundingClientRect();if(d.top<=0&&p.bottom>=innerHeight)return;
  const a=Math.min(3,Math.floor(s)),f=s-a,rise=$("#bg i");$("#bg").style.background=STAGES[a].bg;rise.style.background=STAGES[a+1].bg;rise.style.transform=`translateY(${(1-f)*106}%)`;
  words.forEach((w,i)=>{const k=s-i,on=Math.abs(k)<.98;w.style.visibility=on?"visible":"hidden";if(on){w.style.color=STAGES[i].word;w.style.transform=`translate(-50%,-50%) translate(${-mx*14}px,${-Math.sign(k)*smooth(Math.abs(k))*innerHeight}px) rotate(${k*-7}deg)`}});
  // Text fades as it leaves, so it never runs into the jar or the header
  const narrow=innerWidth<800;leaving.forEach((e,i)=>{const o=1-smooth(target-i,narrow?.12:.45,narrow?.36:.72);e.style.opacity=o;e.style.visibility=o?"":"hidden"});
  if(three&&$("#detail").hidden)three.draw(s,ms/1000,mx,my)}
addEventListener("pointermove",e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1},{passive:true});
let lastW=innerWidth;addEventListener("resize",()=>{if(innerWidth!==lastW||innerWidth>800){lastW=innerWidth;measure()}});

/* ---------- 5. Drying slider ---------- */
const ring=$("#ring"),rx=ring.getContext("2d"),dry=$("#dry");let d0=0,dT=0,drops=[],touched=false,ringOn=false;
function drawRing(){
  const S=ring.clientWidth,k=Math.min(devicePixelRatio,2);if(ring.width!==Math.round(S*k)){ring.width=ring.height=Math.round(S*k)}
  rx.setTransform(k,0,0,k,0,0);rx.clearRect(0,0,S,S);const c=S/2,R=S*.43*mix(1,.74,d0),D=d0;
  const edge=a=>1+.05*Math.abs(Math.cos(a*8))+D*(.05*Math.sin(a*5+1)+.035*Math.sin(a*11)+.02*Math.sin(a*19));
  const path=(r,w)=>{rx.beginPath();for(let i=0;i<=180;i++){const a=i/180*Math.PI*2,q=r*(w?edge(a):1+D*.09*Math.sin(a*4));rx.lineTo(c+Math.cos(a)*q,c+Math.sin(a)*q)}rx.closePath()};
  rx.fillStyle="#1f0411";rx.save();rx.translate(S*.018,S*.03);path(R*1.01,1);rx.fill();rx.restore();
  path(R,1);rx.fillStyle=blend("#e8a90c","#8f4708",D);rx.fill();path(R*.945,1);
  const g=rx.createRadialGradient(c,c,R*.25,c,c,R);g.addColorStop(0,blend("#fff3a0","#e09a2a",D));g.addColorStop(.55,blend("#ffe04a","#d2800f",D));g.addColorStop(1,blend("#ffd021","#b8620a",D));rx.fillStyle=g;rx.fill();
  rx.save();rx.clip();rx.lineCap="round";
  for(let i=0;i<150;i++){const a=i/150*Math.PI*2,h=Math.sin(i*12.9)*.5+.5,h2=Math.sin(i*78.2)*.5+.5,b=D*.07*Math.sin(i*3);rx.strokeStyle=i%3?blend("#fff6b8","#eeb04a",D):blend("#f0b400","#7d3c06",D);rx.globalAlpha=.3+D*.3;rx.lineWidth=1+h*3;
    rx.beginPath();rx.moveTo(c+Math.cos(a)*R*(.3+h*.12),c+Math.sin(a)*R*(.3+h*.12));rx.quadraticCurveTo(c+Math.cos(a+b)*R*.62,c+Math.sin(a+b)*R*.62,c+Math.cos(a)*R*(.7+h2*.24),c+Math.sin(a)*R*(.7+h2*.24));rx.stroke()}
  rx.globalAlpha=(1-D)*.75;rx.strokeStyle="#fff";rx.lineWidth=S*.014;for(const [a,b,q] of [[3.5,4.2,.84],[4.35,4.5,.84],[.5,.95,.5]]){rx.beginPath();rx.arc(c,c,R*q,a,b);rx.stroke()}
  rx.restore();rx.globalAlpha=1;path(R*.27,0);rx.fillStyle="#360a20";rx.fill();rx.strokeStyle=blend("#e8b010","#8f4708",D);rx.lineWidth=S*.01;rx.stroke();
  drops=drops.filter(p=>p.l>0);for(const p of drops){p.l-=.016;p.y-=p.v;p.x+=Math.sin(p.l*9)*.4;rx.globalAlpha=clamp(p.l*1.6);rx.fillStyle="#bfe9ff";rx.beginPath();rx.arc(p.x,p.y,p.r,0,7);rx.moveTo(p.x-p.r*.94,p.y-p.r*.35);rx.quadraticCurveTo(p.x-p.r*.2,p.y-p.r*1.5,p.x,p.y-p.r*2.3);rx.quadraticCurveTo(p.x+p.r*.2,p.y-p.r*1.5,p.x+p.r*.94,p.y-p.r*.35);rx.fill()}rx.globalAlpha=1;
  return [S,c,R]}
function dryText(){const g=mix(1000,140/.82,d0);$("#grams").textContent=Math.round(g/10)*10+" g";$("#water").textContent=Math.round((1-140/g)*100)+"% water"}
function dryLoop(){
  if(!ringOn)return;const gap=dT-d0;d0=calm?dT:d0+gap*(touched?.16:.022);if(Math.abs(dT-d0)<.002)d0=dT;
  const [S,c,R]=drawRing();if(!calm&&gap>.012)for(let i=0;i<2;i++){const a=Math.random()*6.3,q=R*(.4+Math.random()*.6);drops.push({x:c+Math.cos(a)*q,y:c+Math.sin(a)*q,r:S*(.006+Math.random()*.012),v:S*(.003+Math.random()*.004),l:1})}
  if(!touched)dry.value=d0*100;dryText();requestAnimationFrame(dryLoop)}
dry.addEventListener("input",()=>{touched=true;dT=dry.value/100});
new IntersectionObserver(([e])=>{const was=ringOn;ringOn=e.isIntersecting;if(ringOn&&!was)dryLoop();if(e.intersectionRatio>.6&&!touched)dT=1},{threshold:[0,.65]}).observe(ring);

/* ---------- 6. Cards, detail, powder transition ---------- */
const rail=$("#rail"),pill=$("#pill"),detail=$("#detail");
$$(".filters button").forEach(b=>b.onclick=()=>{$$(".filters button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  $$(".card").forEach(c=>c.hidden=b.dataset.f!=="all"&&c.dataset.type!==b.dataset.f);$$(".card").forEach(c=>c.style.display=c.hidden?"none":"");rail.scrollTo({left:0});pickCard()});
const slide=d=>rail.scrollBy({left:d*rail.clientWidth*.75,behavior:calm?"auto":"smooth"});
$("#prev").onclick=()=>slide(-1);$("#next").onclick=()=>slide(1);
rail.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();slide(e.key==="ArrowRight"?1:-1)}});
rail.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;pill.style.opacity=e.target.closest(".card")?1:0;pill.style.transform=`translate(${Math.min(e.clientX+16,innerWidth-150)}px,${e.clientY+14}px)`});
rail.addEventListener("pointerleave",()=>pill.style.opacity=0);
// On touch screens the card nearest the middle blooms by itself
const touch=matchMedia("(hover:none)").matches;
function pickCard(){if(!touch)return;const m=innerWidth/2;let best,bd=1e9;$$(".card").forEach(c=>{const b=c.getBoundingClientRect(),d=Math.abs(b.left+b.width/2-m);c.classList.remove("on");if(b.width&&d<bd){bd=d;best=c}});best&&best.classList.add("on")}
let pk;rail.addEventListener("scroll",()=>{clearTimeout(pk);pk=setTimeout(pickCard,90)},{passive:true});

const pow=$("#powder"),px=pow.getContext("2d");let busy=false;
function powder(color,swap){ // a cloud of spice powder crosses the screen; the page changes behind it
  if(busy)return;if(calm){swap();return}busy=true;
  const W=pow.width=innerWidth,H=pow.height=innerHeight,t0=performance.now(),D=1150;let done=false;
  const puff=Array.from({length:46},(_,i)=>({y:i/45*H,r:H*(.05+Math.random()*.09),o:Math.random()*90})),dust=Array.from({length:420},()=>({y:Math.random()*H,o:(Math.random()**2)*W*.3,r:.8+Math.random()*3.4,w:Math.random()*6}));
  const step=now=>{const t=clamp((now-t0)/D),L=W*1.7,lead=mix(-W*.2,L,smooth(t,0,.62)),tail=mix(-W*.45,W*1.3,smooth(t,.42,1));
    if(!done&&t>.5){done=true;swap()}px.clearRect(0,0,W,H);px.fillStyle=color;
    const bow=y=>Math.sin(y/H*Math.PI)*W*.09;px.beginPath();for(let i=0;i<=20;i++)px.lineTo(lead+bow(i/20*H),i/20*H);for(let i=20;i>=0;i--)px.lineTo(tail+bow(i/20*H),i/20*H);if(lead>tail)px.fill();
    px.beginPath();for(const p of puff)for(const e of [lead,tail]){const x=e+bow(p.y)+(e===lead?p.o*.4:-p.o*.4);px.moveTo(x+p.r,p.y);px.arc(x,p.y,p.r,0,7)}px.fill();
    px.beginPath();for(const p of dust){const y=p.y+Math.sin(t*8+p.w)*18;for(const x of [lead+bow(p.y)+40+p.o,tail+bow(p.y)-40-p.o]){px.moveTo(x+p.r,y);px.arc(x,y,p.r,0,7)}}px.fill();
    if(t<1)requestAnimationFrame(step);else{px.clearRect(0,0,W,H);busy=false}};
  requestAnimationFrame(step)}

let current=null,from=null;
function show(p){current=p;detail.style.setProperty("--deep",p.deep);detail.style.setProperty("--on",p.on);
  $("#d-pic").innerHTML=bits(p,[[16,18],[84,14],[90,58],[10,62],[26,94],[76,92]])+jarImg(p);
  $("#d-name").textContent=p.name;$("#d-si").textContent=p.si;$("#d-about").textContent=p.about;$("#d-uses").innerHTML=p.uses.map(u=>`<li>${u}</li>`).join("");
  Object.assign($("#d-wa"),{href:waLink(`Hello Suvanda, I would like to ask about ${p.name}.`),target:"_blank",rel:"noopener"});detail.scrollTop=0}
const rest=[$("#main"),$("#top"),$("#foot")];
document.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(!b||busy)return;const p=PRODUCTS.find(x=>x.id===b.dataset.open);from=b;pill.style.opacity=0;
  powder(p.lab[0],()=>{show(p);detail.hidden=false;rest.forEach(x=>x.inert=true);document.documentElement.style.overflow="hidden";$("#d-close").focus({preventScroll:true})})});
function shut(){if(detail.hidden||busy)return;powder("#f7b80c",()=>{detail.hidden=true;rest.forEach(x=>x.inert=false);document.documentElement.style.overflow="";from&&from.focus({preventScroll:true})})}
$("#d-close").onclick=shut;addEventListener("keydown",e=>{if(e.key==="Escape")shut()});
$("#d-next").onclick=()=>{const p=PRODUCTS[(PRODUCTS.indexOf(current)+1)%PRODUCTS.length];powder(p.lab[0],()=>show(p))};

/* ---------- Start ---------- */
measure();drawRing();requestAnimationFrame(frame);
const fonts=Promise.all(['800 40px "Gemunu Libre"','700 40px "Gemunu Libre"','600 20px "Yaldevi"'].map(f=>document.fonts.load(f,"Suvanda සුවඳ"))).catch(()=>{});
Promise.race([fonts,new Promise(ok=>setTimeout(ok,3500))]).then(async()=>{
  fitWords();
  if(T)try{three=build3D();measure();await three.photos()}catch(err){console.warn("3D is not available, showing the flat version.",err)}
  pickCard()});
addEventListener("load",measure);
}
