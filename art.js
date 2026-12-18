// Draw the responsive illustrations once per size, with no animation loop.
function draw(canvas) {
  const {width:w,height:h}=canvas.getBoundingClientRect();
  const d=Math.min(window.devicePixelRatio||1,2);
  canvas.width=w*d; canvas.height=h*d;
  const ctx=canvas.getContext('2d');
  ctx.scale(d,d);
  function path(points,color,fill=false,weight=1){
    ctx.beginPath();
    points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.lineWidth=weight;
    if(fill){ctx.fillStyle=color;ctx.fill()}
    else{ctx.strokeStyle=color;ctx.stroke()}
  }
  const type=canvas.dataset.type;
  if(!type){
    const mobile=w<=760;
    const base=mobile?h-135:h*.54;
    const amp=mobile?85:h*.35;
    const start=mobile?0:w*.36;
    for(let j=0;j<85;j++){
      const t=j/84;
      for(let x=start;x<w;x+=5){
        const u=(x-start)/(w-start);
        const y=base+amp*(.61*Math.sin(7*u+2*t)+.56*Math.cos(4*u-2*t)+.9*(t-.5));
        ctx.fillStyle='rgba(103,203,255,'+((mobile?.65:Math.min(1,u*2))*(.22+.55*t))+')';
        ctx.fillRect(x,y,1.5,1.5);
      }
    }
    return;
  }
  ctx.scale(w/400,h/205);
  if(type==='youtube'){
    for(let i=-32;i<=32;i++){
      const x=200+i*6;
      const a=9+Math.abs(Math.cos(i*.21)*Math.sin(i*.73)*63)+15*Math.cos(i*.15)**2;
      ctx.fillStyle=i%3?'#4395be':'#83e4ff';
      ctx.fillRect(x-1.5,103-a,3,2*a);
    }
    ctx.fillStyle='#081b2c';ctx.beginPath();ctx.arc(200,103,49,0,7);ctx.fill();
    path([[188,81],[222,103],[188,125]],'#a6ebff',true);
  }else if(type==='axa'){
    // Side profile with a highlighted damage region.
    for(let x=0;x<400;x+=12)for(let y=0;y<205;y+=12){ctx.fillStyle='#454266';ctx.fillRect(x,y,1.4,1.4)}
    const line='#d7ceff';
    path([[49,139],[43,116],[53,94],[95,86],[138,56],[169,51],[229,52],[282,87],[338,100],[355,116],[354,136],[327,140],[49,139]],line,false,3);
    path([[110,88],[146,62],[223,62],[265,88],[110,88]],line,false,2);
    path([[185,60],[185,137],[246,137],[250,92]],line);
    for(const x of [107,291])for(const r of [28,25,12,8]){ctx.beginPath();ctx.arc(x,138,r,0,7);ctx.fillStyle=r===28||r===12?line:'#201f3d';ctx.fill()}
    path([[265,94],[304,99],[319,109],[306,117],[283,109],[261,117],[249,105]],'#ffad80',true);
    ctx.strokeStyle='#ffad80';ctx.setLineDash([5,4]);ctx.strokeRect(241,80,86,48);
    path([[284,80],[309,47],[360,47]],'#ffad80',false,2);
  }else{
    for(let j=2;j>=0;j--){
      const y=54+j*47;
      const top=[[200,y-42],[310,y],[200,y+42],[90,y],[200,y-42]];
      path([[90,y],[90,y+10],[200,y+52],[310,y+10],[310,y],[200,y+42]],'#27776b',true);
      path(top,['#94eed1','#4abeac','#299888'][j],true);
      for(let i=1;i<5;i++){
        for(const sign of [-1,1])path([[200+sign*i*22,y-42+i*8.4],[200+sign*(i*22-110),y+i*8.4]],'#145a55',false,1);
      }
    }
  }
}
const observer=new ResizeObserver(entries=>entries.forEach(entry=>draw(entry.target)));
document.querySelectorAll('canvas').forEach(canvas=>observer.observe(canvas));
