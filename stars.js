function initStars(){
  const canvas=document.getElementById('stars'),ctx=canvas.getContext('2d');
  let stars=[];
  function resize(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;}
  function mk(){stars=[];for(let i=0;i<200;i++)stars.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*.9+.15,speed:Math.random()*.003+.001,phase:Math.random()*Math.PI*2});}
  function draw(t){ctx.clearRect(0,0,canvas.width,canvas.height);for(let s of stars){const a=.08+.42*Math.sin(t*s.speed+s.phase);ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle=`hsla(275,60%,80%,${a})`;ctx.fill();}}
  function loop(t){draw(t);requestAnimationFrame(loop);}
  resize();mk();loop(0);
  window.addEventListener('resize',()=>{resize();mk();});
}
