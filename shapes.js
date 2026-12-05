"use strict";
// Each copied occurrence keeps its reference to the enclosing binder.
(function(host){
 const {ops,puzzles}=host.Kata;
 const R=host.Rooms;
 const get=(g,id)=>g.nodes.find(n=>n.id===id);
 const root=(g,room)=>R.resultOf(g,room);
 function blank(){return {version:3,root:null,nodes:[],view:null,serial:0};}
 function freshId(g){
   let id;
   do{id="s"+(++g.serial);}while(get(g,id));
   return id;
 }
 function availableName(used,candidates){
   for(let suffix="";;suffix+="′"){
     for(const name of candidates)if(!used.has(name+suffix))return name+suffix;
   }
 }
 const provisionalNames=["x","y","z"];
 function provisionalName(g,level){
   const used=new Set(puzzles[level].assumptions.map(h=>h.label));
   for(const n of g.nodes)if(n.op==="lambda")used.add(n.label);
   return availableName(used,provisionalNames);
 }
 function resolved(type){
   while(type?.tag==="var"&&type.link)type=type.link;
   return type;
 }
 function argumentNames(type){
   type=resolved(type);
   if(type==="⊤")return ["u"];
   if(type==="⊥")return ["z"];
   if(type==="D")return provisionalNames;
   if(type==="ℕ")return ["n","m"];
   if(type?.tag==="pi")return ["f","g"];
   if(type?.tag==="indexed")return ["p","q"];
   if(typeof type==="string")return [type.toLowerCase()];
   if(type?.tag==="hidden")return [type.name.toLowerCase()];
   if(type?.tag==="forall")return argumentNames(type.body)||["u"];
   if(type?.tag==="exists")return ["p","q"];
   if(type?.tag==="sum")return ["s","t"];
   if(type?.tag==="prod")return ["p","q"];
   if(type?.tag==="arr")return resolved(type.b)==="⊥"?["n","m"]:["f","g","h"];
   return null;
 }
 function nameArguments(g,params,assumptions,binderNames=new Map()){
   const nodes=new Map(g.nodes.map(n=>[n.id,n]));
   const used=new Set(assumptions.map(h=>h.label));
   const visited=new Set();
   let changed=false;
   function visit(n){
     if(!n||visited.has(n.id))return;
     visited.add(n.id);
     if(n.op==="lambda"){
       const binder=binderNames.get(n.id);
       // Off-screen workbenches may be absent from this inference pass.
       const fallback=params.has(n.id)||!n.label?provisionalNames:[n.label,...provisionalNames];
       const candidates=binder?[binder]:argumentNames(params.get(n.id))||fallback;
       const label=availableName(used,candidates);
       if(n.label!==label){n.label=label;changed=true;}
       used.add(label);
     }
     for(const id of n.inputs)visit(nodes.get(id));
   }
   // Name the proof in reading order before reserving names for workbench terms.
   visit(nodes.get(g.root));
   const attached=new Set(g.nodes.flatMap(n=>n.inputs));
   for(const n of g.nodes)if(!attached.has(n.id))visit(n);
   return changed;
 }
 function create(g,op,room,extra={}){
   const n={id:freshId(g),op,scope:room,inputs:ops[op].ins.map(()=>null),...extra};
   g.nodes.push(n);return n;
 }
 function tray(g,room){
   const occupied=new Set([root(g,room)]);
   for(const n of g.nodes)if(n.scope===room&&n.op!=="lambda")n.inputs.forEach(id=>occupied.add(id));
   return g.nodes.filter(n=>n.scope===room&&!occupied.has(n.id));
 }
 function outerTrays(g,room){
   return R.ancestors(g,room).map(fn=>{
     // A tray may contain the function being edited, nested inside a frame.
     const items=tray(g,fn.scope).filter(n=>!contents(g,n.id,false).has(fn.id));
     return {room:fn.scope,items};
   }).filter(group=>group.items.length);
 }
 function starter(level){
   const g=blank();
   if(puzzles[level].assumptions.length||puzzles[level].type.tag!=="arr")return g;
   const fn=create(g,"lambda",null,{label:puzzles[level].names[0]});
   g.root=fn.id;
   if(puzzles[level].id==="swap-pair"){
     fn.inputs[0]=create(g,"pair",fn.id).id;
     for(const op of ["fst","snd"]){
       const part=create(g,op,fn.id);
       part.inputs[0]=create(g,"variable",fn.id,{bind:fn.id}).id;
     }
   }
   if(puzzles[level].id==="keep-first")fn.inputs[0]=create(g,"lambda",fn.id,{label:"y"}).id;
   return g;
 }
 // Expand each old wire use into an occurrence. Keep the previous storage
 // key intact, and carry over unfinished components in each room's tray.
 function migrate(saved){
   if(saved.version===3){
     const retired=new Set(saved.nodes.filter(n=>n.op==="variable"&&!n.bind).map(n=>n.id));
     if(!retired.size)return saved;
     return {...saved,root:retired.has(saved.root)?null:saved.root,
       nodes:saved.nodes.filter(n=>!retired.has(n.id)).map(n=>({...n,inputs:n.inputs.map(id=>retired.has(id)?null:id)}))};
   }
   const old=R.migrate(saved),g=blank(),byId=new Map(old.nodes.map(n=>[n.id,n]));
   const used=new Set(old.nodes.flatMap(n=>n.inputs));used.add(old.root);
   const loose=new Map(),firstCopy=new Map();
   for(const n of old.nodes){
     if(used.has(n.id))continue;
     if(!loose.has(n.scope))loose.set(n.scope,[]);
     loose.get(n.scope).push(n.id);
   }
   function expand(id,room,env){
     const n=byId.get(id);if(!n||n.op==="variable"&&!n.bind)return null;
     const out=create(g,n.op,room);
     if(!firstCopy.has(id))firstCopy.set(id,out.id);
     if(n.label)out.label=n.label;
     if(n.op==="variable")out.bind=env.get(n.bind)||"missing/"+n.bind;
     if(n.op==="lambda"){
       env=new Map(env).set(id,out.id);room=out.id;
       for(const child of loose.get(id)||[])expand(child,room,env);
     }
     out.inputs=n.inputs.map(child=>expand(child,room,env));return out.id;
   }
   g.root=expand(old.root,null,new Map());
   for(const id of loose.get(null)||[])expand(id,null,new Map());
   g.view=firstCopy.get(old.view)||null;return g;
 }
 function validateBoard(g){
   if(!Number.isSafeInteger(g.serial)||g.serial<0||g.serial>=Number.MAX_SAFE_INTEGER)throw Error("serial");
   const nodes=new Map(g.nodes.map(n=>[n.id,n]));
   if(nodes.size!==g.nodes.length)throw Error("duplicate node");
   const parent=new Map();
   for(const n of g.nodes){
     if(typeof n.id!=="string"||!n.id||!Object.hasOwn(ops,n.op)||
       !Array.isArray(n.inputs)||n.inputs.length!==ops[n.op].ins.length)throw Error("node");
     if(n.scope!==null&&nodes.get(n.scope)?.op!=="lambda")throw Error("scope");
     if(n.op==="lambda"&&typeof n.label!=="string")throw Error("label");
     if(n.op==="given"&&typeof n.given!=="string")throw Error("given");
     for(const child of n.inputs){
       if(child===null)continue;
       if(!nodes.has(child)||parent.has(child)||nodes.get(child).scope!==(n.op==="lambda"?n.id:n.scope))throw Error("input");
       parent.set(child,n.id);
     }
   }
   if(g.root!==null&&(!nodes.has(g.root)||nodes.get(g.root).scope!==null||parent.has(g.root)))throw Error("root");
   if(g.view!=null&&nodes.get(g.view)?.op!=="lambda")throw Error("view");
   // Loose tray items belong to their room as well. Follow both kinds of ownership.
   const checked=new Set();
   for(const n of g.nodes){
     const path=new Set();
     let id=n.id;
     while(id&&!checked.has(id)){
       if(path.has(id))throw Error("cycle");
       path.add(id);
       id=parent.get(id)??nodes.get(id).scope;
     }
     for(const visited of path)checked.add(visited);
   }
 }
 function openBoard(saved,level,onRecovery){
   if(saved==null)return starter(level);
   let g;
   try{
     if(![undefined,1,2,3].includes(saved.version)||!Array.isArray(saved.nodes))throw Error("format");
     g=migrate(saved);
     validateBoard(g);
   }catch{
     onRecovery?.();
     return starter(level);
   }
   // Earlier releases saved the outer function's room on first display.
   // Only correct that untouched starter; keep intentional visits and edits.
   if(!g.viewExplicit&&g.view&&g.view===g.root){
     const initial=starter(level);
     if(g.serial===initial.serial&&JSON.stringify(g.nodes)===JSON.stringify(initial.nodes))g.view=null;
   }
   return g;
 }
 function contents(g,id,includeTray=true){
   const found=new Set(),todo=[id];
   while(todo.length){
     const n=get(g,todo.pop());if(!n||found.has(n.id))continue;
     found.add(n.id);todo.push(...n.inputs);
     if(includeTray&&n.op==="lambda")todo.push(...tray(g,n.id).map(v=>v.id));
   }
   return found;
 }
 function containsDestination(g,id,d,tree=contents(g,id)){
   const room=d.kind==="slot"?get(g,d.owner)?.scope:d.room;
   return tree.has(d.owner)||tree.has(room);
 }
 function detach(g,id){
   if(g.root===id){g.root=null;return;}
   for(const n of g.nodes){
     const i=n.inputs.indexOf(id);if(i>=0){n.inputs[i]=null;return;}
   }
 }
 function rehome(g,id,room){
   const n=get(g,id);if(!n)return;
   n.scope=room;
   if(n.op!=="lambda")n.inputs.forEach(child=>rehome(g,child,room));
 }
 function duplicate(g,original,id,room,level,renamed=new Map()){
   const n=get(original,id);
   const extra={};
   if(n.op==="lambda")extra.label=provisionalName(g,level);
   if(n.op==="given")extra.given=n.given;
   if(n.op==="rewrite"&&n.occurrence!=null)extra.occurrence=n.occurrence;
   if(n.op==="variable")extra.bind=renamed.get(n.bind)||n.bind;
   const copy=create(g,n.op,room,extra);
   if(n.op==="lambda"){
     const parts=tray(original,n.id);
     renamed=new Map(renamed).set(n.id,copy.id);room=copy.id;
     for(const part of parts)duplicate(g,original,part.id,room,level,renamed);
   }
   copy.inputs=n.inputs.map(child=>child?duplicate(g,original,child,room,level,renamed):null);
   return copy.id;
 }
 function target(g,d){
   if(d.kind==="tray")return {room:d.room};
   if(d.kind==="body")return {room:d.room,occupied:root(g,d.room)};
   const frame=get(g,d.owner);
   if(!frame||frame.op==="lambda"||!Number.isInteger(d.i)||d.i<0||d.i>=frame.inputs.length)throw Error("配置先を選び直してください。");
   return {room:frame.scope,occupied:frame.inputs[d.i]};
 }
 function place(g,source,d,level){
   const {room,occupied}=target(g,d);
   if(occupied)throw Error("ここには図形があります。先にその図形を作業台へ移せます。");
   const chain=new Set(R.ancestors(g,room).map(n=>n.id));
   if(source.op==="variable"&&!chain.has(source.bind))throw Error("この引数は元の関数の内側で使えます。");
   let id;
   if(source.id){
     if(!get(g,source.id))throw Error("置く図形を選び直してください。");
     const tree=contents(g,source.id);
     const inside=containsDestination(g,source.id,d,tree);
     if(!source.copy&&inside)throw Error("図形を自分自身の中には置けません。");
     for(const key of tree){
       const bind=get(g,key).bind;
       if(bind&&!tree.has(bind)&&!chain.has(bind))throw Error("この図形は外に出すと引数の束縛を失います。");
     }
     // Snapshot when copying into one's own descendant, so a copy never
     // recursively visits the newly created occurrence.
     if(source.copy){
       const original=inside?structuredClone(g):g;
       id=duplicate(g,original,source.id,room,level);
     }else{id=source.id;detach(g,id);rehome(g,id,room);}
   }else{
     if(!Object.hasOwn(ops,source.op))throw Error("図形を選んでください。");
     const extra=source.bind?{bind:source.bind}:{};
     if(source.op==="given"){
       if(!puzzles[level].assumptions.some(h=>h.label===source.given))throw Error("この課題で使える変数を選んでください。");
       extra.given=source.given;
     }
     if(source.op==="lambda")extra.label=provisionalName(g,level);
     id=create(g,source.op,room,extra).id;
   }
   if(d.kind==="body")R.setResult(g,room,id);
   if(d.kind==="slot")get(g,d.owner).inputs[d.i]=id;
   return id;
 }
 function remove(g,id){
   const gone=contents(g,id),chain=R.ancestors(g,g.view);
   detach(g,id);g.nodes=g.nodes.filter(n=>!gone.has(n.id));
   if(gone.has(g.view))g.view=chain.find(n=>!gone.has(n.id))?.id||null;
 }
 host.Shapes={get,root,nameArguments,blank,starter,migrate,openBoard,tray,outerTrays,containsDestination,place,remove};
})(globalThis);

