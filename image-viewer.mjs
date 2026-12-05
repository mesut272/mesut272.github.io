export function gestureAction(dx,dy,scale){if(scale>1.02)return 'pan';if(dy>100&&dy>Math.abs(dx)*1.2)return 'close';if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.2)return dx<0?'next':'previous';return 'settle'}
export function clampPan(value,size,scale){const bound=Math.max(0,size*(scale-1)/2);return Math.max(-bound,Math.min(bound,value))}
export function initImageViewer({dialog,content,changeImage}){
 let image,origin,scale=1,x=0,y=0,start,base,pinchDistance=0,pinchScale=1,closing=false,animation;
 const points=new Map();const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 function paint(){if(!image)return;image.style.transform=`translate(${x}px,${y}px) scale(${scale})`;image.style.cursor=scale>1?'grab':'zoom-in'}
 function reset(){scale=1;x=y=0;points.clear();paint()}
 function fit(){if(!image)return; x=clampPan(x,image.offsetWidth,scale);y=clampPan(y,image.offsetHeight,scale);paint()}
 function transition(from,to){if(!image||reduced())return;animation?.cancel();animation=image.animate([{transform:from},{transform:to}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'});return animation.finished.catch(()=>{})}
 function originTransform(){if(!origin||!image)return null;const a=origin.getBoundingClientRect(),b=image.getBoundingClientRect();if(!a.width||!a.height||!b.width)return null;return `translate(${a.x+a.width/2-b.x-b.width/2}px,${a.y+a.height/2-b.y-b.height/2}px) scale(${a.width/b.width},${a.height/b.height})`}
 function attach(){image=content.querySelector('img');reset();if(!image){dialog.classList.remove('image-viewer');return}dialog.classList.add('image-viewer');image.draggable=false;}
 new MutationObserver(attach).observe(content,{childList:true});
 content.addEventListener('dblclick',e=>{if(!image)return;e.preventDefault();scale=scale>1?1:2;x=y=0;paint()});
 content.addEventListener('pointerdown',e=>{if(!image||e.button>0)return;animation?.cancel();content.setPointerCapture(e.pointerId);points.set(e.pointerId,{x:e.clientX,y:e.clientY});if(points.size===1){start={x:e.clientX,y:e.clientY};base={x,y}}else if(points.size===2){const [a,b]=[...points.values()];pinchDistance=Math.hypot(a.x-b.x,a.y-b.y);pinchScale=scale}});
 content.addEventListener('pointermove',e=>{if(!points.has(e.pointerId)||!image)return;points.set(e.pointerId,{x:e.clientX,y:e.clientY});if(points.size===2){const [a,b]=[...points.values()];scale=Math.max(1,Math.min(4,pinchScale*Math.hypot(a.x-b.x,a.y-b.y)/Math.max(1,pinchDistance)));fit();return}const dx=e.clientX-start.x,dy=e.clientY-start.y;if(scale>1.02){x=base.x+dx;y=base.y+dy;fit()}else{ x=dx*.45;y=dy*.65;paint();image.style.opacity=String(Math.max(.45,1-Math.max(0,dy)/450))}});
 function end(e,cancelled=false){if(!points.has(e.pointerId))return;const multi=points.size>1;points.delete(e.pointerId);if(multi){start=null;points.clear();fit();return}if(!start)return;const action=cancelled?'settle':gestureAction(e.clientX-start.x,e.clientY-start.y,scale);start=null;image.style.opacity='';if(action==='close'){reset();close()}else if(action==='next'||action==='previous'){reset();changeImage(action==='next'?1:-1)}else if(action!=='pan'){x=y=0;paint()}}
 content.addEventListener('pointerup',e=>end(e));content.addEventListener('pointercancel',e=>end(e,true));
 async function close(){if(closing)return;if(!image||!dialog.open){dialog.close();return}closing=true;reset();const target=originTransform();if(target)await transition('translate(0px,0px) scale(1)',target);dialog.close();closing=false}
 dialog.addEventListener('cancel',e=>{if(image){e.preventDefault();close()}});
 dialog.addEventListener('close',()=>{animation?.cancel();reset();dialog.classList.remove('image-viewer')});
 return {open(trigger){origin=trigger.querySelector('img')||trigger;attach();if(image){const current=image;const animate=()=>{if(image!==current||!dialog.open)return;const from=originTransform();if(from)transition(from,'translate(0px,0px) scale(1)')};if(image.complete)requestAnimationFrame(animate);else image.addEventListener('load',animate,{once:true})}},close};
}
