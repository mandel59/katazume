"use strict";
// A function is a value in its parent's room. Its single syntax-tree input
// is edited through the return socket in its own room.
(function(host){
  const {ops,puzzles}=host.Kata;
  function node(id,op,x,y,scope=null,inputs=[],extra={}){
    return {id,op,x,y,scope,inputs:ops[op].ins.map((_,i)=>inputs[i]||null),...extra};
  }
  function starter(level,mobile=false){
    const label=puzzles[level].names[0];
    const nodes=[node("l","lambda",0,70,null,[],{label}),node("v","variable",0,76,"l",[],{bind:"l"})];
    if(level===0){
      nodes[0].inputs[0]="c";
      nodes.push(node("p","fst",mobile?211:202,0,"l",["v"]),node("q","snd",mobile?211:202,147,"l",["v"]),
        node("c","pair",mobile?0:404,mobile?211:63,"l"));
    }
    if(level===6){
      nodes[0].inputs[0]="inner";
      nodes.push(node("inner","lambda",210,75,"l",[],{label:"y"}));
    }
    return {version:2,root:"l",nodes,view:"l"};
  }
  function ancestors(graph,scope){
    const result=[],seen=new Set();
    while(scope&&!seen.has(scope)){
      seen.add(scope);const n=graph.nodes.find(n=>n.id===scope&&n.op==="lambda");
      if(!n)break;result.push(n);scope=n.scope;
    }
    return result;
  }
  function migrate(old){
    if(old.version===2)return old;
    const source=new Map(old.nodes.map(n=>[n.id,n])),nodes=[],used=new Set(),instances=new Map();
    const reserved=new Set(source.keys());let seq=0;
    function copy(id,scope,bindings){
      if(!source.has(id))return null;
      const key=JSON.stringify([scope,id]);if(instances.has(key))return instances.get(key);
      const original=source.get(id);let next=id;
      if(used.has(next)){do{next="m"+(++seq);}while(reserved.has(next)||used.has(next));}
      used.add(next);instances.set(key,next);
      const n={...original,id:next,scope,inputs:[]};nodes.push(n);
      if(n.op==="variable"){
        if(n.bind)n.bind=bindings.get(n.bind)||n.bind;
        else n.freeId=id;
      }
      const inner=n.op==="lambda";
      const env=inner?new Map(bindings).set(id,next):bindings;
      n.inputs=original.inputs.map(child=>child?copy(child,inner?next:scope,env):null);
      return next;
    }
    const root=copy(old.root,null,new Map());
    // Old loose fragments had no explicit owner. Place them with the deepest
    // binder they use, retaining their coordinates and all existing links.
    function dependencyBinders(id,found,seen){
      if(!id||seen.has(id))return;seen.add(id);
      const n=source.get(id);if(!n)return;
      if(n.bind)found.add(n.bind);
      n.inputs.forEach(child=>dependencyBinders(child,found,seen));
    }
    const scratch=old.nodes.slice().sort((a,b)=>Number(b.op==="lambda")-Number(a.op==="lambda"));
    for(const n of scratch){
      if(used.has(n.id))continue;
      const deps=new Set();dependencyBinders(n.id,deps,new Set());
      const candidates=nodes.filter(b=>deps.has(b.id)&&b.op==="lambda");
      candidates.sort((a,b)=>ancestors({nodes},b.id).length-ancestors({nodes},a.id).length);
      const scope=candidates[0]?.id||null;
      copy(n.id,scope,new Map(ancestors({nodes},scope).map(b=>[b.id,b.id])));
    }
    return {version:2,root,nodes,view:source.get(old.root)?.op==="lambda"?root:null};
  }
  function resultOf(graph,scope){return scope?graph.nodes.find(n=>n.id===scope).inputs[0]:graph.root;}
  function setResult(graph,scope,id){
    if(scope)graph.nodes.find(n=>n.id===scope).inputs[0]=id;
    else graph.root=id;
  }
  function localNodes(graph,scope){
    const locals=graph.nodes.filter(n=>n.scope===scope);
    const chain=ancestors(graph,scope);
    chain.forEach((owner,index)=>{
      if(!locals.some(n=>n.op==="variable"&&n.bind===owner.id)){
        locals.push(node("@arg/"+scope+"/"+owner.id,"variable",0,index*104+65,scope,[],{bind:owner.id,virtual:true}));
      }
    });
    return locals;
  }
  function unique(graph){
    let i=1;while(graph.nodes.some(n=>n.id==="n"+i))i++;return "n"+i;
  }
  function freeInputs(graph,root){
    const byId=new Map(graph.nodes.map(n=>[n.id,n])),seen=new Set(),free=new Map(),todo=[root];
    while(todo.length){
      const id=todo.pop(),n=byId.get(id);if(!n||seen.has(id))continue;seen.add(id);
      if(n.op==="variable"&&!n.bind)free.set(n.freeId||id,n);
      todo.push(...n.inputs);
    }
    return [...free.values()];
  }
  function wrap(graph,scope,variable){
    const label=variable.label;
    const root=resultOf(graph,scope)||variable.id,id=unique(graph);
    const children=graph.nodes.filter(n=>n.scope===scope);
    const contained=new Set([scope]);
    for(const n of graph.nodes){
      if(ancestors(graph,n.scope).some(b=>b.scope===scope))contained.add(n.scope);
    }
    const key=variable.freeId||variable.id;
    for(const n of graph.nodes){
      if(contained.has(n.scope)&&n.op==="variable"&&!n.bind&&(n.freeId||n.id)===key){
        n.bind=id;delete n.label;delete n.freeId;
      }
    }
    for(const n of children)n.scope=id;
    const body=children.find(n=>n.id===root);
    graph.nodes.push(node(id,"lambda",body?.x??180,body?.y??70,scope,[root],{label}));
    setResult(graph,scope,id);return id;
  }
  host.Rooms={node,starter,migrate,ancestors,resultOf,setResult,localNodes,unique,freeInputs,wrap};
})(globalThis);

