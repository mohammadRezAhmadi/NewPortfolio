// Decorative Canvas layers embedded in actual content, never a separate demo.
// All motion is visibility-gated and frame-limited. Touch & reduced-motion
// users see a static pattern, and links/content have independent semantics.
export function initIntegratedMotion(reducedMotion) {
  const fine = window.matchMedia('(pointer: fine) and (hover: hover)');
  const canvases = [...document.querySelectorAll('canvas[data-field]')];
  let instances=[], raf=0, last=0;
  let time=0;
  const active=()=>!reducedMotion.matches&&fine.matches&&!document.hidden;
  function paint(field, dt=0) {
    const {ctx,w,h,kind,pointer,points}=field;
    if(!w||!h)return;
    const animated=active();
    ctx.clearRect(0,0,w,h);
    const scale=kind==='hero'?.65:kind==='experience'?.48:1;
    const range=kind==='experience'?115:155;
    const px=pointer.x,py=pointer.y;
    const usePointer=animated&&pointer.on;
    const proximity=(x,y)=>usePointer?Math.max(0,1-Math.hypot(x-px,y-py)/range):0;
    for(const p of points){
      let dx=0,dy=0;
      const d=proximity(p.x,p.y);
      if(d>0){
        const dist=Math.max(1,Math.hypot(p.x-px,p.y-py));
        dx=(p.x-px)/dist*d*22;dy=(p.y-py)/dist*d*22;
      }
      const wave=animated?Math.sin(time*.00125+p.seed)*2.1:0;
      const x=p.x+dx,y=p.y+dy+wave;
      const warm=Math.sin(p.seed*.8)>0.36;
      const color=warm?'235,174,132':'111,150,255';
      const alpha=scale*(.15+d*.65);
      ctx.beginPath();ctx.fillStyle=`rgba(${color},${alpha})`;ctx.arc(x,y,1+d*1.35,0,Math.PI*2);ctx.fill();
      if(d>.15){
        ctx.strokeStyle=`rgba(${color},${d*.24*scale})`;ctx.lineWidth=.75;
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(px,py);ctx.stroke();
      }
    }
    if(usePointer){
      const glow=ctx.createRadialGradient(px,py,0,px,py,range);
      glow.addColorStop(0,`rgba(102,136,250,${scale*.12})`);glow.addColorStop(1,'rgba(102,136,250,0)');
      ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    }
  }
  function schedule(){if(!raf&&active()&&instances.some(f=>f.visible&&(f.kind==='hero'||f.pointer.on)))raf=requestAnimationFrame(loop)}
  function loop(now){
    raf=0;
    if(!active()){last=0;return;}
    if(now-last>=30){time+=last?Math.min(now-last,50):30;last=now;
      instances.filter(f=>f.visible&&(f.kind==='hero'||f.pointer.on)).forEach(f=>paint(f));
    }
    schedule();
  }
  function resize(field){
    const r=field.canvas.getBoundingClientRect();field.w=r.width;field.h=r.height;
    const dpr=Math.min(window.devicePixelRatio||1,1.5);
    field.canvas.width=Math.round(field.w*dpr);field.canvas.height=Math.round(field.h*dpr);
    field.ctx.setTransform(dpr,0,0,dpr,0,0);
    const step=field.kind==='experience'?41:field.w>750?30:24;
    field.points=[];
    for(let y=15;y<field.h;y+=step)for(let x=14;x<field.w;x+=step){
      // In long experience lists, restrict the pattern to the two outer gutters.
      if(field.kind==='experience'&&x>field.w*.16&&x<field.w*.82)continue;
      field.points.push({x,y,seed:x*.013+y*.021});
    }
    paint(field);
  }
  for(const canvas of canvases){
    const ctx=canvas.getContext('2d');if(!ctx)continue;
    const parent=canvas.parentElement;
    const field={canvas,ctx,parent,kind:canvas.dataset.field,w:0,h:0,points:[],pointer:{x:0,y:0,on:false},visible:false};
    instances.push(field);
    new ResizeObserver(()=>resize(field)).observe(parent);
    new IntersectionObserver(entries=>{
      field.visible=entries[0].isIntersecting;
      if(field.visible){paint(field);schedule();}
      else field.pointer.on=false;
    },{threshold:.02}).observe(parent);
    parent.addEventListener('pointermove',e=>{
      if(!active())return;
      const r=canvas.getBoundingClientRect();field.pointer={x:e.clientX-r.left,y:e.clientY-r.top,on:true};schedule();
    },{passive:true});
    parent.addEventListener('pointerleave',()=>{field.pointer.on=false;paint(field);});
  }
  function refresh(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;for(const f of instances){f.pointer.on=false;paint(f);}schedule()}
  reducedMotion.addEventListener('change',refresh);fine.addEventListener('change',refresh);document.addEventListener('visibilitychange',refresh);
}
