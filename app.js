"use strict";
const {puzzles,parts,chapters,lessonOrder,sequent,ops,show,inspect}=Kata;
const chapterOf=id=>chapters.find(chapter=>chapter.lessons.includes(id));
const partOf=chapter=>parts.find(part=>part.chapters.includes(chapter));
const $=id=>document.getElementById(id);
const icons={
 trash:'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 .5c0 2-2.5 2-2.5 4m0 2.5v.3"/>',
 work:'<rect x="3" y="3" width="7" height="6" rx="1"/><rect x="14" y="15" width="7" height="6" rx="1"/><path d="M7 9v6a3 3 0 0 0 3 3h4"/>',
 undo:'<path d="M8 5 3 10l5 5M4 10h10a6 6 0 0 1 0 12" transform="translate(1 -2)"/>',
 redo:'<path d="m16 5 5 5-5 5m4-5H10a6 6 0 0 0 0 12" transform="translate(-1 -2)"/>',
 fit:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
 light:'<path d="M9 17c0-3-3-3.5-3-7a6 6 0 1 1 12 0c0 3.5-3 4-3 7Zm1 4h4"/>',
 code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-5-13-3 16"/>'
};
document.querySelectorAll("[data-icon]").forEach(i=>i.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[i.dataset.icon]+'</svg>');
function mathText(text){
 if(!/\p{Script=Greek}/u.test(text))return text;
 const run=document.createElement("span");
 for(const part of text.split(/(\p{Script=Greek}+)/u)){
   if(!part)continue;
   if(/\p{Script=Greek}/u.test(part)){
     const letter=document.createElement("i");
     letter.className="greek";letter.textContent=part;run.append(letter);
   }else run.append(part);
 }
 return run;
}
// Keep the type printer's spelling and grouping. Break long formulas before
// infix operators and after commas or binder dots, including in narrow slots.
function formula(text){
 const result=document.createElement("span");
 result.className="formula";
 result.setAttribute("role","math");
 result.setAttribute("aria-label",text);
 const ns="http://www.w3.org/1998/Math/MathML";
 let math,depth=0;
 for(const {0:token,index} of text.matchAll(/[\p{L}]+(?:\.[\p{L}]+)*|[0-9]+|\s+|./gu)){
   if(/^\s+$/u.test(token)){
     const before=text[index-1],after=text[index+token.length];
     if("⊢→×⊕+=∧∨".includes(after)||before==="."||(before===","&&depth===0)){
       result.append(token);math=null;
     }else if(before==="⊢"){
       // Match the HTML space before ⊢, but keep this space inside the goal’s unbreakable run.
       const run=math.parentElement;
       math=math.cloneNode(false);
       run.append(token,math);
     }else{
       math.append(token);
       // MathML ignores literal whitespace between tokens. Keep a visible
       // space between a function and its argument, including nested calls.
       if(/[\p{L}\p{N}′?)]/u.test(before)&&/[\p{L}\p{N}?(]/u.test(after)){
         const gap=document.createElementNS(ns,"mspace");gap.setAttribute("width","0.18em");math.append(gap);
       }
     }
     continue;
   }
   if(!math){
     math=document.createElementNS(ns,"math");
     math.setAttribute("aria-hidden","true");
     const run=document.createElement("span");
     run.className="math-run";run.append(math);result.append(run);
   }
   const uprightName=token==="?"||token==="Empty"||token==="Unit"||token==="True"||token==="False"||token==="Prop"||token==="Nat"||token==="Nat.succ"||token==="ℕ"||token==="S";
   const tag=uprightName||/^\p{L}/u.test(token)?"mi":/^[0-9]/.test(token)?"mn":"mo";
   const element=document.createElementNS(ns,tag);
   if(uprightName)element.setAttribute("mathvariant","normal");
   if(tag==="mi"&&token.length>1&&!uprightName)element.classList.add("math-name");
   if(token==="("||token===")"){
     depth+=token==="("?1:-1;
     element.setAttribute("stretchy","false");
   }
   if("⊢→×⊕+=∧∨".includes(token)){
     element.setAttribute("lspace","0em");
     element.setAttribute("rspace",token==="⊢"?"0em":"0.24em");
   }
   element.textContent=token;
   math.append(element);
 }
 return result;
}
function make(tag,cls,txt){
 const e=document.createElement(tag); if(cls)e.className=cls;if(txt!==undefined)e.append(typeof txt==="string"?mathText(txt):txt);return e;
}
function button(cls,txt,fn){const e=make("button",cls,txt);e.type="button";e.onclick=fn;return e;}
const S=Shapes,R=Rooms;
let storage;
try{storage=window.localStorage;}catch{}
let progress;
let recoveredBoard=false;
function openBoard(i){
 recoveredBoard=false;
 const id=puzzles[i].id;
 const g=S.openBoard(progress.board(id),i,()=>{recoveredBoard=true;});
 if(recoveredBoard)return g;
 const location=progress.location(id);
 if(location){
   g.view=S.get(g,location.view)?.op==="lambda"?location.view:null;
   g.viewExplicit=location.viewExplicit;
 }
 return g;
}
const solved=i=>progress.solved(puzzles[i].id);
let nodeProblems=new Map();
let level,graph,assessment,source=null,destination=null,dragging=null;
let navigation=0,retryStartup=false;
let history=[],future=[];
const room=()=>graph.view||null;
const lookup=id=>S.get(graph,id);
const body=()=>S.root(graph,room());
const typeFormula=t=>formula(t?show(t):"?");
const labels={...Object.fromEntries(Object.entries(ops).map(([key,op])=>[key,op.name])),pair:"対",apply:"適用",lambda:"関数",variable:"引数"};
const glyphs={...Object.fromEntries(Object.entries(ops).map(([key,op])=>[key,op.glyph])),pair:"⟨,⟩",fst:"π₁",snd:"π₂",apply:"@",lambda:"λ"};
function updateSaveNotice(){
 const conflict=progress.conflict;
 $("saveNotice").hidden=!conflict&&!progress.failed;
 const lesson=conflict&&Kata.puzzlesById.get(conflict);
 $("saveMessage").textContent=lesson?"「"+lesson.name+"」を別のタブでも編集しています。このタブの盤面は未保存です。":
   progress.failed?"進捗を保存できません。タブを閉じると未保存の編集は失われます。":"";
 $("saveAction").textContent=conflict?"盤面を選ぶ":"再試行";
}
$("saveAction").onclick=()=>{
 const id=progress.conflict;
 if(!id){
   if(retryStartup)start();
   else progress.retry().then(updateSaveNotice);
   return;
 }
 const lesson=Kata.puzzlesById.get(id);
 const list=modal("保存する盤面を選ぶ");
 list.append(make("p","",lesson.name+"を複数のタブで編集しました。どちらの盤面を残しますか。"));
 async function choose(keepDraft){
   close();
   document.body.inert=true;
   const discarded=await progress.resolve(id,keepDraft);
   document.body.inert=false;
   if(discarded&&puzzles[level].id===id){
     graph=openBoard(level);history=[];future=[];source=null;destination=null;render();
   }
   updateSaveNotice();
 }
 row(list,"このタブの盤面を保存","保存済みの盤面を、このタブの編集で置き換えます。",()=>choose(true));
 row(list,"保存済みの盤面を使う","このタブの未保存の編集を破棄します。",()=>choose(false));
};
function save(){
 retryStartup=false;
 progress.save(puzzles[level].id,graph,assessment.ok).then(updateSaveNotice);
}
window.addEventListener("beforeunload",event=>{
 if(progress?.unsaved){event.preventDefault();event.returnValue="";}
});
function record(before){history.push(before);if(history.length>100)history.shift();future=[];}
function edit(work,message){
 const before=JSON.stringify(graph);
 try{work();}catch(e){graph=JSON.parse(before);status(e.message,"error");return;}
 recoveredBoard=false;
 record(before);source=null;destination=null;render();save();
 if(message)status(message);
}
function restore(from,to){
 if(!from.length)return;
 const chain=R.ancestors(graph,room()).map(n=>n.id);
 to.push(JSON.stringify(graph));graph=JSON.parse(from.pop());
 graph.view=chain.find(id=>lookup(id)?.op==="lambda")||null;
 source=null;destination=null;render();save();
}
function go(id){
 retryStartup=false;
 graph.view=id;graph.viewExplicit=true;destination=null;render();
 progress.visit(puzzles[level].id,{view:id,viewExplicit:true}).then(updateSaveNotice);
}
function status(message,kind=""){
 const s=$("status");s.className=kind;s.replaceChildren(make("span","status-dot"),make("span","",message));
}
function verdict(){
 if(recoveredBoard)return status("保存された盤面を読み込めなかったため、この課題を初期配置で開きました。","error");
 if(!graph.root)return status("編集領域に置いた図形が証明になります。");
 if(assessment.ok)return status("証明が完成しました。","success");
 if(assessment.error)return status(assessment.error,"error");
 status("空欄 残り "+assessment.holes+" 個");
}
function modal(title){const d=$("modal");$("modalTitle").textContent=title;$("dialogBody").replaceChildren();if(!d.open)d.showModal();return $("dialogBody");}
function close(){if($("modal").open)$("modal").close();}
$("close").onclick=close;$("modal").addEventListener("click",e=>{if(e.target===$("modal")&&!e.target.querySelector(":hover"))close();});
function modalText(title,text){modal(title).append(make("p","",text));}
function row(body,title,sub,fn,num="",mark=""){
 const b=button("dialog-row","",fn),c=make("span");if(num)b.append(make("span","num",num));
 c.append(make("strong","",title));if(sub)c.append(make("small","",sub));b.append(c);if(mark)b.append(make("span","mark",mark));body.append(b);
}
async function selectLevel(i){
 close();const visit=++navigation;
 if(i===level)return;
 retryStartup=false;
 await progress.refresh(puzzles[i].id);
 if(visit!==navigation)return;
 level=i;graph=openBoard(i);history=[];future=[];source=null;destination=null;enter();
}
function chooseLevel(){
 const b=modal("課題一覧");
 parts.forEach((part,i)=>{
   const group=make("section","part-list"),ids=part.chapters.flatMap(ch=>ch.lessons);
   const heading=make("h3","","第"+(i+1)+"部　"+part.name);
   heading.append(make("small","",ids.filter(solved).length+" / "+ids.length+" 問"));
   group.append(heading,make("p","part-summary",part.summary),...part.chapters.map(chapterSection));b.append(group);
 });
}
function chapterSection(chapter){
   const section=make("details","chapter-list"),summary=make("summary");
   section.open=chapter.lessons.includes(level);
   const completed=chapter.lessons.filter(solved).length;
   summary.append(make("span","","第"+(chapters.indexOf(chapter)+1)+"章　"+chapter.name),make("small","",completed+" / "+chapter.lessons.length+" 問"));
   section.append(summary,make("p","chapter-meaning",chapter.summary));
   chapter.lessons.forEach((id,j)=>row(section,puzzles[id].name,formula(sequent(puzzles[id])),()=>selectLevel(id),
     String(j+1).padStart(2,"0"),solved(id)?"証明済み":id===level?"編集中":""));
   return section;
}
$("levels").onclick=chooseLevel;
$("hint").onclick=()=>modalText("ヒント · "+puzzles[level].name,puzzles[level].hint);
function nextLesson(){return lessonOrder[lessonOrder.indexOf(level)+1];}
$("nextLesson").onclick=()=>{
 if(!assessment.ok)return;
 const next=nextLesson();
 if(next===undefined)chooseLevel();else selectLevel(next);
};
function nameOf(n){
 if(n.op==="given"||n.op==="variable"){
   const {name,role}=referenceInfo(n);
   return role+" "+name;
 }
 return n.op==="lambda"?"λ"+n.label:labels[n.op];
}
function sourceName(s){
 if(s.id)return nameOf(lookup(s.id));
 if(s.given||s.bind)return nameOf({...s,scope:room()});
 return labels[s.op];
}
function targetName(d){
 if(d.kind==="body")return "編集領域";
 if(d.kind==="tray")return "作業台";
 const n=lookup(d.owner);
 return labels[n.op]+"の"+slotName(n,d.i);
}
function clearPick(){source=null;destination=null;syncPick();verdict();}
function selectForPlacement(s,d){
 source=s;destination=d;syncPick();
 status(s?sourceName(s)+" の置き場所を選んでください。":targetName(d)+" に置く図形を選んでください。");
}
function put(s,d,lastPick="target"){
 if((d.copy||d.kind==="trash")&&!s.id)return;
 if(d.kind==="trash"){edit(()=>S.remove(graph,s.id));return;}
 if(s.id&&!s.copy&&!d.copy&&S.containsDestination(graph,s.id,d)){
   if(lastPick==="source")selectForPlacement(s,null);
   else selectForPlacement(null,d);
   return;
 }
 edit(()=>S.place(graph,d.copy?{...s,copy:true}:s,d,level));
}
function pickSource(s){
 if(destination){put(s,destination,"source");return;}
 if(JSON.stringify(s)===JSON.stringify(source)){clearPick();return;}
 selectForPlacement(s,null);
}
function pickTarget(d){
 if(source){put(source,d);return;}
 if(JSON.stringify(d)===JSON.stringify(destination)){clearPick();return;}
 selectForPlacement(null,d);
}
function syncPick(){
 const active=dragging||source;
 copyHole.hidden=trashHole.hidden=!active?.id;
 document.body.classList.toggle("ready",!!active);
 for(const el of document.querySelectorAll("[data-source]")){
   const item=JSON.parse(el.dataset.source);
   const selected=!!active&&item.id===active.id&&item.bind===active.bind&&item.given===active.given&&item.op===active.op;
   el.classList.toggle("picked",selected);el.setAttribute("aria-pressed",String(selected));
 }
 for(const el of document.querySelectorAll("[data-target]")){
   const selected=el.dataset.target===JSON.stringify(destination);
   el.classList.toggle("destination",selected);el.setAttribute("aria-pressed",String(selected));
 }
}
function startDrag(e,s){
 if(swipe){e.preventDefault();return;}
 e.stopPropagation();dragging={...s};if(s.id&&(e.ctrlKey||e.altKey))dragging.copy=true;
 e.dataTransfer.effectAllowed=dragging.copy||!s.id?"copy":"copyMove";
 e.dataTransfer.setData("text/plain",sourceName(s));syncPick();
}
function dragSource(el,s){
 el.draggable=true;
 el.ondragstart=e=>startDrag(e,s);
 el.ondragend=e=>{e.stopPropagation();dragging=null;document.querySelectorAll(".over").forEach(t=>t.classList.remove("over"));syncPick();};
}
function sourceButton(el,s){
 el.dataset.source=JSON.stringify(s);el.onclick=e=>{e.stopPropagation();pickSource(s);};dragSource(el,s);return el;
}
// Keep native taps until the finger travels far enough to start moving a piece.
const editor=document.querySelector(".editor"),pageScroll=document.querySelector(".page-scroll");
const dropDestinations=new WeakMap();
let swipe=null;

function swipeTarget(x,y){
 for(let el=document.elementFromPoint(x,y);el;el=el.parentElement){
   const destinationFor=dropDestinations.get(el);
   if(destinationFor){
     const d=destinationFor();
     return (d.copy||d.kind==="trash")&&!swipe.source.id?null:el;
   }
   if(el.matches("button,.expr"))break;
 }
 return null;
}
function updateSwipeTarget(){
 const target=swipeTarget(swipe.x,swipe.y);
 if(target!==swipe.target){
   swipe.target?.classList.remove("over");
   target?.classList.add("over");
   swipe.target=target;
 }
}
function followSwipe(now){
 const bounds=pageScroll.getBoundingClientRect(),edge=Math.min(56,bounds.height/5);
 const y=swipe.y;
 const speed=y<bounds.top+edge?-Math.min(1,(bounds.top+edge-y)/edge):
   y>bounds.bottom-edge?Math.min(1,(y-bounds.bottom+edge)/edge):0;
 if(speed)pageScroll.scrollTop+=speed*Math.min(32,now-swipe.lastFrame)*0.65;
 swipe.lastFrame=now;
 updateSwipeTarget();
 swipe.frame=requestAnimationFrame(followSwipe);
}
function cancelSwipe(){
 if(!swipe)return;
 if(swipe.preview){
   cancelAnimationFrame(swipe.frame);
   swipe.target?.classList.remove("over");
   swipe.preview.remove();
   dragging=null;
   syncPick();
 }
 swipe=null;
}
editor.addEventListener("touchstart",e=>{
 if(e.touches.length!==1||swipe)return;
 const el=e.target.closest("button,.expr");
 const item=el?.dataset.source?JSON.parse(el.dataset.source):el?.dataset.id?{id:el.dataset.id}:null;
 if(!item)return;
 const finger=e.changedTouches[0];
 swipe={source:item,id:finger.identifier,startX:finger.clientX,startY:finger.clientY};
},{passive:true});
document.addEventListener("touchstart",e=>{if(e.touches.length>1)cancelSwipe();},{passive:true});
editor.addEventListener("touchmove",e=>{
 if(!swipe)return;
 const finger=e.touches[0];
 if(!e.cancelable||e.touches.length!==1||finger.identifier!==swipe.id){cancelSwipe();return;}
 e.preventDefault();
 swipe.x=finger.clientX;swipe.y=finger.clientY;
 if(!swipe.preview){
   if(Math.hypot(swipe.x-swipe.startX,swipe.y-swipe.startY)<8)return;
   dragging=swipe.source;syncPick();
   swipe.preview=make("div","swipe-preview",sourceName(dragging));
   swipe.preview.setAttribute("aria-hidden","true");document.body.append(swipe.preview);
   swipe.lastFrame=performance.now();
   swipe.frame=requestAnimationFrame(followSwipe);
 }
 swipe.preview.style.left=Math.max(4,Math.min(swipe.x-20,innerWidth-swipe.preview.offsetWidth-4))+"px";
 swipe.preview.style.top=Math.max(4,swipe.y-swipe.preview.offsetHeight-18)+"px";
 updateSwipeTarget();
},{passive:false});
editor.addEventListener("touchend",e=>{
 if(!swipe)return;
 const finger=Array.from(e.changedTouches).find(t=>t.identifier===swipe.id);
 if(!finger)return;
 const item=swipe.source;
 let drop;
 if(swipe.preview){
   e.preventDefault();
   const target=swipeTarget(finger.clientX,finger.clientY);
   if(target)drop=dropDestinations.get(target)();
 }
 cancelSwipe();
 if(drop)put(item,drop);
},{passive:false});
editor.addEventListener("touchcancel",cancelSwipe);
window.addEventListener("blur",cancelSwipe);
function dropEvents(el,getDestination){
 dropDestinations.set(el,getDestination);
 el.ondragover=e=>{
   if(!dragging)return;e.preventDefault();e.stopPropagation();
   const d=getDestination(),trash=d.kind==="trash";
   if((trash&&dragging.copy)||((trash||d.copy)&&!dragging.id)){e.dataTransfer.dropEffect="none";return;}
   e.dataTransfer.dropEffect=d.copy||dragging.copy||!dragging.id?"copy":"move";el.classList.add("over");
 };
 el.ondragleave=e=>{if(!el.contains(e.relatedTarget))el.classList.remove("over");};
 el.ondrop=e=>{
   e.preventDefault();e.stopPropagation();el.classList.remove("over");
   if(!dragging)return;
   const s=dragging,d=getDestination();dragging=null;syncPick();
   if(d.kind==="trash"&&s.copy)return;
   put(s,d);
 };
}
function targetButton(el,d){
 el.dataset.target=JSON.stringify(d);
 el.onclick=e=>{e.stopPropagation();pickTarget(d);};dropEvents(el,()=>d);return el;
}
function slotName(n,i){
 if(n.op==="apply")return i===0?"関数":"引数";
 return ops[n.op].ins[i];
}
function holeButton(label,type){
 const hole=make("button","hole","＋");
 hole.type="button";hole.setAttribute("aria-label",label);
 if(type!==undefined){
   hole.dataset.kind=referenceKind(type);
   hole.append(make("span","slot-type",typeFormula(type)));
 }
 return hole;
}
function placementHole(destination,label,type){
 return targetButton(holeButton(label,type),destination);
}
function shapeCell(title,content,mismatch=false){
 const cell=make("div",mismatch?"cell mismatch":"cell");
 cell.append(make("span","cell-caption",title+(mismatch?" · 型不一致":"")),content);
 return cell;
}
function drawSlot(n,i){
 const title=slotName(n,i),child=n.inputs[i],edge=nodeProblems.get(child)?.edge;
 const content=child?drawShape(child):placementHole({kind:"slot",owner:n.id,i},
   labels[n.op]+"・"+title+"を置く",assessment.ports.get(n.id)?.[i]??null);
 return shapeCell(title,content,edge?.dest===n.id&&edge.i===i);
}
// Group by the outer type constructor. The printed type supplies its components and indices.
const primitiveKinds={"⊤":"unit","⊥":"empty","ℕ":"natural",D:"individual",A:"A",B:"B",C:"C",R:"R"};
function referenceKind(type){
 while(type?.tag==="var"&&type.link)type=type.link;
 if(!type||type.tag==="var")return "unknown";
 if(typeof type==="string"){
   return primitiveKinds[type]||"named";
 }
 if(type.tag==="indexed"){
   if(type.name==="=")return "equality";
   return ["P","Q","R"].includes(type.name)?"predicate-"+type.name:"predicate";
 }
 if(type.tag==="bound"||type.tag==="hidden")return "parameter";
 return type.tag;
}
const valueKinds={
 arr:"関数",pi:"依存関数",prod:"対",sigma:"依存対",sum:"直和型の値",
 forall:"多相の値",exists:"カプセル",individual:"個体",natural:"自然数",
 unit:"単位値",empty:"空型の項",equality:"等号の証拠"
};
function referenceInfo(n){
 const given=n.op==="given",name=given?n.given:lookup(n.bind)?.label||"?";
 const type=given?puzzles[level].assumptions.find(h=>h.label===name)?.type:assessment.params.get(n.bind)??assessment.labels.get(n.id);
 return referenceDetails(name,type,given?"given":n.bind===n.scope?"local":"outer");
}
function referenceDetails(name,type,origin){
 const kind=referenceKind(type);
 const role=valueKinds[kind]||(kind.startsWith("predicate")?"証拠":"値");
 return {name,type,kind,origin,role};
}
function drawReference(el,{name,type,kind,origin,role},surface=el){
 surface.dataset.kind=kind;
 surface.dataset.origin=origin;
 const badge=make("var","reference-badge",name);
 el.replaceChildren(badge,make("span","reference-role",role),make("span","type",typeFormula(type)));
}
function lambdaIcon(n){
 const icon=make("span","","λ");
 icon.append(make("var","",n.label));
 return icon;
}
function markTypeProblem(el,id){
 const problem=nodeProblems.get(id);
 if(!problem)return;
 el.classList.add("node-error");
 el.append(make("small","problem-detail",problem.message));
}
// This miniature has no drop targets or controls. Editing requires entering the room.
function outline(id,bodyPreview=false,ancestors=new Set()){
 if(!id){const hole=make("span","outline-hole","□");hole.setAttribute("aria-label","空欄");return hole;}
 const n=lookup(id);
 if(ancestors.has(id))return make("span","outline-hole","循環");
 const piece=make("span","outline-piece "+n.op);
 if(n.op==="given"||n.op==="variable")drawReference(piece,referenceInfo(n));
 else if(n.op==="apply")piece.append(make("span","tool-label",labels.apply));
 else if(bodyPreview){
   const lambda=n.op==="lambda";
   const icon=make("span","outline-glyph",lambda?lambdaIcon(n):glyphs[n.op]);
   const title=lambda?labels.lambda+" "+nameOf(n):labels[n.op];
   icon.setAttribute("role","img");icon.setAttribute("aria-label",title);icon.title=title;
   piece.append(icon);
 }else if(n.op==="lambda")piece.append(lambdaIcon(n));
 else piece.append(mathText(nameOf(n)));
 if(n.inputs.length){
   ancestors.add(id);
   for(const child of n.inputs)piece.append(outline(child,bodyPreview,ancestors));
   ancestors.delete(id);
 }
 markTypeProblem(piece,id);
 return piece;
}
function shapeShell(n,type,grip,reference){
 const atom=reference||n.op==="lambda"||n.op==="unit"||n.op==="zero";
 const box=make("div","expr "+n.op+(atom?" atom":" frame"));
 const head=make("div","shape-head");
 if(reference){
   drawReference(grip,reference,box);
 }else{
   const icon=make("strong","");
   icon.append(n.op==="lambda"?lambdaIcon(n):mathText(glyphs[n.op]));
   grip.append(icon,make("span","tool-label",labels[n.op]));
 }
 head.append(grip);
 if(!reference)head.append(make("span","type",typeFormula(type)));
 box.append(head);
 return {box,head};
}
function addFunctionBody(box,preview,editControl){
 box.classList.add("function-overview");
 const summary=make("div","body-outline");
 const hasError=preview.matches(".node-error")||preview.querySelector(".node-error");
 summary.append(make("span","outline-label",hasError?"本体に型エラー":"本体"),preview);
 if(hasError)box.classList.add("body-error");
 box.append(summary,editControl);
}
function drawShape(id){
 const n=lookup(id),grip=sourceButton(make("button","grip"),{id});
 grip.type="button";grip.title=nameOf(n)+" を移動またはコピー";
 const reference=n.op==="given"||n.op==="variable"?referenceInfo(n):null;
 const {box,head}=shapeShell(n,assessment.labels.get(id),grip,reference);
 box.dataset.id=id;
 const typeArg=assessment.typeArguments.get(id);
 if(typeArg){
   const caption={unpack:"開いた型",pack:"隠す型",inst:"具体化する型",poly:"任意の型"}[n.op];
   const detail=make("small","type-argument",caption+" ");
   detail.append(typeFormula(typeArg));head.append(detail);
 }
 if(n.op==="rewrite"){
   const count=assessment.rewriteCounts.get(id)??0;
   if(count>1||n.occurrence!=null){
     const label=make("label","type-argument","書き換える箇所 ");
     const select=make("select");
     select.add(new Option("すべて",""));
     for(let i=1;i<=count;i++)select.add(new Option(i+"番目",String(i)));
     if(n.occurrence>count)select.add(new Option(n.occurrence+"番目（該当なし）",String(n.occurrence)));
     select.value=String(n.occurrence??"");
     select.onchange=()=>edit(()=>{
       if(select.value)n.occurrence=Number(select.value);
       else delete n.occurrence;
     });
     label.append(select);head.append(label);
   }
 }
 markTypeProblem(head,id);
 if(n.op==="lambda"){
   addFunctionBody(box,outline(n.inputs[0],true),button("open-room","本体を編集",()=>go(id)));
 }
 if(n.op==="cases"){
   const subject=make("div","case-subject"),branches=make("div","case-branches");
   subject.append(drawSlot(n,0));branches.append(drawSlot(n,1),drawSlot(n,2));box.append(subject,branches);
 }else if(box.classList.contains("frame")){
   const cells=make("div","cells");n.inputs.forEach((_,i)=>cells.append(drawSlot(n,i)));box.append(cells);
 }
 // The entire silhouette can be picked up, including on a touchscreen.
 dragSource(box,{id});
 box.onclick=e=>{
   if(e.target.closest("button,label,select")||e.target.closest(".expr")!==box)return;
   e.stopPropagation();pickSource({id});
 };
 return box;
}
function toolButton(op){
 const b=make("button","palette-row "+op);
 b.type="button";
 b.append(make("span","glyph"+(op==="lambda"||op==="unit"||op==="zero"?"":" glyph-frame"),glyphs[op]),make("span","",labels[op]));
 b.title=labels[op]+(op==="lambda"||op==="unit"||op==="zero"?"を置く":"の枠を置く");
 return b;
}
function palette(){
 const lesson=puzzles[level];
 $("hypotheses").hidden=!lesson.assumptions.length;$("givens").replaceChildren();
 for(const h of lesson.assumptions){
   const b=sourceButton(button("value-source given","",()=>{}),{op:"given",given:h.label});
   drawReference(b,referenceDetails(h.label,h.type,"given"));
   b.title=nameOf({op:"given",given:h.label})+" : "+show(h.type)+" を置く";$("givens").append(b);
 }
 const chain=R.ancestors(graph,room());
 $("arguments").hidden=!chain.length;$("values").replaceChildren();
 for(const n of chain){
   const b=sourceButton(button("value-source","",()=>{}),{op:"variable",bind:n.id});
   drawReference(b,referenceInfo({op:"variable",bind:n.id,scope:room()}));
   b.title=nameOf({op:"variable",bind:n.id,scope:room()})+" を置く";$("values").append(b);
 }
 $("palette").replaceChildren();$("moreTools").replaceChildren();
 $("toolbox").hidden=lesson.tools?.length===0;
 const basic=["lambda","apply","pair","fst","snd"],offered=lesson.tools||basic;
 const tools=[...basic,"inl","inr","cases","unit","absurd"];
 const introduced=lessonOrder.slice(0,lessonOrder.indexOf(level)+1);
 for(const op of ["unpack","pack","inst","poly","witness","openWitness","refl","rewrite","zero","succ","add","induction"]){
   if(introduced.some(id=>puzzles[id].tools?.includes(op)))tools.push(op);
 }
 for(const op of tools){
   const b=sourceButton(toolButton(op),{op});
   $(offered.includes(op)?"palette":"moreTools").append(b);
 }
}
function markedTerm(text){
 const mark=document.createElement("mark");
 mark.textContent=text;
 return mark;
}
document.addEventListener("copy",event=>{
 const selection=document.getSelection();
 if(!event.clipboardData||!selection||selection.isCollapsed||selection.rangeCount!==1)return;
 const range=selection.getRangeAt(0);
 const node=range.commonAncestorContainer;
 const el=node.nodeType===Node.ELEMENT_NODE?node:node.parentElement;
 if(!el||(!el.closest(".formula,#term,#scratchTerm")&&!el.querySelector(":scope > .formula")))return;
 event.clipboardData.setData("text/plain",range.toString());
 event.preventDefault();
});
function renderProofTerm(){
 const {term,bodyRange,viewTerm}=assessment;
 const proof=$("term");
 if(bodyRange){
   const {start,end}=bodyRange;
   const mark=markedTerm(term.slice(start,end));mark.title="編集中の本体";
   proof.replaceChildren(term.slice(0,start),mark,term.slice(end));
 }else proof.textContent=term;
 const scratch=$("scratchTermRow");
 const editingScratch=!!room()&&!bodyRange;
 $("termRow").hidden=editingScratch;
 scratch.hidden=!editingScratch;
 $("scratchTerm").replaceChildren(...(scratch.hidden?[]:[markedTerm(viewTerm)]));
}
function render(){
 cancelSwipe();
 const lesson=puzzles[level];
 const analyze=()=>inspect(graph,lesson.type,room(),lesson.assumptions,lesson.theory);
 assessment=analyze();
 if(S.nameArguments(graph,assessment.params,lesson.assumptions,assessment.binderNames))assessment=analyze();
 nodeProblems.clear();
 for(const problem of [...assessment.problems,...assessment.scratchProblems]){
   if(problem.node&&!nodeProblems.has(problem.node))nodeProblems.set(problem.node,problem);
 }
 $("nextLesson").hidden=!assessment.ok;
 const locations=[null,...R.ancestors(graph,room()).reverse()];
 const crumbs=$("crumbs");crumbs.replaceChildren();
 for(const fn of locations){
   if(crumbs.childNodes.length)crumbs.append(make("span","crumb-sep","›"));
   const id=fn?.id??null;
   const b=button("crumb",fn?undefined:"証明全体",()=>go(id));
   if(fn)b.append(lambdaIcon(fn));
   if(id===room())b.setAttribute("aria-current","location");
   crumbs.append(b);
 }
 const goalType=room()?assessment.returns.get(room())??null:lesson.type;
 $("localGoal").replaceChildren("作る型　",typeFormula(goalType));
 palette();
 const field=$("field");field.replaceChildren();dropDestinations.delete(field);field.ondragover=null;field.ondrop=null;
 field.classList.toggle("function-body",!!room());
 if(body())field.append(drawShape(body()));
 else{
   const d={kind:"body",room:room()};
   field.append(placementHole(d,room()?"関数の本体に図形を置く":"編集領域に図形を置く",goalType));dropEvents(field,()=>d);
 }
 $("importTerm").hidden=S.outerTrays(graph,room()).length===0;
 const parts=S.tray(graph,room()).map(n=>drawShape(n.id));
 const tray={kind:"tray",room:room()};
 $("parts").replaceChildren(...parts,placementHole(tray,"作業台に図形を追加"),copyHole,trashHole);
 renderProofTerm();$("undo").disabled=!history.length;$("redo").disabled=!future.length;
 syncPick();verdict();
}
$("importTerm").onclick=()=>{
 const inside=room(),groups=S.outerTrays(graph,inside);
 if(!groups.length)return;
 const list=modal("外の作業台からコピー");
 for(const group of groups){
   list.append(make("h3","",group.room?"λ"+lookup(group.room).label+" の作業台":"証明全体の作業台"));
   for(const n of group.items){
     const pick=button("dialog-row","",()=>{
       close();edit(()=>S.place(graph,{id:n.id,copy:true},{kind:"tray",room:inside},level),"この作業台にコピーしました。");
     });
     pick.append(outline(n.id),make("span","type",typeFormula(assessment.labels.get(n.id))));
     list.append(pick);
   }
 }
};
function benchAction(id,getDestination){
 const el=$(id);
 el.onclick=()=>{if(source?.id)put(source,getDestination());};
 dropEvents(el,getDestination);
 return el;
}
const copyHole=benchAction("benchCopy",()=>({kind:"tray",room:room(),copy:true}));
const trashHole=benchAction("trash",()=>({kind:"trash"}));
dropEvents(document.querySelector(".bench"),()=>({kind:"tray",room:room()}));
$("undo").onclick=()=>restore(history,future);$("redo").onclick=()=>restore(future,history);
$("boardOptions").onclick=()=>{
 const b=modal("盤面の操作");
 row(b,"空の盤面から始める","この課題の図形を片付けます。元に戻せます。",()=>{close();edit(()=>{graph=S.blank();});});
 row(b,"初期配置に戻す","この課題のはじめの配置を復元します。",()=>{close();edit(()=>{graph=S.starter(level);});});
};
document.addEventListener("keydown",e=>{
 if($("modal").open)return;
 if(e.key==="Escape")clearPick();
 const key=e.key.toLowerCase();
 if(e.altKey||!(e.ctrlKey||e.metaKey))return;
 if(key==="z"||(e.ctrlKey&&!e.shiftKey&&key==="y")){
   e.preventDefault();
   if(key==="y"||e.shiftKey)restore(future,history);
   else restore(history,future);
 }
});
function enter(remember=true){
 const chapter=chapterOf(level),part=partOf(chapter);
 $("partName").textContent="第"+(parts.indexOf(part)+1)+"部 "+part.name;
 const next=nextLesson();
 $("nextLesson").textContent=next===undefined?"課題一覧へ":partOf(chapterOf(next))!==part?"次の部へ":chapterOf(next)===chapter?"次の課題へ":"次の章へ";
 $("chapterName").textContent="第"+(chapters.indexOf(chapter)+1)+"章 "+chapter.name;
 $("levelNo").textContent="課題 "+(chapter.lessons.indexOf(level)+1)+" / "+chapter.lessons.length;
 $("logicalGoal").replaceChildren(formula(sequent(puzzles[level],true)));$("correspondence").textContent=chapter.meaning;$("reading").open=false;
 $("levelName").textContent=puzzles[level].name;$("theorem").replaceChildren(formula(sequent(puzzles[level])));$("brief").textContent=puzzles[level].brief;
 $("extraTools").open=false;render();
 if(remember)progress.visit(puzzles[level].id).then(updateSaveNotice);
}
async function start(){
 document.body.inert=true;
 progress=await Kata.openProgress(storage,lessonOrder.map(i=>puzzles[i].id));
 level=lessonOrder.find(i=>puzzles[i].id===progress.current);
 retryStartup=progress.failed;
 graph=openBoard(level);enter(false);updateSaveNotice();
 document.body.inert=false;
}
start();

