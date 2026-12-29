/* Anax Keyboard – animované ukázky na webu: malá klávesnice jako v aplikaci, prst přehraje gesto,
   v poli nahoře je vidět výsledek (text, označení, kurzor). Okénka: #gdemo (gesta), #cdemo (číselník a kalkulačka). */
(function () {
  var en = (document.documentElement.lang || '').indexOf('cs') !== 0; // ostatní jazyky webu mají ukázky anglicky
  var NS = 'http://www.w3.org/2000/svg';
  // barvy z CSS proměnných (style.css) → ukázky se přepnou se světlým / tmavým režimem webu
  var G = 'var(--dk-g)', KEY = 'var(--dk-key)', SPEC = 'var(--dk-spec)', TX = 'var(--dk-tx)', MUT = 'var(--dk-mut)', OP = 'var(--dk-op)';
  function L(cs, e) { return en ? e : cs; }
  /** Atribut SVG; barvy „var(--…)“ jako styl (atribut fill proměnnou neumí). */
  function setA(e, q, v) {
    if ((q === 'fill' || q === 'stroke') && typeof v === 'string' && v.indexOf('var(') === 0) { e.style[q] = v; e.removeAttribute(q); }
    else { if (q === 'fill' || q === 'stroke') e.style[q] = ''; e.setAttribute(q, v); }
  }

  // ------------------------------------------------------------ rozložení (šířky v klávesách, řada = 10)
  var R0 = en ? 'qwertyuiop' : 'qwertzuiop', R2 = en ? 'zxcvbnm' : 'yxcvbnm';
  // horní řada čísla (web je bez řady čísel), dál znaky z rohů jako v aplikaci (od 1.79)
  var HINT = {q: '1', w: '2', e: '3', r: '4', t: '5', u: '7', i: '8', o: '9', p: '0',
    a: '@', s: '#', d: '€', f: '_', g: '(', h: ')', j: '-', k: '+', l: '&',
    x: '"', c: "'", v: ':', b: ';', n: '!', m: '?'};
  HINT[en ? 'y' : 'z'] = '6'; HINT[en ? 'z' : 'y'] = '*';
  function k(id, w, lab, kind, sub) { return {id: id, w: w, lab: lab, kind: kind || 0, sub: sub}; }
  var EL = {X: ['✂', L('Vyjmout', 'Cut')], U: ['↑', L('Nahoru', 'Up')], V: ['⎘', L('Vložit', 'Paste')], H: ['⇤', L('Začátek', 'Start')],
    L: ['←', L('Doleva', 'Left')], S: ['[ ]', L('Označit', 'Select')], R: ['→', L('Doprava', 'Right')], E: ['⇥', L('Konec', 'End')],
    C: ['⧉', L('Kopírovat', 'Copy')], D: ['↓', L('Dolů', 'Down')], A: ['[≡]', L('Označit vše', 'Select all')], Z: ['↶', ''], Y: ['↷', '']};
  function ek(c) { return k('e:' + c, c === 'Z' || c === 'Y' ? 1.25 : 2.5, EL[c][0], 1, EL[c][1]); }
  var LAYERS = {
    letters: [
      R0.split('').map(function (c) { return k(c, 1, c); }),
      [k('_pad', 0.5, '')].concat('asdfghjkl'.split('').map(function (c) { return k(c, 1, c); })),
      [k('shift', 1.5, '⇧', 1)].concat(R2.split('').map(function (c) { return k(c, 1, c); })).concat([k('bksp', 1.5, '⌫', 1)]),
      [k('star', 1.1, '', 3), k('sym', 1.4, '[I]', 1), k(',', 1, ',', 1), k('space', 4, en ? 'English' : 'Čeština'), k('.', 1, '.', 1), k('enter', 1.5, '⏎', 2)]
    ],
    blank: [],
    edit: [
      ['X', 'U', 'V', 'H'].map(ek), ['L', 'S', 'R', 'E'].map(ek), ['C', 'D', 'A'].map(ek).concat([k('enter', 2.5, '⏎', 2)]),
      [k('abc', 2.5, 'ABC', 1), k('space', 2.5, '␣'), ek('Z'), ek('Y'), k('bksp', 2.5, '⌫', 1)]
    ],
    numpad: [
      [k('n:+', 2, '+', 1, '±'), k('n:1', 2, '1', 0, '¹'), k('n:2', 2, '2', 0, '²'), k('n:3', 2, '3', 0, '³'), k('n:=', 2, '=', 1, '#')],
      [k('n:-', 2, '-', 1, '–'), k('n:4', 2, '4', 0, '⁴'), k('n:5', 2, '5', 0, '⁵'), k('n:6', 2, '6', 0, '⁶'), k('n:(', 2, '(', 1, ')')],
      [k('n:*', 2, '*', 1, '×'), k('n:7', 2, '7', 0, '⁷'), k('n:8', 2, '8', 0, '⁸'), k('n:9', 2, '9', 0, '⁹'), k('n:%', 2, '%', 1, '‰')],
      [k('n:/', 2, '/', 1, '÷'), k('n:,', 2, ',', 1, ';'), k('n:0', 2, '0', 0, '⁰'), k('n:.', 2, '.', 1, ':'), k('bksp', 2, '⌫', 1)],
      [k('abc', 2, 'ABC', 1), k('n:a', 1, 'a', 0, 'α'), k('n:b', 1, 'b', 0, 'η'), k('space', 2, '␣'), k('n:x', 1, 'x', 0, 'ν'), k('n:y', 1, 'y', 0, 'τ'), k('enter', 2, '⏎', 2)]
    ],
    calc: [
      [k('c:+', 2, '+', 4), k('c:1', 2, '1'), k('c:2', 2, '2'), k('c:3', 2, '3'), k('c:C', 2, 'C', 4)],
      [k('c:-', 2, '−', 4), k('c:4', 2, '4'), k('c:5', 2, '5'), k('c:6', 2, '6'), k('c:P', 2, '( )', 4)],
      [k('c:*', 2, '×', 4), k('c:7', 2, '7'), k('c:8', 2, '8'), k('c:9', 2, '9'), k('c:%', 2, '%', 4)],
      [k('c:/', 2, '÷', 4), k('c:,', 2, ',', 4), k('c:0', 2, '0'), k('c:.', 2, '.', 4), k('c:B', 2, '⌫', 4)],
      [k('abc', 2, 'ABC', 1), k('c:W', 3, L('→ Vše', '→ All'), 2), k('c:=', 3, L('→ Výsledek', '→ Result'), 2), k('c:S', 2, 'f(x)', 1)]
    ],
    sci: [
      [k('s:p', 2, 'π', 4), k('s:e', 2, 'e', 4), k('s:x', 2, 'eˣ', 4), k('s:k', 2, '10ˣ', 4), k('c:C', 2, 'C', 4)],
      [k('s:!', 2, 'n!', 4), k('s:q', 2, 'x²', 4), k('s:^', 2, 'xʸ', 4), k('s:i', 2, '1/x', 4), k('s:r', 2, '√', 4)],
      [k('s:s', 2, 'sin', 4), k('s:c', 2, 'cos', 4), k('s:t', 2, 'tan', 4), k('s:l', 2, 'ln', 4), k('s:g', 2, 'log', 4)],
      [k('s:a', 2, 'asin', 4), k('s:o', 2, 'acos', 4), k('s:n', 2, 'atan', 4), k('s:D', 2, 'DEG', 4), k('c:B', 2, '⌫', 4)],
      [k('abc', 2, 'ABC', 1), k('c:W', 3, L('→ Vše', '→ All'), 2), k('c:=', 3, L('→ Výsledek', '→ Result'), 2), k('c:N', 2, '123', 1)]
    ]
  };
  var RH = 14; // výška řady
  var DRAGON = '<defs><linearGradient id="gkd" gradientUnits="userSpaceOnUse" x1="16" y1="40" x2="68" y2="44"><stop offset="0" stop-color="#9ccc65" stop-opacity="0.15"/><stop offset="1" stop-color="#9ccc65" stop-opacity="1"/></linearGradient></defs><polygon points="15.0,40.3 15.6,42.2 16.2,44.1 16.8,45.9 17.3,47.7 17.9,49.5 18.4,51.1 19.0,52.8 19.6,54.4 20.1,55.9 20.7,57.5 21.2,58.9 21.7,60.3 22.3,61.7 22.8,63.0 23.3,64.3 23.9,65.6 24.4,66.7 24.9,67.9 25.5,69.0 26.0,70.1 26.5,71.1 27.0,72.0 27.5,73.0 28.1,73.8 28.6,74.7 29.1,75.5 29.6,76.2 30.1,76.9 30.7,77.6 31.2,78.2 31.7,78.8 32.3,79.4 32.8,79.9 33.4,80.3 33.9,80.7 34.5,81.1 35.1,81.4 35.7,81.7 36.4,81.9 37.0,82.0 37.7,82.1 38.4,82.2 39.1,82.1 39.7,82.0 40.4,81.8 41.0,81.6 41.7,81.3 42.3,80.9 42.8,80.5 43.4,80.0 44.0,79.5 44.5,79.0 45.0,78.4 45.5,77.8 46.0,77.1 46.5,76.4 47.0,75.6 47.4,74.8 47.9,74.0 48.4,73.1 48.7,72.4 49.1,71.7 49.4,71.0 49.8,70.3 50.1,69.7 50.5,69.0 50.8,68.3 51.2,67.7 51.6,67.1 51.9,66.5 52.3,65.9 52.6,65.3 53.0,64.7 53.4,64.1 53.7,63.5 54.1,63.0 54.4,62.4 54.8,61.9 55.2,61.3 55.5,60.8 55.9,60.3 56.3,59.8 56.6,59.3 57.0,58.8 57.3,58.3 57.7,57.9 58.1,57.4 58.4,57.0 58.8,56.5 59.2,56.1 59.5,55.7 59.9,55.3 60.3,54.9 60.6,54.5 61.0,54.1 61.4,53.7 61.7,53.4 62.1,53.0 62.5,52.7 62.8,52.4 63.2,52.1 63.5,51.7 63.9,51.4 64.3,51.1 64.6,50.9 65.0,50.6 65.3,50.3 65.7,50.1 66.0,49.8 66.4,49.6 66.8,49.4 67.1,49.2 67.5,49.0 67.8,48.8 68.2,48.6 68.5,48.4 68.8,48.2 69.2,48.1 69.5,47.9 69.9,47.7 66.1,40.3 65.7,40.5 65.2,40.8 64.8,41.1 64.3,41.4 63.9,41.7 63.4,42.0 63.0,42.3 62.6,42.6 62.1,42.9 61.7,43.3 61.3,43.6 60.9,44.0 60.5,44.4 60.0,44.7 59.6,45.1 59.2,45.5 58.8,45.9 58.4,46.3 58.0,46.8 57.6,47.2 57.2,47.6 56.8,48.1 56.5,48.5 56.1,49.0 55.7,49.4 55.3,49.9 54.9,50.4 54.6,50.9 54.2,51.4 53.8,51.9 53.5,52.4 53.1,52.9 52.7,53.5 52.4,54.0 52.0,54.6 51.7,55.1 51.3,55.7 50.9,56.3 50.6,56.8 50.2,57.4 49.9,58.0 49.6,58.6 49.2,59.2 48.9,59.9 48.5,60.5 48.2,61.1 47.9,61.8 47.5,62.4 47.2,63.1 46.9,63.8 46.5,64.4 46.2,65.1 45.9,65.8 45.6,66.5 45.2,67.2 44.9,68.0 44.6,68.7 44.3,69.4 43.9,70.2 43.6,70.9 43.3,71.7 42.9,72.5 42.6,73.2 42.2,73.8 41.9,74.4 41.6,74.9 41.2,75.4 40.9,75.9 40.6,76.3 40.3,76.6 39.9,76.9 39.7,77.2 39.4,77.4 39.1,77.6 38.9,77.7 38.6,77.8 38.4,77.9 38.1,77.9 37.9,78.0 37.6,78.0 37.3,77.9 37.0,77.9 36.7,77.8 36.4,77.6 36.0,77.4 35.6,77.2 35.2,76.9 34.7,76.6 34.3,76.2 33.8,75.8 33.3,75.3 32.9,74.7 32.4,74.2 31.9,73.5 31.3,72.8 30.8,72.1 30.3,71.3 29.8,70.4 29.2,69.6 28.7,68.6 28.1,67.6 27.6,66.6 27.0,65.5 26.5,64.4 25.9,63.2 25.3,61.9 24.8,60.7 24.2,59.3 23.6,58.0 23.0,56.5 22.4,55.1 21.8,53.6 21.2,52.0 20.6,50.4 20.0,48.7 19.4,47.0 18.8,45.3 18.2,43.5 17.6,41.6 17.0,39.7" fill="url(#gkd)"/><g transform="translate(37.8 75.7) rotate(40.7) scale(1.0)"><g transform="scale(-1 1)"><path d="M0.0,-33.0 C12.0,-16.9 36.5,-13.7 42.3,-24.0 C40.0,-29.9 15.6,-33.7 0.0,-33.0Z" fill="#9ccc6540" stroke="#9ccc65" stroke-width="1.116" stroke-linejoin="round"/><path d="M4.23,-32.10 L35.50,-23.42" stroke="#9ccc65" stroke-width="0.7812" opacity=".7"/><path d="M34.13,-27.37 L39.21,-26.29" stroke="#9ccc65" stroke-width="1.7856000000000003" stroke-opacity=".55" stroke-linecap="round"/></g><path d="M0.0,-33.0 C12.0,-16.9 36.5,-13.7 42.3,-24.0 C40.0,-29.9 15.6,-33.7 0.0,-33.0Z" fill="#9ccc6540" stroke="#9ccc65" stroke-width="1.116" stroke-linejoin="round"/><path d="M4.23,-32.10 L35.50,-23.42" stroke="#9ccc65" stroke-width="0.7812" opacity=".7"/><path d="M34.13,-27.37 L39.21,-26.29" stroke="#9ccc65" stroke-width="1.7856000000000003" stroke-opacity=".55" stroke-linecap="round"/><g transform="scale(-1 1)"><path d="M0.0,-29.0 C16.3,-20.4 37.5,-27.6 38.0,-38.5 C33.8,-42.5 12.4,-35.9 0.0,-29.0Z" fill="#9ccc6540" stroke="#9ccc65" stroke-width="1.116" stroke-linejoin="round"/><path d="M3.80,-29.95 L32.73,-35.26" stroke="#9ccc65" stroke-width="0.7812" opacity=".7"/><path d="M30.03,-38.01 L34.59,-39.14" stroke="#9ccc65" stroke-width="1.7856000000000003" stroke-opacity=".55" stroke-linecap="round"/></g><path d="M0.0,-29.0 C16.3,-20.4 37.5,-27.6 38.0,-38.5 C33.8,-42.5 12.4,-35.9 0.0,-29.0Z" fill="#9ccc6540" stroke="#9ccc65" stroke-width="1.116" stroke-linejoin="round"/><path d="M3.80,-29.95 L32.73,-35.26" stroke="#9ccc65" stroke-width="0.7812" opacity=".7"/><path d="M30.03,-38.01 L34.59,-39.14" stroke="#9ccc65" stroke-width="1.7856000000000003" stroke-opacity=".55" stroke-linecap="round"/></g><ellipse cx="67.67" cy="43.28" rx="6.39" ry="7.67" transform="rotate(-45 67.67 43.28)" fill="#9ccc65"/>';

  // ------------------------------------------------------------ přehrávač
  function Demo(box, slides, rows, auto) {
    var self = this;
    var FY = -36, FH = 26, BY = -8.6, BH = 7; // pole s textem, lišta
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '-2 ' + (FY - 2) + ' 104 ' + (rows * RH - FY + 3));
    svg.setAttribute('class', 'gsvg');
    box.querySelector('.gview').appendChild(svg);
    function el(n, a, p) { var e = document.createElementNS(NS, n); for (var q in a) setA(e, q, a[q]); (p || svg).appendChild(e); return e; }
    el('rect', {x: 0, y: FY, width: 100, height: FH, rx: 3, fill: 'var(--dk-field)'});
    var fieldG = el('g', {});
    var barG = el('g', {});
    var kbG = el('g', {});
    var popG = el('g', {});
    var trail = el('polyline', {fill: 'none', stroke: G, 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.9});
    var finger = el('circle', {r: 3.2, fill: 'none', stroke: 'var(--dk-finger)', 'stroke-width': 0.8});
    var fdot = el('circle', {r: 1.2, fill: 'var(--dk-finger)'});
    var bubble = el('g', {});
    var bRect = el('rect', {rx: 3.5, height: 7, fill: G}, bubble);
    var bText = el('text', {fill: '#10140c', 'font-size': 4.2, 'text-anchor': 'middle', 'font-weight': 700}, bubble);

    var K = {}, rects = {}, labs = {}, layer = null, spaceLab = null;
    function drawLayer(name) {
      layer = name;
      while (kbG.firstChild) kbG.removeChild(kbG.firstChild);
      K = {}; rects = {}; labs = {};
      LAYERS[name].forEach(function (row, ri) {
        var x = 0, y = ri * RH;
        row.forEach(function (q) {
          var w = q.w * 10;
          if (q.id !== '_pad') {
            K[q.id] = {x: x, y: y, w: w, h: RH - 1};
            var fill = q.kind === 2 ? G : q.kind === 4 ? OP : q.kind ? SPEC : KEY;
            rects[q.id] = el('rect', {x: x + 0.6, y: y + 0.6, width: w - 1.2, height: RH - 2.2, rx: 1.8, fill: fill}, kbG);
            if (q.kind === 3) dragonfly(x, y, w);
            var two = name === 'edit' && q.sub;
            var t = el('text', {x: x + w / 2, y: y + (two ? 6.2 : 8.4), fill: q.kind === 2 ? '#10140c' : TX, 'text-anchor': 'middle',
              'font-size': q.lab.length > 4 ? 3.4 : two ? 4.6 : 5.2}, kbG);
            t.textContent = q.lab;
            if (q.id === 'space' && name === 'letters') spaceLab = t;
            if (name === 'letters' && q.lab.length === 1 && /[a-z]/.test(q.lab)) labs[q.id] = t;
            if (two) { var s = el('text', {x: x + w / 2, y: y + 10.8, fill: MUT, 'text-anchor': 'middle', 'font-size': 2.8}, kbG); s.textContent = q.sub; }
            var h = name === 'letters' ? HINT[q.id] : (name === 'numpad' ? q.sub : null);
            if (h) { var hh = el('text', {x: x + w - 2.3, y: y + 3.9, fill: MUT, 'font-size': 2.8, 'text-anchor': 'middle'}, kbG); hh.textContent = h; }
          }
          x += w;
        });
      });
    }
    function dragonfly(x, y, w) { // klávesa Anax: stejná vážka jako v aplikaci
      var sv = el('svg', {x: x + 1.5, y: y + 1, width: w - 3, height: RH - 4, viewBox: '12 18 84 72'}, kbG);
      sv.innerHTML = DRAGON;
    }

    // pole s textem: řádky, označení (a–b), blikající kurzor
    var st = {};
    function drawField() {
      while (fieldG.firstChild) fieldG.removeChild(fieldG.firstChild);
      var lines = st.text.split('\n'), off = 0, lh = 7.4, y0 = FY + 7.6;
      var cur = st.cur < 0 ? st.text.length : st.cur;
      lines.forEach(function (ln, i) {
        var y = y0 + i * lh;
        var t = el('text', {x: 4, y: y, fill: TX, 'font-size': 5.4}, fieldG);
        t.textContent = ln || '\u200b';
        function xAt(n) { if (n <= 0 || !ln) return 4; try { return 4 + t.getSubStringLength(0, Math.min(n, ln.length)); } catch (e) { return 4 + n * 2.6; } }
        if (st.selA >= 0) {
          var a = Math.max(st.selA, off), b = Math.min(st.selB, off + ln.length);
          if (b > a || (st.selA <= off && st.selB > off + ln.length)) {
            var r = el('rect', {x: xAt(a - off), y: y - 5, width: Math.max(1.5, xAt(b - off) - xAt(a - off)), height: 6.6, fill: 'var(--dk-sel)'}, fieldG);
            fieldG.insertBefore(r, t);
          }
        } else if (cur >= off && cur <= off + ln.length && Math.floor(performance.now() / 450) % 2 === 0) {
          el('rect', {x: xAt(cur - off) + 0.2, y: y - 5, width: 0.7, height: 6.4, fill: TX}, fieldG);
        }
        off += ln.length + 1;
      });
    }
    // lišta: návrhy, kalkulačka nebo krátké hlášení
    var barPos = [];
    function drawBar() {
      while (barG.firstChild) barG.removeChild(barG.firstChild);
      barPos = [];
      if (st.flash && performance.now() < st.flashUntil) {
        var f = el('text', {x: 50, y: BY + 5.1, fill: G, 'font-size': 4.2, 'text-anchor': 'middle', 'font-weight': 700}, barG); f.textContent = st.flash; return;
      }
      if (st.calc != null) {
        var c = el('text', {x: 4, y: BY + 5.2, fill: TX, 'font-size': 4.6}, barG); c.textContent = st.calc;
        if (st.res) { var r = el('text', {x: 96, y: BY + 5.2, fill: G, 'font-size': 4.6, 'text-anchor': 'end', 'font-weight': 700}, barG); r.textContent = '= ' + st.res; }
        return;
      }
      if (st.pills) {
        var ws = [29, 40, 29], x = 0.5;
        st.pills.forEach(function (s, i) {
          el('rect', {x: x + 0.4, y: BY + 0.6, width: ws[i] - 0.8, height: BH - 1.2, rx: 2.6, fill: OP}, barG);
          var t = el('text', {x: x + ws[i] / 2, y: BY + 5, fill: G, 'font-size': 3.5, 'text-anchor': 'middle', 'font-weight': 700}, barG); t.textContent = s;
          barPos.push([x + ws[i] / 2, BY + BH / 2]);
          x += ws[i] + 0.5;
        });
        return;
      }
      if (!st.bar) return;
      var w = 100 / st.bar.length;
      st.bar.forEach(function (s, i) {
        barPos.push([w * i + w / 2, BY + BH / 2]);
        var t = el('text', {x: w * i + w / 2, y: BY + 5.1, fill: i === (st.hl || 0) ? G : TX, 'font-size': 4.2, 'text-anchor': 'middle'}, barG); t.textContent = s;
        if (i > 0) el('rect', {x: w * i, y: BY + 1.3, width: 0.3, height: BH - 2.6, fill: 'var(--dk-bar)'}, barG);
      });
    }
    // historie schránky a diktování: vlastní kresba místo kláves (jako v aplikaci)
    var panG = el('g', {});
    svg.insertBefore(panG, popG);
    function drawPanel(now) {
      while (panG.firstChild) panG.removeChild(panG.firstChild);
      if (st.clip) {
        var hd = [['‹ ABC', 4, 'start', G], [L('Schránka ', 'Clipboard ') + st.clip.length + '/30', 50, 'middle', TX], [L('Vymazat vše', 'Clear all'), 96, 'end', G]];
        hd.forEach(function (h, i) { var t = el('text', {x: h[1], y: BY + 5.1, fill: h[3], 'font-size': 3.8, 'text-anchor': h[2], 'font-weight': i === 1 ? 700 : 400}, panG); t.textContent = h[0]; });
        st.clip.forEach(function (tx, i) {
          var y = i * RH * 0.95;
          el('rect', {x: 1, y: y + 0.7, width: 98, height: RH * 0.95 - 1.4, rx: 1.8, fill: KEY}, panG);
          var t = el('text', {x: 4, y: y + 7.6, fill: TX, 'font-size': 3.9}, panG); t.textContent = tx;
          var px = 84, py = y + 6.6; // špendlík a ×
          el('path', {d: 'M' + (px - 1) + ' ' + (py - 2.4) + 'h2l-0.3 1.1 1.2 1.3h-3.8l1.2-1.3zM' + px + ' ' + (py + 0) + 'v2.2', fill: 'none', stroke: MUT, 'stroke-width': 0.45, 'stroke-linejoin': 'round'}, panG);
          el('path', {d: 'M93.4 ' + (py - 1.6) + 'l3 3m0-3l-3 3', stroke: MUT, 'stroke-width': 0.5, 'stroke-linecap': 'round'}, panG);
        });
      }
      if (st.voice) {
        var cx = 50, cy = 25, r = 13, p = 0.5 + 0.5 * Math.sin(now / 260) * Math.sin(now / 610);
        p = st.voice > 1 ? Math.abs(p) : 0.08;
        [[1.06 + 1.0 * p, 0.12 + 0.18 * p], [1.06 + 0.7 * p, 0.16 + 0.22 * p], [1.04 + 0.4 * p, 0.22 + 0.35 * p]].forEach(function (q) {
          el('circle', {cx: cx, cy: cy, r: r * q[0], fill: G, 'fill-opacity': q[1]}, panG);
        });
        el('circle', {cx: cx, cy: cy, r: r, fill: G}, panG);
        el('rect', {x: cx - 4.2, y: cy - 5.8, width: 8.4, height: 8.4, rx: 1.4, fill: '#10140c'}, panG);
        var k1 = el('text', {x: cx, y: cy + 8.6, fill: '#10140c', 'font-size': 3.3, 'text-anchor': 'middle', 'font-weight': 700}, panG); k1.textContent = L('KONEC', 'STOP');
        el('circle', {cx: 17, cy: cy, r: 5.6, fill: SPEC}, panG);
        el('path', {d: 'M15 ' + (cy - 2) + 'l4 4m0-4l-4 4', stroke: TX, 'stroke-width': 0.7, 'stroke-linecap': 'round'}, panG);
        var zc = el('text', {x: 17, y: cy + 10, fill: TX, 'font-size': 3.4, 'text-anchor': 'middle'}, panG); zc.textContent = L('Zrušit', 'Cancel');
        ['Google', 'Parakeet', 'Omnilingual'].forEach(function (m, i) {
          var on = i === 1, y = cy - 8 + i * 7;
          if (on) el('rect', {x: 70, y: y - 4.2, width: 26, height: 6, rx: 3, fill: OP}, panG);
          var t = el('text', {x: 83, y: y, fill: on ? G : MUT, 'font-size': 3.4, 'text-anchor': 'middle', 'font-weight': on ? 700 : 400}, panG); t.textContent = m;
        });
        var sec = Math.min(119, Math.floor((now - st.voiceAt) / 1000));
        el('rect', {x: 20, y: 48, width: 60, height: 1.2, rx: 0.6, fill: SPEC}, panG);
        el('rect', {x: 20, y: 48, width: Math.max(1, 60 * sec / 120), height: 1.2, rx: 0.6, fill: G}, panG);
        var tm = el('text', {x: 50, y: 46, fill: MUT, 'font-size': 3, 'text-anchor': 'middle'}, panG); tm.textContent = '0:' + (sec < 10 ? '0' : '') + sec + ' / 2:00';
      }
    }
    function drawPop() {
      while (popG.firstChild) popG.removeChild(popG.firstChild);
      if (!st.pop) return;
      var cw = st.pop.cw, x0 = st.pop.x0, y = st.pop.y, n = st.pop.items.length;
      el('rect', {x: x0, y: y, width: n * cw, height: RH - 1, rx: 1.8, fill: 'var(--dk-pop)'}, popG);
      st.pop.items.forEach(function (s, i) {
        var on = i === st.pop.sel, col = on ? '#10140c' : TX, cx = x0 + i * cw + cw / 2, cy = y + (RH - 1) / 2;
        if (on) el('rect', {x: x0 + i * cw + 0.6, y: y + 0.6, width: cw - 1.2, height: RH - 2.2, rx: 1.6, fill: G}, popG);
        if (s === '#pad') { for (var a = -1; a <= 1; a++) for (var b = 0; b < 3; b++) el('circle', {cx: cx + a * 1.9, cy: cy - 3.6 + b * 2.1, r: 0.55, fill: col}, popG); el('circle', {cx: cx, cy: cy + 2.7, r: 0.55, fill: col}, popG); return; }
        var sw = {fill: 'none', stroke: col, 'stroke-width': 0.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'};
        function sp(d) { var o = {d: d}; for (var q in sw) o[q] = sw[q]; el('path', o, popG); }
        if (s === '#emoji') { el('circle', {cx: cx, cy: cy, r: 3.3, fill: 'none', stroke: col, 'stroke-width': 0.5}, popG); sp('M' + (cx - 1.6) + ' ' + (cy + 0.9) + 'q1.6 1.5 3.2 0'); el('circle', {cx: cx - 1.2, cy: cy - 0.9, r: 0.45, fill: col}, popG); el('circle', {cx: cx + 1.2, cy: cy - 0.9, r: 0.45, fill: col}, popG); return; }
        if (s === '#clip') { el('rect', {x: cx - 2.6, y: cy - 3.2, width: 5.2, height: 6.8, rx: 0.7, fill: 'none', stroke: col, 'stroke-width': 0.5}, popG); el('rect', {x: cx - 1.3, y: cy - 3.9, width: 2.6, height: 1.4, rx: 0.4, fill: col}, popG); sp('M' + (cx - 1.4) + ' ' + (cy - 0.6) + 'h2.8M' + (cx - 1.4) + ' ' + (cy + 1.2) + 'h2.8'); return; }
        if (s === '#mic') { el('rect', {x: cx - 1.2, y: cy - 3.6, width: 2.4, height: 4.6, rx: 1.2, fill: 'none', stroke: col, 'stroke-width': 0.5}, popG); sp('M' + (cx - 2.4) + ' ' + (cy - 0.6) + 'a2.4 2.4 0 0 0 4.8 0M' + cx + ' ' + (cy + 1.8) + 'v1.8'); return; }
        if (s === '#set') { el('circle', {cx: cx, cy: cy, r: 2.4, fill: 'none', stroke: col, 'stroke-width': 0.9, 'stroke-dasharray': '0.9 0.6'}, popG); el('circle', {cx: cx, cy: cy, r: 1, fill: 'none', stroke: col, 'stroke-width': 0.5}, popG); return; }
        if (s === '#size') { sp('M' + (cx - 3) + ' ' + (cy + 3) + 'L' + (cx + 3) + ' ' + (cy - 3) + 'M' + (cx + 0.6) + ' ' + (cy - 3) + 'H' + (cx + 3) + 'V' + (cy - 0.6) + 'M' + (cx - 3) + ' ' + (cy + 0.6) + 'V' + (cy + 3) + 'H' + (cx - 0.6)); return; }
        if (s === '#calc') {
          el('rect', {x: cx - 2.6, y: cy - 3.6, width: 5.2, height: 7.2, rx: 0.6, fill: 'none', stroke: col, 'stroke-width': 0.45}, popG);
          el('rect', {x: cx - 1.7, y: cy - 2.7, width: 3.4, height: 1.5, fill: 'none', stroke: col, 'stroke-width': 0.4}, popG);
          for (var c2 = -1; c2 <= 1; c2++) for (var r2 = 0; r2 <= 1; r2++) el('circle', {cx: cx + c2 * 1.35, cy: cy + 0.5 + r2 * 1.5, r: 0.36, fill: col}, popG);
          return;
        }
        var t = el('text', {x: cx, y: y + 8.4, fill: col, 'font-size': s === '#sym' ? 4.2 : 5, 'text-anchor': 'middle'}, popG);
        t.textContent = s === '#sym' ? '&%' : s;
      });
    }

    function pt(name) { // cíl prstu: klávesa, „bar1“, „pop2“, posun „@dx,dy“ v klávesách
      var dx = 0, dy = 0, at = name.indexOf('@');
      if (at > 0) { var d = name.slice(at + 1).split(','); dx = +d[0]; dy = +(d[1] || 0); name = name.slice(0, at); }
      var x = 50, y = 20;
      if (/^bar\d/.test(name)) { var b = barPos[+name.slice(3)] || [50, BY + 4]; x = b[0]; y = b[1]; }
      else if (/^pop\d/.test(name) && st.pop) { x = st.pop.x0 + (+name.slice(3) + 0.5) * st.pop.cw; y = st.pop.y + RH / 2; }
      else if (/^clip\d/.test(name)) { x = 40; y = (+name.slice(4) + 0.5) * RH * 0.95; }
      else if (name === 'vstop') { x = 50; y = 25; }
      else if (K[name]) { x = K[name].x + K[name].w / 2; y = K[name].y + RH / 2; }
      return [x + dx * 10, y + dy * RH];
    }

    // ---- průběh
    var cur = 0, steps, idx, t0, fx, fy, down, from, to, moving, pts, glowKey, upAt, raf, endAt;
    function reset() {
      st = {text: '', cur: -1, selA: -1, selB: -1, bar: null, hl: 0, pills: null, clip: null, voice: 0, voiceAt: 0, calc: null, res: '', flash: null, flashUntil: 0, pop: null};
      drawLayer(slides[cur].layer || 'letters');
      idx = 0; t0 = performance.now(); down = false; moving = false; pts = []; glowKey = null; upAt = 0; endAt = 0;
      var p0 = pt('space'); fx = p0[0]; fy = p0[1];
      for (var q in rects) setA(rects[q], 'stroke', 'none');
      bubble.setAttribute('opacity', 0);
    }
    function glow(id, label) {
      if (glowKey && rects[glowKey]) setA(rects[glowKey], 'stroke', 'none');
      glowKey = id;
      if (!id || !rects[id]) { bubble.setAttribute('opacity', 0); return; }
      setA(rects[id], 'stroke', G); rects[id].setAttribute('stroke-width', 1.2);
      if (!label) { bubble.setAttribute('opacity', 0); return; }
      var kk = K[id], w = Math.max(14, label.length * 2.5 + 6), cx = Math.max(w / 2, Math.min(100 - w / 2, kk.x + kk.w / 2));
      bRect.setAttribute('x', cx - w / 2); bRect.setAttribute('y', kk.y - 8.5); bRect.setAttribute('width', w);
      bText.setAttribute('x', cx); bText.setAttribute('y', kk.y - 3.6); bText.textContent = label;
      bubble.setAttribute('opacity', 1);
    }
    function tick(now) {
      var s = slides[cur].s;
      while (idx < s.length) {
        var op = s[idx], el2 = now - t0;
        if (op[0] === 'W') { if (el2 < op[1]) break; t0 += op[1]; idx++; continue; }
        if (op[0] === 'M') {
          if (!moving) { from = [fx, fy]; to = pt(op[1]); moving = true; }
          var ms = op[2] || 380, f = Math.min(1, el2 / ms), e = f * f * (3 - 2 * f);
          fx = from[0] + (to[0] - from[0]) * e; fy = from[1] + (to[1] - from[1]) * e;
          if (down) pts.push(fx.toFixed(2) + ',' + fy.toFixed(2));
          if (st.pop) { var pi = Math.floor((fx - st.pop.x0) / st.pop.cw); st.pop.sel = fy < st.pop.y + RH && pi >= 0 && pi < st.pop.items.length ? pi : -1; }
          if (f < 1) break;
          moving = false; t0 += ms; idx++; continue;
        }
        apply(op, now); idx++;
      }
      if (idx >= s.length) { if (!endAt) endAt = now; if (now - endAt > (auto ? 900 : 2200)) { if (auto) go(cur + 1); else reset(); } }
    }
    function apply(op, now) {
      switch (op[0]) {
        case 'D': var p = pt(op[1]); fx = p[0]; fy = p[1]; down = true; pts = [fx + ',' + fy]; break;
        case 'U': down = false; upAt = now; glow(null); st.pop = null; break;
        case 'T': st.text = op[1]; st.cur = -1; st.selA = st.selB = -1; break;
        case 'C': st.cur = op[1]; st.selA = st.selB = -1; break;
        case 'S': st.selA = op[1]; st.selB = op[2] == null ? st.text.length : op[2]; break;
        case 'N': st.selA = st.selB = -1; break;
        case 'B': st.bar = op[1]; st.hl = op[2] || 0; st.pills = null; break;
        case 'P': st.pills = op[1]; break;
        case 'Q': st.clip = op[1]; drawLayer(op[1] ? 'blank' : 'letters'); break;
        case 'V': if (op[1] && !st.voice) st.voiceAt = now; st.voice = op[1]; drawLayer(op[1] ? 'blank' : 'letters'); break;
        case 'Y': if (spaceLab) spaceLab.textContent = op[1]; break;
        case 'K': st.calc = op[1]; st.res = op[2] || ''; break;
        case 'F': st.flash = op[1]; st.flashUntil = now + 1100; break;
        case 'G': glow(op[1], op[2]); break;
        case 'L': drawLayer(op[1]); st.bar = null; if (op[1] === 'letters') st.calc = null; break;
        case 'O': { // nabídka podržení jako v aplikaci: první buňka přímo nad klávesou, další doprava (když není místo, doleva), první předvybraná
          var pk = K[op[1]], pn = op[2].length, icons = op[2][0].charAt(0) === '#', pcw = icons ? 13 : 9.5;
          var anchor = Math.max(0, Math.min(100 - pcw, pk.x + pk.w / 2 - pcw / 2)), dir = anchor + pcw * pn <= 101 ? 1 : -1;
          var left = dir > 0 ? anchor : anchor + pcw - pcw * pn;
          st.pop = {key: op[1], items: op[2], sel: 0, cw: pcw, y: pk.y - RH + 0.3, x0: Math.max(0, left), icons: icons};
          break;
        }
        case 'A': for (var lk in labs) labs[lk].textContent = op[1] ? lk.toUpperCase() : lk; break; // velká písmena (nad klávesnicí = Shift)
        case 'H': if (rects[op[1]]) setA(rects[op[1]], 'fill', op[2] ? 'var(--dk-hl)' : SPEC); break;
      }
    }
    var capOn = false;
    function frame(now) {
      tick(now);
      // jako v aplikaci: prst nad klávesnicí = velká písmena, zpět v klávesnici = zase malá
      var cap = down && fy < -1 && pts.length > 2; // jen při tahu, ne při klepnutí do lišty
      if (cap !== capOn) { capOn = cap; for (var lk in labs) labs[lk].textContent = cap ? lk.toUpperCase() : lk; }
      drawField(); drawBar(); drawPanel(now); drawPop();
      trail.setAttribute('points', down || now - upAt < 250 ? pts.join(' ') : '');
      finger.setAttribute('cx', fx); finger.setAttribute('cy', fy); fdot.setAttribute('cx', fx); fdot.setAttribute('cy', fy);
      finger.setAttribute('opacity', down ? 1 : 0); fdot.setAttribute('opacity', down ? 1 : 0);
      raf = requestAnimationFrame(frame);
    }

    var titleEl = box.querySelector('.gt'), descEl = box.querySelector('.gd'), dots = box.querySelector('.gdots');
    slides.forEach(function (_, i) { var b = document.createElement('button'); b.setAttribute('aria-label', (i + 1) + ''); b.title = _.t; b.onclick = function () { go(i); }; dots.appendChild(b); });
    function go(i) {
      cur = (i + slides.length) % slides.length;
      if (titleEl) titleEl.textContent = slides[cur].t; if (descEl) descEl.textContent = slides[cur].d;
      [].forEach.call(dots.children, function (b, j) { b.className = j === cur ? 'on' : ''; });
      caption(box, cur);
      var v = slides[cur].vars; if (v) for (var q in v) box.style.setProperty(q, v[q]);
      reset();
    }
    box.querySelector('.gprev').onclick = function () { go(cur - 1); };
    box.querySelector('.gnext').onclick = function () { go(cur + 1); };
    var sx = null;
    box.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, {passive: true});
    box.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
    });
    if (slides.length < 2) { box.querySelector('.gprev').style.visibility = box.querySelector('.gnext').style.visibility = 'hidden'; dots.style.display = 'none'; }
    // animace běží jen když je ukázka vidět (na stránce je jich víc); po návratu začne slide znovu
    var vis = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      var v = es[0].isIntersecting;
      if (v && !vis) { vis = true; reset(); raf = requestAnimationFrame(frame); } else if (!v) { vis = false; cancelAnimationFrame(raf); }
    }).observe(box);
    go(0);
    raf = requestAnimationFrame(frame);
  }

  // ------------------------------------------------------------ scénáře
  function swipe(word, ms) { var a = [['D', word[0]]]; for (var i = 1; i < word.length; i++) a.push(['M', word[i], ms || 330]); a.push(['U']); return a; }
  function tap(key) { return [['D', key], ['W', 130], ['U'], ['W', 120]]; }
  function cat() { var a = []; for (var i = 0; i < arguments.length; i++) a = a.concat(arguments[i]); return a; }

  var lines2 = L('Nákup: chleba, mléko\nByl jsem v obchodě a koupil', 'Shopping: bread, milk\nI went to the shop and bought');
  var l2s = lines2.indexOf('\n') + 1;
  var t3 = L('Ahoj Petře,\njak se máš?\nUvidíme se zítra.', 'Hi Peter,\nhow are you?\nSee you tomorrow.');
  var t3c = t3.indexOf('?') + 1;               // kurzor za otazníkem
  var t3w = t3.lastIndexOf(' ', t3c - 1) + 1;  // začátek posledního slova 2. řádku
  var t3l = t3.indexOf('\n') + 1;              // začátek 2. řádku
  var t3p = en ? 3 : 5;                        // „Petře“ / „Peter“ v 1. řádku
  var t4 = L('Ahoj Petře,\nDnes je venku hezky,\npůjdeme ven?', 'Hi Peter,\nThe weather is nice,\nshall we go out?');
  var t4c = t4.indexOf(L('venku', 'is')) + L('venku', 'is').length, t4l = t4.indexOf('\n') + 1, t4e = t4.indexOf('\n', t4l);
  var hello = L('Ahoj světe', 'Hello world'), hw = L('Ahoj ', 'Hello ');

  var GEST = [
    {t: L('Psaní tahem', 'Swipe typing'), d: L('Táhni prstem přes písmena slova – Anax ho pozná a mezeru přidá sám. Podobná slova nabídne v liště.', 'Slide over the letters of the word – Anax recognises it and adds the space. Similar words are offered in the bar.'),
      s: cat([['T', ''], ['W', 600]], swipe('super', 380), [['T', 'super '], ['B', en ? ['super', 'supper', 'superb'] : ['super', 'supr', 'superb']], ['W', 1600]])},
    {t: L('Jiné slovo z lišty', 'Another word from the bar'), d: L('Slova s podobným tahem (mám / nám / nás) najdeš v liště – klepnutím nahradíš vložené.', 'Words with a similar swipe (our / out / or) are in the bar – a tap replaces the inserted one.'),
      s: cat([['T', L('Řekni ', "Let's go ")], ['W', 500]], swipe(en ? 'our' : 'mam', 420), [['T', L('Řekni mám ', "Let's go our ")], ['B', en ? ['our', 'out', 'or', 'pour'] : ['mám', 'nám', 'nás', 'mam']], ['W', 1100]],
        tap('bar1'), [['T', L('Řekni nám ', "Let's go out ")], ['B', null], ['W', 1500]])},
    {t: L('Velké písmeno', 'Capital letter'), d: L('Z prvního písmene vyjeď nad klávesnici a odtud rovnou na další písmeno (nevracej se zpět).', 'From the first letter go up above the keyboard and straight on to the next letter (don\'t go back).'),
      s: cat([['T', L('Byl jsem v ', 'I was in ')], ['W', 500], ['D', 'p'], ['M', 'p@0,-1.1', 360]], (en ? 'aris' : 'raze').split('').map(function (c) { return ['M', c, 380]; }),
        [['U'], ['T', L('Byl jsem v Praze ', 'I was in Paris ')], ['W', 1800]])},
    {t: L('Kopírovat a vložit', 'Copy and paste'), d: L('Klepnutí na Anax označí slovo. Tah z Anax na C zkopíruje, na V vloží, na X vyjme – jako Ctrl na počítači.', 'A tap on Anax selects the word. Anax → C copies, → V pastes, → X cuts – like Ctrl on a computer.'),
      s: cat([['T', hello], ['W', 500]], tap('star'), [['S', hw.length], ['W', 700], ['D', 'star'], ['G', 'c', L('Kopírovat', 'Copy')], ['M', 'c', 480], ['W', 200], ['U'], ['F', L('Zkopírováno', 'Copied')],
        ['W', 500], ['T', hello + ' '], ['W', 600], ['D', 'star'], ['G', 'v', L('Vložit', 'Paste')], ['M', 'v', 480], ['W', 200], ['U'], ['T', hello + ' ' + hello.split(' ')[1]], ['W', 1600]])},
    {t: L('Zpět a znovu', 'Undo and redo'), d: L('Enter → mezerník vrátí poslední změnu, Anax → mezerník ji vrátí zpět. Až 60 kroků (i Anax → Z / Y).', 'Enter → space undoes the last change, Anax → space redoes it. Up to 60 steps (also Anax → Z / Y).'),
      s: [['T', hello], ['W', 600], ['D', 'enter'], ['G', 'space', L('Zpět', 'Undo')], ['M', 'space', 520], ['W', 200], ['U'], ['T', hw], ['F', '↶'], ['W', 1100],
        ['D', 'star'], ['G', 'space', L('Znovu', 'Redo')], ['M', 'space', 520], ['W', 200], ['U'], ['T', hello], ['F', '↷'], ['W', 1600]]},
    {t: L('Označit vše a odznačit', 'Select all and deselect'), d: L('Anax → A označí celý text, Anax → D označení zruší.', 'Anax → A selects all text, Anax → D removes the selection.'),
      s: [['T', L('Ahoj, jak se máš?', 'Hi, how are you?')], ['W', 600], ['D', 'star'], ['G', 'a', L('Označit vše', 'Select all')], ['M', 'a', 500], ['W', 200], ['U'], ['S', 0], ['W', 1300],
        ['D', 'star'], ['G', 'd', L('Odznačit', 'Deselect')], ['M', 'd', 500], ['W', 200], ['U'], ['N'], ['W', 1600]]},
    {t: L('VELKÁ / malá', 'UPPER / lower case'), d: L('Anax → Shift přepne slovo na VELKÁ písmena, Anax → Shift → zpět na Anax na První velké.', 'Anax → Shift switches the word to UPPER case, Anax → Shift → back to Anax to First capital.'),
      s: [['T', L('praha', 'london')], ['W', 600], ['D', 'star'], ['G', 'shift', L('VELKÁ', 'UPPER')], ['M', 'shift', 520], ['W', 200], ['U'], ['T', L('PRAHA', 'LONDON')], ['W', 1100],
        ['D', 'star'], ['M', 'shift', 450], ['G', 'star', L('První velké', 'First capital')], ['M', 'star', 450], ['W', 200], ['U'], ['T', L('Praha', 'London')], ['W', 1600]]},
    {t: L('Mazání slov a řádků', 'Deleting words and lines'), d: L('Táhni z ⌫ doleva – slova se označují jedno po druhém, tahem nahoru celé řádky. Puštěním se smažou.', 'Slide left from ⌫ – words get selected one by one, slide up for whole lines. Lift to delete.'),
      s: [['T', lines2], ['W', 600], ['D', 'bksp'], ['M', 'm', 420], ['G', 'm', L('1 slovo', '1 word')], ['S', lines2.lastIndexOf(' ') + 1], ['W', 400],
        ['M', 'n', 380], ['G', 'bksp', L('2 slova', '2 words')], ['S', lines2.lastIndexOf(' ', lines2.lastIndexOf(' ') - 1) + 1], ['W', 400],
        ['M', 'b', 380], ['G', 'bksp', L('3 slova', '3 words')], ['S', lines2.lastIndexOf(' ', lines2.lastIndexOf(' ', lines2.lastIndexOf(' ') - 1) - 1) + 1], ['W', 600],
        ['M', 'bksp@0,-1', 420], ['G', 'bksp', L('1 řádek', '1 line')], ['S', l2s], ['W', 900], ['U'], ['T', lines2.slice(0, l2s)], ['W', 1600]]},
    {t: L('Posun kurzoru', 'Moving the cursor'), d: L('Dvakrát ťukni na mezerník, podruhé prst nech dole a táhni: do stran po písmenech, nahoru po řádcích.', 'Double-tap the space bar, keep your finger down the second time and slide: sideways by letters, up by lines.'),
      s: (function () {
        var tx = L('Ahoj\nJak se máš', 'Hi\nHow are you'), n = tx.length, a = [['T', tx], ['W', 600], ['D', 'space'], ['W', 120], ['U'], ['W', 100], ['D', 'space'], ['G', 'space', L('Kurzor', 'Cursor')], ['W', 300]];
        for (var i = 1; i <= 4; i++) a.push(['M', 'space@-' + (0.6 * i).toFixed(1), 220], ['C', n - i]);
        a.push(['W', 300], ['M', 'space@-2.4,-1', 400], ['C', Math.min(n - 4 - tx.indexOf('\n') - 1, tx.indexOf('\n'))], ['W', 700], ['M', 'space@-2.4', 400], ['C', n - 4], ['W', 600], ['U'], ['W', 1200]);
        return a;
      })()},
    {t: L('Znak z rohu klávesy', 'Character from the key corner'), d: L('Tah z písmene na mezerník napíše znak z jeho rohu: M → ?, N → !', 'A swipe from a letter to the space bar types its corner character: M → ?, N → !'),
      s: [['T', L('Jak se máš', 'How are you')], ['W', 600], ['D', 'm'], ['G', 'space', '?'], ['M', 'space', 480], ['W', 200], ['U'], ['T', L('Jak se máš? ', 'How are you? ')], ['W', 1000],
        ['D', 'n'], ['G', 'space', '!'], ['M', 'space', 520], ['W', 200], ['U'], ['T', L('Jak se máš?! ', 'How are you?! ')], ['W', 1600]]},
    {t: L('Smajlíci', 'Emoji'), d: L('V → H napíše :) a lišta nabídne 🙂. Napiš slovo jako pivo, srdce nebo smutný – smajlík se nabídne taky.', 'V → H types :) and the bar offers 🙂. Type a word like beer, heart or sad – an emoji is offered too.'),
      s: cat([['T', L('Ahoj ', 'Hi ')], ['W', 500], ['D', 'v'], ['G', 'h', ':)'], ['M', 'h', 480], ['W', 200], ['U'], ['T', L('Ahoj :)', 'Hi :)')], ['B', [':)', '🙂', '😊', '😉']], ['W', 1000]],
        tap('bar1'), [['T', L('Ahoj 🙂 ', 'Hi 🙂 ')], ['B', null], ['W', 700]], swipe(en ? 'beer' : 'pivo', 360),
        [['T', L('Ahoj 🙂 pivo', 'Hi 🙂 beer')], ['B', en ? ['beer', '🍺', '🍻', 'been'] : ['pivo', '🍺', '🍻', 'piva']], ['W', 1000]], tap('bar1'), [['T', L('Ahoj 🙂 🍺', 'Hi 🙂 🍺')], ['B', null], ['W', 1600]])},
    {t: L('Úpravy textu – klávesa [I]', 'Text editing – the [I] key'), d: L('Klepnutí na [I] otevře úpravy: šipky, Označit (šipky pak označují), Kopírovat, Vyjmout, Vložit, Zpět a Znovu.', 'Tapping [I] opens editing: arrows, Select (the arrows then select), Copy, Cut, Paste, Undo and Redo.'),
      s: cat([['T', hello], ['W', 500]], tap('sym'), [['L', 'edit'], ['W', 600]], tap('e:L'), [['C', hello.length - 1]], tap('e:L'), [['C', hello.length - 2]], tap('e:R'), [['C', hello.length - 1]], tap('e:R'), [['C', hello.length], ['W', 300]],
        tap('e:S'), [['H', 'e:S', 1]], tap('e:L'), [['S', hello.length - 1, hello.length]], tap('e:L'), [['S', hello.length - 2, hello.length]], tap('e:L'), [['S', hello.length - 3, hello.length], ['W', 400]],
        tap('e:C'), [['F', L('Zkopírováno', 'Copied')], ['W', 900]], tap('abc'), [['L', 'letters'], ['N'], ['W', 1200]])},
    {t: L('Označení víc řádků', 'Selecting several lines'), d: L('V úpravách podrž Označit a táhni prstem – text se označuje do stran po písmenech a nahoru či dolů po celých řádcích.', 'In editing, hold Select and slide – the text is selected sideways by letters and up or down by whole lines.'),
      s: cat([['T', t3], ['C', t3c], ['W', 500]], tap('sym'), [['L', 'edit'], ['W', 600], ['D', 'e:S'], ['H', 'e:S', 1], ['W', 300],
        ['M', 'e:S@-0.6', 420], ['S', t3w, t3c], ['W', 300], ['M', 'e:S@-0.6,-1', 480], ['S', t3p, t3c], ['W', 500], ['M', 'e:S@-0.9,-1.6', 480], ['S', 0, t3c], ['W', 900], ['U'], ['H', 'e:S', 0], ['W', 400]],
        tap('e:C'), [['F', L('Zkopírováno', 'Copied')], ['W', 900]], tap('abc'), [['L', 'letters'], ['N'], ['W', 1000]])},
    {t: L('Začátek a konec', 'Start and end'), d: L('Se zapnutým Označit: Začátek označí k začátku řádku, dalším ťuknutím k začátku textu. Konec pak označení prodlouží do konce řádku a textu.', 'With Select on: Start selects to the start of the line, another tap to the start of the text. End then extends it to the end of the line and text.'),
      s: cat([['T', t4], ['C', t4c], ['W', 500]], tap('sym'), [['L', 'edit'], ['W', 500]], tap('e:S'), [['H', 'e:S', 1]],
        tap('e:H'), [['S', t4l, t4c], ['F', L('Začátek řádku', 'Start of line')], ['W', 700]], tap('e:H'), [['S', 0, t4c], ['F', L('Začátek textu', 'Start of text')], ['W', 800]],
        tap('e:E'), [['S', 0, t4e], ['F', L('Konec řádku', 'End of line')], ['W', 700]], tap('e:E'), [['S', 0], ['F', L('Konec textu', 'End of text')], ['W', 1200]],
        tap('abc'), [['L', 'letters'], ['N'], ['W', 900]])}
  ];

  var CALC = [
    {t: L('Číselník', 'Number pad'), d: L('Podrž [I] a vyber číselník – velká čísla jako při volání, v rozích další znaky (podržením).', 'Hold [I] and choose the number pad – big digits like a phone dialer, more characters in the corners (hold a key).'),
      s: cat([['T', L('Tel: ', 'Phone: ')], ['W', 500], ['D', 'sym'], ['W', 500], ['O', 'sym', ['#pad', '#calc', '#sym']], ['M', 'pop0', 300], ['W', 400], ['U'], ['L', 'numpad'], ['W', 500]],
        tap('n:7'), [['T', L('Tel: 7', 'Phone: 7')]], tap('n:7'), [['T', L('Tel: 77', 'Phone: 77')]], tap('n:7'), [['T', L('Tel: 777', 'Phone: 777')]],
        tap('n:1'), [['T', L('Tel: 7771', 'Phone: 7771')]], tap('n:2'), [['T', L('Tel: 77712', 'Phone: 77712')]], tap('n:3'), [['T', L('Tel: 777123', 'Phone: 777123')], ['W', 500]],
        [['D', 'n:5'], ['W', 500], ['O', 'n:5', ['⁵', '⅕', '⅚', '⅝']], ['W', 1100], ['U'], ['T', L('Tel: 777123⁵', 'Phone: 777123⁵')], ['W', 1300]])},
    {t: L('Kalkulačka', 'Calculator'), d: L('Příklad se píše do lišty a výsledek se počítá hned. „→ Výsledek“ ho vloží do textu.', 'The expression goes into the bar and the result is calculated right away. "→ Result" inserts it into the text.'),
      s: cat([['T', L('Celkem: ', 'Total: ')], ['W', 500], ['D', 'sym'], ['W', 500], ['O', 'sym', ['#pad', '#calc', '#sym']], ['M', 'pop1', 300], ['W', 400], ['U'], ['L', 'calc'], ['K', '', ''], ['W', 500]],
        tap('c:1'), [['K', '1', '1']], tap('c:2'), [['K', '12', '12']], tap('c:*'), [['K', '12×', '']], tap('c:3'), [['K', '12×3', '36'], ['W', 700]],
        tap('c:='), [['T', L('Celkem: 36', 'Total: 36')], ['W', 1600]])},
    {t: L('Procenta a závorky', 'Percent and brackets'), d: L('200 + 10 % = 220. Klávesa ( ) sama pozná, jestli závorku otevřít, nebo zavřít.', '200 + 10 % = 220. The ( ) key knows whether to open or close a bracket.'),
      s: cat([['L', 'calc'], ['K', '', ''], ['W', 500]], tap('c:2'), [['K', '2', '2']], tap('c:0'), [['K', '20', '20']], tap('c:0'), [['K', '200', '200']], tap('c:+'), [['K', '200+', '']],
        tap('c:1'), [['K', '200+1', '201']], tap('c:0'), [['K', '200+10', '210']], tap('c:%'), [['K', '200+10%', '220'], ['W', 1000]],
        tap('c:C'), [['K', '', '']], tap('c:P'), [['K', '(', '']], tap('c:2'), [['K', '(2', '']], tap('c:+'), [['K', '(2+', '']], tap('c:3'), [['K', '(2+3', '']], tap('c:P'), [['K', '(2+3)', '5']],
        tap('c:*'), [['K', '(2+3)×', '']], tap('c:4'), [['K', '(2+3)×4', '20'], ['W', 1600]])},
    {t: L('Vědecká kalkulačka', 'Scientific calculator'), d: L('f(x) přepne na funkce: faktoriál, sin, cos, log, mocniny… 123 vrátí čísla. DEG / RAD přepíná stupně a radiány.', 'f(x) switches to functions: factorial, sin, cos, log, powers… 123 brings the digits back. DEG / RAD switches degrees and radians.'),
      s: cat([['L', 'calc'], ['K', '', ''], ['W', 500]], tap('c:5'), [['K', '5', '5'], ['W', 300]], tap('c:S'), [['L', 'sci'], ['K', '5', '5'], ['W', 500]],
        tap('s:!'), [['K', '5!', '120'], ['W', 1200]], tap('c:C'), [['K', '', '']], tap('s:s'), [['K', 'sin(', ''], ['W', 300]], tap('c:N'), [['L', 'calc'], ['K', 'sin(', ''], ['W', 300]],
        tap('c:3'), [['K', 'sin(3', '0,052']], tap('c:0'), [['K', 'sin(30', '0,5'], ['W', 1800]])}
  ];

  // nové ukázky: předpověď, jazyky, schránka
  function typeTaps(word, upto) { var a = []; for (var i = 0; i < word.length; i++) a = a.concat(tap(word[i]), [['T', upto + word.slice(0, i + 1)]]); return a; }
  var PRED = [
    {t: L('Návrh dalšího slova', 'Next word suggestion'), d: L('Po mezeře lišta nabídne, co obvykle následuje – stačí klepnout.', 'After a space the bar offers what usually comes next – just tap it.'),
      s: cat([['T', L('Dobré ', 'Good ')], ['B', en ? ['morning', 'night', 'luck'] : ['ráno', 'odpoledne', 'den']], ['W', 1200]], tap('bar0'),
        [['T', L('Dobré ráno ', 'Good morning ')], ['B', en ? ['everyone', 'to', 'and'] : ['všem', 'přeju', 'a']], ['W', 1000]], tap('bar0'),
        [['T', L('Dobré ráno všem ', 'Good morning everyone ')], ['B', null], ['W', 1600]])},
    {t: L('Oprava překlepu', 'Fixing a typo'), d: L('Při ťukání lišta ukáže napsané slovo i opravu. Zvýrazněná oprava se vloží mezerníkem.', 'While tapping, the bar shows what you typed and the fix. The highlighted fix is inserted with space.'),
      s: cat([['T', ''], ['W', 500]], typeTaps(en ? 'teh' : 'ahij', ''), [['B', en ? ['teh', 'the', 'ten'] : ['ahij', 'ahoj', 'ahojky'], 1], ['W', 1100]], tap('space'),
        [['T', L('Ahoj ', 'The ')], ['B', null], ['W', 1600]])}
  ];
  var LANG = [
    {t: L('Dva jazyky najednou', 'Two languages at once'), d: L('Zapni dva jazyky a piš bez přepínání – Anax zná slova z obou.', 'Turn on two languages and type without switching – Anax knows words from both.'),
      s: cat([['Y', en ? 'English · Español' : 'Čeština · English'], ['T', L('Zítra mám ', 'Hola ')], ['W', 600]], swipe(en ? 'amigo' : 'meeting', 320),
        [['T', L('Zítra mám meeting ', 'Hola amigo ')], ['B', en ? ['amigo', 'amigos', 'amino'] : ['meeting', 'meetingu', 'meetingy']], ['W', 900]], swipe(en ? 'how' : 'pak', 380),
        [['T', L('Zítra mám meeting pak ', 'Hola amigo how ')], ['B', null], ['W', 500]], swipe(en ? 'are' : 'deadline', 300),
        [['T', L('Zítra mám meeting pak deadline ', 'Hola amigo how are ')], ['W', 1600]])},
    {t: L('Nové slovo do slovníku', 'A new word for the dictionary'), d: L('Klepni v liště na neznámé slovo. Uprostřed ho přidáš do jazyka okolního textu, vpravo do druhého jazyka, vlevo do obou.', 'Tap an unknown word in the bar. The middle adds it to the language of the text around it, the right to the other language, the left to both.'),
      s: cat([['Y', en ? 'English · Español' : 'Čeština · English'], ['T', L('To je hustokrutý', 'That is fantabulous')], ['B', en ? ['fantabulous', 'fabulous', 'fantastic'] : ['hustokrutý', 'husto', 'krutý']], ['W', 1000]], tap('bar0'),
        [['P', en ? ['‹ + EN+ES', '+ EN: “fantabulous”', '+ ES ›'] : ['‹ + CS+EN', '+ CS: „hustokrutý“', '+ EN ›']], ['W', 1400]], tap('bar1'),
        [['P', null], ['B', null], ['F', L('Přidáno: CS', 'Added: EN')], ['T', L('To je hustokrutý ', 'That is fantabulous ')], ['W', 1800]])},
    {t: L('Hindština', 'Hindi'), d: L('Píšeš latinkou (Hinglish) a v textu se objeví dévanágarí: namaste → नमस्ते. Nebo zůstaň u latinky.', 'Type in Latin letters (Hinglish) and get Devanagari: namaste → नमस्ते. Or stay with Latin letters.'),
      s: cat([['Y', 'Hindi'], ['T', ''], ['W', 600]], swipe('namaste', 300), [['T', 'नमस्ते '], ['B', ['नमस्ते', 'नमस्कार', 'namaste']], ['W', 900]],
        swipe('kaise', 340), [['T', 'नमस्ते कैसे '], ['B', ['कैसे', 'कैसी', 'kaise']], ['W', 800]], swipe('ho', 420), [['T', 'नमस्ते कैसे हो '], ['B', ['हो', 'हैं', 'ho']], ['W', 1800]])}
  ];
  var CLIPS = [L('Ahoj, jak se máš?', 'Hi, how are you?'), 'anaxkeyboard@gmail.com', L('Nákup: chleba, mléko, máslo', 'Shopping: bread, milk, butter'), L('Sraz v 18:00 u kina', 'Meet at 6 pm at the cinema')];
  var CLIP = [
    {t: L('Historie schránky', 'Clipboard history'), d: L('Podrž Enter a vyber schránku: posledních 30 zkopírovaných textů. Klepnutím vložíš, špendlíkem připneš. Hesla se nikdy neukládají.', 'Hold Enter and pick the clipboard: your last 30 copied texts. Tap to paste, pin to keep. Passwords are never stored.'),
      s: [['T', 'E-mail: '], ['W', 600], ['D', 'enter'], ['W', 550], ['O', 'enter', ['#emoji', '#clip']], ['W', 400], ['M', 'pop1', 380], ['W', 400], ['U'], ['Q', CLIPS], ['W', 1100],
        ['D', 'clip1'], ['W', 130], ['U'], ['W', 150], ['Q', null], ['T', 'E-mail: anaxkeyboard@gmail.com'], ['W', 1800]]}
  ];
  var VOICE = [
    {t: L('Diktování', 'Dictation'), d: L('Podrž Anax a vyber mikrofon. Mluv – text se píše rovnou. Velký zelený kruh diktování ukončí, vpravo přepneš model.', 'Hold Anax and pick the microphone. Speak – the text appears right away. The big green circle stops, the models are on the right.'),
      s: (function () {
        var words = L('Ahoj, zítra se uvidíme v kavárně.', 'Hi, see you tomorrow at the café.').split(' '), a = [['T', ''], ['W', 500], ['D', 'star'], ['W', 600], ['O', 'star', ['#mic', '#set', '#size']], ['W', 700], ['U'], ['V', 1], ['W', 700], ['V', 2]];
        for (var i = 1; i <= words.length; i++) a.push(['T', words.slice(0, i).join(' ')], ['W', 420]);
        a.push(['V', 1], ['W', 500], ['D', 'vstop'], ['W', 140], ['U'], ['V', 0], ['T', words.join(' ') + ' '], ['W', 1800]);
        return a;
      })()}
  ];

  // ------------------------------------------------------------ motivy (barvy jako předvolby v aplikaci: pozadí, klávesy, speciální, písmo, zvýraznění)
  function caption(box, i) {
    var c = box.querySelector('.gcap'), n = box.querySelectorAll('.gnames li');
    if (c && n[i]) c.textContent = n[i].textContent;
  }
  function hx(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
  function mix(a, b, t) { a = hx(a); b = hx(b); return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(a[i] * (1 - t) + b[i] * t); }).join(',') + ')'; }
  function themeVars(bg, key, sp, tx, ac) {
    return {background: bg, 'border-color': mix(bg, tx, 0.12), '--dk-g': ac, '--dk-key': key, '--dk-spec': sp, '--dk-tx': tx, '--dk-mut': mix(key, tx, 0.55),
      '--dk-field': mix(bg, tx, 0.07), '--dk-bar': mix(bg, tx, 0.3), '--dk-pop': mix(key, tx, 0.12), '--dk-op': mix(bg, ac, 0.28), '--dk-hl': mix(key, ac, 0.45),
      '--dk-sel': mix(bg, ac, 0.4), '--dk-finger': tx};
  }
  var PRESETS = [['#1B1C1F', '#3A3C42', '#2A2C31', '#F2F3F5', '#9CCC65'], ['#E8EFE3', '#FFFFFF', '#D3DDCB', '#1D261B', '#7CB342'],
    ['#000000', '#1C1C1E', '#111113', '#F2F3F5', '#9CCC65'], ['#17181B', '#34363C', '#25272B', '#F2F3F5', '#4FC3F7'],
    ['#0F0F10', '#2B2B2E', '#1D1D20', '#F2F3F5', '#F5A623'], ['#1A1724', '#353047', '#26222F', '#F1EEF8', '#B39DDB']];
  // slovo v textu, cesta tahu (bez diakritiky), lišta
  var TWORDS = en ? [['green', 'green', ['green', 'greed', 'greet']], ['light', 'light', ['light', 'lights', 'fight']], ['black', 'black', ['black', 'back', 'blank']],
      ['blue', 'blue', ['blue', 'blur', 'clue']], ['orange', 'orange', ['orange', 'oranges', 'range']], ['purple', 'purple', ['purple', 'purpose', 'puzzle']]]
    : [['zelená', 'zelena', ['zelená', 'zelený', 'zelené']], ['světlá', 'svetla', ['světlá', 'světla', 'světlý']], ['černá', 'cerna', ['černá', 'černý', 'cena']],
      ['modrá', 'modra', ['modrá', 'modrý', 'moudrá']], ['oranžová', 'oranzova', ['oranžová', 'oranžový', 'oranžové']], ['fialová', 'fialova', ['fialová', 'fialový', 'fialky']]];
  var THEMES = PRESETS.map(function (c, i) {
    var w = TWORDS[i];
    return {vars: themeVars.apply(null, c), s: cat([['T', ''], ['B', null], ['W', 300]], swipe(w[1], 280), [['T', w[0] + ' '], ['B', w[2]], ['W', 1300]])};
  });

  // ------------------------------------------------------------ velikost a rozložení: skutečná klávesnice ve výřezu obrazovky, velikosti se samy střídají
  function SizeDemo(box) {
    var svg = document.createElementNS(NS, 'svg');
    var KH = 8.6 + 4 * RH, HF = Math.round(KH * 1.42);             // výška klávesnice, výška výřezu
    svg.setAttribute('viewBox', '-2 -2 104 ' + (HF + 4)); svg.setAttribute('class', 'gsvg');
    box.querySelector('.gview').appendChild(svg);
    function el(n, a, p) { var e = document.createElementNS(NS, n); for (var q in a) setA(e, q, a[q]); (p || svg).appendChild(e); return e; }
    // výřez obrazovky (aplikace nad klávesnicí)
    el('rect', {x: 0, y: 0, width: 100, height: HF, rx: 3, fill: 'var(--dk-field)'});
    [[8, 46], [15, 64], [22, 38]].forEach(function (l) { el('rect', {x: 6, y: l[0], width: l[1], height: 2.4, rx: 1.2, fill: 'var(--dk-mut)', opacity: 0.35}); });
    var shadow = el('rect', {rx: 3, fill: '#000', opacity: 0});
    var bg = el('rect', {rx: 2, fill: 'var(--dk-kbg)'});
    var handle = el('rect', {width: 14, height: 1.8, rx: 0.9, fill: 'var(--dk-mut)', opacity: 0});
    var grips = [el('rect', {width: 12, height: 1.8, rx: 0.9, fill: G, opacity: 0})];
    var gBar = el('g', {}), gL = el('g', {}), gR = el('g', {});
    // lišta návrhů
    var words = en ? ['wings', 'wide', 'fold'] : ['křídla', 'široká', 'složit'];
    words.forEach(function (w, i) {
      var t = el('text', {x: 16.7 + i * 33.3, y: 5.4, fill: i ? 'var(--dk-tx)' : G, 'font-size': 4, 'text-anchor': 'middle', 'font-weight': i ? 400 : 700}, gBar); t.textContent = w;
      if (i) el('rect', {x: i * 33.3, y: 1.6, width: 0.3, height: 4.2, fill: 'var(--dk-bar)'}, gBar);
    });
    var spA, spB, spF;
    // klávesy písmen; podle středu klávesy do levé nebo pravé poloviny (rozdělená klávesnice)
    LAYERS.letters.forEach(function (row, ri) {
      var x = 0, y = 8.6 + ri * RH;
      row.forEach(function (q) {
        var w = q.w * 10;
        if (q.id !== '_pad') {
          var p = x + w / 2 < 50 ? gL : gR;
          var fill = q.kind === 2 ? G : q.kind ? SPEC : KEY;
          if (q.id === 'space') { // mezerník přes střed: v rozdělené klávesnici půlka vlevo, půlka vpravo
            el('rect', {x: x + 0.6, y: y + 0.6, width: 50 - x - 0.9, height: RH - 2.2, rx: 1.8, fill: fill}, gL);
            el('rect', {x: 50.3, y: y + 0.6, width: x + w - 50.9, height: RH - 2.2, rx: 1.8, fill: fill}, gR);
            spF = el('rect', {x: 49, y: y + 0.6, width: 2, height: RH - 2.2, fill: fill}, gL);
          } else
          el('rect', {x: x + 0.6, y: y + 0.6, width: w - 1.2, height: RH - 2.2, rx: 1.8, fill: fill}, p);
          if (q.kind === 3) { var sv = el('svg', {x: x + 1.5, y: y + 1, width: w - 3, height: RH - 4, viewBox: '12 18 84 72'}, p); sv.innerHTML = DRAGON; }
          else {
            var t = el('text', {x: x + w / 2, y: y + 8.4, fill: q.kind === 2 ? '#10140c' : TX, 'text-anchor': 'middle', 'font-size': q.lab.length > 4 ? 3.4 : 5.2}, p);
            t.textContent = q.lab;
            if (q.id === 'space') { spA = t; spB = el('text', {x: (50 + x + w) / 2, y: y + 8.4, fill: TX, 'text-anchor': 'middle', 'font-size': 3.4, opacity: 0}, gR); spB.textContent = q.lab; }
            if (HINT[q.id]) { var h = el('text', {x: x + w - 2.3, y: y + 3.9, fill: MUT, 'font-size': 2.8, 'text-anchor': 'middle'}, p); h.textContent = HINT[q.id]; }
          }
        }
        x += w;
      });
    });
    // rozložení: x, y (spodní okraj od spodu výřezu), šířka, výška (násobek), mezera uprostřed, plovoucí
    var L5 = [{x: 0, b: 0, w: 100, h: 1, gap: 0, fl: 0, gr: 0}, {x: 0, b: 0, w: 100, h: 1.3, gap: 0, fl: 0, gr: 1},
      {x: 11, b: 9, w: 78, h: 0.82, gap: 0, fl: 0, gr: 1}, {x: 0, b: 0, w: 100, h: 0.9, gap: 30, fl: 0, gr: 0},
      {x: 13, b: 26, w: 74, h: 0.8, gap: 0, fl: 1, gr: 0}];
    var cur = 0, from = L5[0], t0 = performance.now(), MOVE = 750, HOLD = 2000, raf;
    function lerp(a, b, f) { var o = {}; for (var q in a) o[q] = a[q] + (b[q] - a[q]) * f; return o; }
    function tf(e, x, y, sx, sy) { e.setAttribute('transform', 'translate(' + x + ',' + y + ') scale(' + sx + ',' + sy + ')'); }
    function draw(l) {
      var H = KH * l.h, Y = HF - l.b - H, sx = (l.w - l.gap) / 100, sy = l.h;
      setA(bg, 'x', l.x); setA(bg, 'y', Y); setA(bg, 'width', l.w); setA(bg, 'height', H);
      setA(shadow, 'x', l.x + 0.6); setA(shadow, 'y', Y + 1.4); setA(shadow, 'width', l.w); setA(shadow, 'height', H); setA(shadow, 'opacity', 0.25 * l.fl);
      setA(handle, 'x', l.x + l.w / 2 - 7); setA(handle, 'y', Y - 3.2); setA(handle, 'opacity', l.fl);
      setA(grips[0], 'x', l.x + l.w / 2 - 6); setA(grips[0], 'y', Y - 0.9); setA(grips[0], 'opacity', l.gr);
      var sp = Math.min(1, l.gap / 30); setA(spA, 'opacity', 1 - sp); setA(spF, 'opacity', 1 - sp); setA(spB, 'opacity', sp);
      tf(gBar, l.x, Y, l.w / 100, sy); tf(gL, l.x, Y, sx, sy); tf(gR, l.x + l.gap, Y, sx, sy);
    }
    function frame(now) {
      var e = now - t0, f = Math.min(1, e / MOVE), k2 = f * f * (3 - 2 * f);
      draw(lerp(from, L5[cur], k2));
      if (e > MOVE + HOLD) go(cur + 1, true);
      raf = requestAnimationFrame(frame);
    }
    var dots = box.querySelector('.gdots');
    L5.forEach(function (_, i) { var b = document.createElement('button'); b.setAttribute('aria-label', (i + 1) + ''); b.onclick = function () { go(i); }; dots.appendChild(b); });
    function go(i, keep) {
      from = keep ? L5[cur] : lerp(from, L5[cur], Math.min(1, (performance.now() - t0) / MOVE));
      cur = (i + L5.length) % L5.length; t0 = performance.now();
      [].forEach.call(dots.children, function (b, j) { b.className = j === cur ? 'on' : ''; });
      caption(box, cur);
    }
    box.querySelector('.gprev').onclick = function () { go(cur - 1); };
    box.querySelector('.gnext').onclick = function () { go(cur + 1); };
    caption(box, 0); dots.children[0].className = 'on';
    var vis = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      var v = es[0].isIntersecting;
      if (v && !vis) { vis = true; t0 = performance.now(); raf = requestAnimationFrame(frame); } else if (!v) { vis = false; cancelAnimationFrame(raf); }
    }).observe(box);
    raf = requestAnimationFrame(frame);
  }

  var GROUPS = {swipe: [GEST[0], GEST[1], GEST[2], GEST[9]], predict: PRED,
    edit: [GEST[3], GEST[4], GEST[5], GEST[6], GEST[7], GEST[8], GEST[11], GEST[12], GEST[13]],
    emoji: [GEST[10]], themes: THEMES, langs: LANG, voice: VOICE, clip: CLIP, calc: CALC};
  [].forEach.call(document.querySelectorAll('.gdemo[data-demo]'), function (b) {
    var g = GROUPS[b.getAttribute('data-demo')];
    var d = b.getAttribute('data-demo');
    if (d === 'size') { new SizeDemo(b); return; }
    if (g) new Demo(b, g, d === 'calc' ? 5 : 4, true);
  });
})();
