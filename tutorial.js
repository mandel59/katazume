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

  function emptyPair(type) {
    const holes = [type.a, type.b].map((part, i) => {
      const hole = holeButton(ops.pair.ins[i] + "の空欄、型 " + show(part), part);
      hole.disabled = true;
      return hole;
    });
    return frame("pair", type, ...holes);
  }

  function practice(lesson, {placePair = false} = {}) {
    const box = diagram(make("strong", "guide-label", "練習盤"));
    const feedback = make("div", "guide-feedback");
    feedback.setAttribute("role", "status");
    const sources = new Map();
    const placed = [];
    const pieceName = placePair ? "ツール" : "図形";
    const initialPrompt = pieceName + "と空欄を一つずつ選びます。";
    const library = document.createDocumentFragment();
    const fillPair = !placePair && lesson.type.tag === "prod";
    const types = fillPair ? [lesson.type.a, lesson.type.b] : [lesson.type];
    const targets = types.map((type, i) => {
      const label = fillPair ? ops.pair.ins[i] : "編集領域";
      const hole = holeButton(label + "の空欄、型 " + show(type), type);
      hole.classList.add("guide-target");
      hole.onclick = () => choose(hole);
      return hole;
    });
    let selected = null;
    const pieces = placePair ? [{label:labels.pair, type:lesson.type}] : lesson.assumptions;
    for (const piece of pieces) {
      let dropped = false;
      const source = placePair ? toolButton("pair") : sourceView(make("button"), piece.label, piece.type, "given");
      source.type = "button";
      source.classList.add("guide-source");
      source.onclick = e => {
        if (!e.detail || !dropped) choose(source);
      };
      if (!placePair) source.setAttribute("aria-label", "変数 " + piece.label + "、型 " + show(piece.type));
      sources.set(source, piece);
      library.append(source);

      // Capture the moving token; hit-test the actual hole under the finger.
      const hit = e => targets.find(t => !t.hidden && t.contains(document.elementFromPoint(e.clientX, e.clientY)));
      source.onpointerdown = e => {
        if (!e.isPrimary || e.button !== 0) return;
        dropped = false;
        source.setPointerCapture(e.pointerId);
      };
      source.onpointermove = e => {
        if (!source.hasPointerCapture(e.pointerId)) return;
        const over = hit(e);
        targets.forEach(t => t.classList.toggle("guide-over", t === over));
      };
      source.onpointerup = e => {
        if (!source.hasPointerCapture(e.pointerId)) return;
        const target = hit(e);
        if (target) {
          dropped = true;
          place(source, target);
        }
      };
      source.onlostpointercapture = () => targets.forEach(t => t.classList.remove("guide-over"));
    }

    const field = fillPair ? frame("pair", lesson.type, ...targets) : make("div");
    if (!fillPair) field.append(targets[0]);
    const reset = button("guide-reset", "もう一度試す", () => {
      start();
      sources.keys().next().value.focus();
    });
    function start() {
      selected = null;
      placed.splice(0).forEach(token => token.remove());
      for (const control of [...sources.keys(), ...targets]) {
        control.hidden = control.disabled = false;
        control.setAttribute("aria-pressed", "false");
      }
      box.classList.remove("guide-complete");
      reset.hidden = true;
      feedback.textContent = initialPrompt;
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
      feedback.textContent = !selected ? initialPrompt : isSource
        ? "この" + pieceName + "を置く空欄を選びます。" : "ここに置く" + pieceName + "を選びます。";
    }
    function place(source, target) {
      const {label, type} = sources.get(source);
      const expected = types[targets.indexOf(target)];
      select(null);
      if (type !== expected) {
        feedback.textContent = label + " の型は " + show(type) + " です。この空欄には " + show(expected) + " の値を置きます。";
        return;
      }
      const moveFocus = box.contains(document.activeElement);
      target.hidden = true;
      const token = placePair ? emptyPair(type) : reference(label, type);
      target.after(token);
      placed.push(token);
      reset.hidden = false;
      const remaining = targets.find(t => !t.hidden);
      if (remaining) {
        feedback.textContent = label + " を置きました。空欄は残り1個です。";
        if (moveFocus && document.activeElement !== source) remaining.focus({preventScroll:true});
        return;
      }
      box.classList.add("guide-complete");
      for (const control of [...sources.keys(), ...targets]) {
        control.disabled = true;
        control.removeAttribute("aria-pressed");
      }
      if (placePair) feedback.textContent = "対の枠を置きました。1つ目は A 型、2つ目は B 型の空欄です。";
      else feedback.textContent = fillPair ? "証明が完成しました。対 ⟨a, b⟩ の型は A × B です。"
        : "証明が完成しました。a の型は目標と同じ A です。";
      if (moveFocus) reset.focus({preventScroll:true});
    }

    box.append(boardExample(placePair ? "ツール" : "変数", library, field, lesson.type), feedback, reset);
    start();
    return box;
  }

  const pages = [
    {
      title: "目標の型に合わせて図形式を作る",
      text: "カタヅメの各課題では、ツールボックスにある図形（変数とツール）を組み合わせ、編集領域に型の合う図形式を作ります。空欄がすべて埋まり、図形式の型が目標の型になればクリアです。",
      draw: () => {
        const task = make("div", "mission guide-task");
        task.append(labeled("使える変数", formula("a : A, b : B")), formula("⊢"), labeled("目標の型", formula("B × A")));
        return diagram(task);
      },
      note: "上の図は課題の一例です。⊢ の左には課題で使える変数が並んでいます。a : A は「a の型は A」という意味です。右の B × A は、課題で作る目標の型です。全体として、これは「型Aの変数aと型Bの変数bを使って、B × Aの図形式を作りなさい」という課題を表しています。"
    }, {
      title: "図形式と証明項（式のテキスト表現）を見比べる",
      text: "編集領域で組み立てた図形式は、その上の「証明項」欄に文字で表示されます。",
      draw: completedPairExample,
      note: "編集領域の対は、1つ目が b、2つ目が a なので、証明項は ⟨b, a⟩ です。b の型は B、a の型は A なので、この対は前のページの課題例で求める型 B × A をもちます。"
    }, {
      title: "図形を置いてみる",
      text: "この練習盤で、変数 a を編集領域の空欄に置いてみましょう。図形と空欄はどちらから選んでも、図形を空欄までドラッグしても配置できます。スマートフォンでは指で滑らせます。",
      draw: () => practice(puzzles[7]),
      note: "編集領域に置いた図形式が答えです。実際の課題では、証明が完成すると「次の課題へ」が現れます。"
    }, {
      title: "ツールを置いてみる",
      text: "この練習盤で「対」ツールを編集領域に置いて、どんな枠が現れるか見てみましょう。",
      draw: () => practice(puzzles[9], {placePair:true}),
      note: "対を置くと、枠の中に二つの空欄ができます。次のページで、それぞれに値を入れてみましょう。"
    }, {
      title: "二つの図形で対を作る",
      text: "この練習盤には「対」の枠が置いてあります。二つの空欄に変数を置いて、対を完成させましょう。",
      draw: () => practice(puzzles[9]),
      note: "1つ目には A の値、2つ目には B の値を置きます。先にどちらを埋めても、完成する対は ⟨a, b⟩ です。"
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
    }, {
      title: "タグで二つの行き先を分ける",
      text: "直和型 A ⊕ B は、左タグの付いた A の値か、右タグの付いた B の値です。どちらか一方を作れば、この型の値になります。",
      draw: () => diagram(across(frame("inl", "A ⊕ B", reference("a", "A")), frame("inr", "A ⊕ B", reference("b", "B")))),
      note: "受け取った値を使うときは「場合分け」に置きます。左なら A を受け取る関数、右なら B を受け取る関数が働きます。どちらの関数も同じ型の結果を返します。"
    }, {
      title: "Unit と Empty を読む",
      text: "Unit は、値が ⋆ の一つだけある型です。ツールの「単位値」を置くと、この値が得られます。",
      draw: () => diagram(across(labeled("Unit の値", shapeShell({op:"unit"}, "⊤", make("span", "grip")).box), labeled("Empty の値", make("span", "guide-empty", "値はありません")))),
      note: "Empty は値を持たない型です。課題で z : Empty が与えられたときは、「空型の除去」の枠に z を置くと、目標の型の式が得られます。"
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
