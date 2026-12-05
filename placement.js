"use strict";
// A quick swipe scrolls the page. Holding a piece first claims the gesture for placement.
function placementGestures(area,{describe,place,scrollArea,prepare=item=>item,effect=()=>"copy",changed=()=>{}}){
  const sources=new WeakMap(),targets=new WeakMap();
  let item=null,hover=null,touch=null,preview=null,frame=0,lastFrame=0;

  function sourceAt(element){
    const control=element.closest("button,label,select,[draggable=true]");
    if(control?.disabled)return;
    return sources.get(control);
  }
  function targetAt(element){
    for(let node=element;node&&area.contains(node);node=node.parentElement){
      if(targets.has(node))return effect(item,targets.get(node)())==="none"?null:node;
      if(node.matches("button,select,[draggable=true]"))break;
    }
    return null;
  }
  function highlight(next){
    if(next===hover)return;
    hover?.classList.remove("over");
    hover=next;
    hover?.classList.add("over");
  }
  function cancel(){
    clearTimeout(touch?.timer);
    cancelAnimationFrame(frame);
    highlight(null);
    preview?.remove();
    preview=null;
    touch=null;
    window.removeEventListener("blur",cancel);
    document.removeEventListener("touchstart",checkFingers,true);
    if(item!==null){item=null;changed(null);}
  }
  function checkFingers(event){
    if(event.touches.length!==1)cancel();
  }
  function release(element){
    const target=targetAt(element),moving=item;
    const destination=target&&targets.get(target)();
    cancel();
    if(target)place(moving,destination);
  }
  function positionPreview(){
    preview.style.left=Math.max(4,Math.min(touch.x-20,innerWidth-preview.offsetWidth-4))+"px";
    preview.style.top=Math.max(4,touch.y-preview.offsetHeight-18)+"px";
    highlight(targetAt(document.elementFromPoint(touch.x,touch.y)));
  }
  function scroll(now){
    if(!area.isConnected){cancel();return;}
    const surface=scrollArea(),bounds=surface.getBoundingClientRect();
    const edge=Math.min(56,bounds.height/5);
    const speed=touch.y<bounds.top+edge?-Math.min(1,(bounds.top+edge-touch.y)/edge):
      touch.y>bounds.bottom-edge?Math.min(1,(touch.y-bounds.bottom+edge)/edge):0;
    surface.scrollTop+=speed*Math.min(32,now-lastFrame)*0.65;
    lastFrame=now;
    positionPreview();
    frame=requestAnimationFrame(scroll);
  }
  area.addEventListener("touchstart",event=>{
    if(event.touches.length!==1)return;
    const source=sourceAt(event.target);
    if(!source)return;
    cancel();
    const finger=event.changedTouches[0];
    touch={id:finger.identifier,x:finger.clientX,y:finger.clientY};
    touch.timer=setTimeout(()=>{
      if(!area.isConnected){cancel();return;}
      item=source;
      changed(item);
      preview=document.createElement("div");
      preview.className="swipe-preview";
      preview.textContent=describe(item);
      preview.setAttribute("aria-hidden","true");
      (area.closest("dialog")??document.body).append(preview);
      positionPreview();
      lastFrame=performance.now();
      frame=requestAnimationFrame(scroll);
    },350);
    window.addEventListener("blur",cancel);
    document.addEventListener("touchstart",checkFingers,true);
  },{passive:true});
  area.addEventListener("touchmove",event=>{
    if(!touch)return;
    const finger=event.touches[0];
    if(!event.cancelable||event.touches.length!==1||finger.identifier!==touch.id){cancel();return;}
    if(!preview){
      if(Math.hypot(finger.clientX-touch.x,finger.clientY-touch.y)>=8)cancel();
      return;
    }
    event.preventDefault();
    touch.x=finger.clientX;
    touch.y=finger.clientY;
    positionPreview();
  },{passive:false});
  area.addEventListener("touchend",event=>{
    if(!touch)return;
    const finger=Array.from(event.changedTouches).find(point=>point.identifier===touch.id);
    if(!finger)return;
    if(!preview){cancel();return;}
    event.preventDefault();
    release(document.elementFromPoint(finger.clientX,finger.clientY));
  },{passive:false});
  area.addEventListener("touchcancel",cancel);
  area.addEventListener("contextmenu",event=>{if(touch)event.preventDefault();});
  area.addEventListener("dragstart",event=>{
    const source=sourceAt(event.target);
    if(touch||!source){event.preventDefault();return;}
    item=prepare(source,event);
    changed(item);
    event.dataTransfer.effectAllowed="copyMove";
    event.dataTransfer.setData("text/plain",describe(item));
    window.addEventListener("blur",cancel);
  });
  area.addEventListener("dragover",event=>{
    if(!item)return;
    const target=targetAt(event.target);
    highlight(target);
    if(target){
      event.preventDefault();
      event.dataTransfer.dropEffect=effect(item,targets.get(target)());
    }
  });
  area.addEventListener("dragleave",event=>{if(!area.contains(event.relatedTarget))highlight(null);});
  area.addEventListener("drop",event=>{
    if(!item)return;
    event.preventDefault();
    release(event.target);
  });
  area.addEventListener("dragend",cancel);
  return {
    source(element,value){sources.set(element,value);element.draggable=true;},
    target(element,destination){targets.set(element,destination);},
    removeTarget(element){targets.delete(element);},
    cancel
  };
}
