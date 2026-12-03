"use strict";
// The displayed term is a tree of occurrences. Only references to binders
// and identities of free variables are shared between copied values.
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
 function provisionalName(g,level,scope){
   const visible=scope===undefined?g.nodes:R.ancestors(g,scope);
   const used=new Set([...visible.map(n=>n.label),...puzzles[level].assumptions.map(h=>h.label)]);
   return availableName(used,["x","y","z"]);
 }
 function resolved(type){
   while(type?.tag==="var"&&type.link)type=type.link;
   return type;
 }
 function argumentNames(type){
   type=resolved(type);
   if(type==="⊤")return ["u"];
   if(type==="⊥")return ["z"];
   if(typeof type==="string")return [type.toLowerCase()];
   if(type?.tag==="sum")return ["s","t"];
   if(type?.tag==="prod")return ["p","q"];
   if(type?.tag==="arr")return resolved(type.b)==="⊥"?["n","m"]:["f","g","h"];
   return null;
 }
 function nameArguments(g,params,assumptions){
   const children=new Map(),freeNames=new Map();
   for(const n of g.nodes){
     if(n.op==="lambda"){
       const scope=n.scope??null;
       if(!children.has(scope))children.set(scope,[]);
       children.get(scope).push(n);
     }else if(n.op==="variable"&&!n.bind&&n.label){
       // A draft inside a function must still read as a free variable.
       for(const fn of R.ancestors(g,n.scope)){
         if(!freeNames.has(fn.id))freeNames.set(fn.id,new Set());
         freeNames.get(fn.id).add(n.label);
       }
     }
   }
   const visible=new Set(assumptions.map(h=>h.label));
   let changed=false;
   function visit(scope){
     for(const fn of children.get(scope)||[]){
       const used=new Set([...visible,...(freeNames.get(fn.id)||[])]);
       const candidates=argumentNames(params.get(fn.id))||[fn.label||"x","x","y","z"];
       const label=availableName(used,candidates);
       if(fn.label!==label){fn.label=label;changed=true;}
       visible.add(label);
       visit(fn.id);
       visible.delete(label);
     }
   }
   visit(null);
   return changed;
 }
 function create(g,op,room,extra={}){
   const n={id:freshId(g),op,scope:room,inputs:ops[op].ins.map(()=>null),...extra};
   if(op==="variable"&&!n.bind&&!n.freeId)n.freeId=n.id;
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
   if(level===0){
     fn.inputs[0]=create(g,"pair",fn.id).id;
     for(const op of ["fst","snd"]){
       const part=create(g,op,fn.id);
       part.inputs[0]=create(g,"variable",fn.id,{bind:fn.id}).id;
     }
   }
   if(level===6)fn.inputs[0]=create(g,"lambda",fn.id,{label:"y"}).id;
   return g;
 }
 // Expand each old wire use into an occurrence. Keep the previous storage
 // key intact, and carry over unfinished components in each room's tray.
 function migrate(saved){
   if(saved.version===3)return saved;
   const old=R.migrate(saved),g=blank(),byId=new Map(old.nodes.map(n=>[n.id,n]));
   const used=new Set(old.nodes.flatMap(n=>n.inputs));used.add(old.root);
   const loose=new Map(),firstCopy=new Map();
   for(const n of old.nodes){
     if(used.has(n.id))continue;
     if(!loose.has(n.scope))loose.set(n.scope,[]);
     loose.get(n.scope).push(n.id);
   }
   function expand(id,room,env){
     const n=byId.get(id);if(!n)return null;
     const out=create(g,n.op,room);
     if(!firstCopy.has(id))firstCopy.set(id,out.id);
     if(n.label)out.label=n.label;
     if(n.op==="variable"){
       if(n.bind){out.bind=env.get(n.bind)||"missing/"+n.bind;delete out.freeId;}
       else out.freeId="legacy/"+(n.freeId||id);
     }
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
 function openBoard(saved,level){
   if(!saved)return starter(level);
   const g=migrate(saved);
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
   if(n.op==="lambda")extra.label=provisionalName(g,level,room);
   if(n.op==="given")extra.given=n.given;
   if(n.op==="variable"){
     if(n.bind)extra.bind=renamed.get(n.bind)||n.bind;
     else{extra.label=n.label;extra.freeId=n.freeId||n.id;}
   }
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
   if(source.bind&&!chain.has(source.bind))throw Error("この引数は元の関数の内側で使えます。");
   let id;
   if(source.id){
     if(!get(g,source.id))throw Error("置く図形を選び直してください。");
     const tree=contents(g,source.id);
     if(!source.copy&&(tree.has(d.owner)||tree.has(room)))throw Error("図形を自分自身の中には置けません。");
     for(const key of tree){
       const bind=get(g,key).bind;
       if(bind&&!tree.has(bind)&&!chain.has(bind))throw Error("この図形は外に出すと引数の束縛を失います。");
     }
     // Snapshot when copying into one's own descendant, so a copy never
     // recursively visits the newly created occurrence.
     if(source.copy){
       const original=tree.has(room)||tree.has(d.owner)?structuredClone(g):g;
       id=duplicate(g,original,source.id,room,level);
     }else{id=source.id;detach(g,id);rehome(g,id,room);}
   }else{
     if(!Object.hasOwn(ops,source.op))throw Error("図形を選んでください。");
     const extra=source.bind?{bind:source.bind}:{};
     if(source.op==="given"){
       if(!puzzles[level].assumptions.some(h=>h.label===source.given))throw Error("この課題で使える変数を選んでください。");
       extra.given=source.given;
     }
     if(source.op==="lambda")extra.label=provisionalName(g,level,room);
     if(source.op==="variable"&&!source.bind)extra.label=provisionalName(g,level);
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
 function wrap(g,room,free){
   const body=root(g,room),members=contents(g,body,false);
   const v=get(g,free);
   if(!v||v.bind||!members.has(free))throw Error("式に含まれる仮の入力を選んでください。");
   const key=v.freeId||v.id,fn=create(g,"lambda",room,{label:v.label});
   for(const id of members){
     const n=get(g,id);
     if(n.op==="variable"&&!n.bind&&(n.freeId||n.id)===key){n.bind=fn.id;delete n.label;delete n.freeId;}
   }
   rehome(g,body,fn.id);fn.inputs[0]=body;R.setResult(g,room,fn.id);return fn.id;
 }
 host.Shapes={get,root,nameArguments,blank,starter,migrate,openBoard,tray,outerTrays,place,remove,wrap};
})(globalThis);

