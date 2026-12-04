"use strict";
(function(host){
  const prefix="kata-orbit:4";
  // Frozen indices from versions 1–3. The active catalog may change independently.
  const legacyIds=[
    "swap-pair","identity","duplicate","compose","curry",
    "apply-paired-function","keep-first","use-variable",null,"make-pair",
    "first-projection","second-projection","reuse-value","apply-function","inject-left",
    "inject-right","merge-branches","fold-same-sum","swap-sum","unit",
    "pair-with-unit","eliminate-empty","apply-negation","through-empty","introduce-double-negation",
    "compose-negation","distribute-pair","negate-sum","uncurry","factor-pair",
    "split-sum-function","pair-functions","reassociate-sum","function-from-branches","combine-sums",
    "close-empty-branch","split-negation","triple-negation","map-double-negation","double-negated-excluded-middle",
    "decide-double-negation","decide-negated-product","decide-implication","share-argument","flatten-continuation",
    "pair-continuations","open-package","make-package","map-package","specialize-result",
    "specialize-twice","church-sum","polymorphic-identity","polymorphic-swap","polymorphic-package",
    "apply-predicate","chain-predicate","pair-predicates","make-dependent-pair","map-dependent-pair",
    "share-witness","substitute-equality","successor-instance","two-steps","induction",
    "paired-induction"
  ];
  // Existing saves remain a read-only fallback until a lesson is saved in IndexedDB.
  function legacyProgress(storage,ids){
    function read(key){
      try{return JSON.parse(storage.getItem(key));}catch{return null;}
    }
    const records=new Map(),meta=read(prefix);
    let current=meta?.current;
    if(!meta){
      for(const version of [3,2,1]){
        const old=read("kata-orbit:"+version);
        if(!old?.boards||!Array.isArray(old.solved))continue;
        current=legacyIds[old.current];
        legacyIds.forEach((id,index)=>{
          if(id&&(old.boards[index]||old.solved.includes(index))){
            records.set(id,{board:old.boards[index],solved:old.solved.includes(index)});
          }
        });
        break;
      }
    }
    for(const id of ids){
      const record=read(prefix+":lesson:"+id);
      if(record)records.set(id,record);
    }
    return {records,current};
  }

  function connectDatabase(){
    return new Promise((resolve,reject)=>{
      const request=host.indexedDB.open("katazume-progress",1);
      request.onupgradeneeded=()=>request.result.createObjectStore("progress",{keyPath:"id"});
      request.onerror=()=>reject(request.error);
      request.onsuccess=()=>{
        const db=request.result;
        db.onversionchange=()=>db.close();
        resolve({
          close:()=>db.close(),
          all(){
            return new Promise((done,fail)=>{
              const query=db.transaction("progress").objectStore("progress").getAll();
              query.onsuccess=()=>done(query.result);
              query.onerror=()=>fail(query.error);
            });
          },
          // The read, revision check and write share one cross-tab transaction.
          update(id,change){
            return new Promise((done,fail)=>{
              const tx=db.transaction("progress","readwrite"),store=tx.objectStore("progress");
              const query=store.get(id);
              let result;
              query.onsuccess=()=>{
                const next=change(query.result);
                result=next??query.result;
                if(next)store.put(next);
              };
              tx.oncomplete=()=>done(result);
              tx.onabort=()=>fail(tx.error||Error("保存を中断しました。"));
            });
          }
        });
      };
    });
  }

  async function openProgress(storage,ids,connect=connectDatabase){
    const legacy=legacyProgress(storage,ids),records=new Map(legacy.records);
    const drafts=new Map(),locations=new Map(),conflicts=new Map();
    const resumeKey="@resume";
    const opened=new Set();
    let db,current=legacy.current,resume=null,failed=false,loaded=false,queue=Promise.resolve();
    async function connectStore(){
      db??=await connect();
      if(loaded)return;
      for(const record of await db.all()){
        if(record.id===resumeKey)current=record.current;
        else if(!opened.has(record.id)&&!drafts.has(record.id))records.set(record.id,record);
      }
      loaded=true;
    }
    try{await connectStore();}catch{db?.close?.();db=null;failed=true;}
    const solved=id=>!!(drafts.get(id)?.solved||records.get(id)?.solved||conflicts.get(id)?.solved);
    if(!ids.includes(current))current=ids.find(id=>!solved(id))??ids[0];

    function enqueue(work){
      queue=queue.then(async()=>{
        try{await connectStore();await work();}
        catch{db?.close?.();db=null;failed=true;}
      });
      return queue;
    }
    async function saveLesson(id){
      const draft=drafts.get(id),location=locations.get(id);
      if(conflicts.has(id)&&(!draft?.solved||conflicts.get(id).solved))return;
      const revision=records.get(id)?.revision??0;
      let newer;
      const saved=await db.update(id,stored=>{
        const previous=stored??legacy.records.get(id)??{};
        if((previous.revision??0)!==revision){
          newer=previous;
          if(draft?.solved&&!previous.solved){
            newer={...previous,id,solved:true};
            return newer;
          }
          return;
        }
        const record={...previous,id};
        if(draft){
          record.board=draft.board;
          record.solved=!!(draft.solved||previous.solved);
          record.revision=revision+1;
        }
        record.location=location??draft.location;
        return record;
      });
      if(newer){
        // A stale visit may not change the saved room or advance the editor's revision.
        if(draft){conflicts.set(id,newer);return;}
      }else{
        records.set(id,saved);
        if(drafts.get(id)===draft)drafts.delete(id);
      }
      if(locations.get(id)===location)locations.delete(id);
    }
    async function flush(){
      let failure;
      for(const id of new Set([...drafts.keys(),...locations.keys()])){
        try{await saveLesson(id);}catch(error){failure=error;}
      }
      if(resume){
        const id=resume;
        await db.update(resumeKey,()=>({id:resumeKey,current:id}));
        if(resume===id)resume=null;
      }
      if(failure)throw failure;
      failed=false;
    }
    const retry=()=>enqueue(flush);
    return {
      current,solved,retry,
      get failed(){return failed;},
      get unsaved(){return drafts.size>0;},
      get conflict(){return conflicts.keys().next().value;},
      board(id){
        opened.add(id);
        return structuredClone(drafts.get(id)?.board??records.get(id)?.board);
      },
      location(id){return locations.get(id)??drafts.get(id)?.location??records.get(id)?.location;},
      refresh(id){
        return enqueue(async()=>{
          if(drafts.has(id)||locations.has(id))return;
          const stored=await db.update(id,()=>undefined);
          if(stored)records.set(id,stored);
        });
      },
      visit(id,location){
        if(location)locations.set(id,location);
        resume=id;
        return retry();
      },
      save(id,board,complete){
        const location={view:board.view,viewExplicit:board.viewExplicit};
        drafts.set(id,{board:structuredClone(board),solved:complete||solved(id),location});
        locations.set(id,location);
        resume=id;
        return retry();
      },
      resolve(id,keepDraft){
        let discarded=false;
        return enqueue(async()=>{
          if(!conflicts.has(id))return;
          if(keepDraft){
            records.set(id,conflicts.get(id));
            conflicts.delete(id);
          }else{
            const latest=await db.update(id,()=>undefined);
            records.set(id,latest??conflicts.get(id));
            drafts.delete(id);locations.delete(id);conflicts.delete(id);
            discarded=true;
          }
          await flush();
        }).then(()=>discarded);
      }
    };
  }
  host.Kata.openProgress=openProgress;
})(globalThis);
