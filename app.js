"use strict";
const {puzzles,parts,chapters,lessonOrder,sequent,ops,show,inspect}=Kata;
const chapterOf=id=>chapters.find(chapter=>chapter.lessons.includes(id));
const partOf=chapter=>parts.find(part=>part.chapters.includes(chapter));
const $=id=>document.getElementById(id);
const icons={
 trash:'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 .5c0 2-2.5 2-2.5 4m0 2.5v.3"/>',
 blocks:'<path d="m12 2 8 4.5-8 4.5-8-4.5L12 2Zm-8 9 8 4.5 8-4.5M4 16l8 4.5 8-4.5"/>',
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
function make(tag,cls,txt){
 const e=document.createElement(tag); if(cls)e.className=cls;if(txt!==undefined)e.append(mathText(txt));return e;
}
function button(cls,txt,fn){const e=make("button",cls,txt);e.type="button";e.onclick=fn;return e;}
const S=Shapes,R=Rooms,KEY="kata-orbit:3";
let memory={current:lessonOrder[0],boards:{},solved:[],sequentLessons:true};
try{
 const raw=localStorage.getItem(KEY)||localStorage.getItem("kata-orbit:2")||localStorage.getItem("kata-orbit:1");
 if(raw){const m=JSON.parse(raw);if(m.boards&&Array.isArray(m.solved)&&puzzles[m.current]){
   memory={...m,current:m.sequentLessons?m.current:lessonOrder[0],sequentLessons:true};
 }}
}catch{}
const openBoard=i=>S.openBoard(memory.boards[i],i);
let nodeProblems=new Map();
let level=memory.current,graph=openBoard(level),assessment,source=null,destination=null,dragging=null;
let history=[],future=[];
const room=()=>graph.view||null;
const lookup=id=>S.get(graph,id);
const body=()=>S.root(graph,room());
const labelType=t=>t?show(t):"？";
const labels={...Object.fromEntries(Object.entries(ops).map(([key,op])=>[key,op.name])),pair:"対",apply:"適用",lambda:"関数",variable:"引数"};
const glyphs={...Object.fromEntries(Object.entries(ops).map(([key,op])=>[key,op.glyph])),pair:"⟨,⟩",fst:"π₁",snd:"π₂",apply:"@",lambda:"λ"};
function save(){memory.current=level;memory.boards[level]=graph;try{localStorage.setItem(KEY,JSON.stringify(memory));}catch{}}
function record(before){history.push(before);if(history.length>100)history.shift();future=[];}
function edit(work,message){
 const before=JSON.stringify(graph);
 try{work();}catch(e){graph=JSON.parse(before);status(e.message,"error");return;}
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
function go(id){graph.view=id;graph.viewExplicit=true;destination=null;render();save();}
function status(message,kind=""){
 const s=$("status");s.className=kind;s.replaceChildren(make("span","status-dot"),make("span","",message));
}
function verdict(){
 if(!graph.root)return status("編集領域に置いた図形が証明になります。");
 if(assessment.ok)return status("証明が完成しました。","success");
 if(assessment.error)return status(assessment.error,"error");
 status("空欄 "+assessment.holes+" 個 · 図形を選んで、入れたい枠の空欄を押します。");
}
function modal(title){const d=$("modal");$("modalTitle").textContent=title;$("dialogBody").replaceChildren();if(!d.open)d.showModal();return $("dialogBody");}
function close(){if($("modal").open)$("modal").close();}
$("close").onclick=close;$("modal").addEventListener("click",e=>{if(e.target===$("modal")&&!e.target.querySelector(":hover"))close();});
function modalText(title,text){modal(title).append(make("p","",text));}
function row(body,title,sub,fn,num="",mark=""){
 const b=button("dialog-row","",fn),c=make("span");if(num)b.append(make("span","num",num));
 c.append(make("strong","",title));if(sub)c.append(make("small","",sub));b.append(c);if(mark)b.append(make("span","mark",mark));body.append(b);
}
function selectLevel(i){
 close();if(i===level)return;
 save();level=i;graph=openBoard(i);history=[];future=[];source=null;destination=null;enter();
}
function chooseLevel(){
 const b=modal("課題一覧");
 parts.forEach((part,i)=>{
   const group=make("section","part-list"),ids=part.chapters.flatMap(ch=>ch.lessons);
   const heading=make("h3","","第"+(i+1)+"部　"+part.name);
   heading.append(make("small","",ids.filter(id=>memory.solved.includes(id)).length+" / "+ids.length+" 問"));
   group.append(heading,make("p","part-summary",part.summary),...part.chapters.map(chapterSection));b.append(group);
 });
}
function chapterSection(chapter){
   const section=make("details","chapter-list"),summary=make("summary");
   section.open=chapter.lessons.includes(level);
   const completed=chapter.lessons.filter(id=>memory.solved.includes(id)).length;
   summary.append(make("span","","第"+(chapters.indexOf(chapter)+1)+"章　"+chapter.name),make("small","",completed+" / "+chapter.lessons.length+" 問"));
   section.append(summary,make("p","chapter-meaning",chapter.summary));
   chapter.lessons.forEach((id,j)=>row(section,puzzles[id].name,sequent(puzzles[id]),()=>selectLevel(id),
     String(j+1).padStart(2,"0"),memory.solved.includes(id)?"証明済み":id===level?"編集中":""));
   return section;
}
$("levels").onclick=chooseLevel;
$("help").onclick=()=>{
 const b=modal("遊び方");
 for(const [title,description] of [
  ["使える変数と目標の型","⊢ の左には、課題が与える変数の名前と型が並びます。右には作る式の型が表示されます。左が空なら、最初に使える変数はありません。関数を開くと、その中で引数が使えます。"],
  ["図形を置く","図形を押してから、空欄を押します。スマートフォンでは図形から空欄まで指を滑らせ、枠が光ったら離すと配置できます。画面の上下の端で指を止めると盤面がスクロールします。空欄を先に選ぶこともできます。編集領域に置いた一つの式が、その場所の結果です。作りかけの部品は作業台に置けます。"],
  ["関数を使う","関数はそのまま持ち運べます。適用の枠を置き、見出しに関数、内側に引数を入れると、その関数を呼ぶ式になります。二つの空欄は好きな順に埋められます。"],
  ["和と場合分け","和型 A + B の値を作るには、A の値を第1入射（ι₁）に、または B の値を第2入射（ι₂）に入れます。場合分けには和の値と二つの関数を置きます。左の関数は左側の値を、右の関数は右側の値を受け取り、同じ型の値を返します。"],
  ["単位型と空型","単位型 1 の値は ⋆ です。空型 0 の式を空型の除去に入れると、目標の型の式が得られます。"],
  ["削除する","配置した図形を選ぶと、作業台に「削除」が現れます。押すとその図形を削除します。選んだ図形や枠をもう一度押すと選択を解除できます。削除は「元に戻す」で取り消せます。"],
  ["コピーする","配置した図形を選び、作業台に現れる「ここにコピー」を押すと複製が一つ増えます。図形を直接ドラッグしてもコピーできます。中身も複製され、コピーした変数は同じ引数を指します。引数の一覧からも繰り返し置けます。"],
  ["外の項を持ち込む","関数の中で「外の作業台からコピー」を押し、持ち込みたい式を選びます。コピーが今の作業台に現れます。外の編集領域にある式は、先にその場所の作業台へコピーしておけます。"],
  ["関数の中で組む","関数の「中を編集」で本体に入ります。この関数の引数は実線、外側の引数は二重線で表示します。階層名を押すと外に戻れます。"]
 ])b.append(make("h3","",title),make("p","",description));
};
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
function put(s,d){
 if((d.copy||d.kind==="trash")&&!s.id)return;
 if(d.kind==="trash"){edit(()=>S.remove(graph,s.id));return;}
 edit(()=>S.place(graph,d.copy?{...s,copy:true}:s,d,level));
}
function pickSource(s){
 if(destination){put(s,destination);return;}
 if(JSON.stringify(s)===JSON.stringify(source)){clearPick();return;}
 source=s;syncPick();status(sourceName(s)+" の置き場所を選んでください。");
}
function pickTarget(d){
 if(source){put(source,d);return;}
 if(JSON.stringify(d)===JSON.stringify(destination)){clearPick();return;}
 destination=d;syncPick();status(targetName(d)+" に置く図形を選んでください。");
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
 if(n.op==="pair")return i===0?"第1成分":"第2成分";
 if(n.op==="apply")return i===0?"関数":"引数";
 return ops[n.op].ins[i];
}
function placementHole(destination,label,type){
 const hole=targetButton(make("button","hole","＋"),destination);
 hole.type="button";hole.setAttribute("aria-label",label);
 if(type!==undefined){
   hole.dataset.kind=referenceKind(type);
   hole.append(make("span","slot-type",labelType(type)));
 }
 return hole;
}
function drawSlot(n,i){
 const cell=make("div","cell");
 const title=slotName(n,i),caption=make("span","cell-caption",title);
 const problem=nodeProblems.get(n.inputs[i]);
 if(problem?.edge?.dest===n.id&&problem.edge.i===i){cell.classList.add("mismatch");caption.textContent+=" · 型不一致";}
 cell.append(caption);
 if(n.inputs[i])cell.append(drawShape(n.inputs[i]));
 else{
   const t=assessment.ports.get(n.id)?.[i];
   cell.append(placementHole({kind:"slot",owner:n.id,i},labels[n.op]+"・"+title+"を置く",t??null));
 }
 return cell;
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
 arr:"関数",pi:"依存関数",prod:"対",sigma:"依存対",sum:"和型の値",
 forall:"多相の値",exists:"包み",individual:"個体",natural:"自然数",
 unit:"単位値",empty:"空型の項",equality:"等号の証拠"
};
function referenceInfo(n){
 const given=n.op==="given",name=given?n.given:lookup(n.bind)?.label||"?";
 const type=given?puzzles[level].assumptions.find(h=>h.label===name)?.type:assessment.params.get(n.bind)??assessment.labels.get(n.id);
 const kind=referenceKind(type);
 const origin=given?"given":n.bind===n.scope?"local":"outer";
 const valueKind=valueKinds[kind]||(kind.startsWith("predicate")?"証拠":"値");
 const from=origin==="local"?"引数":"外側の引数";
 const role=given?valueKind:kind==="unknown"?from:from+"（"+valueKind+"）";
 return {name,type,kind,origin,role};
}
function drawReference(el,n,surface=el){
 const {name,type,kind,origin,role}=referenceInfo(n);
 surface.dataset.kind=kind;
 surface.dataset.origin=origin;
 const badge=make("var","reference-badge",name);
 el.replaceChildren(badge,make("span","reference-role",role),make("span","type",labelType(type)));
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
function outline(id,ancestors=new Set()){
 if(!id){const hole=make("span","outline-hole","□");hole.setAttribute("aria-label","空欄");return hole;}
 const n=lookup(id);
 if(ancestors.has(id))return make("span","outline-hole","循環");
 const piece=make("span","outline-piece "+n.op,nameOf(n));
 if(n.op==="lambda")piece.replaceChildren(lambdaIcon(n));
 if(n.op==="given"||n.op==="variable"){
   drawReference(piece,n);
 }
 if(n.inputs.length){
   ancestors.add(id);
   for(const child of n.inputs)piece.append(outline(child,ancestors));
   ancestors.delete(id);
 }
 markTypeProblem(piece,id);
 return piece;
}
function drawShape(id){
 const n=lookup(id),atom=n.op==="given"||n.op==="variable"||n.op==="lambda"||n.op==="unit"||n.op==="zero";
 const appearance=atom?"atom":"frame";
 const box=make("div","expr "+n.op+" "+appearance);box.dataset.id=id;
 const head=make("div","shape-head"),grip=sourceButton(button("grip","",()=>{}),{id});
 const name=nameOf(n);
 const reference=n.op==="given"||n.op==="variable";
 if(reference){
   drawReference(grip,n,box);
 }else{
   const icon=make("strong","");
   icon.append(n.op==="lambda"?lambdaIcon(n):mathText(glyphs[n.op]));
   grip.append(icon,make("span","",labels[n.op]));
 }
 grip.title=name+" を移動またはコピー";head.append(grip);
 if(!reference)head.append(make("span","type",labelType(assessment.labels.get(id))));
 const typeArg=assessment.typeArguments.get(id);
 if(typeArg){
   const caption={unpack:"開いた型",pack:"包む型",inst:"具体化する型",poly:"任意の型"}[n.op];
   head.append(make("small","type-argument",caption+" "+labelType(typeArg)));
 }
 box.append(head);
 markTypeProblem(head,id);
 if(n.op==="lambda"){
   box.classList.add("function-overview");
   const summary=make("div","body-outline");
   const preview=outline(n.inputs[0]);
   const hasError=preview.matches(".node-error")||preview.querySelector(".node-error");
   summary.append(make("span","outline-label",hasError?"本体に型エラー":"本体"),preview);
   if(hasError)box.classList.add("body-error");
   box.append(summary);
   box.append(button("open-room","中を編集",()=>go(id)));
 }
 if(n.op==="apply"){
   const crown=make("div","apply-fn");crown.append(drawSlot(n,0));box.append(crown);
   const inside=make("div","apply-arg");inside.append(drawSlot(n,1));box.append(inside);
 }else if(n.op==="cases"){
   const subject=make("div","case-subject"),branches=make("div","case-branches");
   subject.append(drawSlot(n,0));branches.append(drawSlot(n,1),drawSlot(n,2));box.append(subject,branches);
 }else if(!atom){
   const cells=make("div","cells");n.inputs.forEach((_,i)=>cells.append(drawSlot(n,i)));box.append(cells);
 }
 // The entire silhouette can be picked up, including on a touchscreen.
 dragSource(box,{id});
 box.onclick=e=>{
   if(e.target.closest("button")||e.target.closest(".expr")!==box)return;
   e.stopPropagation();pickSource({id});
 };
 return box;
}
function palette(){
 const lesson=puzzles[level];
 $("hypotheses").hidden=!lesson.assumptions.length;$("givens").replaceChildren();
 for(const h of lesson.assumptions){
   const b=sourceButton(button("value-source given","",()=>{}),{op:"given",given:h.label});
   drawReference(b,{op:"given",given:h.label});
   b.title=nameOf({op:"given",given:h.label})+" : "+show(h.type)+" を置く";$("givens").append(b);
 }
 const chain=R.ancestors(graph,room());
 $("arguments").hidden=!chain.length;$("values").replaceChildren();
 for(const n of chain){
   const b=sourceButton(button("value-source","",()=>{}),{op:"variable",bind:n.id});
   drawReference(b,{op:"variable",bind:n.id,scope:room()});
   b.title=nameOf({op:"variable",bind:n.id,scope:room()})+" を置く";$("values").append(b);
 }
 $("palette").replaceChildren();$("moreTools").replaceChildren();
 $("toolbox").hidden=lesson.tools?.length===0;
 const basic=["lambda","apply","pair","fst","snd"],offered=lesson.tools||basic;
 const tools=[...basic,"inl","inr","cases","unit","absurd"];
 const introduced=lessonOrder.slice(0,lessonOrder.indexOf(level)+1);
 for(const op of ["unpack","pack","inst","poly","witness","openWitness","rewrite","zero","succ","induction"]){
   if(introduced.some(id=>puzzles[id].tools?.includes(op)))tools.push(op);
 }
 for(const op of tools){
   const b=sourceButton(button("palette-row "+op,"",()=>{}),{op});
   b.append(make("span","glyph"+(op==="lambda"||op==="unit"||op==="zero"?"":" glyph-frame"),glyphs[op]),make("span","",labels[op]));
   b.title=labels[op]+(op==="lambda"||op==="unit"||op==="zero"?"を置く":"の枠を置く");$(offered.includes(op)?"palette":"moreTools").append(b);
 }
}
function renderProofTerm(){
 const {term,bodyRange,viewTerm}=assessment;
 const proof=$("term");
 if(bodyRange){
   const {start,end}=bodyRange;
   const mark=make("mark","",term.slice(start,end));mark.title="編集中の本体";
   proof.replaceChildren(mathText(term.slice(0,start)),mark,mathText(term.slice(end)));
 }else proof.replaceChildren(mathText(term));
 const scratch=$("scratchTermRow");
 scratch.hidden=!room()||!!bodyRange;
 $("scratchTerm").replaceChildren(...(scratch.hidden?[]:[make("mark","",viewTerm)]));
}
function render(){
 cancelSwipe();
 const lesson=puzzles[level];
 const analyze=()=>inspect(graph,lesson.type,room(),lesson.assumptions);
 assessment=analyze();
 if(S.nameArguments(graph,assessment.params,lesson.assumptions,assessment.binderNames))assessment=analyze();
 nodeProblems.clear();
 for(const problem of [...assessment.problems,...assessment.scratchProblems]){
   if(problem.node&&!nodeProblems.has(problem.node))nodeProblems.set(problem.node,problem);
 }
 $("nextLesson").hidden=!assessment.ok;
 if(assessment.ok&&!memory.solved.includes(level))memory.solved.push(level);
 const locations=[{id:null,label:"証明全体"},...R.ancestors(graph,room()).reverse().map(n=>({id:n.id,label:"λ"+n.label+" の中"}))];
 const crumbs=$("crumbs");crumbs.replaceChildren();
 for(const item of locations){
   if(crumbs.childNodes.length)crumbs.append(make("span","crumb-sep","›"));
   const b=button("crumb",item.label,()=>go(item.id));if(item.id===room())b.setAttribute("aria-current","location");crumbs.append(b);
 }
 $("localGoal").textContent="作る型　"+labelType(room()?assessment.returns.get(room()):puzzles[level].type);
 palette();
 const field=$("field");field.replaceChildren();dropDestinations.delete(field);field.ondragover=null;field.ondrop=null;
 if(body())field.append(drawShape(body()));
 else{
   const d={kind:"body",room:room()};
   field.append(placementHole(d,room()?"関数の本体に図形を置く":"編集領域に図形を置く"));dropEvents(field,()=>d);
 }
 $("importTerm").hidden=!room();
 const parts=S.tray(graph,room()).map(n=>drawShape(n.id));
 const tray={kind:"tray",room:room()};
 $("parts").replaceChildren(...parts,placementHole(tray,"作業台に図形を追加"),copyHole,trashHole);
 renderProofTerm();$("undo").disabled=!history.length;$("redo").disabled=!future.length;
 syncPick();verdict();
}
$("importTerm").onclick=()=>{
 const inside=room(),groups=S.outerTrays(graph,inside);
 const list=modal("外の作業台からコピー");
 if(!groups.length)list.append(make("p","","外の作業台に持ち込める式がありません。外に戻って、使いたい式を作業台に置いてください。"));
 for(const group of groups){
   list.append(make("h3","",group.room?"λ"+lookup(group.room).label+" の作業台":"証明全体の作業台"));
   for(const n of group.items){
     const pick=button("dialog-row","",()=>{
       close();edit(()=>S.place(graph,{id:n.id,copy:true},{kind:"tray",room:inside},level),"この作業台にコピーしました。");
     });
     pick.append(outline(n.id),make("span","type",labelType(assessment.labels.get(n.id))));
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
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){e.preventDefault();if(e.shiftKey)restore(future,history);else restore(history,future);}
});
function enter(){
 const chapter=chapterOf(level),part=partOf(chapter);
 $("partName").textContent="第"+(parts.indexOf(part)+1)+"部 "+part.name;
 const next=nextLesson();
 $("nextLesson").textContent=next===undefined?"課題一覧へ":partOf(chapterOf(next))!==part?"次の部へ":chapterOf(next)===chapter?"次の課題へ":"次の章へ";
 $("chapterName").textContent="第"+(chapters.indexOf(chapter)+1)+"章 "+chapter.name;
 $("levelNo").textContent="課題 "+(chapter.lessons.indexOf(level)+1)+" / "+chapter.lessons.length;
 $("logicalGoal").textContent=sequent(puzzles[level],true);$("correspondence").textContent=chapter.meaning;$("reading").open=false;
 $("levelName").textContent=puzzles[level].name;$("theorem").textContent=sequent(puzzles[level]);$("brief").textContent=puzzles[level].brief;
 $("extraTools").open=false;render();save();
}
function sculpture(){
 const c=$("sculpture"),w=c.clientWidth,h=c.clientHeight,ratio=Math.min(devicePixelRatio||1,2);if(!w||!h)return;
 c.width=Math.round(w*ratio);c.height=Math.round(h*ratio);const ctx=c.getContext("2d");if(!ctx)return;ctx.scale(ratio,ratio);
 const cx=w*(w<650?.88:.795),cy=h*.49,unit=h*.37;
 const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,h*2.1);glow.addColorStop(0,"#393451");glow.addColorStop(1,"#19182e");ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
 function ellipse(a,b,rot,col,dash=[]){ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);ctx.strokeStyle=col;ctx.setLineDash(dash);ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(0,0,a,b,0,0,Math.PI*2);ctx.stroke();ctx.restore();}
 ellipse(unit*3.5,unit*.89,-.24,"#aaa2d252",[3,5]);ellipse(unit*3.0,unit*1.02,-.24,"#b5aad757");ellipse(unit*2.35,unit*1.55,.43,"#a599cc26");
 const faces=[],tau=2*Math.PI,segments=60,sides=9;
 function point(u,v){
  const r=1.02+.13*Math.cos(3*u)+.41*Math.cos(v+u*2),x=r*Math.cos(u),y=r*Math.sin(u),z=.4*Math.sin(v+u*2)+.23*Math.sin(u*3);
  const yy=y*.67-z*.74,zz=y*.74+z*.67;
  return {x:cx+(x*.88+yy*.47)*unit*1.23,y:cy+(-x*.47+yy*.88)*unit*1.23,z:zz};
 }
 for(let i=0;i<segments;i++)for(let j=0;j<sides;j++){
  const u=i*tau/segments,v=j*tau/sides,p=[point(u,v),point(u+tau/segments,v),point(u+tau/segments,v+tau/sides),point(u,v+tau/sides)];
  faces.push({p,z:p.reduce((s,q)=>s+q.z,0)/4,u,v});
 }
 faces.sort((a,b)=>a.z-b.z);ctx.lineWidth=.65;
 for(const {p,u,v,z} of faces){const light=Math.max(0,Math.min(1,.48+.32*Math.cos(v+2*u-1)+.19*Math.sin(u)+z*.12));const hue=245+22*Math.cos(u-.6);
  ctx.fillStyle="hsl("+hue+" 45% "+(23+light*55)+"%)";ctx.strokeStyle="hsla(251,90%,88%,"+(.32+light*.36)+")";
  ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();ctx.fill();ctx.stroke();
 }
 for(const [dx,dy] of [[-2.35,-.43],[2.17,.47],[2.69,-.87],[-1.52,1.04]]){const x=cx+dx*unit,y=cy+dy*unit;ctx.strokeStyle="#d8ccef";ctx.beginPath();ctx.moveTo(x-3,y);ctx.lineTo(x+3,y);ctx.moveTo(x,y-3);ctx.lineTo(x,y+3);ctx.stroke();}
}
enter();sculpture();
new ResizeObserver(sculpture).observe($("sculpture"));

