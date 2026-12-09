// 3D Simulation using Three.js - PD Localisation
let scene, camera, renderer, pdMesh, sensors=[];
let pdPos = {x:0,y:0,z:0};
let guessPos = null;

function init3D(){
 scene = new THREE.Scene();
 scene.background = new THREE.Color(0xf2f2f2);
 camera = new THREE.PerspectiveCamera(60, 600/400, 0.1, 100);
 camera.position.set(6,5,8);
 camera.lookAt(0,0,0);
 renderer = new THREE.WebGLRenderer({canvas: document.getElementById('canvas3d')});
 renderer.setSize(600,400);

 // Transformer Tank - 3D Box
 let tank = new THREE.Mesh(new THREE.BoxGeometry(4,2.5,2.5),
 new THREE.MeshBasicMaterial({color:0x9db8c9, wireframe:false, transparent:true, opacity:0.5}));
 scene.add(tank);
 let edges = new THREE.LineSegments(new THREE.EdgesGeometry(tank.geometry),
 new THREE.LineBasicMaterial({color:0x0a6eb5}));
 scene.add(edges);

 // 4 Sensors - red spheres on corners
 let pos=[[-2,1.2,1.2],[2,1.2,1.2],[2,-1.2,-1.2],[-2,-1.2,-1.2]];
 pos.forEach((p,i)=>{
   let s=new THREE.Mesh(new THREE.SphereGeometry(0.18,16,16),
   new THREE.MeshBasicMaterial({color:0xff0000}));
   s.position.set(p[0],p[1],p[2]); scene.add(s); sensors.push(s);
 });
 animate();
}
function animate(){ requestAnimationFrame(animate); renderer.render(scene,camera); }

function genPD(){
 pdPos={x:(Math.random()*3-1.5), y:(Math.random()*1.5-0.75), z:(Math.random()*1.5-0.75)};
 // TDOA calculation
 let v=1400; // m/s
 let times = sensors.map(s=>{
   let d=Math.sqrt((pdPos.x-s.position.x)**2+(pdPos.y-s.position.y)**2+(pdPos.z-s.position.z)**2);
   return d/v;
 });
 document.getElementById('tinfo').innerHTML=
 `Arrival: T1=${(times[0]*1000).toFixed(2)}ms, T2=${(times[1]*1000).toFixed(2)}ms, T3=${(times[2]*1000).toFixed(2)}ms, T4=${(times[3]*1000).toFixed(2)}ms`;
 document.getElementById('einfo').innerHTML='PD generate ho gaya (hidden). Ab apna guess lagao.';
 if(pdMesh) scene.remove(pdMesh);
}

function showPD(){
 if(pdMesh) scene.remove(pdMesh);
 pdMesh=new THREE.Mesh(new THREE.SphereGeometry(0.25,16,16),
 new THREE.MeshBasicMaterial({color:0x00c853}));
 pdMesh.position.set(pdPos.x,pdPos.y,pdPos.z);
 scene.add(pdMesh);
 document.getElementById('einfo').innerHTML=`Actual PD: X=${pdPos.x.toFixed(2)}, Y=${pdPos.y.toFixed(2)}, Z=${pdPos.z.toFixed(2)}`;
}
