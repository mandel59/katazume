// Illustrated examples live inside the help dialog, independently of the current board.
(() => {
  function reference(name, type, origin = "given") {
    const op = origin === "given" ? "given" : "variable";
    return shapeShell({op}, type, make("span", "grip"), referenceDetails(name, type, origin)).box;
  }

  function sourceView(el, name, type, origin) {
    el.classList.add("value-source");
    if (origin === "given") el.classList.add("given");
    drawReference(el, referenceDetails(name, type, origin));
    return el;
  }

  function labeled(label, content) {
    const group = make("div", "guide-group");
    group.append(make("span", "guide-label", label), content);
    return group;
  }

  function diagram(...items) {
    const box = make("div", "guide-diagram");
    box.append(...items);
    return box;
  }

  function across(...items) {
    const line = make("div", "guide-across");
    line.append(...items);
    return line;
  }

  function frame(op, type, ...contents) {
    const {box} = shapeShell({op}, type, make("span", "grip"));
    const slots = make("div", "cells");
    contents.forEach((item, i) => slots.append(shapeCell(slotName({op}, i), item)));
    box.append(slots);
    return box;
  }

  function benchExample() {
    const bench = make("div", "bench");
    const parts = make("div", "bench-parts");
    const pair = frame("pair", "A × B", reference("a", "A"), reference("b", "B"));
    pair.querySelector(".grip").classList.add("picked");
    const add = make("span", "hole", "＋");
    const copy = make("span", copyHole.className, copyHole.textContent);
    const trash = make("span", trashHole.className);
    trash.append(...Array.from(trashHole.childNodes, node => node.cloneNode(true)));
    parts.append(pair, add, copy, trash);
    bench.append(make("h2", "", "作業台"), parts);
    return diagram(bench);
  }

  function boardExample(sourceLabel, source, content, crumbs) {
    const library = make("div", "library");
    library.append(make("h2", "", sourceLabel), source);
    const work = make("div", "work");
    if (crumbs) {
      const bar = make("div", "workbar");
      bar.append(crumbs);
      work.append(bar);
    }
    const surface = make("div", "surface");
    const head = make("div", "surface-head");
    const goal = make("span", "", "作る型　");
    goal.append(typeFormula("A"));
    head.append(make("h2", "", "編集領域"), goal);
    const field = make("div", crumbs ? "guide-field function-body" : "guide-field");
    field.append(content);
    surface.append(head, field);
    work.append(surface);
    const example = make("div", "guide-board");
    example.append(library, work);
    return example;
  }

  function functionCardExample() {
    const {box} = shapeShell({op:"lambda", label:"a"}, {tag:"arr", a:"A", b:"A"}, make("span", "grip"));
    addFunctionBody(box, outline(null), make("span", "open-room", "本体を編集"));
    return diagram(labeled("編集領域に置いた関数", box));
  }

  function functionBodyExample() {
    const crumbs = make("div", "crumbs");
    const active = make("span", "crumb", lambdaIcon({label:"a"}));
    active.setAttribute("aria-current", "location");
    crumbs.append(make("span", "crumb", "証明全体"), make("span", "crumb-sep", "›"), active);
    const source = sourceView(make("span"), "a", "A", "local");
    return diagram(boardExample("引数", source, reference("a", "A", "local"), crumbs));
  }

  function practice() {
    const box = diagram();
    const source = button("guide-source", "", () => choose(source));
    sourceView(source, "a", "A", "given");
    source.setAttribute("aria-label", "変数 a、型 A");
    const target = holeButton("編集領域の空欄、型 A", "A");
    target.classList.add("guide-target");
    target.onclick = () => choose(target);
    const result = reference("a", "A");
    const field = make("div");
    field.append(target, result);
    const feedback = make("div", "guide-feedback");
    feedback.setAttribute("role", "status");
    const reset = button("guide-reset", "もう一度試す", () => { start(); source.focus(); });
    let selected, complete, dragging = false;

    function start() {
      selected = null;
      complete = false;
      source.disabled = target.disabled = false;
      source.setAttribute("aria-pressed", "false");
      target.setAttribute("aria-pressed", "false");
      result.hidden = true;
      target.hidden = false;
      box.classList.remove("guide-complete");
      reset.hidden = true;
      feedback.textContent = "図形と空欄を一つずつ選びます。";
    }

    function finish() {
      if (complete) return;
      complete = true;
      const moveFocus = box.contains(document.activeElement);
      source.disabled = target.disabled = true;
      source.removeAttribute("aria-pressed");
      target.removeAttribute("aria-pressed");
      target.hidden = true;
      result.hidden = false;
      box.classList.add("guide-complete");
      feedback.textContent = "証明が完成しました。a の型は目標と同じ A です。";
      reset.hidden = false;
      if (moveFocus) reset.focus({preventScroll:true});
    }

    function choose(item) {
      if (complete) return;
      if (selected && selected !== item) return finish();
      selected = selected === item ? null : item;
      source.setAttribute("aria-pressed", String(selected === source));
      target.setAttribute("aria-pressed", String(selected === target));
      feedback.textContent = selected === source ? "編集領域の空欄を選びます。"
        : selected === target ? "ここに置く図形を選びます。" : "図形と空欄を一つずつ選びます。";
    }

    // Capture only the practice token so the page itself remains scrollable.
    const overTarget = e => target.contains(document.elementFromPoint(e.clientX, e.clientY));
    source.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      dragging = true;
      source.setPointerCapture(e.pointerId);
    };
    source.onpointermove = e => {
      if (dragging && e.isPrimary) target.classList.toggle("guide-over", overTarget(e));
    };
    source.onpointerup = e => {
      if (dragging && e.isPrimary && overTarget(e)) finish();
    };
    source.onlostpointercapture = () => { dragging = false; target.classList.remove("guide-over"); };
    box.append(boardExample("変数", source, field), feedback, reset);
    start();
    return box;
  }

  const pages = [
    {
      title: "目標の型に合わせて式を作る",
      text: "使える変数とツールを組み合わせ、編集領域に式を一つ作ります。空欄がすべて埋まり、式全体が目標の型になればクリアです。",
      draw: () => {
        const task = make("div", "mission guide-task");
        task.append(labeled("使える変数", formula("a : A, b : B")), formula("⊢"), labeled("目標の型", formula("B × A")));
        return diagram(task);
      },
      note: "⊢ の左には使える変数が並びます。a : A は「a の型は A」と読みます。右の B × A は目標の型で、「1つ目が B 型、2つ目が A 型の対」を作る課題です。"
    }, {
      title: "完成した式を読む",
      text: "目標は B × A です。「対」の1つ目の枠に B 型の b を、2つ目の枠に A 型の a を置くと、次の式ができます。",
      draw: () => diagram(labeled("編集領域の完成例", frame("pair", "B × A", reference("b", "B"), reference("a", "A")))),
      note: "この対を式で書くと ⟨b, a⟩ です。枠全体の型が目標の B × A に合うので、これでクリアです。a と b は、どちらを先に置いてもかまいません。"
    }, {
      title: "図形を置いてみる",
      text: "この練習盤で、変数 a を編集領域の空欄に置いてみましょう。図形と空欄はどちらから選んでも、図形を空欄までドラッグしても配置できます。スマートフォンでは指で滑らせます。",
      draw: practice,
      note: "編集領域に置いた式が答えです。実際の課題では、証明が完成すると「次の課題へ」が現れます。"
    }, {
      title: "二つの図形で対を作る",
      text: "次の課題の目標は A × B です。「対」の枠を編集領域に置くと、二つの空欄ができます。",
      draw: () => diagram(frame("pair", "A × B", reference("a", "A"), reference("b", "B"))),
      note: "1つ目には A の値、2つ目には B の値を置きます。先にどちらを埋めても、完成する対は ⟨a, b⟩ です。"
    }, {
      title: "作業台で部品を組む",
      text: "式の一部から作りたいときは、作業台に置いて組み立てます。できた部品は図形ごと選んで、編集領域の空欄に移せます。",
      draw: benchExample,
      note: "「ここにコピー」と「削除」は、置いた図形を選ぶと現れます。間違えて動かしたり消したりしたら「元に戻す」で一手戻せます。"
    }, {
      title: "関数を置く",
      text: "A → A は、A 型の値を受け取って A 型の値を返す関数の型です。まず、編集領域に「関数」を置きます。",
      draw: functionCardExample,
      note: "λa の a は、受け取る値につく名前です。「本体」の空欄には、何を返すかを表す式が入ります。「本体を編集」を選ぶと、関数の中に入れます。"
    }, {
      title: "関数の本体を作る",
      text: "関数の中では、引数 a が使えます。ここで作るのは返り値の型 A をもつ式です。",
      draw: functionBodyExample,
      note: "本体に a を置くと、受け取った値をそのまま返す関数 λa. a ができます。上の「証明全体」から外に戻れます。外の作業台に部品があれば「外の作業台からコピー」で持ち込めます。"
    }, {
      title: "関数に引数を渡す",
      text: "f の型が A → B なら、A の値を渡すと B の値が返ります。この呼び出しには「適用」の枠を使います。",
      draw: () => diagram(frame("apply", "B", reference("f", {tag:"arr", a:"A", b:"B"}), reference("a", "A"))),
      note: "上に関数 f、下に引数 a を置きます。枠全体が B の値になり、証明項には f a と表示されます。"
    }, {
      title: "タグで二つの行き先を分ける",
      text: "A ⊕ B は、左タグの付いた A の値か、右タグの付いた B の値です。どちらか一方を作れば、この型の値になります。",
      draw: () => diagram(across(frame("inl", "A ⊕ B", reference("a", "A")), frame("inr", "A ⊕ B", reference("b", "B")))),
      note: "受け取った値を使うときは「場合分け」に置きます。左なら A を受け取る関数、右なら B を受け取る関数が働きます。どちらの関数も同じ型の結果を返します。"
    }, {
      title: "Unit と Empty を読む",
      text: "特別な型が二つあります。目標が Unit なら、ツールから唯一の値 ⋆ を置くと完成します。",
      draw: () => diagram(across(labeled("Unit の値", shapeShell({op:"unit"}, "⊤", make("span", "grip")).box), labeled("Empty の値", make("span", "guide-empty", "値はありません")))),
      note: "Empty は値を持たない型です。課題で e : Empty が与えられたときは、「空型の除去」の枠に e を置くと、目標の型の式が得られます。"
    }
  ];

  $("help").onclick = () => {
    const body = modal("遊び方");
    const guide = make("div", "guide");
    const article = make("section", "guide-page");
    const title = make("h3", "guide-title");
    title.tabIndex = -1;
    const previous = button("guide-prev", "前へ", () => showPage(index - 1, true));
    const next = button("primary", "次へ", () => index === pages.length - 1 ? close() : showPage(index + 1, true));
    const select = make("select", "guide-select");
    select.setAttribute("aria-label", "ページを選ぶ");
    pages.forEach((page, i) => select.add(new Option((i + 1) + "　" + page.title, String(i))));
    select.onchange = () => showPage(Number(select.value), true);
    const counter = make("span");
    counter.setAttribute("aria-hidden", "true");
    const picker = make("label", "guide-picker");
    picker.append(counter, select);
    const nav = make("div", "guide-nav");
    nav.append(previous, picker, next);
    guide.append(article, nav);
    body.append(guide);
    let index = 0;
    const examples = pages.map(page => page.draw());
    function showPage(i, focus) {
      index = i;
      const page = pages[i];
      title.textContent = page.title;
      article.replaceChildren(title, make("p", "", page.text), examples[i], make("p", "guide-note", page.note));
      article.scrollTop = 0;
      previous.disabled = i === 0;
      next.textContent = i === pages.length - 1 ? "盤面へ戻る" : "次へ";
      counter.textContent = (i + 1) + " / " + pages.length + " ▾";
      select.value = String(i);
      if (focus) title.focus({preventScroll:true});
    }
    showPage(0, true);
  };
})();
