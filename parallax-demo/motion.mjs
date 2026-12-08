const clamp=(n,low,high)=>Math.max(low,Math.min(high,n));
export function pointerPosition(clientX,clientY,rect){return {x:clamp(((clientX-rect.left)/Math.max(1,rect.width)-.5)*2,-1,1),y:clamp(((clientY-rect.top)/Math.max(1,rect.height)-.5)*2,-1,1)}}
export function tiltFrame(x,y,enabled){x=enabled?clamp(x,-1,1):0;y=enabled?clamp(y,-1,1):0;return {rx:-y*6,ry:x*6,dx:x*8,dy:y*8,glare:enabled?Math.min(.24,Math.hypot(x,y)*.18):0,gx:50+x*32,gy:50+y*32}}
