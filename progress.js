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
  function openProgress(storage,ids){
    const records=new Map();
    const pendingWrites=new Set();
    function read(key){
      try{return JSON.parse(storage.getItem(key));}catch{return null;}
    }
    function write(key,value){
      try{storage.setItem(key,JSON.stringify(value));return true;}catch{return false;}
    }
    const keyFor=id=>prefix+":lesson:"+id;
    const meta=read(prefix);
    let current=meta?.current;
    let migrated=true;
    if(!meta){
      for(const version of [3,2,1]){
        const old=read("kata-orbit:"+version);
        if(!old?.boards||!Array.isArray(old.solved))continue;
        current=legacyIds[old.current];
        legacyIds.forEach((id,index)=>{
          if(!id)return;
          const board=old.boards[index],solved=old.solved.includes(index);
          if(!board&&!solved)return;
          const saved=read(keyFor(id));
          const record=saved||{board,solved};
          records.set(id,record);
          if(!saved&&!write(keyFor(id),record))migrated=false;
        });
        break;
      }
    }
    for(const id of ids){
      const saved=read(keyFor(id));
      if(saved)records.set(id,saved);
    }
    const solved=id=>records.get(id)?.solved===true;
    if(!ids.includes(current))current=ids.find(id=>!solved(id))??ids[0];
    return {
      current,solved,
      board(id){
        if(!pendingWrites.has(id)){
          const saved=read(keyFor(id));
          if(saved)records.set(id,saved);
        }
        return records.get(id)?.board;
      },
      save(id,board,complete){
        const key=keyFor(id);
        const record={board,solved:complete||solved(id)||read(key)?.solved===true};
        records.set(id,record);
        // Publish the resume pointer last so an interrupted migration can retry.
        if(write(key,record)){
          pendingWrites.delete(id);
          if(migrated)write(prefix,{version:4,current:id});
        }else pendingWrites.add(id);
      }
    };
  }
  host.Kata.openProgress=openProgress;
})(globalThis);
