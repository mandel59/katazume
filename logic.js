"use strict";
if (typeof module === "object" && module.exports) {
  require("./lean-checker.js");
  require("./board-checker.js");
}
// Types and proof terms for the puzzle editor. Child IDs identify subterms.
(function (host) {
  const arr = (a,b) => ({tag:"arr",a,b});
  const prod = (a,b) => ({tag:"prod",a,b});
  const A="A", B="B", C="C";
  const puzzles = [
    ["swap-pair","対の交換",arr(prod(A,B),prod(B,A)),"対から左右の値を取り出し、逆の順番に組み直しましょう。","受け取る対は A × B、返す対は B × A です。結果の1つ目に必要な B は、受け取った対のどちらにありますか。",["x"]],
    ["identity","恒等関数",arr(A,A),"受け取った値を、そのまま返す関数をつくりましょう。","受け取る引数も、返す値も型は A です。引数をそのまま返せます。",["x"]],
    ["duplicate","値の複製",arr(A,prod(A,A)),"ひとつの値から、同じ値を二つ持つ対をつくりましょう。","引数として受け取った A の値は何度でも使えます。対の両方に同じ引数を置けます。",["x"]],
    ["compose","関数の合成",arr(arr(B,C),arr(arr(A,B),arr(A,C))),"二つの関数を順に使い、A から C への関数をつくりましょう。","三つの引数を受け取ります。一番内側の本体で、A の値を A → B の関数に渡し、その結果を B → C の関数に渡します。",["f","g","x"]],
    ["curry","カリー化",arr(arr(prod(A,B),C),arr(A,arr(B,C))),"対を取る関数を、引数をひとつずつ取る関数に変えましょう。","最初の引数は、A × B の対を受け取る関数です。あとから受け取る A と B を対にすれば、その関数に渡せます。",["f","x","y"]],
    ["apply-paired-function","対に入った関数",arr(prod(arr(A,B),A),B),"ひとつの対から関数と引数を取り出し、適用しましょう。","受け取る対の1つ目は A → B の関数です。その関数が必要とする A は、同じ対の2つ目にあります。",["x"]],
    ["keep-first","最初の引数を覚える",arr(A,arr(B,A)),"二つの引数を順に受け取り、最初の値を返しましょう。","B を受け取った時点でも、先に受け取った A は使えます。返す値に必要なのはどちらでしょうか。",["x","y"]]
  ].map(([id,name,type,brief,hint,names])=>({id,name,type,brief,hint,names,assumptions:[]}));
  const a={label:"a",type:A},b={label:"b",type:B};
  const sum=(a,b)=>({tag:"sum",a,b});
  const top="⊤",bottom="⊥",neg=t=>arr(t,bottom);
  const h=(label,type)=>({label,type});
  const plus=sum(A,B),both=prod(A,B),s=h("s",plus),p=h("p",both);
  const f=h("f",arr(A,B)),na=h("n",neg(A)),nb=h("m",neg(B));
  function lesson(slot,id,name,assumptions,type,tools,brief,hint,{theory,meaning}={}){
    puzzles[slot]={id,name,assumptions,type,tools,brief,hint,theory,meaning,names:["x","y","z"]};
    return slot;
  }
  const decision=t=>sum(t,neg(t)),R="R",cont=t=>arr(arr(t,R),R);
  let binderId=0;
  function quantify(tag,name,build){
    const param={tag:"bound",id:++binderId,name};
    return {tag,param,body:build(param)};
  }
  const exists=build=>quantify("exists","X",build);
  const all=(name,build)=>quantify("forall",name,build);
  const packageBody=(x,t)=>prod(x,arr(x,t));
  const packageOf=t=>exists(x=>packageBody(x,t));
  const runner=all("X",x=>arr(arr(A,x),x));
  const choice=all("X",x=>arr(arr(A,x),arr(arr(B,x),x)));
  const D="D",Nat="ℕ";
  const individual=(id,name)=>({tag:"object",id,name});
  const constant=name=>individual("given/"+name,name);
  const indexed=(name,...args)=>({tag:"indexed",name,args});
  const P=x=>indexed("P",x),Q=x=>indexed("Q",x),relation=(x,y)=>indexed("R",x,y);
  const eq=(x,y,domain=D)=>({...indexed("=",x,y),domain});
  const zero=individual("nat/zero","0"),succ=x=>indexed("S",x);
  const add=(m,n)=>indexed("add",m,n);
  const one=succ(zero),two=succ(one);
  const ready=n=>indexed("Ready",n),ticket=n=>indexed("Ticket",n);
  const even=n=>indexed("Even",n),odd=n=>indexed("Odd",n);
  function dependent(tag,name,domain,build){
    return {...quantify(tag,name,build),domain};
  }
  const every=(name,domain,build)=>dependent("pi",name,domain,build);
  const some=(name,domain,build)=>dependent("sigma",name,domain,build);
  const da=h("a",D),db=h("b",D),ca=constant("a"),cb=constant("b"),cc=constant("c");
  const implication=()=>every("x",D,x=>arr(P(x),Q(x)));
  const stepFor=predicate=>every("n",Nat,n=>arr(predicate(n),predicate(succ(n))));
  const additionAxioms=[
    h("addZero",every("n",Nat,n=>eq(add(n,zero),n,Nat))),
    h("addSucc",every("n",Nat,n=>every("m",Nat,m=>eq(add(n,succ(m)),succ(add(n,m)),Nat))))
  ];
  const axiomaticAddition={reduceAddition:false};
  const inductionData=()=>[h("base",P(zero)),h("step",stepFor(P))];
  const parts=[{name:"命題論理",summary:"A や B を固定し、対・直和・関数を使って証拠を組み立てます。",chapters:[
    {name:"変数と対",summary:"二つの値を対にまとめ、対から1つ目や2つ目の値を取り出します。",meaning:"A ∧ B の証拠は、A の証拠と B の証拠を収めた対です。",lessons:[
      lesson(7,"use-variable","変数を使う",[a],A,[],
        "⊢ の左は使える変数とその型、右は作る型です。a : A は「変数 a の型は A」という意味です。a を編集領域に置きましょう。",
        "目標は型 A の値です。a の型も A なので、a をそのまま使えます。"),
      lesson(9,"make-pair","対をつくる",[a,b],prod(A,B),["pair"],
        "A と B の図形を、ひとつの対にまとめましょう。",
        "A × B は、1つ目が A、2つ目が B の対です。a と b の型を、この順番に合わせましょう。"),
      lesson(113,"make-reversed-pair","逆の順番で対をつくる",[a,b],prod(B,A),["pair"],
        "同じ a と b を使って、今度は B × A の対を作りましょう。",
        "目標の1つ目は B、2つ目は A です。型 B の変数はどちらでしょうか。"),
      lesson(12,"reuse-value","同じ変数を二度使う",[a],prod(A,A),["pair"],"同じ値を二度使い、対を作りましょう。","対の1つ目も2つ目も A です。同じ変数 a を両方に使えます。"),
      lesson(114,"pair-with-whole-pair","対をそのまま使う",[p,h("c",C)],prod(both,C),["pair"],
        "p はすでに A × B の対です。p と c を使って、(A × B) × C の対を一つ作りましょう。",
        "括弧の中の A × B が、外側の対の1つ目の型です。p はその型にぴったり合います。2つ目にはどの値が入るでしょうか。"),
      lesson(115,"make-nested-pair","入れ子の対をつくる",[a,b,h("c",C)],prod(both,C),["pair"],
        "a、b、c の三つの値から、(A × B) × C の対を作りましょう。今回は内側の A × B も自分で作ります。",
        "外側の対の1つ目には A × B が必要です。そこにもう一つ対の枠を置くと、a と b の入る場所ができます。"),
      lesson(10,"first-projection","対から1つ目を取り出す",[p],A,["fst"],"対 p から型 A の値を取り出しましょう。","p は A × B の対です。目標の A は、p の1つ目の型です。"),
      lesson(11,"second-projection","対から2つ目を取り出す",[p],B,["fst","snd"],"同じ対を使って、今度は B を取り出しましょう。","p の1つ目は A、2つ目は B です。今回は B が目標です。"),
      lesson(116,"project-nested-pair","入れ子の対から取り出す",[h("p",prod(both,C))],B,["fst","snd"],
        "p は (A × B) × C 型の対です。中にある B 型の値を取り出しましょう。",
        "まず、外側の対のどちらに A × B が入っていますか。その対の何番目が B でしょうか。")
    ]},
    {name:"関数",summary:"手元の値や引数から本体を組み立てます。関数の中にもう一つ関数を作ると、先に受け取った引数を内側でも使えます。",meaning:"A → B の証拠は、A の証拠を受け取って B の証拠を返す関数です。",lessons:[
      1,
      2,
      lesson(118,"pair-given-and-argument","変数と引数で対を返す",[a],arr(B,both),["lambda","pair"],
        "手元に a : A があります。B の値を受け取る関数を作り、a と受け取った値をこの順に並べた対を返しましょう。",
        "関数の本体を開くと、変数 a に加えて B 型の引数が使えます。目標 A × B のそれぞれの位置には、どちらが入るでしょうか。"),
      6,
      lesson(117,"keep-second","2番目の引数を返す",[],arr(A,arr(B,B)),["lambda"],
        "A の値を受け取る外側の関数は置いてあります。その本体に B → B の関数を作り、2番目に受け取った値を返しましょう。",
        "内側の関数の本体では、外側で受け取った A と、今受け取った B が使えます。返す値の型はどちらでしょうか。"),
      lesson(119,"pair-successive-arguments","順に受け取った引数で対を作る",[],arr(A,arr(B,both)),["lambda","pair"],
        "今度は A の値も引数として受け取ります。A を受け取ったら、次に B を受け取る関数を返し、両方がそろったところで対を作りましょう。",
        "外側の関数で作る型は B → (A × B) です。内側の本体を開くと、先に受け取った A と今受け取った B が、どちらも引数の一覧にあります。"),
      lesson(120,"group-three-arguments","三つの引数を入れ子の対にする",[],arr(A,arr(B,arr(C,prod(both,C)))),["lambda","pair"],
        "A、B、C の値を一つずつ順に受け取って、(A × B) × C の対を返しましょう。",
        "B を受け取った時点で、作る型はまだ C → ((A × B) × C) です。C を受け取る関数の本体なら三つの引数がそろいます。内側の対にはどの二つを使いますか。"),
      lesson(13,"apply-function","関数を適用する",[f,a],B,["apply"],"「適用」の枠に f と a を置いて、型 B の値を作りましょう。","f は A を受け取ると B を返します。その入力に使えるのが a です。"),
      lesson(123,"pass-result-to-function","関数の結果を次の関数に渡す",[a,f,h("g",arr(B,C))],C,["apply"],
        "f は A から B を、g は B から C を作ります。a から出発し、二つの関数を使って C の値を作りましょう。",
        "最後に使う関数は g です。その「引数」の欄には B が必要です。手元の f と a から B を作れますか。"),
      lesson(124,"pass-result-through-three-functions","三つの関数に順に値を渡す",[a,f,h("g",arr(B,C)),h("h",arr(C,R))],R,["apply"],
        "今度は C から R を作る関数 h もあります。a から出発して、f、g、h の順に値を渡しましょう。",
        "h の引数には C が必要です。前の課題で a から作った C の式を、どの欄に置けばよいでしょうか。"),
      lesson(121,"apply-two-arguments","返ってきた関数にもう一つ渡す",[h("f",arr(A,arr(B,C))),a,b],C,["apply"],
        "f に a を渡すと、B → C 型の関数が返ります。その関数に b を渡して、C の値を作りましょう。",
        "最後の「適用」の引数は b です。その「関数」の欄には B → C が必要です。もう一つの「適用」で f に a を渡すと、どの型になるでしょうか。"),
      lesson(122,"apply-three-arguments","関数に三つの値を順に渡す",[h("f",arr(A,arr(B,arr(C,R)))),a,b,h("c",C)],R,["apply"],
        "f は A、B、C の値をこの順に受け取ります。「適用」を組み合わせて R の値を作りましょう。",
        "f に a を渡すと B → (C → R) が返ります。さらに b を渡すと C → R です。最後の「適用」の二つの欄には、それぞれ何が入るでしょうか。"),
      5
    ]},
    {name:"直和型と場合分け",summary:"値に左タグか右タグをつけ、場合分けで中の値を取り出します。",meaning:"A ∨ B の証拠は、どちらの証拠を持つかをタグで区別した直和型 A ⊕ B の値です。",lessons:[
      lesson(14,"inject-left","直和の左側に入れる",[a],plus,["inl"],"左タグで、型 A の値 a から型 A ⊕ B の値を作りましょう。","a の型は A です。A ⊕ B の左側に対応するので、a に左タグをつけられます。"),
      lesson(15,"inject-right","直和の右側に入れる",[b],plus,["inr"],"今度は右タグで、型 B の値 b から同じ型 A ⊕ B の値を作りましょう。","b の型は B です。A ⊕ B のどちらのタグが B に対応するでしょうか。"),
      lesson(16,"merge-branches","どちらでも同じ型",[s,h("f",arr(A,C)),h("g",arr(B,C))],C,["cases"],"s に付いているタグで場合分けしましょう。左タグなら中の値は A 型、右タグなら B 型です。どちらのタグでも C の値を返せるようにしましょう。","f は A → C、g は B → C です。「左なら」と「右なら」に、それぞれ入力の型が合う関数を置きましょう。"),
      lesson(17,"fold-same-sum","同じ型の二つの入口",[h("s",sum(A,A))],A,["cases","lambda"],"どちらのタグがついていても、中の値の型は A です。場合分けで取り出しましょう。","「左なら」にも「右なら」にも、受け取った A の値をそのまま返す関数を置けます。"),
      lesson(18,"swap-sum","直和の左右を交換する",[s],sum(B,A),["cases","lambda","inl","inr"],"中の値を保ったまま、左右タグを入れ替えましょう。","s が左タグなら、中の A の値に右タグを付けます。右タグなら、中の B の値に左タグを付けます。"),
      lesson(106,"chain-fallible-step","成功したときだけ次の処理に進む",[h("s",sum("E",A)),h("f",arr(A,sum("E",B)))],sum("E",B),["cases","lambda","inl","apply"],
        "左タグにはエラー E、右タグには成功したときの値が入ります。s がエラーなら同じエラーを返し、成功なら中の A の値を f に渡しましょう。",
        "「左なら」では受け取ったエラーに左タグを付けます。「右なら」には f がそのまま使えます。f の結果にはすでにタグが付いています。")
    ]},
    {name:"単位型と空型",summary:"単位型には値が一つあり、空型には値がありません。最後は、場合分けで Empty が得られたときに空型の除去を使います。",meaning:"空型 Empty は偽 False に対応します。ある場合に矛盾が導けたら、空型の除去でその場合の目標を示せます。",lessons:[
      lesson(19,"unit","単位値を置く",[],top,["unit"],"単位型 Unit の値は ⋆ 一つだけです。「単位値」を置いて、目標の Unit を作りましょう。","Unit の値は ⋆ ひとつだけです。変数がなくても、この値を使えます。",{meaning:"単位型 Unit は真 True に対応します。単位値 ⋆ がその証拠です。"}),
      lesson(20,"pair-with-unit","単位値を添える",[a],prod(A,top),["pair","unit"],"a と単位値 ⋆ で、型 A × Unit の対を作りましょう。","対の1つ目に必要な A は a で得られます。2つ目には Unit の値 ⋆ を置けます。",{meaning:"A ∧ True の証拠は、A の証拠 a と True の証拠 ⋆ の対です。"}),
      lesson(21,"eliminate-empty","空の型を使う",[h("z",bottom)],A,["absurd"],"空型 Empty は、値が一つもない型です。ここでは z : Empty を仮定します。z が取りうる値はないので、調べる場合は一つもありません。「空型の除去」に z を入れて目標の A を示しましょう。","z の型は Empty です。「空型の除去」に必要なのは Empty の式一つです。手元のどの変数が使えるでしょうか。"),
      lesson(22,"apply-negation","空型を返す関数を使う",[a,na],bottom,["apply"],"a と関数 n を使って、型 Empty の式を作りましょう。","n の型は A → Empty です。引数に a を渡します。"),
      lesson(23,"through-empty","空型を経由する",[a,na],B,["apply","absurd"],"まず型 Empty の式を作り、空型の除去で型 B の式を作りましょう。","n に a を渡すと、型 Empty の式が得られます。空型の除去の結果は、目標の B にできます。"),
      lesson(35,"close-empty-branch","場合分けで空型の除去を使う",[s,h("p",prod(neg(A),arr(B,C)))],C,["cases","lambda","fst","snd","apply","absurd"],"対 p の中の関数は片方が Empty、もう片方が C を返します。s がどちらのタグでも C を返しましょう。","p の2つ目は B を C に変えます。s が左タグなら、中の A の値を p の1つ目に渡すと Empty が得られます。そこから C を作るには何が使えるでしょうか。")
    ]},
    {name:"対と関数の組み替え",summary:"引数を再利用し、対で受け取る関数と順に受け取る関数を行き来します。",meaning:"A ∧ B → C と A → (B → C) は互いに変換できます。引数をどう受け渡すかは、証明の組み立て方に対応します。",lessons:[
      0,
      3,
      lesson(43,"share-argument","一つの引数を二通りに使う",[h("f",arr(A,arr(B,C))),h("g",arr(A,B))],arr(A,C),["lambda","apply"],"受け取った A を使って、f に二つの引数を渡しましょう。","f に A を渡すと B → C ができます。同じ A から g で B を作れます。"),
      4,
      lesson(28,"uncurry","引数を対で受け取る",[h("f",arr(A,arr(B,C)))],arr(both,C),["lambda","apply","fst","snd"],"二つの値を順に受け取る f を、対を受け取る関数に変えましょう。","対の1つ目を f に渡すと B → C が返ります。その関数に2つ目を渡します。"),
      lesson(31,"pair-functions","二つの関数で対を返す",[h("p",prod(arr(A,B),arr(A,C)))],arr(A,prod(B,C)),["lambda","pair","apply","fst","snd"],"対 p に入った二つの関数に、同じ引数を渡しましょう。","p の1つ目は A から B を、2つ目は A から C を作ります。同じ引数を両方の関数に渡せます。")
    ]},
    {name:"直和の分配と入れ子",summary:"直和と対の分配を両方向に試し、場合分けの中でもう一度場合分けします。",meaning:"連言と選言の分配を両方向に示せます。選言の除去では、どちらの場合も、そのとき使える証拠から同じ結論を導きます。",lessons:[
      lesson(26,"distribute-pair","直和の両側に対を作る",[h("p",prod(A,sum(B,C)))],sum(prod(A,B),prod(A,C)),["fst","snd","cases","lambda","pair","inl","inr"],"直和の値がどちらのタグでも、対の1つ目を使いましょう。","p の2つ目で場合分けします。どちらの場合も、p の1つ目とタグの中の値を対にし、その対に元と同じタグを付けます。"),
      lesson(29,"factor-pair","共通の成分をくくり出す",[h("s",sum(both,prod(A,C)))],prod(A,sum(B,C)),["cases","lambda","pair","fst","snd","inl","inr"],"二種類の対から、共通の A とタグ付きの残りの成分を取り出しましょう。","s で場合分けします。どちらの場合も、対の1つ目をそのまま使い、2つ目には s と同じタグを付けます。"),
      lesson(30,"split-sum-function","直和を受け取る関数を分ける",[h("f",arr(plus,C))],prod(arr(A,C),arr(B,C)),["pair","lambda","apply","inl","inr"],"f を使い、A を受け取る関数と B を受け取る関数を対にしましょう。","対に二つの関数を置きます。それぞれの引数に左タグか右タグをつければ、どちらも f に渡せます。"),
      lesson(34,"combine-sums","二つのタグを別々に読む",[h("f",arr(A,C)),h("g",arr(B,C))],arr(prod(plus,plus),prod(C,C)),["lambda","pair","fst","snd","cases"],"対の二つの成分は別々のタグを持ちます。それぞれを C に変えましょう。","入力の対には、別々のタグを持てる二つの値があります。それぞれで場合分けをすれば、同じ f と g で二つの C を作れます。"),
      lesson(32,"reassociate-sum","三つの行き先を組み替える",[h("s",sum(plus,C))],sum(A,sum(B,C)),["cases","lambda","inl","inr"],"二重のタグが表す A、B、C の行き先を保ったまま、直和の括り方を変えましょう。","外側が左なら、中身はまだ A ⊕ B です。もう一度場合分けし、B と C はどちらも結果の右側に入れます。"),
      lesson(33,"function-from-branches","タグに応じて関数を返す",[s],arr(C,sum(prod(A,C),prod(B,C))),["cases","lambda","pair","inl","inr"],"s のタグで場合分けし、中の値と、あとから受け取る C の値を対にしましょう。","左タグなら A、右タグなら B の値が使えます。そこで C を受け取る関数を作ると、その本体では二つの値を一緒に使えます。")
    ]},
    {name:"否定を組み立てる",summary:"空型を返す関数で否定を表します。直和の否定と、その左右の型の否定を組み替えます。",meaning:"¬A は A → Empty に対応します。否定を示すときは、A の証拠を受け取って矛盾へ導く関数を作ります。",lessons:[
      lesson(25,"compose-negation","空型まで関数をつなぐ",[f,nb],neg(A),["lambda","apply"],"f : A → B と m : B → Empty を使って、A → Empty の関数を作りましょう。","A を受け取る関数の中で f を使い、得た B に m を適用します。"),
      lesson(27,"negate-sum","直和から空型への関数",[na,nb],neg(plus),["lambda","cases"],"どちらのタグを受け取っても Empty を返す関数を作りましょう。","A ⊕ B を受け取る関数を作り、場合分けします。左は n、右は m に任せれば、どちらも Empty を返します。"),
      lesson(36,"split-negation","直和の各側から空型へ",[h("n",neg(plus))],prod(neg(A),neg(B)),["pair","lambda","apply","inl","inr"],"直和から Empty を返す一つの関数を、左右それぞれから Empty を返す二つの関数に変えましょう。","各関数の引数にタグをつけると n が使えます。二つの関数を対にします。")
    ]},
    {name:"判定と二重否定を作る",summary:"手元の A の証拠を使って、まずタグ付きの判定を作り、次に A の二重否定を示します。",meaning:"A ∨ ¬A の証拠には、どちらの側が成り立つかを示すタグがあります。¬¬A の証拠は、A の否定を受け取って矛盾を導く関数です。",lessons:[
      lesson(100,"decide-from-proof","A の証拠にタグを付ける",[a],decision(A),["inl","inr"],
        "「A の判定」は、A の証拠に左タグを付けた値か、A の否定（A → Empty）の証拠に右タグを付けた値です。手元の a は A の証拠です。どちらのタグに入れますか。",
        "目標 A ⊕ (A → Empty) の左側は A です。「左タグ」に a を入れましょう。"),
      lesson(24,"introduce-double-negation","A の証拠から二重否定を示す",[a],neg(neg(A)),["lambda","apply"],"前の課題と同じ a を使って、今度は A の二重否定を示します。A の否定は A → Empty、A の二重否定は (A → Empty) → Empty です。A の否定を引数に取り、手元の a を渡して Empty を示しましょう。","引数は A → Empty の関数です。その関数に何を渡せば、目標の Empty が得られるでしょうか。"),
      lesson(37,"triple-negation","三重否定から否定を示す",[h("t",neg(neg(neg(A))))],neg(A),["lambda","apply"],"目標は A の否定です。A の値を仮定すると、前の課題と同じ方法で A の二重否定を作れます。それを t に渡して矛盾を導きましょう。","t が求めるのは (A → Empty) → Empty です。その関数の引数に、外側で受け取った A を渡します。"),
      lesson(38,"map-double-negation","A の二重否定から B の二重否定へ",[f,h("u",neg(neg(A)))],neg(neg(B)),["lambda","apply"],"B の否定を仮定しましょう。f : A → B を使うと A の否定が作れます。それを u に渡して Empty を示しましょう。","外側で B → Empty を受け取ります。これと f をつないで A → Empty を作れば、u に渡せます。")
    ]},
    {name:"命題の判定と排中律",summary:"判定のタグで場合分けして、値を取り出したり別の命題を判定したりします。最後に、判定が与えられていない場合を考えます。",meaning:"A ∨ ¬A の証拠があれば、¬¬A から A を導けます。A の判定が与えられていなくても、¬¬(A ∨ ¬A) は示せます。",lessons:[
      lesson(40,"decide-double-negation","場合分けで A の値を取り出す",[h("d",decision(A)),h("u",neg(neg(A)))],A,["cases","lambda","apply","absurd"],"A の判定 d : A ⊕ (A → Empty) と、A の二重否定 u が与えられています。d で場合分けして A の値を返しましょう。","d が左タグなら中の A の値をそのまま返せます。右タグなら中の A → Empty を u に渡すと Empty が得られます。"),
      lesson(41,"decide-negated-product","対が作れない理由を選ぶ",[h("n",neg(both)),h("d",decision(A))],sum(neg(A),neg(B)),["cases","lambda","apply","pair","inl","inr"],"A × B からは Empty が得られます。A と B のどちらから Empty を作れるか、タグを付けて返しましょう。","d が左タグなら A の値が使えます。B を受け取る関数を作れば、その二つの値を対にして n に渡せます。右タグなら A → Empty がすでにあります。"),
      lesson(42,"decide-implication","関数を作れるか判定する",[h("d",decision(A)),h("e",decision(B))],decision(arr(A,B)),["cases","lambda","apply","absurd","inl","inr"],"A と B の判定から、A → B の判定を組み立てましょう。","d が右タグなら A → Empty が使えるので、A から Empty を経由して B を返せます。d が左タグで e が右タグなら、A の値と B → Empty が使えます。そこで仮に A → B を受け取ると何ができるでしょうか。"),
      lesson(39,"double-negated-excluded-middle","排中律の二重否定を示す",[],neg(neg(sum(A,neg(A)))),["lambda","apply","inl","inr"],"ここまでは判定が与えられていました。今度は手元に何もない状態から始めます。「A または A の否定が成り立つ」という命題を排中律と呼びます。今回はその二重否定が目標です。A ⊕ (A → Empty) の否定を仮定して、Empty を示しましょう。","引数の関数に右タグで作った値を渡します。その中の A → Empty を作るには、同じ関数に今度は左タグで作った値を渡します。")
    ]},
    {name:"継続を渡す",summary:"A を受け取った後の処理を A → R として先に作り、(A → R) → R の関数に渡します。",meaning:"A → R は、A の証拠から結果 R を導く方法です。(A → R) → R の関数にその方法を渡すと、R の証拠が得られます。",lessons:[
      lesson(101,"pass-continuation","用意された継続を渡す",[h("run",cont(A)),h("k",arr(A,R))],R,["apply"],
        "A の値を受け取ったら、その値を使って結果 R を作る。その「続きを受け持つ関数」が継続です。ここでは k : A → R が継続です。「適用」で k を run に渡しましょう。",
        "run の引数の型は A → R です。「関数」には run、「引数」には k が入ります。"),
      lesson(102,"return-to-continuation","手元の値を継続に渡す",[a],cont(A),["lambda","apply"],
        "今度は継続を受け取る側の関数を作ります。引数は A → R 型の継続です。手元の a をその継続に渡して、結果 R を返しましょう。",
        "関数の本体で「適用」を使います。「関数」には今受け取った継続を、「引数」には a を置きます。"),
      lesson(103,"adapt-continuation","値を変換してから継続に渡す",[h("run",cont(A)),f,h("k",arr(B,R))],R,["lambda","apply"],
        "run に渡す継続は A の値を受け取ります。手元の k が受け取るのは B の値です。f を使って、run に渡せる継続を作りましょう。",
        "A の値を受け取る関数を作ります。その値を f に渡し、得られた B の値を k に渡すと R が得られます。"),
      lesson(104,"choose-continuation-by-tag","タグに合わせて継続を選ぶ",[h("run",cont(plus)),h("left",arr(A,R)),h("right",arr(B,R))],R,["lambda","cases","apply"],
        "run に渡す継続は A ⊕ B の値を受け取ります。左タグなら中の値を left に、右タグなら right に渡して、R を返しましょう。",
        "継続の本体で引数を場合分けします。「左なら」と「右なら」には、それぞれの型の値から R を返せる関数を置きます。"),
      lesson(44,"flatten-continuation","二段の受け渡しを一段にする",[h("u",cont(cont(A)))],cont(A),["lambda","apply"],"A → R を受け取ったら、u に処理を渡して R を返しましょう。","u に渡す関数の引数は (A → R) → R 型です。そこで、外側で受け取った A → R が使えます。"),
      lesson(105,"chain-continuation-steps","二つの処理に順に継続を渡す",[h("run",cont(A)),h("next",arr(A,cont(B)))],cont(B),["lambda","apply"],
        "run で受け取った A の値を next に渡すと、B → R 型の継続を受け取る関数が得られます。二つの処理をつないで、最後に B の値をどう使うかを呼び手が選べるようにしましょう。",
        "まず B → R 型の継続を引数に取ります。run に渡す関数の中で、受け取った A の値を next に渡しましょう。その結果に、最初の継続を渡せます。"),
      lesson(45,"pair-continuations","二つの継続を使って対を作る",[h("u",cont(A)),h("v",cont(B))],cont(both),["lambda","apply","pair"],"A と B を受け取る処理を組み合わせ、できた対を継続に渡しましょう。","u に渡す関数の中で v を使うと、さらに内側の関数では A と B の両方が見えます。")
    ]},
    {name:"発展：仮定の使い道を組み立てる",summary:"直和のタグで場合分けし、否定の仮定を使い、値を選ぶための関数を組み立てます。",meaning:"同じ仮定は複数の場所で使えます。仮定した関数を、別の関数の本体でも利用できます。",lessons:[
      lesson(84,"resolve-tagged-alternatives","二つの直和から候補を絞る",
        [s,h("t",sum(neg(A),C))],
        sum(B,C),["cases","lambda","absurd","apply","inr","inl"],
        "二つの直和を組み合わせ、B か C の値を返しましょう。",
        "s から B が得られれば結論は決まります。A が得られたとき、t がどちらのタグなら矛盾が起きるでしょうか。"),
      lesson(85,"shift-double-negation-through-arrow","二重否定を関数の外へ出す",
        [h("h",arr(A,neg(neg(B))))],
        neg(neg(arr(A,B))),["lambda","apply","absurd"],
        "A から二重否定された B が得られるとき、A → B の二重否定を示しましょう。",
        "A → B を否定する関数があると、B だけでも矛盾します。B をいつも返す関数を考え、この B の否定を h の結果に渡せないでしょうか。"),
      lesson(86,"select-compatible-pair","対の1つ目に応じて2つ目を選ぶ",
        [h("u",arr(arr(A,R),A)),h("v",arr(A,arr(arr(B,R),B))),h("k",arr(both,R))],
        both,["apply","lambda","pair"],
        "目標は対 ⟨a, b⟩ です。1つ目の値 a : A は u で選びます。2つ目の値 b : B を選ぶときは、その a を v に渡して使います。",
        "まず候補の a : A を一つ仮定します。b : B を受け取って k ⟨a, b⟩ を返す関数を v a に渡すと、対の2つ目に入れる値が得られます。こうして作った対を k に渡せば、候補の a から R を返せます。この A → R の関数を u に渡し、選ばれた a で実際の対を作りましょう。")
    ]}
  ]},{name:"二階命題論理",summary:"命題そのものを量化します。型の側では、∃X は型を隠すカプセル、∀X はどの型でも使える値です。",chapters:[
    {name:"多相の値を使う",summary:"多相の値を使うたびに、目標に合う型を選びます。",meaning:"全称型の値は、必要な型に具体化して使えます。",lessons:[
      lesson(66,"specialize-input","入力の型を選ぶ",[h("h",all("X",x=>arr(x,B)))],arr(A,B),["inst"],
        "「多相」とは、同じ値をいろいろな型で使えることです。h の型の ∀X は、使うときに X を選べるという意味です。「型を具体化」に h を入れましょう。目標が A → B なので、X は A に決まります。",
        "h はどの型 X を選んでも B を返します。目標の関数が受け取る値の型に合わせるには、X に何を選べばよいでしょうか。"),
      lesson(49,"specialize-result","結果の型を選ぶ",[h("run",runner),f],B,["inst","apply"],"∀X は型 X を選べるという意味です。「型を具体化」で run の結果型を B にして、処理 f を渡しましょう。","run の結果は X で、引数には A → X が必要です。f の型 A → B と見比べると、X に使う型が分かります。"),
      lesson(107,"extract-value-with-continuation","継続を渡して A の値を取り出す",[h("run",runner)],A,["inst","apply","lambda"],
        "run は、こちらが選んだ型 X の結果を返します。今回は A そのものが目標です。結果の型を選び、受け取った A の値をそのまま返す継続を渡しましょう。",
        "X を A にすると run の引数は A → A です。「型を具体化」に run を入れ、「適用」でその関数に継続を渡します。"),
      lesson(50,"specialize-twice","同じ値を二つの型で使う",[h("run",runner),f,h("g",arr(A,C))],prod(B,C),["inst","apply","pair"],"run に異なる処理を渡して、B と C を対にしましょう。","対の両側で run を具体化し、一方には f、もう一方には g を渡します。"),
      lesson(73,"specialize-pair-input","対を入力にする処理を変える",[h("h",all("X",x=>arr(arr(x,C),arr(x,R)))),h("f",arr(both,C))],arr(both,R),["inst","apply"],
        "対を受け取る f を利用して、同じ対から R を返す関数を作りましょう。",
        "h は処理の入力型 X を保ったまま、結果を C から R に変えます。f の入力型をひとまとまりとして考えましょう。")
    ]},
    {name:"どの型でも働く関数を作る",summary:"任意の型の値を、複製・合成・交換する関数を作ります。",meaning:"型について何も仮定せずに証明できれば、型を全称量化できます。",lessons:[
      lesson(52,"polymorphic-identity","どの型の値もそのまま返す",[],all("X",x=>arr(x,x)),["poly","lambda"],"「型を抽象化」の中で、どの型 X に対しても X → X を作りましょう。","X がどの型かは決まっていません。それでも、受け取った X の値をそのまま返せば X → X になります。"),
      lesson(69,"polymorphic-duplicate","どの型の値でも二つにする",[],all("X",x=>arr(x,prod(x,x))),["poly","lambda","pair"],
        "任意の型 X の値を受け取り、X × X の対を返しましょう。",
        "X の中身は分かりませんが、受け取った値は何度でも使えます。"),
      lesson(72,"polymorphic-postcompose","どの入力型でも処理をつなぐ",[f],all("X",x=>arr(arr(x,A),arr(x,B))),["poly","lambda","apply"],
        "A を B に変える f を使い、どんな X についても X → A を X → B に変えましょう。",
        "X の値から直接 B を作る必要はありません。受け取った関数で A を作れば f が使えます。"),
      lesson(53,"polymorphic-swap","二つの型を選べる対の交換",[],all("X",x=>all("Y",y=>arr(prod(x,y),prod(y,x)))),["poly","lambda","pair","fst","snd"],"対の成分の型をそれぞれ任意に選べる交換関数を作りましょう。","X と Y がどの型でも、対の1つ目は X、2つ目は Y です。Y × X を作る順番は、具体的な型に左右されません。")
    ]},
    {name:"型を隠して渡す",summary:"値と処理をカプセルに入れ、隠れた型の関係を使って結果を作ります。",meaning:"存在型を開くと、具体的な型の名前を知らなくても、その型と一緒に与えられた証拠を使えます。",lessons:[
      lesson(47,"make-package","値と関数をカプセルに入れる",[a,h("f",arr(A,B))],packageOf(B),["pack","pair"],"a と f を一つの対にしてカプセルに入れましょう。目標の X に当てはまる型は中身から決まります。","カプセルに隠す型 X は自分で決められます。a の型と f が受け取る型に共通するのは何でしょうか。"),
      lesson(46,"open-package","隠れた型の値を使う",[h("p",packageOf(A))],A,["unpack","lambda","fst","snd","apply"],"p の中には、ある型 X の値と、同じ X を受け取って A を返す関数が入っています。カプセルを開いて A を取り出しましょう。","p の中の型 X が何かは分かりません。それでも、対の1つ目は X の値で、2つ目の関数はその X を受け取って A を返します。"),
      lesson(70,"reuse-hidden-value","隠れた値を二つの処理で使う",[h("s",exists(x=>prod(x,prod(arr(x,A),arr(x,B)))))],prod(A,B),["unpack","lambda","pair","fst","snd","apply"],
        "一つのカプセルにある値と二つの関数を使って、A × B の対を作りましょう。",
        "二つの関数が受け取るのは、どちらも同じ隠れた型の値です。一方は A を、もう一方は B を返します。"),
      lesson(48,"map-package","行き先を変えてカプセルを作り直す",[h("p",packageOf(A)),f],packageOf(B),["unpack","pack","lambda","pair","fst","snd","apply"],"カプセルの中の値を使って、今度は B を取り出せるカプセルを作りましょう。","p を開くと、対の2つ目は隠れた型から A を返す関数です。その関数に f をつなげると、1つ目の値と一緒に新しいカプセルに入れられます。")
    ]},
    {name:"処理を渡して結果を得る",summary:"直和やカプセルを、呼び手が選ぶ型の結果に変えます。",meaning:"直和の場合分けと存在型の除去は、可能な中身を扱う処理から共通の結論を導きます。",lessons:[
      lesson(71,"encode-tagged-choice","直和を二つの処理で表す",[s],choice,["poly","lambda","cases"],
        "A ⊕ B の値から、左と右の処理を受け取って結果を返す多相の値を作りましょう。",
        "結果の型は呼び手が選びます。s のタグを調べると、その型の結果を返せる処理がどちらか分かります。"),
      lesson(51,"church-sum","二つの処理から直和を取り戻す",[h("s",choice)],plus,["inst","apply","lambda","inl","inr"],"s は二つの処理を受け取り、どちらかで結果を作ります。結果が A ⊕ B になる処理を渡しましょう。","s を具体化して二度適用します。最初の関数は A に左タグを、次の関数は B に右タグを付けます。"),
      lesson(54,"polymorphic-package","カプセルの中で処理の型を選ぶ",[h("p",packageOf(A))],all("R",t=>arr(all("X",x=>arr(packageBody(x,A),t)),t)),["poly","lambda","unpack","inst","apply"],"隠れた型の値を扱える処理を受け取り、p の中身を渡しましょう。結果の型は呼び手が選びます。","型を抽象化し、処理を引数として受け取ります。p を開いた中でその処理を具体化し、中身の対を渡します。")
    ]},
    {name:"発展：型を隠す位置を変える",summary:"多相関数・カプセル・直和を組み合わせ、型を選ぶ場所を変えます。",meaning:"全称量化と存在量化の順序に注意すると、どの型を自分で選び、どの型を任意に扱うべきかが分かります。",lessons:[
      lesson(87,"decode-hidden-package","処理を受け取る関数からカプセルを戻す",
        [h("run",all("R",r=>arr(all("X",x=>arr(packageBody(x,A),r)),r)))],
        packageOf(A),["apply","inst","poly","lambda","pack"],
        "結果の型を選べる run から、隠れた値とその処理を収めたカプセルを取り戻しましょう。",
        "run の結果を目標のカプセル型にします。渡す処理は、どの X の中身が届いても、その場でカプセルを作れます。"),
      lesson(88,"combine-hidden-packages","二つのカプセルを一つにまとめる",
        [h("p",packageOf(A)),h("q",packageOf(B))],
        packageOf(both),["unpack","lambda","pack","pair","fst","apply","snd"],
        "別々の型を隠している二つのカプセルから、A × B を取り出せる一つのカプセルを作りましょう。",
        "二つの隠れた型は一致するとは限りません。二つの値を対にすれば、それぞれの処理が受け取る成分を区別できます。"),
      lesson(89,"choose-polymorphic-branch","型を選ぶ前にタグを決める",
        [h("h",all("X",x=>sum(arr(x,A),arr(x,B))))],
        sum(all("X",x=>arr(x,A)),all("X",x=>arr(x,B))),["cases","inst","lambda","inl","poly","apply","unit","inr"],
        "型を選ぶとタグが分かる値から、多相関数を中に持つ直和を作りましょう。",
        "h を値のある型で一度使うと、A か B を取り出せます。Unit には ⋆ があります。得られた値を、どんな入力にも返せないでしょうか。")
    ]}
  ]},{name:"述語論理",summary:"個体を選ぶと、その個体についての証拠が必要になります。D は個体の型、P a は a についての命題です。",chapters:[
    {name:"個体をそろえる",summary:"個体を受け取る関数を使い、証拠の型に現れる個体をそろえます。",meaning:"全称命題の証拠から、選んだ個体についての証拠が得られます。",lessons:[
      lesson(55,"apply-predicate","どの個体について示すか",[da,db,h("h",every("x",D,P))],P(cb),["apply"],"D の値 a や b を「個体」と呼びます。P b は「b が性質 P を持つ」という命題です。h は渡した個体についての証拠を返します。「適用」で、P b に必要な個体を h に渡しましょう。","h に渡した個体が、そのまま結果の P x の x に入ります。目標の P b に合わせるには、どの個体が必要でしょうか。"),
      lesson(56,"chain-predicate","同じ個体で証拠をつなぐ",[da,h("p",P(ca)),h("h",implication())],Q(ca),["apply"],"手元の証拠 p を使えるように、h の個体を選びましょう。","h に a を渡すと P a → Q a が得られます。その関数に p を渡します。"),
      lesson(57,"pair-predicates","任意の個体で対を作る",[h("h",every("x",D,P)),h("g",every("x",D,Q))],every("x",D,x=>prod(P(x),Q(x))),["lambda","pair","apply"],"どの個体が届いても、その個体についての二つの証拠を返しましょう。","関数の中で h と g に同じ引数を渡し、結果を対にします。"),
      lesson(77,"exchange-individuals","二つの個体を逆順に受け取る",[h("h",every("x",D,x=>every("y",D,y=>relation(x,y))))],every("y",D,y=>every("x",D,x=>relation(x,y))),["lambda","apply"],
        "二つの個体を逆順に受け取り、元と同じ順の関係 R x y を示しましょう。",
        "最初に受け取るのは R の2つ目の個体です。h が先に必要とする個体は、次の引数から得られます。")
    ]},
    {name:"個体と証拠を組にする",summary:"個体とその証拠を依存対にし、中身を使って結果を作ります。",meaning:"存在命題の証拠は、選んだ個体と、その個体が条件を満たす証拠を持ちます。",lessons:[
      lesson(58,"make-dependent-pair","証拠に合う個体を選ぶ",[da,db,h("q",P(cb))],some("x",D,P),["witness"],"(x : D) × P x は、左に置いた個体で右の型が決まる依存対です。q はどの個体についての証拠でしょうか。","選んだ個体が x なら、組にする証拠の型は P x です。手元の q の型は P b なので、組になる個体を特定できます。"),
      lesson(75,"consume-dependent-pair","個体と証拠を一緒に使う",[h("s",some("x",D,P)),h("k",every("x",D,x=>arr(P(x),A)))],A,["openWitness","lambda","apply"],
        "s の個体と証拠を使って A の値を作りましょう。",
        "k は個体を受け取ると、その個体についての証拠を待ちます。s の二つの中身はちょうどこの関係です。"),
      lesson(59,"map-dependent-pair","同じ個体で証拠を変える",[h("s",some("x",D,P)),h("h",implication())],some("x",D,Q),["openWitness","lambda","witness","apply"],"s を開いて個体と P の証拠を受け取り、同じ個体と Q の証拠で依存対を作りましょう。","s の中の個体を x とすると、その証拠の型は P x です。h に同じ x を渡せば、P x から Q x を作れます。")
    ]},
    {name:"等号で証拠を運ぶ",summary:"等号の証拠を作り、等しい個体の間で性質や関係の証拠を運びます。",meaning:"反射性は a = a の証拠を作ります。書き換えは a = b の証拠を使い、P a の証拠を P b の証拠に移します。",lessons:[
      lesson(97,"individual-reflexivity","自分自身との等号",[da],eq(ca,ca),["refl"],
        "等号の反射性を使って、a が自分自身に等しいことを示しましょう。","refl(t) の型は t = t です。両辺に現れる個体を枠に置きましょう。"),
      lesson(61,"substitute-equality","等号で証拠を運ぶ",[da,db,h("e",eq(ca,cb)),h("p",P(ca))],P(cb),["rewrite"],"a = b を使って a についての証拠を b についての証拠にしましょう。","p が示すのは P a で、目標は P b です。e は a = b の証拠なので、P の引数を a から b に書き換えられます。"),
      lesson(67,"chain-equalities","二つの等号で証拠を運ぶ",[da,db,h("c",D),h("e",eq(ca,cb)),h("d",eq(cb,cc)),h("p",P(ca))],P(cc),["rewrite"],
        "a = b と b = c を使って、P a の証拠から P c の証拠を作りましょう。",
        "目標の P c に届く等号は b = c です。その等号で運ぶための P b は、手元のどの証拠から作れるでしょうか。"),
      lesson(76,"transport-relation","関係の片側を書き換える",[da,db,h("c",D),h("e",eq(ca,cb)),h("r",relation(ca,cc))],relation(cb,cc),["rewrite"],
        "R a c の証拠を、同じ c を相手とする R b c の証拠に変えましょう。",
        "元の型と目標を比べると、変わるのは1つ目の個体だけです。e はその二つの個体を結んでいます。")
    ]},
    {name:"個体を選ぶ順序",summary:"各入力に応じて相手を選ぶ場合と、すべての入力で同じ相手を使う場合を考えます。",meaning:"∀ x : D, ∃ y : D, R x y では、y を選ぶときに x を使えます。∃ y : D, ∀ x : D, R x y では、すべての x に同じ y が使えます。",lessons:[
      lesson(74,"diagonal-witness","入力自身を相手に選ぶ",[h("h",every("x",D,x=>relation(x,x)))],every("x",D,x=>some("y",D,y=>relation(x,y))),["lambda","witness","apply"],
        "各 x に対して、R x y が成り立つ相手 y を返しましょう。",
        "h から得られるのは R x x の証拠です。この証拠と組になる y はどの個体でしょうか。"),
      lesson(78,"choose-witness-by-tag","タグに合わせて相手を選ぶ",[da,db,h("h",every("x",D,x=>sum(relation(x,ca),relation(x,cb))))],every("x",D,x=>some("y",D,y=>relation(x,y))),["lambda","apply","cases","witness"],
        "各 x について二つの候補 a、b から相手を選び、証拠と組にしましょう。",
        "h に x を渡した結果を場合分けします。タグの中にある証拠の型を見ると、組にする相手が分かります。"),
      lesson(111,"choose-equal-witness","x を受け取ってから y を選ぶ",[],
        every("x",D,x=>some("y",D,y=>eq(y,x))),["lambda","witness","refl"],
        "x を受け取る関数を作りましょう。返すのは、選んだ y と、y = x の証拠です。どの x に対しても選べる y は何でしょうか。",
        "y に x 自身を選ぶと、必要な証拠は x = x です。「依存対を作る」に x と「等号の反射性」で作った証拠を入れます。"),
      lesson(112,"refute-universal-equal-witness","すべての x に等しい y はいない",[da,db,h("apart",neg(eq(ca,cb)))],
        neg(some("y",D,y=>every("x",D,x=>eq(y,x)))),["lambda","openWitness","apply","rewrite"],
        "a と b は異なる個体です。今度は、一つの y がすべての x に等しいと仮定しましょう。この仮定から a = b を導き、apart に渡して Empty を示しましょう。",
        "仮定した依存対を開くと、y と、各 x に対して y = x を返す関数が得られます。その関数に a と b をそれぞれ渡します。y = b の左辺を y = a で書き換えると、何が示せますか。"),
      lesson(60,"share-witness","同じ個体をどの入力にも使う",[h("s",some("y",D,y=>every("x",D,x=>relation(x,y))))],every("x",D,x=>some("y",D,y=>relation(x,y))),["lambda","openWitness","witness","apply"],"s に入っている y を使い、どの x に対しても y と R x y の証拠を組にしましょう。","外の関数で x を受け取ります。s を開いて得た関数に x を渡し、s に入っていた個体とその結果で依存対を作ります。")
    ]},
    {name:"発展：個体と証拠をそろえる",summary:"依存対を開いた結果を次の選択に使い、等号や否定の仮定と組み合わせます。",meaning:"存在命題の証拠を使うときは、選ばれた個体と、その個体について分かっていることを一緒に扱います。",lessons:[
      lesson(90,"exclude-existential-branch","存在の否定から矛盾を導く",
        [h("h",every("x",D,x=>sum(P(x),Q(x)))),h("k",neg(some("x",D,P)))],
        every("x",D,Q),["lambda","cases","apply","absurd","witness"],
        "P の証拠を持つ個体は存在しないという仮定から、任意の個体について Q を示しましょう。",
        "P x の証拠を受け取った場合は、k に渡すための個体と証拠が両方そろっています。"),
      lesson(91,"chain-dependent-choices","次の相手を二度選ぶ",
        [da,h("h",every("x",D,x=>some("y",D,y=>relation(x,y))))],
        some("y",D,y=>some("z",D,z=>prod(relation(ca,y),relation(y,z)))),["openWitness","apply","lambda","witness","pair"],
        "a から相手を二度選び、どの個体を経由したかと、二つの関係の証拠をまとめましょう。",
        "一度目で得た個体が、二度目の出発点です。一度目の証拠も、最後に作る対のために使えます。"),
      lesson(92,"align-dependent-evidence","異なる個体の証拠を一つにそろえる",
        [h("s",some("x",D,P)),h("k",every("x",D,x=>arr(P(x),some("y",D,y=>prod(eq(x,y),Q(y))))))],
        some("y",D,y=>prod(P(y),Q(y))),["openWitness","lambda","apply","witness","pair","rewrite","fst","snd"],
        "P と Q の証拠が別々の個体について得られます。等号を使い、一つの個体について両方を示しましょう。",
        "k が返す依存対の中に、二つの個体を結ぶ等号があります。その向きに合わせれば、最初の P の証拠を移せます。")
    ]}
  ]},{name:"自然数論",summary:"自然数 0 と後者 S n を使い、有限回の適用からすべての自然数についての証明へ進みます。",chapters:[
    {name:"自然数を一歩ずつ進める",summary:"出発点の数と証拠をそろえて、一歩先や二歩先の証拠を作ります。",meaning:"P n から P (Nat.succ n) へのステップは、出発点を選んで有限回使えます。",lessons:[
      lesson(62,"successor-instance","零の次の数を選ぶ",[h("h",every("n",Nat,P))],P(succ(zero)),["zero","succ","apply"],"自然数 0 の後者 S 0、つまり 1 を作り、その数についての証拠を取り出しましょう。","h は任意の自然数 n について P n を返します。目標の P 1 では、n に当たる数は何でしょうか。"),
      lesson(79,"first-induction-step","零から一歩進める",inductionData(),P(succ(zero)),["apply","zero"],
        "P 0 の証拠を使って P (S 0) の証拠を作りましょう。",
        "step に渡す自然数と証拠は対応しています。base はどの数についての証拠でしょうか。"),
      lesson(63,"two-steps","二歩進める",inductionData(),P(succ(succ(zero))),["zero","succ","apply"],"P 0 から始めて、二度ステップを使いましょう。","step に 0 と base を順に渡します。次は S 0 と、今作った証拠を渡します。"),
      lesson(83,"advance-from-any-number","任意の数から二歩進める",[h("step",stepFor(P))],every("n",Nat,n=>arr(P(n),P(succ(succ(n))))),["lambda","succ","apply"],
        "出発点 n と P n の証拠を受け取り、二歩先の証拠を作りましょう。",
        "一歩目の出発点は n です。二歩目では、一歩目で得た証拠に合う自然数を step に渡します。"),
      lesson(109,"thread-ticket-state","次の番号を引き継いで二枚発券する",[
        h("n",Nat),h("start",ready(constant("n"))),
        h("issue",every("i",Nat,i=>arr(ready(i),prod(ticket(i),ready(succ(i))))))
      ],prod(ticket(constant("n")),ticket(succ(constant("n")))),["apply","pair","fst","snd","succ"],
        "Ready n は次の番号が n の発券機の状態です。issue に番号とその状態を渡すと、発券した切符と次の状態が対で返ります。番号 n と、その次の番号 S n の切符を順にそろえましょう。",
        "issue に n と start を渡します。対の1つ目が最初の切符です。2枚目を発券するときに必要な Ready (S n) は、同じ対の2つ目にあります。"),
      lesson(96,"peano-one-plus-one","1 + 1 = 2",additionAxioms,eq(add(one,one),two,Nat),["apply","rewrite","zero","succ","add"],
        "1 は S 0、2 は S 1 です。この課題では、ペアノ算術の加法の公理 addZero と addSucc を使って、足し算を等号で書き換えます。",
        "1 + 1 は 1 + S 0 なので、addSucc を 1 と 0 に使えます。得られた等式の右辺 S (1 + 0) の中で、addZero を使えるのはどの部分でしょうか。",
        {theory:axiomaticAddition})
    ]},
    {name:"自然数の帰納法を使う",summary:"0 で成り立つことと、n で成り立てばその次でも成り立つことを示し、すべての自然数について証明します。",meaning:"P 0 と、任意の n について P n から P (Nat.succ n) を導く証明があれば、帰納法が使えます。",lessons:[
      lesson(64,"induction","すべての自然数で示す",inductionData(),every("n",Nat,P),["induction"],"0 で P が成り立つ証拠が「基底」の base です。n での証拠から次の数 S n での証拠を作るのが「帰納段階」の step です。「帰納法」の二つの欄にそれぞれを置くと、すべての自然数について P が示せます。","base は P 0 の証拠です。step は、どの n についても P n の証拠から P (S n) の証拠を作れます。この二つが帰納法に必要な条件です。"),
      lesson(68,"compose-induction-step","二つの関数で一歩進める",[
        h("base",P(zero)),h("f",every("n",Nat,n=>arr(P(n),Q(n)))),h("g",every("n",Nat,n=>arr(Q(n),P(succ(n)))))
      ],every("n",Nat,P),["induction","lambda","apply"],
        "各 n で使える f と g をつないで帰納段階を作り、すべての自然数について P を示しましょう。",
        "帰納段階で使える証拠は P n、欲しい証拠は P (S n) です。同じ n で f と g を使うと、Q n がその二つをつなぎます。"),
      lesson(80,"construct-induction-base","出発点の証拠を作る",[h("q",Q(zero)),h("f",arr(Q(zero),P(zero))),h("step",stepFor(P))],every("n",Nat,P),["induction","apply"],
        "Q 0 の証拠から基底を用意して、任意の n について P n を示しましょう。",
        "帰納段階は step で用意できています。基底に必要な P 0 を返す関数が手元にあります。"),
      lesson(110,"alternate-parity-tags","一歩ごとに偶数・奇数のタグを入れ替える",[
        h("evenZero",even(zero)),h("toOdd",every("n",Nat,n=>arr(even(n),odd(succ(n))))),
        h("toEven",every("n",Nat,n=>arr(odd(n),even(succ(n)))))
      ],every("n",Nat,n=>sum(even(n),odd(n))),["induction","inl","inr","lambda","cases","apply"],
        "Even n は n が偶数、Odd n は n が奇数である証拠の型です。偶数なら左タグ、奇数なら右タグを付け、どの自然数にもどちらかの証拠があることを示しましょう。",
        "0 には evenZero で左タグを付けます。n が偶数なら toOdd で次の数の奇数の証拠を作り、右タグを付けます。n が奇数のときはどの関数とタグを使うでしょうか。"),
      lesson(98,"induct-zero-add","左から零を足す",additionAxioms,
        every("n",Nat,n=>eq(add(zero,n),n,Nat)),["induction","lambda","apply","rewrite","zero"],
        "どの自然数 n でも 0 + n = n になることを示しましょう。addZero が教えてくれるのは、右に 0 を足したときの等式です。",
        "基底は 0 + 0 = 0 です。帰納段階で addSucc を使うと、右辺に S (0 + n) が現れます。その中で帰納法の仮定を使えるのはどこでしょうか。",
        {theory:axiomaticAddition})
    ]},
    {name:"帰納法で対を引き継ぐ",summary:"次の段階で必要になる二つの証拠を、対にまとめて引き継ぎます。",meaning:"帰納法の仮定を二つの命題の論理積にすると、帰納段階で両方の証拠を使えます。",lessons:[
      lesson(65,"paired-induction","二つの性質を一緒に引き継ぐ",[h("p",P(zero)),h("q",Q(zero)),h("f",stepFor(P)),h("g",stepFor(Q))],every("n",Nat,n=>prod(P(n),Q(n))),["induction","lambda","apply","pair","fst","snd"],"帰納法の仮定として対を受け取り、次の自然数でも両方の性質を示しましょう。","基底は p と q の対です。帰納段階では n と仮定の対を順に受け取り、それぞれの成分を f と g で進めます。"),
      lesson(81,"cross-induction","互いの証拠で次へ進む",[h("p",P(zero)),h("q",Q(zero)),h("f",every("n",Nat,n=>arr(P(n),Q(succ(n))))),h("g",every("n",Nat,n=>arr(Q(n),P(succ(n)))))],every("n",Nat,n=>prod(P(n),Q(n))),["induction","lambda","pair","apply","fst","snd"],
        "P と Q が互いの次の証拠を作るとき、両方を対にして引き継ぎましょう。",
        "次の P に必要なのは今の Q、次の Q に必要なのは今の P です。対のどちらを f と g に渡すか考えましょう。"),
      lesson(82,"consecutive-induction","連続する二項を引き継ぐ",[h("p",P(zero)),h("q",P(succ(zero))),h("step",every("n",Nat,n=>arr(P(n),arr(P(succ(n)),P(succ(succ(n)))))))],every("n",Nat,n=>prod(P(n),P(succ(n)))),["induction","lambda","pair","apply","fst","snd"],
        "連続する二項から次の一項を作れるとき、どの n でも連続する二項の証拠を返しましょう。",
        "次の対の1つ目は、今の対の2つ目です。次の対の2つ目を作るときだけ、今の二項を step に渡します。")
    ]},
    {name:"発展：帰納法で引き継ぐものを選ぶ",summary:"否定、等式を受け取る関数、依存対、一行分の関数をそれぞれ帰納法の仮定にします。",meaning:"帰納法を適用する性質には、否定や存在量化、もう一つの自然数についての全称量化も含められます。",lessons:[
      lesson(93,"induct-backward-refutation","逆向きの一歩で否定を引き継ぐ",
        [h("base",neg(P(zero))),h("back",every("n",Nat,n=>arr(P(succ(n)),P(n))))],
        every("n",Nat,n=>neg(P(n))),["induction","lambda","apply"],
        "一歩前の証拠を返す back を使って、すべての自然数で P の否定を示しましょう。",
        "帰納法で引き継ぐのは P n → Empty です。次の数で P が成り立つと仮定したら、back で何を帰納法の仮定に渡せるでしょうか。"),
      lesson(99,"induct-add-right-cancel","両辺に足した数を消す",[
        h("a",Nat),h("b",Nat),...additionAxioms,
        h("succInj",every("x",Nat,x=>every("y",Nat,y=>arr(eq(succ(x),succ(y),Nat),eq(x,y,Nat)))))
      ],every("n",Nat,n=>arr(eq(add(ca,n),add(cb,n),Nat),eq(ca,cb,Nat))),["induction","lambda","apply","rewrite","add"],
        "a と b に同じ数 n を足して等しくなるなら、a = b であることを示しましょう。succInj は S x = S y の証拠から x = y の証拠を返します。",
        "基底では、受け取った等式の両辺に addZero が使えます。帰納段階では、両辺を addSucc で書き換えてから succInj を使うと、一つ前の段階の等式が得られます。",
        {theory:axiomaticAddition}),
      lesson(94,"induct-dependent-witness","各段階で新しい個体を選ぶ",
        [h("seed",some("x",D,x=>relation(zero,x))),h("step",every("n",Nat,n=>every("x",D,x=>arr(relation(n,x),some("y",D,y=>relation(succ(n),y))))))],
        every("n",Nat,n=>some("x",D,x=>relation(n,x))),["induction","lambda","openWitness","apply"],
        "各段階で条件を満たす個体を選びましょう。次の段階では別の個体を選んでも構いません。",
        "帰納法の仮定そのものが依存対です。中の個体と証拠を同じ段階の step に渡すと、次の段階の依存対が得られます。"),
      lesson(95,"induct-on-grid","二方向に帰納法を使う",
        [h("o",relation(zero,zero)),h("v",every("i",Nat,i=>arr(relation(i,zero),relation(succ(i),zero)))),h("h",every("i",Nat,i=>every("j",Nat,j=>arr(relation(i,j),relation(i,succ(j))))))],
        every("i",Nat,i=>every("j",Nat,j=>relation(i,j))),["induction","apply","zero","lambda","succ"],
        "格子の原点から、どの行のどの列についても R が成り立つことを示しましょう。v で次の行の先頭に進み、h で右に進めます。",
        "外側の帰納法では一行まるごとの証明を引き継ぎます。前の行を列 0 で使えば、次の行の先頭が作れます。一行を埋めるには、列についての帰納法が使えます。")
    ]}
  ]}];
  const chapters=parts.flatMap(part=>part.chapters);
  const lessonOrder=chapters.flatMap(ch=>ch.lessons);
  // Historical lesson numbers include retired slots. Use this map for ID lookups.
  const puzzlesById=new Map(lessonOrder.map(index=>[puzzles[index].id,puzzles[index]]));
  function sequent(p,logical=false){
    const left=p.assumptions.map(h=>logical&&h.type!==D&&h.type!==Nat?show(h.type,0,true):h.label+" : "+show(h.type,0,logical)).join(", ");
    return (left?left+" ":"")+"⊢ "+show(p.type,0,logical);
  }
  const ops = {
    witness:{name:"依存対を作る",glyph:"×I",ins:["個体","その個体の証拠"]},
    openWitness:{name:"依存対を開く",glyph:"×E",ins:["依存対","個体と証拠を受け取る関数"]},
    rewrite:{name:"等号で書き換え",glyph:"=E",ins:["等号","元の証拠"]},
    add:{name:"足し算",glyph:"+",ins:["左の数","右の数"]},
    refl:{name:"等号の反射性",glyph:"=I",ins:["等号の両辺に置く値"]},
    zero:{name:"自然数の零",glyph:"0",ins:[]},
    succ:{name:"後者",glyph:"S",ins:["自然数"]},
    induction:{name:"帰納法",glyph:"ind",ins:["基底","帰納段階"]},
    pack:{name:"カプセルを作る",glyph:"∃I",ins:["カプセルに入れる値"]},
    inst:{name:"型を具体化",glyph:"∀E",ins:["多相の値"]},
    poly:{name:"型を抽象化",glyph:"∀I",ins:["任意の型での式"]},
    unpack:{name:"カプセルを開く",glyph:"∃E",ins:["カプセル","中身を使う関数"]},
    inl:{name:"左タグ",glyph:"ι₁",ins:["左の値"]},
    inr:{name:"右タグ",glyph:"ι₂",ins:["右の値"]},
    cases:{name:"場合分け",glyph:"⊕E",ins:["調べる値","左なら","右なら"]},
    unit:{name:"単位値",glyph:"⋆",ins:[]},
    absurd:{name:"空型の除去",glyph:"∅E",ins:["型 Empty の式"]},
    given:{name:"変数",glyph:"◇",ins:[],tone:"mint",desc:"この課題で使える変数です。"},
    variable:{name:"引数",glyph:"x",ins:[],tone:"mint",desc:"関数の引数を参照します。"},
    lambda:{name:"関数モジュール",glyph:"λ",ins:["本体"],tone:"lilac",desc:"引数を取る関数をつくります。"},
    apply:{name:"関数適用",glyph:"ƒ",ins:["関数","引数"],tone:"peach",desc:"関数に引数を渡します。"},
    pair:{name:"対の構成",glyph:"⟨,⟩",ins:["1つ目","2つ目"],tone:"pink",desc:"二つの値を対にします。"},
    fst:{name:"1つ目",glyph:"π₁",ins:["対"],tone:"blue",desc:"対の1つ目の値を取り出します。"},
    snd:{name:"2つ目",glyph:"π₂",ins:["対"],tone:"blue",desc:"対の2つ目の値を取り出します。"}
  };
  const indexedBinder=t=>t?.tag==="pi"||t?.tag==="sigma";
  const quantified=t=>t?.tag==="exists"||t?.tag==="forall";
  // Collect names that must keep their meaning when a surrounding binder is printed.
  function collectFreeNames(t,names,used){
    if(typeof t==="string"){used.add(t);return;}
    if(indexedBinder(t)||quantified(t)){
      if(t.domain)collectFreeNames(t.domain,names,used);
      collectFreeNames(t.body,new Map(names).set(t.param.id,null),used);
    }else if(t.tag==="bound"){
      const name=names.has(t.id)?names.get(t.id):t.name;
      if(name!==null)used.add(name);
    }else if(t.tag==="object"||t.tag==="hidden")used.add(t.name);
    else if(t.tag==="indexed")t.args.forEach(arg=>collectFreeNames(arg,names,used));
    else if(t.tag==="var"){
      if(t.link)collectFreeNames(t.link,names,used);
    }else{
      collectFreeNames(t.a,names,used);collectFreeNames(t.b,names,used);
    }
  }
  function show(t,ctx=0,logical=false,names=new Map()){
    const render=(part,precedence=0,scope=names)=>show(part,precedence,logical,scope);
    // In type notation every compound operand shows its grouping.
    const operand=(part,precedence=0,scope=names)=>render(part,logical?precedence:4,scope);
    if(t===top)return logical?"True":"Unit";
    if(t===bottom)return logical?"False":"Empty";
    if(logical&&t===Nat)return "Nat";
    if(typeof t==="string")return t;
    if(t.tag==="bound")return names.get(t.id)??t.name;
    if(t.tag==="hidden"||t.tag==="object")return t.name;
    if(t.tag==="indexed"){
      if(t.name==="add"){
        const text=t.args.map(arg=>render(arg,1)).join(" + ");
        return ctx>0?"("+text+")":text;
      }
      if(t.name==="="){
        const equation=t.args.map(arg=>render(arg)).join(" = ");
        return ctx>0?"("+equation+")":equation;
      }
      const args=t.args.map((arg,i)=>render(arg,t.name==="apply"&&i===0?5:6));
      if(t.name==="S"&&/^\d+$/.test(args[0]))return String(Number(args[0])+1);
      const head=t.name==="S"&&logical?"Nat.succ":t.name;
      const text=(t.name==="apply"?args:[head,...args]).join(" ");
      return ctx>5?"("+text+")":text;
    }
    if(indexedBinder(t)||quantified(t)){
      const scope=new Map(names).set(t.param.id,null),used=new Set();
      collectFreeNames(t.body,scope,used);
      let name=t.param.name;
      while(used.has(name))name+="′";
      scope.set(t.param.id,name);
      const binder=t.domain?name+" : "+render(t.domain):name;
      if(indexedBinder(t)&&!logical){
        const pair=t.tag==="sigma";
        const text="("+binder+")"+(pair?" × ":" → ")+operand(t.body,0,scope);
        return ctx>(pair?3:1)?"("+text+")":text;
      }
      const symbol=t.tag==="forall"||t.tag==="pi"?"∀":"∃";
      const text=logical?symbol+" "+(t.domain?binder:name+" : Prop")+", "+render(t.body,0,scope):symbol+binder+". "+operand(t.body,0,scope);
      return ctx>0?"("+text+")":text;
    }
    if(t.tag==="var")return t.link?render(t.link,ctx):"?";
    let tail=t.b;while(tail?.tag==="var"&&tail.link)tail=tail.link;
    if(logical&&t.tag==="arr"&&tail===bottom){
      const text="¬ "+render(t.a,4);
      return ctx>4?"("+text+")":text;
    }
    const p=t.tag==="arr"?1:t.tag==="sum"?2:3;
    const symbol=t.tag==="arr"?" → ":t.tag==="sum"?(logical?" ∨ ":" ⊕ "):(logical?" ∧ ":" × ");
    const s=operand(t.a,p+1)+symbol+operand(t.b,p);
    return p<ctx?"("+s+")":s;
  }
  // Keep child terms as separate pieces until the full expression is printed.
  function formatTerm(n,args,nodes,typeArg){
    switch(n.op){
      case "zero":return ["0"];
      case "succ":{
        const child=args[0];
        if(child.length===1&&typeof child[0]==="string"&&/^\d+$/.test(child[0]))return [String(Number(child[0])+1)];
        return ["S(",child,")"];
      }
      case "add":{
        const operands=args.map((arg,i)=>["add","lambda","poly"].includes(nodes.get(n.inputs[i])?.op)?["(",arg,")"]:arg);
        return [operands[0]," + ",operands[1]];
      }
      case "refl":return ["refl(",args[0],")"];
      case "rewrite":return [n.occurrence==null?"subst(":"subst["+n.occurrence+"](",args[0],", ",args[1],")"];
      case "witness":case "openWitness":case "induction":
        return [({witness:"witness",openWitness:"open",induction:"ind"})[n.op]+"(",args[0],", ",args[1],")"];
      case "unit":return ["⋆"];
      case "given":return [n.given];
      case "variable":return [nodes.get(n.bind)?.label||n.label||"?"];
      case "lambda":return ["λ"+n.label+". ",args[0]];
      case "pair":return ["⟨",args[0],", ",args[1],"⟩"];
      case "absurd":case "fst":case "snd":
      case "inl":case "inr":return [n.op+"(",args[0],")"];
      case "cases":return ["case(",args[0],", ",args[1],", ",args[2],")"];
      case "pack":case "inst":return [n.op+"[",{typeArg},"](",args[0],")"];
      case "poly":return ["Λ",{typeArg},". ",args[0]];
      case "unpack":return ["unpack(",args[0],", Λ",{typeArg},". ",args[1],")"];
      case "apply":{
        const fn=nodes.get(n.inputs[0])?.op,arg=nodes.get(n.inputs[1])?.op;
        // Application associates to the left; a lambda body extends to the right.
        const left=fn==="add"||fn==="lambda"||fn==="poly"?["(",args[0],")"]:args[0];
        const right=arg==="add"||arg==="apply"||arg==="lambda"||arg==="poly"?["(",args[1],")"]:args[1];
        return [left," ",right];
      }
    }
  }
  function printTerm(parts,activeBody){
    const chunks=[];
    let offset=0,bodyRange=null;
    function write(piece){
      if(piece.typeArg)piece=show(piece.typeArg);
      if(typeof piece==="string"){chunks.push(piece);offset+=piece.length;return;}
      const start=offset;
      for(const child of piece)write(child);
      if(piece===activeBody)bodyRange={start,end:offset};
    }
    write(parts);
    return {term:chunks.join(""),bodyRange};
  }
  function inspect(graph,goal,previewScope=undefined,assumptions=[],{reduceAddition=true}={}){
    const context=new Map(assumptions.map(h=>[h.label,h.type]));
    const nodes=new Map(graph.nodes.map(n=>[n.id,n]));
    const labels=new Map(),ports=new Map(),params=new Map(),returns=new Map();
    const binderNames=new Map();
    const fresh=()=>({tag:"var",link:null});
    const assigned=[];
    function prune(t){
      if(t?.tag!=="var"||!t.link)return t;
      const root=prune(t.link);
      // A compressed path must never retain a tentative binding after rollback.
      if(!assigned.length)t.link=root;
      return root;
    }
    // Open a type binder with a rigid type, distinct at each opening.
    let nextHidden=0;
    const rigid=name=>({tag:"hidden",id:++nextHidden,name});
    const typeArguments=new Map();
    const rewriteCounts=new Map();
    function instantiate(t,param,value,select){
      const replace=child=>instantiate(child,param,value,select);
      t=prune(t);
      if(sameIndex(t,param))return !select||select()?value:t;
      if(typeof t==="string")return t;
      if(t.tag==="bound"||t.tag==="object")return t;
      if(t.tag==="indexed")return {...t,args:t.args.map(replace)};
      if(indexedBinder(t))return t.param.id===param.id?t:{...t,domain:replace(t.domain),body:replace(t.body)};
      if(quantified(t))return t.param.id===param.id?t:{...t,body:replace(t.body)};
      if(t.tag==="var"||t.tag==="hidden")return t;
      return {...t,a:replace(t.a),b:replace(t.b)};
    }
    function occurs(v,t){
      t=prune(t);
      if(t?.tag==="indexed")return (t.domain&&occurs(v,t.domain))||t.args.some(i=>occurs(v,i));
      if(indexedBinder(t))return occurs(v,t.domain)||occurs(v,t.body);
      if(quantified(t))return occurs(v,t.body);
      if(t?.tag==="object"||t?.tag==="bound")return v.tag===t.tag&&v.id===t.id;
      if(t?.tag==="hidden")return v.tag==="hidden"&&v.id===t.id;
      return v===t||((t?.tag==="arr"||t?.tag==="prod"||t?.tag==="sum")&&(occurs(v,t.a)||occurs(v,t.b)));
    }
    // Reduce just the outer constructor. Unification compares the children
    // recursively, while the goal and the rendered proof keep their spelling.
    function head(t){
      t=prune(t);
      if(!reduceAddition||t?.tag!=="indexed"||t.name!=="add")return t;
      const [left,right]=t.args,n=head(right);
      if(n?.tag==="object"&&n.id===zero.id)return head(left);
      if(n?.tag==="indexed"&&n.name==="S")return succ(add(left,n.args[0]));
      return t;
    }
    function sameIndex(a,b){
      a=head(a);b=head(b);
      if(a===b)return true;
      if(!a||!b||a.tag!==b.tag)return false;
      if(a.tag==="indexed")return a.name===b.name&&a.args.length===b.args.length&&a.args.every((x,i)=>sameIndex(x,b.args[i]));
      return a.id!==undefined&&a.id===b.id;
    }
    function unify(a,b){
      try{matchTypes(a,b);}
      catch(error){
        for(const variable of assigned)variable.link=null;
        throw error;
      }finally{assigned.length=0;}
    }
    function matchTypes(a,b){
      a=head(a);b=head(b);
      if(a===b)return;
      if(a?.tag==="var"){
        if(occurs(a,b))throw Error("同じ型が自分自身を含んでいます。");
        assigned.push(a);a.link=b;return;
      }
      if(b?.tag==="var")return matchTypes(b,a);
      if(a?.tag==="arr"&&b?.tag==="pi")return matchTypes(b,a);
      if(a?.tag==="pi"&&b?.tag==="arr"&&!occurs(a.param,a.body)){
        matchTypes(a.domain,b.a);matchTypes(a.body,b.b);return;
      }
      if(typeof a==="object"&&typeof b==="object"&&a.tag===b.tag){
        if(a.tag==="indexed"){
          if(a.name===b.name&&a.args.length===b.args.length){
            if(a.domain&&b.domain)matchTypes(a.domain,b.domain);
            try{a.args.forEach((arg,i)=>matchTypes(arg,b.args[i]));return;}
            catch{throw Error("型 "+show(a)+" と "+show(b)+" が一致しません。");}
          }
        }else if(indexedBinder(a)||quantified(a)){
          if(indexedBinder(a))matchTypes(a.domain,b.domain);
          const witness=rigid(a.param.name);
          matchTypes(instantiate(a.body,a.param,witness),instantiate(b.body,b.param,witness));
          if(occurs(witness,a)||occurs(witness,b))throw Error("束縛された型を外で使うことはできません。");
          return;
        }
        else if(a.tag==="object"||a.tag==="hidden"||a.tag==="bound"){if(a.id===b.id)return;}
        else{matchTypes(a.a,b.a);matchTypes(a.b,b.b);return;}
      }
      throw Error("型 "+show(a)+" と "+show(b)+" が一致しません。");
    }
    // A socket receives the expected type before its source is visited. Unfinished
    // terms can therefore show both the available value and the remaining goal.
    const holes=new Set(),problems=[],path=new Set();
    let activeBody=null;
    let count=0;
    const typeScopes=new Map(),typeScopeChecks=[];
    const delayed=[],functionConstraints=[],scopeChecks=[];
    function finishInference({reportUnresolved}){
      let rules=delayed.splice(0),calls=functionConstraints.splice(0);
      while(rules.length||calls.length){
        const before=rules.length+calls.length;
        rules=rules.filter(rule=>!rule());
        calls=calls.filter(call=>!call(false));
        if(rules.length+calls.length<before)continue;
        // Without a known dependent signature, infer an ordinary arrow.
        if(calls.length){calls.shift()(true);continue;}
        if(reportUnresolved&&!holes.size){
          for(const rule of rules)problems.push({node:rule.node,message:rule.unresolvedMessage??"枠の型を決めるための情報が足りません。"});
        }
        break;
      }
      for(const {id,op,witness,outside} of typeScopeChecks.splice(0)){
        if(outside.some(t=>occurs(witness,t)))problems.push({node:id,message:(op==="unpack"?"カプセルの中":"抽象化の中")+"だけで使える型 "+witness.name+" が外に出ています。"});
      }
      for(const {id,local,outside} of scopeChecks.splice(0)){
        if(outside.some(t=>t&&occurs(local,t)))problems.push({node:id,message:"関数の中で受け取った個体が外に出ています。"});
      }
    }
    // A fully checked term may leave a witness unconstrained (e.g. the input
    // of a packaged identity). Choose unit for those remaining type variables.
    function completeWitness(t){
      t=prune(t);
      if(t?.tag==="var")t.link=top;
      else if(quantified(t)||indexedBinder(t))completeWitness(t.body);
      else if(t?.tag==="indexed")t.args.forEach(completeWitness);
      else if(t?.a){completeWitness(t.a);completeWitness(t.b);}
    }
    const localIndex=n=>individual("lambda/"+n.id,n.label);
    // An index is determined by the value, regardless of which occurrence was copied.
    // Reduce ordinary application and projections before comparing index expressions.
    function indexOf(id){
      let budget=16000;
      function quote(v,depth=0){
        if(v.call){
          const x=individual("index/"+depth,"x"+depth);
          return indexed("λ",quote(v.call(x),depth+1));
        }
        return v.tag==="indexed"?indexed(v.name,...v.args.map(child=>quote(child,depth))):v;
      }
      function evaluate(id,env){
        if(--budget<0)throw Error("個体の式が大きすぎます。");
        if(!id)return fresh();
        const n=nodes.get(id);
        if(n.op==="variable")return env.get(n.bind)||individual("lambda/"+n.bind,nodes.get(n.bind)?.label||"?");
        if(n.op==="given")return constant(n.given);
        if(n.op==="zero")return zero;
        if(n.op==="lambda")return {call:x=>evaluate(n.inputs[0],new Map(env).set(id,x))};
        const args=n.inputs.map(i=>evaluate(i,env));
        if(n.op==="apply"&&args[0].call)return args[0].call(args[1]);
        if(args[0]?.tag==="indexed"){
          const value=args[0];
          if(n.op==="rewrite"&&value.name==="refl")return args[1];
          if((n.op==="fst"||n.op==="snd")&&value.name==="pair")return value.args[n.op==="fst"?0:1];
          if(n.op==="cases"&&(value.name==="inl"||value.name==="inr")){
            const branch=args[value.name==="inl"?1:2];
            return branch.call?branch.call(value.args[0]):indexed("apply",branch,value.args[0]);
          }
        }
        if(reduceAddition&&n.op==="add"&&args[1].tag==="var")return fresh();
        return indexed(n.op==="succ"?"S":n.op,...args);
      }
      return quote(evaluate(id,new Map()));
    }
    function visit(id,env,expected,edge,scope=[]){
      if(++count>16000)throw Error("式が大きすぎます。図形の構成を見直してください。");
      if(path.has(id))throw Error("循環する接続があります。");
      const n=nodes.get(id);
      if(!n)throw Error("編集領域に図形を置いてください。");
      path.add(id);
      let a=fresh(),b=fresh(),result=fresh(),wants=[],rule=null,local=null;
      const expectedType=prune(expected);
      function requireShape(t,tag,message){
        const type=prune(t);
        if(type.tag==="var")return null;
        if(type.tag!==tag)throw Error(message);
        return type;
      }
      function refine(){
        if(!rule)return true;
        try{if(!rule())return false;}
        catch(e){problems.push({node:id,message:e.message});}
        rule=null;return true;
      }
      function checkDependentBody(fn){
        binderNames.set(id,fn.param.name);
        const body=instantiate(fn.body,fn.param,local);
        unify(a,fn.domain);unify(b,body);
        params.set(id,fn.domain);returns.set(id,body);
      }
      switch(n.op){
        case "given":
          if(context.has(n.given))result=context.get(n.given);
          else problems.push({node:id,message:"この変数はこの課題では使えません。"});
          break;
        case "lambda":
          local=localIndex(n);
          // Opening a dependent pair always checks its handler against a Pi.
          // The pair's type may arrive later through an enclosing application.
          if(expectedType?.tag==="pi"||(edge?.i===1&&nodes.get(edge.dest)?.op==="openWitness")){
            result=expected;
            rule=()=>{
              const fn=prune(expected);
              if(fn.tag==="var")return false;
              checkDependentBody(fn);return true;
            };
          }else result=arr(a,b);
          wants=[b];params.set(id,a);returns.set(id,b);
          scopeChecks.push({id,local,outside:[expected,...env.values()]});break;
        case "zero":result=Nat;break;
        case "succ":result=Nat;wants=[Nat];break;
        case "add":result=Nat;wants=[Nat,Nat];break;
        case "refl":{
          const value=indexOf(n.inputs[0]);
          result=eq(value,value,a);wants=[a];
          rule=()=>{
            const domain=prune(a);
            if(domain.tag==="var")return false;
            if(domain!==D&&domain!==Nat)throw Error("等号の反射性には、個体 D または自然数 ℕ を置いてください。");
            return true;
          };break;
        }
        case "witness":
          wants=[a,b];
          rule=()=>{
            const type=requireShape(result,"sigma","「依存対を作る」は、個体とその証拠の組が必要な場所に置いてください。");if(!type)return false;
            unify(a,type.domain);unify(b,instantiate(type.body,type.param,indexOf(n.inputs[0])));return true;
          };break;
        case "openWitness":
          wants=[a,b];
          rule=()=>{
            const type=requireShape(a,"sigma","「依存対を開く」には、個体とその証拠の依存対を入れてください。");if(!type)return false;
            unify(b,{...type,tag:"pi",body:arr(type.body,result)});return true;
          };break;
        case "rewrite":
          wants=[a,b];
          rule=()=>{
            const e=requireShape(a,"indexed","書き換えには等号の証拠が必要です。");if(!e)return false;
            if(e.name!=="=")throw Error("書き換えには等号の証拠が必要です。");
            if(prune(b).tag==="var")return false;
            let count=0;
            const rewritten=instantiate(b,e.args[0],e.args[1],()=>{
              count++;
              return n.occurrence==null||n.occurrence===count;
            });
            rewriteCounts.set(id,count);
            if(n.occurrence!=null&&(!Number.isSafeInteger(n.occurrence)||n.occurrence<1||n.occurrence>count)){
              throw Error("書き換える箇所を選び直してください。");
            }
            unify(result,rewritten);
            return true;
          };break;
        case "induction":
          wants=[a,b];
          rule=()=>{
            let goal=prune(result);
            if(goal.tag==="var"){
              const step=prune(b);
              if(step.tag!=="pi"||prune(step.body).tag!=="arr")return false;
              goal={...step,body:prune(step.body).a};unify(result,goal);
            }
            if(goal.tag!=="pi"||goal.domain!==Nat)throw Error("帰納法の目標には、自然数を受け取る依存関数の型 (n : ℕ) → P(n) が必要です。");
            unify(a,instantiate(goal.body,goal.param,zero));
            unify(b,{...goal,body:arr(goal.body,instantiate(goal.body,goal.param,succ(goal.param)))});
            return true;
          };break;
        case "unit":result=top;break;
        case "absurd":wants=[bottom];break;
        case "inl":case "inr":result=sum(a,b);wants=[n.op==="inl"?a:b];break;
        case "unpack":case "pack":case "inst":case "poly":{
          const op=n.op,eliminate=op==="unpack"||op==="inst";
          const local=op==="unpack"||op==="poly";
          const witness=local?rigid("X"):fresh();
          const input=eliminate?a:result,body=op==="inst"?result:b;
          const kind=op==="unpack"||op==="pack"?"exists":"forall";
          // Refine as soon as the package or goal is known, before uses in the body
          // can constrain its binder. Retry later when that type is still unknown.
          rule=()=>{
            const type=requireShape(input,kind,"「"+ops[op].name+"」には"+(kind==="exists"?"存在型":"全称型")+"が必要です。");
            if(!type)return false;
            if(local){
              let name=type.param.name;
              while(scope.some(t=>t.name===name))name+="′";
              witness.name=name;
            }
            unify(body,instantiate(type.body,type.param,witness));
            return true;
          };
          refine.unresolvedMessage="「"+ops[op].name+"」の"+(kind==="exists"?"存在型":"全称型")+"がまだ決まっていません。";
          if(local)typeScopeChecks.push({id,op,witness,outside:[result,...env.values()]});
          typeArguments.set(id,witness);
          wants=op==="unpack"?[a,arr(b,result)]:[op==="inst"?a:b];
          break;
        }
        case "cases":wants=[sum(a,b),arr(a,result),arr(b,result)];break;
        case "pair":result=prod(a,b);wants=[a,b];break;
        case "apply":wants=[a,b];break;
        case "fst":case "snd":result=n.op==="fst"?a:b;wants=[prod(a,b)];break;
        case "variable":
          if(env.has(n.bind))result=env.get(n.bind);
          else problems.push({node:id,message:"引数が λ のスコープの外にあります。"});
          break;
        default:throw Error("未知のブロックです。");
      }
      function checkExpected(){
        if(!expected)return;
        try{unify(result,expected);}
        catch(e){problems.push({node:id,edge,message:e.message});}
      }
      const inferFirst=["fst","snd","apply"].includes(n.op)||(n.op==="lambda"&&(!expectedType||expectedType.tag==="var"));
      if(!inferFirst)checkExpected();
      labels.set(id,result);ports.set(id,wants);refine();
      if(n.op==="lambda"){env=new Map(env);env.set(id,a);typeScopes.set(id,scope);}
      const args=wants.map((type,i)=>{
        const source=n.inputs[i];
        if(!source){
          holes.add(id+":"+i);
          if(n.op==="apply"&&i===0)unify(a,arr(b,result));
          return ["□"];
        }
        const bindsType=n.op==="poly"||(n.op==="unpack"&&i===1);
        const term=visit(source,env,type,{dest:id,i},bindsType?[...scope,typeArguments.get(id)]:scope);
        if(n.op==="apply"&&i===0){
          const applyType=useArrow=>{
            const fn=prune(a);
            if(fn.tag==="var"&&!useArrow)return false;
            try{
              if(fn.tag==="pi"){
                unify(b,fn.domain);unify(result,instantiate(fn.body,fn.param,indexOf(n.inputs[1])));
              }else unify(a,arr(b,result));
            }catch(e){problems.push({node:source,edge:{dest:id,i},message:e.message});}
            return true;
          };
          if(!applyType(false))functionConstraints.push(applyType);
        }
        refine();
        return term;
      });
      if(rule){refine.node=id;delayed.push(refine);}
      if(local&&result.tag==="arr"){
        if(inferFirst&&occurs(local,b)){
          result=dependent("pi",n.label,a,param=>instantiate(b,local,param));labels.set(id,result);
        }else if(expectedType?.tag==="var"){
          // The enclosing expression may supply a dependent signature after this body.
          const arrow=result;
          result=expected;labels.set(id,result);
          functionConstraints.push(useArrow=>{
            const fn=prune(expected);
            if(fn.tag==="var"&&!useArrow&&!occurs(local,b))return false;
            try{
              if(fn.tag==="pi"){
                checkDependentBody(fn);
              }else if(occurs(local,b)){
                unify(expected,dependent("pi",n.label,a,param=>instantiate(b,local,param)));
              }else{
                unify(expected,arrow);scopeChecks.push({id,local,outside:[b]});
              }
            }catch(e){problems.push({node:id,edge,message:e.message});}
            return true;
          });
        }else scopeChecks.push({id,local,outside:[b]});
      }
      if(inferFirst)checkExpected();
      const term=formatTerm(n,args,nodes,typeArguments.get(id));
      if(id===previewScope&&n.op==="lambda")activeBody=args[0];
      path.delete(id);return term;
    }
    let proof=["□"];
    try{proof=visit(graph.root,new Map(),goal,null);}
    catch(e){problems.push({message:e.message});}
    finishInference({reportUnresolved:true});
    if(!holes.size&&!problems.length)typeArguments.forEach(completeWitness);
    const {term,bodyRange}=printTerm(proof,activeBody);
    const proofErrors=problems.slice(),proofHoles=new Set(holes);
    const proofType=labels.get(graph.root);
    const result={ok:!proofHoles.size&&!proofErrors.length,holes:proofHoles.size,missing:proofHoles,
      problems:proofErrors,error:proofErrors[0]?.message,term,bodyRange,type:proofType?show(proofType):null,
      labels,ports,params,returns,binderNames,typeArguments,rewriteCounts};
    result.verification=host.KataVerify(nodes,graph.root,goal,assumptions,result,reduceAddition);
    const verified=result.verification;
    if(verified.status==="rejected"||verified.status==="limit"||(goal&&result.ok&&verified.status!=="accepted")){
      result.ok=false;
      if(!proofErrors.length){
        const message=verified.status==="limit"?"式が大きすぎて型を確認できません。":
          verified.reason==="expectedPair"?"ここには対の型が必要です。":"この項は目標の型を持ちません。";
        result.problems=[{node:verified.node??graph.root,edge:verified.edge,message}];
        result.error=message;
      }
    }
    const scratchTrees=[];
    let proofNodes;
    if(previewScope!==undefined){
      // Disconnected experiments may use the visible arguments. Give each
      // experiment its own inference context and keep the proof verdict intact.
      const proofMaps=[labels,ports,params,returns,binderNames];
      const proved=proofMaps.map(map=>new Map(map));
      proofNodes=proved[0];
      // Inspect each detached tree from its root. Visiting a body on its own
      // loses constraints between the binder and occurrences of its argument.
      const attached=new Set(graph.nodes.flatMap(n=>n.inputs));
      const scopes=[previewScope];
      for(let scope=previewScope;scope;){
        scope=nodes.get(scope)?.scope??null;
        if(scopes.includes(scope))break;
        scopes.push(scope);
      }
      const experiments=scopes.reverse().flatMap(scope=>graph.nodes.filter(n=>
        n.scope===scope&&!attached.has(n.id)&&!labels.has(n.id)));
      for(const n of experiments){
        const env=new Map();
        for(let owner=n.scope;owner;owner=nodes.get(owner)?.scope){
          env.set(owner,structuredClone(params.get(owner)||fresh()));
        }
        scratchTrees.push({id:n.id,locals:[...env.keys()],scope:[...(typeScopes.get(n.scope)??[])].reverse()});
        path.clear();holes.clear();
        try{visit(n.id,env,null,null,typeScopes.get(n.scope));finishInference({reportUnresolved:false});}catch{break;}
      }
      result.scratchProblems=problems.slice(proofErrors.length);
      proofMaps.forEach((map,i)=>proved[i].forEach((v,k)=>map.set(k,v)));
    }
    // Resolve editing observations after the verdict and detached inference are final.
    const editingProblems=host.KataPreview(nodes,graph.root,goal,assumptions,result);
    function mergeProblems(existing, observations){
      const key=p=>JSON.stringify([p.node,p.edge?.dest,p.edge?.i]);
      const byInput=new Map(observations.map(p=>[key(p),p]));
      const merged=existing.map(p=>{
        const location=key(p), observation=byInput.get(location);
        byInput.delete(location);
        return ["expectedPair","expectedSum","branchResults","expectedForall","noInstance","noFunctionInstance"].includes(observation?.reason)?observation:p;
      });
      return merged.concat([...byInput.values()]);
    }
    if(!result.ok&&editingProblems.length){
      result.problems=mergeProblems(result.problems,editingProblems);
      result.error=result.problems[0]?.message;
    }
    if(scratchTrees.length){
      const observations=scratchTrees.flatMap(t=>host.KataPreview(nodes,t.id,null,assumptions,result,t.locals,t.scope,proofNodes));
      result.scratchProblems=mergeProblems(result.scratchProblems,observations);
    }
    result.viewTerm=previewScope?(bodyRange?term.slice(bodyRange.start,bodyRange.end):printTerm(activeBody||["□"]).term):term;
    return result;
  }
  host.Kata={puzzles,puzzlesById,parts,chapters,lessonOrder,sequent,ops,show,inspect};
})(typeof globalThis==="object"?globalThis:window);


