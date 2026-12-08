/* Anax Keyboard – ukázky na webu: videa vyrobená přímo z kódu klávesnice (stejné jako průvodce v aplikaci).
   media/<jazyk>/<id>.mp4 + .jpg (náhled); jazyk bez vlastních videí → anglicky.
   Úvod: galerie – obrázek klávesnice 2 s, ztmavení, náhledy promo videí po 2 s; ▶ přehraje celé video. */
(function () {
  var MEDIA = ['cs', 'en'];                                   // jazyky, pro které jsou videa (přidat po vyrobení dalších)
  var lang = (document.documentElement.lang || 'en').split('-')[0];
  var ML = MEDIA.indexOf(lang) >= 0 ? lang : 'en';
  var base = '../media/' + ML + '/';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function onVisible(el, cb) {
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    new IntersectionObserver(function (es) { cb(es[0].isIntersecting); }, {threshold: 0.25}).observe(el);
  }

  // ------------------------------------------------------------ ukázky funkcí (karusel videí)
  [].forEach.call(document.querySelectorAll('.gdemo[data-v]'), function (box) {
    var ids = box.getAttribute('data-v').split(/\s+/), names = box.querySelectorAll('.gnames li');
    var view = box.querySelector('.gview'), dots = box.querySelector('.gdots'), cap = box.querySelector('.gcap');
    var v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'none';
    v.className = 'gvid';
    view.appendChild(v);
    var cur = 0, vis = false;
    ids.forEach(function (id, i) {
      var b = document.createElement('button'); b.setAttribute('aria-label', (i + 1) + '');
      if (names[i]) b.title = names[i].textContent;
      b.onclick = function () { go(i, true); }; dots.appendChild(b);
    });
    function go(i, play) {
      cur = (i + ids.length) % ids.length;
      v.poster = base + ids[cur] + '.jpg';
      v.src = base + ids[cur] + '.mp4';
      if (cap) cap.textContent = names[cur] ? names[cur].textContent : '';
      [].forEach.call(dots.children, function (b, j) { b.className = j === cur ? 'on' : ''; });
      if ((play || vis) && !reduce) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    }
    v.addEventListener('ended', function () { if (ids.length > 1) go(cur + 1); else { v.currentTime = 0; v.play(); } });
    box.querySelector('.gprev').onclick = function () { go(cur - 1, true); };
    box.querySelector('.gnext').onclick = function () { go(cur + 1, true); };
    var sx = null;
    box.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, {passive: true});
    box.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1), true);
    });
    if (ids.length < 2) { box.querySelector('.gprev').style.visibility = box.querySelector('.gnext').style.visibility = 'hidden'; dots.style.display = 'none'; }
    go(0);
    onVisible(box, function (on) {
      vis = on;
      if (on && !reduce) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
    });
  });

  // ------------------------------------------------------------ úvodní galerie
  var gal = document.querySelector('.hgal');
  if (gal) {
    var hb = gal.querySelector('.hbox'), sl = [].slice.call(gal.querySelectorAll('.hs')), playBtn = gal.querySelector('.hplay');
    var i = 0, timer = null, running = false, open = false;
    function vid(s) { return s.querySelector('video'); }
    function show(k) {
      var s = sl[k], v = vid(s);
      s.classList.add('on');
      hb.classList.toggle('vid', !!v);
      if (v) {
        if (!v.src) v.src = v.getAttribute('data-src');
        try { v.currentTime = 0; } catch (e) {}
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      }
    }
    function step() {
      if (!running || open) return;
      var old = sl[i];
      old.classList.remove('on');                 // ztmavení
      hb.classList.remove('vid');
      timer = setTimeout(function () {
        var v = vid(old); if (v) v.pause();
        i = (i + 1) % sl.length;
        show(i);
        timer = setTimeout(step, 2000 + 450);
      }, 450);
    }
    function start() { if (running || sl.length < 2 || reduce) return; running = true; timer = setTimeout(step, 2000); }
    function stop() { running = false; clearTimeout(timer); }
    onVisible(gal, function (on) { if (on) start(); else stop(); });

    // ▶ = celé video přes celou obrazovku (YouTube, nebo soubor)
    playBtn.onclick = function () {
      var s = sl[i]; if (!vid(s)) return;
      stop(); open = true;
      var yt = s.getAttribute('data-yt'), full = s.getAttribute('data-full');
      var lb = document.createElement('div'); lb.className = 'hlb';
      var x = document.createElement('button'); x.className = 'hlbx'; x.setAttribute('aria-label', 'Close'); x.textContent = '×';
      var m;
      if (yt) {
        m = document.createElement('iframe');
        m.src = 'https://www.youtube-nocookie.com/embed/' + yt + '?autoplay=1&rel=0&modestbranding=1';
        m.allow = 'autoplay; fullscreen; picture-in-picture'; m.setAttribute('allowfullscreen', '');
      } else {
        m = document.createElement('video'); m.controls = true; m.autoplay = true; m.playsInline = true;
        m.src = full || vid(s).getAttribute('data-src');
      }
      lb.appendChild(m); lb.appendChild(x); document.body.appendChild(lb);
      function close() {
        if (document.fullscreenElement) { try { document.exitFullscreen(); } catch (e) {} }
        lb.remove(); open = false; document.removeEventListener('keydown', esc); start();
      }
      function esc(e) { if (e.key === 'Escape') close(); }
      x.onclick = close; lb.onclick = function (e) { if (e.target === lb) close(); };
      document.addEventListener('keydown', esc);
      try { if (lb.requestFullscreen) lb.requestFullscreen().catch(function () {}); } catch (e) {}
      document.addEventListener('fullscreenchange', function fc() { if (!document.fullscreenElement) { document.removeEventListener('fullscreenchange', fc); if (open) close(); } });
    };
  }
})();
