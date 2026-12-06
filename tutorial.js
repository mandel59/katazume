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

  function boardExample(sourceLabel, source, content, goalType, crumbs) {
    const library = make("div", "library");
    library.append(make("h2", "", sourceLabel), source);
    const work = make("div", "work");
    if (crumbs) {
      const bar = make("div", "workbar");
      bar.append(crumbs);
      work.append(bar);
    }
    work.append(editingSurface(content, goalType, Boolean(crumbs)));
    const example = make("div", "guide-board");
    example.append(library, work);
    return example;
  }

  function editingSurface(content, goalType, functionBody = false) {
    const surface = make("div", "surface");
    const head = make("div", "surface-head");
    const goal = make("span", "", "作る型　");
    goal.append(typeFormula(goalType));
    head.append(make("h2", "", "編集領域"), goal);
    const field = make("div", functionBody ? "guide-field function-body" : "guide-field");
    field.append(content);
    surface.append(head, field);
    return surface;
  }

  function completedPairExample() {
    const type = {tag:"prod", a:"B", b:"A"};
    const pair = frame("pair", type, reference("b", "B"), reference("a", "A"));
    const term = make("div", "termbar");
    term.append($("termRow").firstElementChild.cloneNode(true), make("code", "", "⟨b, a⟩"));
    const work = make("div", "work");
    work.append(term, editingSurface(pair, type));
    return diagram(work);
  }

  function functionCardExample() {
    const type = {tag:"arr", a:"A", b:"A"};
    const tool = toolButton("lambda");
    tool.inert = true;
    const {box} = shapeShell({op:"lambda", label:"a"}, type, make("span", "grip"));
    addFunctionBody(box, outline(null), make("span", "open-room", "本体を編集"));
    return diagram(boardExample("ツール", tool, box, type));
  }

  function functionBodyExample() {
    const crumbs = make("div", "crumbs");
    const active = make("span", "crumb", lambdaIcon({label:"a"}));
    active.setAttribute("aria-current", "location");
    crumbs.append(make("span", "crumb", "証明全体"), make("span", "crumb-sep", "›"), active);
    const source = sourceView(make("span"), "a", "A", "local");
    return diagram(boardExample("引数", source, reference("a", "A", "local"), "A", crumbs));
  }

  function practice(lesson) {
    const pairLesson = lesson.type.tag === "prod";
    const box = diagram(make("strong", "guide-label", "練習盤"));
    const feedback = make("div", "guide-feedback");
    feedback.setAttribute("role", "status");
    const reset = button("guide-reset", "もう一度試す", () => {
      start();
      board.querySelector(".guide-source:enabled").focus();
    });
    const sources = new Map(), targets = new Map();
    let selected = null;
    const gestures = placementGestures(box, {
      describe: source => sources.get(source).label,
      createPreview(control) {
        if (control === pairTool) return swipePreview({op:"pair"});
        const {label, type} = sources.get(control);
        return swipePreview({op:"given"}, referenceDetails(label, type, "given"));
      },
      place,
      scrollArea: () => box.closest(".guide-page")
    });

    function target(label, type) {
      const hole = holeButton(label + "の空欄、型 " + show(type), type);
      hole.classList.add("guide-target");
      hole.setAttribute("aria-pressed", "false");
      hole.onclick = () => choose(hole);
      targets.set(hole, type);
      gestures.target(hole, () => hole);
      return hole;
    }
    function source(control, piece) {
      control.type = "button";
      control.classList.add("guide-source");
      control.setAttribute("aria-pressed", "false");
      control.onclick = () => choose(control);
      sources.set(control, piece);
      gestures.source(control, control);
      return control;
    }
    function updateSources() {
      const remainingTypes = new Set(targets.values());
      for (const [control, piece] of sources) {
        control.disabled = !remainingTypes.has(piece.type);
        control.draggable = !control.disabled;
        if (control.disabled) control.removeAttribute("aria-pressed");
        else control.setAttribute("aria-pressed", "false");
      }
    }
    function prompt() {
      return pairTool && !pairTool.disabled ? "「対」を編集領域の空欄に置きましょう。" : "変数と空欄を一つずつ選びます。";
    }
    function start() {
      selected = null;
      targets.clear();
      const hole = target("編集領域", lesson.type);
      field.replaceChildren(hole);
      gestures.target(field, () => hole);
      updateSources();
      box.classList.remove("guide-complete");
      reset.hidden = true;
      feedback.textContent = prompt();
    }
    function select(item) {
      selected?.setAttribute("aria-pressed", "false");
      selected = item;
      selected?.setAttribute("aria-pressed", "true");
    }
    function choose(item) {
      const isSource = sources.has(item);
      if (selected && sources.has(selected) !== isSource) {
        if (isSource) place(item, selected);
        else place(selected, item);
        return;
      }
      select(selected === item ? null : item);
      feedback.textContent = !selected ? prompt() : isSource
        ? "置き先の空欄を選びます。" : "ここに置く" + (pairTool && !pairTool.disabled ? "ツール" : "変数") + "を選びます。";
    }
    function place(control, hole) {
      const {label, type} = sources.get(control);
      const expected = targets.get(hole);
      select(null);
      if (type !== expected) {
        feedback.textContent = label + " の型は " + show(type) + " です。この空欄には " + show(expected) + " の値を置きます。";
        return;
      }
      const moveFocus = box.contains(document.activeElement);
      reset.hidden = false;
      gestures.removeTarget(field);
      targets.delete(hole);
      if (control === pairTool) {
        hole.replaceWith(frame("pair", type, target(ops.pair.ins[0], type.a), target(ops.pair.ins[1], type.b)));
        updateSources();
        feedback.textContent = "対の枠を置きました。1つ目に a を、2つ目に b を置きましょう。";
        if (moveFocus) board.querySelector(".guide-source:enabled").focus({preventScroll:true});
        return;
      }
      hole.replaceWith(reference(label, type));
      updateSources();
      if (targets.size) {
        feedback.textContent = label + " を置きました。もう一方の空欄も埋めましょう。";
        if (moveFocus && document.activeElement !== control) targets.keys().next().value.focus({preventScroll:true});
        return;
      }
      box.classList.add("guide-complete");
      feedback.textContent = pairLesson ? "証明が完成しました。対 ⟨a, b⟩ の型は A × B です。"
        : "証明が完成しました。a の型は目標と同じ A です。";
      if (moveFocus) reset.focus({preventScroll:true});
    }

    const library = document.createDocumentFragment();
    const pairTool = pairLesson ? source(toolButton("pair"), {label:labels.pair, type:lesson.type}) : null;
    for (const piece of lesson.assumptions) {
      const control = sourceView(make("button"), piece.label, piece.type, "given");
      control.setAttribute("aria-label", "変数 " + piece.label + "、型 " + show(piece.type));
      library.append(source(control, piece));
    }
    if (pairTool) library.append(make("h2", "", "ツール"), pairTool);
    const board = boardExample("変数", library, document.createDocumentFragment(), lesson.type);
    const field = board.querySelector(".guide-field");
    box.append(board, feedback, reset);
    start();
    return box;
  }

  const pages = [
    {
      title: "ゲームの目的",
      text: "カタヅメは、変数やツールの図形を組み合わせて式を作るパズルです。式の空欄がすべて埋まり、式全体の型が課題の目標と一致するとクリアです。",
      draw: () => {
        const task = make("div", "mission guide-task");
        task.append(labeled("使える変数", formula("a : A, b : B")), formula("⊢"), labeled("目標の型", formula("B × A")));
        return diagram(task);
      },
      note: "⊢ の左には使える変数、右には作る型が書かれています。この例で使えるのは A 型の a と B 型の b です。目標の B × A は「1つ目が B 型、2つ目が A 型の対」を表します。"
    }, {
      title: "編集領域",
      text: "編集領域は、答えを図形で組み立てる場所です。「作る型」が B × A なら、まず「対」の枠を置きます。1つ目の空欄に b、2つ目に a を入れると、下の図のように完成します。",
      draw: completedPairExample,
      note: "編集領域の上にある「証明項」欄には、組み立てた式が文字でも表示されます。⟨b, a⟩ は、図の対に入れた二つの値を同じ順に書いたものです。"
    }, {
      title: "図形を置いてみる",
      text: "この練習盤で、変数 a を編集領域の空欄に置いてみましょう。図形と空欄はどちらから選んでも、図形を空欄までドラッグしても配置できます。スマートフォンでは図形を長押しし、図形名が現れてから空欄まで動かします。すぐに指を滑らせるとページをスクロールできます。",
      draw: () => practice(puzzles[7]),
      note: "編集領域に置いた図形式が答えです。実際の課題では、証明が完成すると「次の課題へ」が現れます。"
    }, {
      title: "対を作る",
      text: "「対」ツールを編集領域の空欄に置いてみましょう。枠が現れたら、1つ目の空欄に a、2つ目に b を入れて、A × B の対を完成させましょう。",
      draw: () => practice(puzzles[9]),
      note: "どちらの空欄から埋めてもかまいません。できあがる式 ⟨a, b⟩ の順番は、枠のどこに値を置いたかで決まります。"
    }, {
      title: "作業台で部品を組む",
      text: "式の一部から作りたいときは、作業台に置いて組み立てます。できた部品は図形ごと選んで、編集領域の空欄に移せます。",
      draw: benchExample,
      note: "「ここにコピー」と「削除」は、置いた図形を選ぶと現れます。間違えて動かしたり消したりしたら「元に戻す」で一手戻せます。"
    }, {
      title: "関数を置く",
      text: "ツール欄の「関数」を編集領域に置くと、引数の名前と、本体を入れる空欄が表示されます。図の A → A は、この関数が A 型の値を受け取って A 型の値を返すことを表します。",
      draw: functionCardExample,
      note: "λa の a は、受け取る値につく名前です。「本体」の空欄には、何を返すかを表す式が入ります。「本体を編集」を選ぶと、関数の中に入れます。"
    }, {
      title: "関数の本体を作る",
      text: "「本体を編集」を選ぶと、その関数の本体の編集に移ります。本体の編集中は、ツールボックスから関数の引数を置くことができます。図では引数 a が編集領域に置かれています。",
      draw: functionBodyExample,
      note: "本体に a を置くと、受け取った値をそのまま返す関数 λa. a ができます。上の「証明全体」から外に戻れます。外の作業台に部品があれば「外の作業台からコピー」で持ち込めます。"
    }, {
      title: "関数に引数を渡す",
      text: "f の型が A → B なら、A の値を渡すと B の値が返ります。この呼び出しには「適用」の枠を使います。",
      draw: () => diagram(frame("apply", "B", reference("f", {tag:"arr", a:"A", b:"B"}), reference("a", "A"))),
      note: "上に関数 f、下に引数 a を置きます。枠全体が B の値になり、証明項には f a と表示されます。"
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
