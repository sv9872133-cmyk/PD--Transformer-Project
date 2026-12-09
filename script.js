function show(id, el){
 document.querySelectorAll('.sec').forEach(s=>s.style.display='none');
 document.getElementById(id).style.display='block';
 document.querySelectorAll('.sidebar a').forEach(a=>a.classList.remove('active'));
 el.classList.add('active');
}
let cv=document.getElementById('cv'), ctx=cv.getContext('2d');
let sensors=[[50,50],[550,50],[550,310],[50,310]];
let pd=null, guess=null;
const v=140000; // 1400 m/s = 140000 cm/s

function draw(){
 ctx.clearRect(0,0,600,360);
 ctx.strokeRect(50,50,500,260); // transformer tank
 ctx.fillStyle='black';
 sensors.forEach((s,i)=>{ctx.beginPath();ctx.arc(s[0],s[1],8,0,7);ctx.fill();ctx.fillText('S'+(i+1),s[0]-8,s[1]-15);});
 if(pd){ // show waves but not PD location? for student we hide, for demo show faint
  ctx.fillStyle='blue';ctx.fillText('PD Hidden',10,20);
 }
 if(guess){ctx.fillStyle='red';ctx.beginPath();ctx.arc(guess[0],guess[1],6,0,7);ctx.fill();}
}
function genPD(){
 pd=[100+Math.random()*400, 100+Math.random()*160];
 guess=null;
 let ts=sensors.map(s=>Math.hypot(pd[0]-s[0],pd[1]-s[1])/v);
 document.getElementById('tinfo').innerHTML=`Arrival Times (ms): T1=${(ts[0]*1000).toFixed(3)}, T2=${(ts[1]*1000).toFixed(3)}, T3=${(ts[2]*1000).toFixed(3)}, T4=${(ts[3]*1000).toFixed(3)}<br>TDOA wrt S1: ${( (ts[1]-ts[0])*1000).toFixed(3)}, ${( (ts[2]-ts[0])*1000).toFixed(3)}, ${( (ts[3]-ts[0])*1000).toFixed(3)} ms`;
 document.getElementById('einfo').innerHTML='';
 draw();
}
cv.onclick=e=>{
 let r=cv.getBoundingClientRect();
 guess=[e.clientX-r.left, e.clientY-r.top];
 draw();
};
function checkErr(){
 if(!pd||!guess){alert('Pehle Generate PD karo aur canvas pe guess click karo');return;}
 let err=Math.hypot(pd[0]-guess[0],pd[1]-guess[1]);
 document.getElementById('einfo').innerHTML=`<b>Actual PD:</b> (${pd[0].toFixed(1)}, ${pd[1].toFixed(1)}) | <b>Error:</b> ${err.toFixed(1)} pixels ~ ${(err*0.5).toFixed(1)} cm`;
 // show actual
 ctx.fillStyle='green';ctx.beginPath();ctx.arc(pd[0],pd[1],8,0,7);ctx.fill();ctx.fillText('Actual PD',pd[0]+10,pd[1]);
}
draw();
