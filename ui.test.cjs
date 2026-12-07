"use strict";
const {test,before,after}=require("node:test");
const assert=require("node:assert/strict");
const {pathToFileURL}=require("node:url");
const path=require("node:path");
const {chromium}=require("playwright");

const url=process.env.KATA_TEST_URL||pathToFileURL(path.join(__dirname,"index.html")).href;
let browser;
before(async()=>{
  browser=await chromium.launch({channel:process.env.KATA_BROWSER_CHANNEL||undefined});
});
after(async()=>{await browser?.close();});

async function openGame(t,options={}){
  const context=await browser.newContext(options);
  t.after(()=>context.close());
  const page=await context.newPage();
  await page.goto(url);
  await page.locator("#givens button").first().waitFor();
  return page;
}

test("place in either order, undo, redo, and drag a piece",async t=>{
  const page=await openGame(t);
  const source=page.locator("#givens button").first();
  const hole=page.locator("#field .hole");
  const completed=page.getByText("証明が完成しました。",{exact:true});
  await hole.click();
  await source.click();
  await completed.waitFor();
  await page.keyboard.press("Control+z");
  await hole.waitFor();
  await page.keyboard.press("Control+y");
  await completed.waitFor();
  await page.locator("#undo").click();
  await source.click();
  await hole.click();
  await completed.waitFor();
  await page.locator("#undo").click();
  await source.dragTo(hole);
  await completed.waitFor();
});

test("the game completes, saves and navigates without loading either reference script",async t=>{
  const page=await openGame(t);
  assert.deepEqual(await page.evaluate(()=>({
    globals:[typeof globalThis.KataLean,typeof globalThis.KataVerify,typeof globalThis.KataPreview],
    scripts:performance.getEntriesByType("resource").filter(r=>/\/(?:lean|board)-checker\.js(?:$|\?)/.test(r.name)).length
  })),{globals:["undefined","undefined","undefined"],scripts:0});
  await page.locator("#givens button").first().click();
  await page.locator("#field .hole").click();
  await page.locator("#nextLesson").waitFor();
  const saved=await page.evaluate(async()=>{
    await progress.retry();
    const reopened=await Kata.openProgress(localStorage,[...Kata.puzzlesById.keys()]);
    return {hasProof:!!reopened.board("use-variable")?.root, solved:reopened.solved("use-variable")};
  });
  assert.deepEqual(saved,{hasProof:true,solved:true});
  await page.reload();
  await page.locator("#nextLesson").waitFor();
  await page.locator("#nextLesson").click();
  await page.waitForFunction(()=>document.getElementById("levelName").textContent===Kata.puzzlesById.get("make-pair").name);
});

test("expanding the toolbox shares the extra height between the field and the workbench",async t=>{
  const page=await openGame(t);
  const field=page.locator("#field"),bench=page.locator(".editor .bench");
  const work=page.locator(".editor .work");
  for(const width of [1280,800,390]){
    await page.setViewportSize({width,height:800});
    const initialField=await field.boundingBox(),initialBench=await bench.boundingBox();
    await page.locator("#extraTools summary").click();
    const expandedField=await field.boundingBox(),expandedBench=await bench.boundingBox();
    const panelBottom=await work.evaluate(el=>el.getBoundingClientRect().top+el.clientTop+el.clientHeight);
    assert.ok(Math.abs(expandedBench.y+expandedBench.height-panelBottom)<1);
    if(width>680){
      assert.ok(expandedField.height>initialField.height);
      assert.ok(expandedBench.height>initialBench.height);
    }else{
      assert.equal(expandedField.height,initialField.height);
      assert.equal(expandedBench.height,initialBench.height);
    }
    await page.locator("#extraTools summary").click();
  }
});

test("nested arguments stay below the arguments of enclosing functions",async t=>{
  const page=await openGame(t);
  await page.locator("#levels").click();
  const lesson=page.getByText("最初の引数を覚える",{exact:true});
  await page.locator(".chapter-list").filter({has:lesson}).locator("summary").click();
  await lesson.click();
  const editBody=page.locator("#field .open-room");
  await editBody.click();
  await editBody.click();

  const args=page.locator("#values button");
  assert.deepEqual(await args.evaluateAll(buttons=>buttons.map(b=>b.dataset.origin)),["outer","local"]);
  for(const width of [1280,390]){
    await page.setViewportSize({width,height:800});
    const outer=await args.first().boundingBox(),inner=await args.last().boundingBox();
    assert.ok(outer.y+outer.height<=inner.y);
  }
  await args.first().click();
  await page.locator("#field .hole").click();
  await page.getByText("証明が完成しました。",{exact:true}).waitFor();
});

test("the guide lets you build and fill a pair on the same page",async t=>{
  const page=await openGame(t);
  await page.locator("#help").click();
  const picker=page.locator(".guide-select");
  await picker.selectOption("3");
  const guide=page.locator(".guide-page"),tool=guide.locator(".guide-source.pair");
  const holes=guide.locator(".guide-target"),values=guide.locator(".guide-source.given");
  async function checkLayout(){
    for(const width of [320,390,1280]){
      await page.setViewportSize({width,height:800});
      const layout=await guide.locator(".guide-board").evaluate(board=>{
        const work=board.querySelector(".work"),surface=work.querySelector(".surface");
        const panel=work.getBoundingClientRect(),background=surface.getBoundingClientRect();
        const term=surface.querySelector(".guide-field").firstElementChild.getBoundingClientRect();
        const tool=board.querySelector(".guide-source.pair").getBoundingClientRect();
        const variables=[...board.querySelectorAll(".guide-source.given")];
        return {
          variablesAbove: variables.every(v=>v.getBoundingClientRect().bottom<=tool.top),
          fillsPanel: Math.abs(panel.bottom-work.clientTop-background.bottom)<1,
          centered: Math.abs((background.right-term.right)-(term.left-background.left))<1,
          fits: term.left>=background.left && term.right<=background.right && term.bottom<=background.bottom
        };
      });
      assert.deepEqual(layout,{variablesAbove:true,fillsPanel:true,centered:true,fits:true});
    }
  }
  async function sourceStates(){
    return guide.locator(".guide-source").evaluateAll(controls=>controls.map(control=>({
      enabled:!control.disabled,
      draggable:control.draggable,
      visible:control.getBoundingClientRect().width>0,
      gray:getComputedStyle(control).filter==="grayscale(1)"
    })));
  }
  async function checkSources(...enabled){
    assert.deepEqual(await sourceStates(),enabled.map(on=>({enabled:on,draggable:on,visible:true,gray:!on})));
  }
  await checkSources(false,false,true);
  const positions=()=>guide.locator(".guide-source").evaluateAll(controls=>{
    const library=controls[0].closest(".library").getBoundingClientRect();
    return controls.map(control=>{
      const rect=control.getBoundingClientRect();
      return [rect.x-library.x,rect.y-library.y];
    });
  });
  await checkLayout();
  const initialPositions=await positions();
  const field=guide.locator(".guide-field");
  const edge={targetPosition:{x:2,y:2}};
  await tool.dragTo(field,edge);
  await checkSources(true,true,false);
  await checkLayout();
  assert.deepEqual(await positions(),initialPositions);
  assert.equal(await holes.count(),2);
  assert.equal(await guide.locator(".guide-complete").count(),0);
  const hint=guide.locator(".guide-feedback"),beforeDrop=await hint.textContent();
  await values.first().dragTo(field,edge);
  assert.equal(await hint.textContent(),beforeDrop);
  assert.equal(await holes.count(),2);
  await holes.first().click();
  await values.last().click();
  assert.equal(await holes.count(),2);
  await values.last().dragTo(holes.last());
  await checkSources(true,false,false);
  await page.locator(".guide-nav > .primary").click();
  await page.locator(".guide-prev").click();
  assert.equal(await holes.count(),1);
  await holes.first().click();
  await values.first().click();
  await guide.locator(".guide-complete").waitFor();
  assert.deepEqual(await guide.locator(".guide-field .reference-badge").allTextContents(),["a","b"]);
  assert.equal(await picker.inputValue(),"3");
  await checkLayout();
  await checkSources(false,false,false);
  await guide.locator(".guide-reset").click();
  assert.equal(await holes.count(),1);
  await checkSources(false,false,true);
  await tool.dragTo(field,edge);
  assert.equal(await holes.count(),2);
});

test("the guide accepts the same mouse placement",async t=>{
  const page=await openGame(t);
  await page.locator("#help").click();
  await page.locator(".guide-select").selectOption("2");
  await page.locator(".guide-source").dragTo(page.locator(".guide-target"));
  await page.locator(".guide-complete").waitFor();
});

async function center(locator){
  const box=await locator.boundingBox();
  assert.ok(box);
  return {x:box.x+box.width/2,y:box.y+box.height/2};
}
async function touch(session,type,point){
  await session.send("Input.dispatchTouchEvent",{type,touchPoints:point?[point]:[]});
}

test("swiping a piece scrolls the page",async t=>{
  const page=await openGame(t,{viewport:{width:390,height:540},hasTouch:true,isMobile:true});
  const session=await page.context().newCDPSession(page);
  const source=page.locator("#givens button").first();
  const hole=page.locator("#field .hole");
  const scroller=page.locator(".page-scroll");
  const scrollTop=()=>scroller.evaluate(element=>element.scrollTop);
  await source.evaluate(element=>element.scrollIntoView({block:"center"}));
  const start=await center(source),initial=await scrollTop();
  await touch(session,"touchStart",start);
  for(let i=1;i<=6;i++)await touch(session,"touchMove",{x:start.x,y:start.y-i*12});
  await touch(session,"touchEnd");
  await page.waitForFunction(before=>document.querySelector(".page-scroll").scrollTop>before,initial);
  assert.equal(await page.locator(".swipe-preview").count(),0);

});

test("a long press places a piece in the editing area below it",async t=>{
  const page=await openGame(t,{viewport:{width:390,height:720},hasTouch:true,isMobile:true});
  const session=await page.context().newCDPSession(page);
  const source=page.locator("#givens button").first();
  const hole=page.locator("#field .hole");
  await hole.evaluate(element=>element.scrollIntoView({block:"end"}));
  const from=await center(source),to=await center(hole);
  assert.ok(from.y>56&&to.y>from.y&&to.y<page.viewportSize().height-56);
  await touch(session,"touchStart",from);
  const preview=page.locator(".swipe-preview");
  await preview.waitFor();
  const badge=preview.locator(".reference-badge"),sourceBadge=source.locator(".reference-badge");
  assert.equal(await badge.textContent(),await sourceBadge.textContent());
  assert.equal(await badge.evaluate(el=>getComputedStyle(el).backgroundColor),
    await sourceBadge.evaluate(el=>getComputedStyle(el).backgroundColor));
  assert.equal(await preview.getAttribute("data-kind"),await source.getAttribute("data-kind"));
  async function checkPreview(point){
    const chip=await center(preview);
    assert.ok(Math.abs(chip.x-point.x)<1 && Math.abs(chip.y-point.y)<1);
    const labelBottom=await preview.evaluate(el=>{
      const label=document.createRange();
      label.selectNodeContents(el);
      return label.getBoundingClientRect().bottom;
    });
    assert.ok(labelBottom<=point.y-20);
  }
  await checkPreview(from);
  await touch(session,"touchMove",to);
  await checkPreview(to);
  await page.locator("#field .hole.over").waitFor();
  await touch(session,"touchEnd");
  await page.getByText("証明が完成しました。",{exact:true}).waitFor();
});

test("a damaged saved lesson opens with a recovery notice and can be solved",async t=>{
  const page=await openGame(t);
  await page.evaluate(()=>{
    localStorage.setItem("kata-orbit:4",JSON.stringify({version:4,current:"use-variable"}));
    localStorage.setItem("kata-orbit:4:lesson:use-variable",JSON.stringify({board:{},solved:true}));
  });
  await page.reload();
  await page.getByText(/この課題を初期配置で開きました/).waitFor();
  await page.locator("#givens button").first().click();
  await page.locator("#field .hole").click();
  await page.getByText("証明が完成しました。",{exact:true}).waitFor();
});

async function openExpression(page,lesson,expression){
  await page.evaluate(({lesson,expression})=>{
    const nodes=[];
    function build(term){
      if(term===null)return null;
      const id="s"+(nodes.length+1);
      const node=typeof term==="string"?{id,op:"given",given:term}:{id,op:term[0]};
      nodes.push(node);
      node.scope=null;
      node.inputs=typeof term==="string"?[]:term.slice(1).map(build);
      return id;
    }
    const root=build(expression);
    localStorage.setItem("kata-orbit:4",JSON.stringify({version:4,current:lesson}));
    localStorage.setItem("kata-orbit:4:lesson:"+lesson,JSON.stringify({
      board:{version:3,serial:nodes.length,root,view:null,nodes}
    }));
  },{lesson,expression});
  await page.reload();
}

test("a held frame uses its own glyph and colors even when it contains other pieces",async t=>{
  const page=await openGame(t,{viewport:{width:390,height:760},hasTouch:true,isMobile:true});
  await openExpression(page,"make-pair",["pair","a",null]);
  const session=await page.context().newCDPSession(page);
  const frame=page.locator("#field > .pair"),grip=frame.locator(":scope > .shape-head > .grip");
  await grip.scrollIntoViewIfNeeded();
  await touch(session,"touchStart",await center(grip));
  const chip=page.locator(".swipe-preview");
  await chip.waitFor();
  assert.equal(await chip.locator(".glyph").textContent(),await grip.locator("strong").textContent());
  const edge=el=>getComputedStyle(el).getPropertyValue("--edge");
  assert.equal(await chip.evaluate(edge),await frame.evaluate(edge));
  await touch(session,"touchCancel");
  await chip.waitFor({state:"detached"});
});

test("a simple pair stays compact as each slot is filled",async t=>{
  const page=await openGame(t);
  await openExpression(page,"make-pair",["pair",null,null]);
  const pair=page.locator("#field > .pair"),holes=pair.locator(".hole");
  const widths=[1280,390,320],emptySizes=new Map();
  for(let filled=0;filled<=2;filled++){
    assert.equal(await holes.count(),2-filled);
    for(const width of widths){
      await page.setViewportSize({width,height:800});
      const box=await pair.boundingBox();
      if(filled===0){
        emptySizes.set(width,box);
        const hole=await holes.first().boundingBox();
        assert.ok(hole.height>=44 && hole.width>=44 && hole.width<=100);
      }else{
        const empty=emptySizes.get(width);
        assert.ok(Math.abs(box.width-empty.width)<=8);
        assert.ok(Math.abs(box.height-empty.height)<=2);
      }
    }
    if(filled<2){
      await holes.first().click();
      await page.locator("#givens button").nth(filled).click();
    }
  }
});

for(const [lesson,tag,name] of [["inject-left","inl","a"],["inject-right","inr","b"]]){
  test(tag+" fits its input inside another frame",async t=>{
    const page=await openGame(t);
    await openExpression(page,lesson,["fst",["pair",[tag,name],[tag,["pair",name,name]]]]);
    const field=page.locator("#field");
    const tags=field.locator(".expr."+tag);
    await tags.last().waitFor();
    for(const width of [1280,390,320]){
      await page.setViewportSize({width,height:800});
      const small=await tags.first().boundingBox(),large=await tags.last().boundingBox();
      assert.ok(large.width>small.width);
      assert.ok(await field.evaluate(el=>[el,...el.querySelectorAll(".expr,.cell")].every(
        shape=>shape.scrollWidth<=shape.clientWidth+1
      )));
    }
  });
}

test("an erroneous capsule projection leaves the other input's type visible",async t=>{
  const page=await openGame(t);
  await page.evaluate(()=>{
    const id="reuse-hidden-value", fn="handler";
    const nodes=[
      {id:"open",op:"unpack",scope:null,inputs:["s",fn]},
      {id:"s",op:"given",given:"s",scope:null,inputs:[]},
      {id:fn,op:"lambda",label:"p",scope:null,inputs:["pair"]},
      {id:"pair",op:"pair",scope:fn,inputs:["call",null]},
      {id:"call",op:"apply",scope:fn,inputs:["bad","arg"]},
      {id:"bad",op:"snd",scope:fn,inputs:["value"]},
      {id:"value",op:"fst",scope:fn,inputs:["p1"]},
      {id:"arg",op:"fst",scope:fn,inputs:["p2"]},
      ...["p1","p2"].map(ref=>({id:ref,op:"variable",bind:fn,scope:fn,inputs:[]}))
    ];
    const board={version:3,serial:nodes.length,root:"open",view:fn,viewExplicit:true,nodes};
    localStorage.setItem("kata-orbit:4",JSON.stringify({version:4,current:id}));
    localStorage.setItem("kata-orbit:4:lesson:"+id,JSON.stringify({board}));
  });
  await page.reload();
  const goal=page.locator("#field .pair > .cells > .cell").last().locator(".hole .slot-type");
  await goal.waitFor();
  assert.equal((await goal.innerText()).normalize("NFKC"),"B");
  assert.equal(await page.locator("#field .snd > .cells > .cell.mismatch").count(),1);
  assert.match((await page.locator("#status").innerText()).normalize("NFKC"),/型 X/);
  assert.ok(await page.locator("#nextLesson").isHidden());
});

test("merge-branches shows the inferred sum until the missing input is filled",async t=>{
  const page=await openGame(t);
  await page.evaluate(()=>{
    const id="merge-branches", nodes=[
      {id:"case",op:"cases",scope:null,inputs:[null,null,null]}
    ];
    const board={version:3,serial:nodes.length,root:"case",view:null,viewExplicit:true,nodes};
    localStorage.setItem("kata-orbit:4",JSON.stringify({version:4,current:id}));
    localStorage.setItem("kata-orbit:4:lesson:"+id,JSON.stringify({board}));
  });
  await page.reload();
  const slots=page.locator("#field .cases > :is(.case-subject,.case-branches) > .cell");
  const hole=slots.nth(0).locator(".hole");
  const inputType=async()=>(await hole.locator(".slot-type").innerText()).normalize("NFKC").replace(/\s/g,"");
  const givens=page.locator("#givens button");
  assert.equal(await inputType(),"?⊕?");
  await givens.nth(1).click();
  await slots.nth(1).locator(".hole").click();
  assert.equal(await inputType(),"A⊕?");
  await page.locator("#undo").click();
  assert.equal(await inputType(),"?⊕?");
  await givens.nth(2).click();
  await slots.nth(2).locator(".hole").click();
  assert.equal(await inputType(),"?⊕B");
  await givens.nth(1).click();
  await slots.nth(1).locator(".hole").click();
  assert.equal(await inputType(),"A⊕B");
  assert.ok(await page.locator("#nextLesson").isHidden());
  await page.locator("#givens button").first().click();
  await hole.click();
  await page.getByText("証明が完成しました。",{exact:true}).waitFor();
});

test("placing a function in a branch body determines its argument type until undo",async t=>{
  const page=await openGame(t);
  await page.evaluate(()=>{
    const id="merge-branches",nodes=[
      {id:"case",scope:null,op:"cases",inputs:[null,"f","fn"]},
      {id:"f",scope:null,op:"given",given:"f",inputs:[]},
      {id:"fn",scope:null,op:"lambda",label:"x",inputs:["call"]},
      {id:"call",scope:"fn",op:"apply",inputs:[null,"x"]},
      {id:"x",scope:"fn",op:"variable",bind:"fn",inputs:[]}
    ];
    const board={version:3,serial:nodes.length,root:"case",view:"fn",viewExplicit:true,nodes};
    localStorage.setItem("kata-orbit:4",JSON.stringify({version:4,current:id}));
    localStorage.setItem("kata-orbit:4:lesson:"+id,JSON.stringify({board}));
  });
  await page.reload();
  const argument=page.locator("#values [data-origin=local] .type");
  const type=async()=>(await argument.innerText()).normalize("NFKC");
  assert.equal(await type(),"?");
  await page.locator("#givens button").nth(2).click();
  await page.locator("#field .apply .hole").click();
  assert.equal(await type(),"B");
  assert.ok(await page.locator("#nextLesson").isHidden());
  await page.locator("#undo").click();
  assert.equal(await type(),"?");
});

test("choosing and undoing an argument updates the instance on the workbench",async t=>{
  const page=await openGame(t);
  await page.evaluate(()=>{
    const id="specialize-result",nodes=[
      {id:"call",op:"apply",scope:null,inputs:["inst",null]},
      {id:"inst",op:"inst",scope:null,inputs:["run"]},
      {id:"run",op:"given",given:"run",scope:null,inputs:[]}
    ];
    const board={version:3,serial:nodes.length,root:null,view:null,viewExplicit:true,nodes};
    localStorage.setItem("kata-orbit:4",JSON.stringify({version:4,current:id}));
    localStorage.setItem("kata-orbit:4:lesson:"+id,JSON.stringify({board}));
  });
  await page.reload();
  const call=page.locator("#parts .apply"), result=call.locator(":scope > .shape-head > .type");
  const instance=call.locator(".inst .type-argument");
  const text=async locator=>(await locator.innerText()).normalize("NFKC").replace(/\s/g,"");
  assert.equal(await text(result),"?");
  await page.locator("#givens button").nth(1).click();
  await call.locator(".hole").click();
  assert.equal(await text(result),"B");
  assert.equal(await text(instance),"具体化する型B");
  assert.ok(await page.locator("#nextLesson").isHidden());
  await page.locator("#undo").click();
  assert.equal(await text(instance),"具体化する型?");
  assert.equal(await text(result),"?");
});

test("a later handler on the workbench sets the type of an earlier empty slot",async t=>{
  const page=await openGame(t);
  await page.evaluate(()=>{
    const id="church-sum",nodes=[
      {id:"last",op:"apply",scope:null,inputs:["first","fn"]},
      {id:"first",op:"apply",scope:null,inputs:["instance",null]},
      {id:"instance",op:"inst",scope:null,inputs:["s"]},
      {id:"s",op:"given",given:"s",scope:null,inputs:[]},
      {id:"fn",op:"lambda",label:"z",scope:null,inputs:[null]}
    ];
    const board={version:3,serial:nodes.length,root:null,view:"fn",viewExplicit:true,nodes};
    localStorage.setItem("kata-orbit:4",JSON.stringify({version:4,current:id}));
    localStorage.setItem("kata-orbit:4:lesson:"+id,JSON.stringify({board}));
  });
  await page.reload();
  const local=page.locator("#values [data-origin=local]");
  const text=async locator=>(await locator.innerText()).normalize("NFKC").replace(/\s/g,"");
  assert.equal(await text(local.locator(".type")),"B");
  await local.click();
  await page.locator("#field .hole").click();
  await page.locator("#crumbs button").first().click();
  const instance=page.locator("#parts .inst .type-argument");
  assert.equal(await text(instance),"具体化する型B");
  assert.equal(await text(page.locator("#parts .apply .apply .hole .slot-type")),"A→B");
  assert.ok(await page.locator("#nextLesson").isHidden());
});

test("polymorphic swap keeps the outer type visible beside a mistaken projection",async t=>{
  const page=await openGame(t);
  await page.evaluate(()=>{
    const id="polymorphic-swap",nodes=[
      {id:"outer",scope:null,op:"poly",inputs:["inner"]},
      {id:"inner",scope:null,op:"poly",inputs:["fn"]},
      {id:"fn",scope:null,op:"lambda",label:"p",inputs:["pair"]},
      {id:"pair",scope:"fn",op:"pair",inputs:["fst",null]},
      {id:"fst",scope:"fn",op:"fst",inputs:["p"]},
      {id:"p",scope:"fn",op:"variable",bind:"fn",inputs:[]}
    ];
    const board={version:3,serial:nodes.length,root:"outer",view:"fn",viewExplicit:true,nodes};
    localStorage.setItem("kata-orbit:4",JSON.stringify({version:4,current:id}));
    localStorage.setItem("kata-orbit:4:lesson:"+id,JSON.stringify({board}));
  });
  await page.reload();
  const label=async locator=>(await locator.innerText()).normalize("NFKC").replace(/\s/g,"");
  assert.equal(await label(page.locator("#values [data-origin=local] .type")),"X×Y");
  assert.equal(await label(page.locator("#field .pair .hole .slot-type")),"X");
  assert.match(await label(page.locator("#status")),/X.*Y|Y.*X/);
  assert.ok(await page.locator("#nextLesson").isHidden());
});

test("swap-sum keeps the right tag's hole typed after a bad projection in the left branch",async t=>{
  const page=await openGame(t);
  await page.evaluate(()=>{
    const id="swap-sum", nodes=[
      {id:"root",op:"cases",scope:null,inputs:["s","left","right"]},
      {id:"s",op:"given",given:"s",scope:null,inputs:[]},
      {id:"left",op:"lambda",label:"a",scope:null,inputs:["bad"]},
      {id:"bad",op:"fst",scope:"left",inputs:["a"]},
      {id:"a",op:"variable",bind:"left",scope:"left",inputs:[]},
      {id:"right",op:"lambda",label:"b",scope:null,inputs:["tag"]},
      {id:"tag",op:"inl",scope:"right",inputs:[null]}
    ];
    const board={version:3,serial:nodes.length,root:"root",view:"right",viewExplicit:true,nodes};
    localStorage.setItem("kata-orbit:4",JSON.stringify({version:4,current:id}));
    localStorage.setItem("kata-orbit:4:lesson:"+id,JSON.stringify({board}));
  });
  await page.reload();
  const hole=page.locator("#field .inl .hole .slot-type");
  assert.equal((await hole.innerText()).normalize("NFKC"),"B");
  assert.ok(await page.locator("#nextLesson").isHidden());
});

for(const withProjection of [false,true]){
  const component=withProjection?"a projection":"an empty slot";
  test("a tagged pair fits "+component+" beside the branch argument with room to the border",async t=>{
    const page=await openGame(t);
    await page.evaluate(withProjection=>{
      const nodes=[
        {id:"result",op:"cases",scope:null,inputs:["subject","left","right"]},
        {id:"subject",op:"snd",scope:null,inputs:["subjectPair"]},
        {id:"subjectPair",op:"given",given:"p",scope:null,inputs:[]},
        {id:"left",op:"lambda",label:"b",scope:null,inputs:["tag"]},
        {id:"right",op:"lambda",label:"c",scope:null,inputs:[null]},
        {id:"tag",op:"inl",scope:"left",inputs:["pair"]},
        {id:"pair",op:"pair",scope:"left",inputs:[withProjection?"first":null,"b"]},
        {id:"b",op:"variable",bind:"left",scope:"left",inputs:[]}
      ];
      if(withProjection) nodes.push(
        {id:"first",op:"fst",scope:"left",inputs:["p"]},
        {id:"p",op:"given",given:"p",scope:"left",inputs:[]}
      );
      const id="distribute-pair",board={version:3,serial:nodes.length,root:"result",view:"left",viewExplicit:true,nodes};
      localStorage.setItem("kata-orbit:4",JSON.stringify({version:4,current:id}));
      localStorage.setItem("kata-orbit:4:lesson:"+id,JSON.stringify({board}));
    },withProjection);
    await page.reload();
    const field=page.locator("#field"),cells=field.locator(".inl .pair > .cells > .cell");
    await cells.last().waitFor();
    for(const width of [1280,390,320]){
      await page.setViewportSize({width,height:800});
      const first=await cells.first().boundingBox(),second=await cells.last().boundingBox();
      assert.equal(first.y,second.y);
      assert.ok(first.x+first.width<=second.x);
      const pair=field.locator(".inl .pair");
      const innerRight=await pair.evaluate(el=>{
        const style=getComputedStyle(el);
        return el.getBoundingClientRect().right-parseFloat(style.borderRightWidth)-parseFloat(style.paddingRight);
      });
      const b=await cells.last().locator(":scope > .variable").boundingBox();
      assert.ok(b.x+b.width<=innerRight+0.5);
      assert.ok(await field.evaluate(el=>[el,...el.querySelectorAll(".expr,.cell")].every(
        shape=>shape.scrollWidth<=shape.clientWidth+1
      )));
    }
  });
}

test("a pair of projections with a tag takes only the space its contents need",async t=>{
  const page=await openGame(t);
  await page.evaluate(()=>{
    const lesson="factor-pair";
    const nodes=[
      {id:"result",op:"cases",scope:null,inputs:["s","left","right"]},
      {id:"s",op:"given",given:"s",scope:null,inputs:[]},
      {id:"left",op:"lambda",label:"p",scope:null,inputs:["pair"]},
      {id:"right",op:"lambda",label:"q",scope:null,inputs:[null]},
      {id:"pair",op:"pair",scope:"left",inputs:["first","tag"]},
      {id:"first",op:"fst",scope:"left",inputs:["p1"]},
      {id:"tag",op:"inl",scope:"left",inputs:["second"]},
      {id:"second",op:"snd",scope:"left",inputs:["p2"]},
      {id:"p1",op:"variable",bind:"left",scope:"left",inputs:[]},
      {id:"p2",op:"variable",bind:"left",scope:"left",inputs:[]}
    ];
    const board={version:3,serial:nodes.length,root:"result",view:"left",viewExplicit:true,nodes};
    localStorage.setItem("kata-orbit:4",JSON.stringify({version:4,current:lesson}));
    localStorage.setItem("kata-orbit:4:lesson:"+lesson,JSON.stringify({board}));
  });
  await page.reload();
  const pair=page.locator("#field > .pair");
  const cells=pair.locator(":scope > .cells");
  const first=cells.locator(":scope > .cell > .fst"),tag=cells.locator(":scope > .cell > .inl");
  for(const width of [1280,390,320]){
    await page.setViewportSize({width,height:800});
    const row=await cells.boundingBox(),a=await first.boundingBox(),b=await tag.boundingBox();
    if(width===320){
      assert.ok(b.y>=a.y+a.height);
    }else{
      assert.ok(b.y<a.y+a.height && a.y<b.y+b.height);
      const gap=await cells.evaluate(el=>parseFloat(getComputedStyle(el).columnGap));
      assert.ok(Math.abs(b.x-a.x-a.width-gap)<1);
      assert.ok(Math.abs(row.x+row.width-b.x-b.width)<1);
    }
    assert.ok(await pair.evaluate(el=>[el,...el.querySelectorAll(".expr,.cell")].every(
      shape=>shape.scrollWidth<=shape.clientWidth+1
    )));
  }
});

const apply=(f,x)=>["apply",f,x];
const firstTicket=apply(apply("issue","n"),"start");
const secondTicket=apply(apply("issue",["succ","n"]),["snd",firstTicket]);
const one=["succ",["zero"]];
for(const [lesson,expression] of [
  ["thread-ticket-state",["pair",["fst",firstTicket],["fst",secondTicket]]],
  ["make-dependent-pair",["witness",["fst",["pair","b","q"]],["snd",["pair","b","q"]]]],
  ["successor-instance",["add",["add",one,one],["add",one,one]]],
  ["merge-branches",["cases","s",["fst",["pair","f","g"]],["snd",["pair","f","g"]]]]
]){
  const tool=expression[0];
  test(tool+" makes room for nested inputs and stacks them on narrow screens",async t=>{
    const page=await openGame(t);
    await openExpression(page,lesson,expression);
    const frame=page.locator("#field>."+tool);
    await frame.waitFor();
    const cells=frame.locator(":scope > :is(.cells,.case-branches) > .cell");
    for(const width of [1280,390,320]){
      await page.setViewportSize({width,height:800});
      const first=await cells.first().boundingBox(),second=await cells.last().boundingBox();
      if(width===1280){
        assert.ok((await frame.boundingBox()).width>465);
        assert.equal(first.y,second.y);
      }else{
        assert.ok(second.y>=first.y+first.height);
      }
      assert.ok(await frame.evaluate(el=>[el,...el.querySelectorAll(".expr")].every(
        shape=>shape.scrollWidth<=shape.clientWidth+1
      )));
      assert.ok(await page.locator("#field").evaluate(el=>el.scrollWidth<=el.clientWidth));
    }
  });
}

test("an equality frame can select one occurrence and undo the selection",async t=>{
  const page=await openGame(t);
  await page.evaluate(()=>{
    const id="substitute-equality";
    const board={version:3,serial:4,root:"s1",view:null,nodes:[
      {id:"s1",op:"rewrite",scope:null,inputs:["s2","s3"]},
      {id:"s2",op:"given",given:"e",scope:null,inputs:[]},
      {id:"s3",op:"refl",scope:null,inputs:["s4"]},
      {id:"s4",op:"given",given:"a",scope:null,inputs:[]}
    ]};
    localStorage.setItem("kata-orbit:4",JSON.stringify({version:4,current:id}));
    localStorage.setItem("kata-orbit:4:lesson:"+id,JSON.stringify({board,solved:false}));
  });
  await page.reload();
  const selector=page.getByLabel("書き換える箇所");
  await selector.selectOption("1");
  assert.equal(await page.locator("#term").innerText(),"subst[1](e, refl(a))");
  await page.locator("#undo").click();
  assert.equal(await selector.inputValue(),"");
});

test("touch placement works inside the guide dialog",async t=>{
  const page=await openGame(t,{viewport:{width:390,height:760},hasTouch:true,isMobile:true});
  const session=await page.context().newCDPSession(page);
  await page.locator("#help").tap();
  await page.locator(".guide-select").selectOption("2");
  const source=page.locator(".guide-source"),field=page.locator(".guide-field");
  await source.scrollIntoViewIfNeeded();
  await touch(session,"touchStart",await center(source));
  await page.locator("dialog .swipe-preview").waitFor();
  const bounds=await field.boundingBox();
  await touch(session,"touchMove",{x:bounds.x+2,y:bounds.y+bounds.height/2});
  await page.locator(".guide-field.over").waitFor();
  await touch(session,"touchEnd");
  await page.locator(".guide-complete").waitFor();
});

