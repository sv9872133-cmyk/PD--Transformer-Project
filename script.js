let scene, camera, renderer, pdMesh, windings=[];
let sensors=[];

function init(){
 scene = new THREE.Scene();
 scene.background = new THREE.Color(0x0a2a4a);
 camera = new THREE.PerspectiveCamera(60, 600/400, 0.1, 100);
 camera.position.set(6,5,8);
 camera.lookAt(0,0,0);
 renderer = new THREE.WebGLRenderer({canvas: document.getElementById('canvas3d')});
 renderer.setSize(600,400);

 // Transformer Oil - Blue Transparent Box
 let tank = new THREE.Mesh(new THREE.BoxGeometry(4,2.5,2.2),
 new THREE.MeshBasicMaterial({color:0x1e6fb8, transparent:true, opacity:0.35}));
 scene.add(tank);

 // Windings - 3 Yellow Cylinders
 [-1.2,0,1.2].forEach(x=>{
   let w = new THREE.Mesh(new THREE.CylinderGeometry(0.45,0.45,1.8,20),
   new THREE.MeshBasicMaterial({color:0xffc107}));
   w.position.set(x,0,0); scene.add(w); windings.push(w);
 });

 // Sensors - 4 Green Spheres
 let pos=[[-2,1.2,1],[2,1.2,1],[2,-1.2,-1],[-2,-1.2,-1]];
 pos.forEach(p=>{
   let s=new THREE.Mesh(new THREE.SphereGeometry(0.18,16,16),
   new THREE.MeshBasicMaterial({color:0x00e676}));
   s.position.set(p[0],p[1],p[2]); scene.add(s); sensors.push(s);
 });

 // PD Source - Red Sphere
 pdMesh = new THREE.Mesh(new THREE.SphereGeometry(0.25,16,16),
 new THREE.MeshBasicMaterial({color:0xff1744}));
 pdMesh.position.set(0,0,0); scene.add(pdMesh);

 animate();
}
function animate(){ requestAnimationFrame(animate); renderer.render(scene,camera); }

function updatePD(){
 let x=parseFloat(document.getElementById('xSlider').value);
 let y=parseFloat(document.getElementById('ySlider').value);
 let z=parseFloat(document.getElementById('zSlider').value);
 pdMesh.position.set(x,y,z);
 document.getElementById('xVal').innerText=x;
 document.getElementById('yVal').innerText=y;
 document.getElementById('zVal').innerText=z;
 document.getElementById('coords').innerText=`(${x}, ${y}, ${z})`;
}
['xSlider','ySlider','zSlider'].forEach(id=>{
 document.getElementById(id).addEventListener('input', updatePD);
});

function randomPD(){
 document.getElementById('xSlider').value=(Math.random()*3-1.5).toFixed(1);
 document.getElementById('ySlider').value=(Math.random()*1.6-0.8).toFixed(1);
 document.getElementById('zSlider').value=(Math.random()*2-1).toFixed(1);
 updatePD();
 document.getElementById('status').innerText='Random PD Location Generated!';
}
function simulatePD(){
 let p=pdMesh.position;
 let v=1400;
 let times=sensors.map(s=>{
   let d=Math.sqrt((p.x-s.position.x)**2+(p.y-s.position.y)**2+(p.z-s.position.z)**2);
   return (d/v*1000).toFixed(2);
 });
 document.getElementById('status').innerHTML=`PD Detected!<br>T1=${times[0]}ms, T2=${times[1]}ms, T3=${times[2]}ms, T4=${times[3]}ms<br>Localised at (${p.x.toFixed(1)}, ${p.y.toFixed(1)}, ${p.z.toFixed(1)}) using TDOA`;
}
init();
