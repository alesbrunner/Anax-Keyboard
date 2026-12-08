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
    v.className = 'gvid'; v.disablePictureInPicture = true; v.setAttribute('disablepictureinpicture', ''); v.setAttribute('disableremoteplayback', '');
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
    var hd = gal.querySelector('.hdots');
    var i = 0, timer = null, running = false, open = false, busy = false, FADE = 900, HOLD = 2000;
    function vid(s) { return s.querySelector('video'); }
    function load(k) { var v = vid(sl[k]); if (v && !v.src) { v.preload = 'auto'; v.src = v.getAttribute('data-src'); v.load(); } }
    function ready(v, cb) {                       // počkej, až je video připravené (max 1,5 s), ať je vidět i rozsvícení
      if (!v || v.readyState >= 3) { cb(); return; }
      var done = false, t = setTimeout(go, 1500);
      function go() { if (done) return; done = true; clearTimeout(t); v.removeEventListener('canplay', go); cb(); }
      v.addEventListener('canplay', go);
    }
    sl.forEach(function (s, k) {
      var b = document.createElement('button'); b.setAttribute('aria-label', (k + 1) + '');
      b.onclick = function () { if (k !== i) to(k, true); }; hd.appendChild(b);
    });
    function dots() { [].forEach.call(hd.children, function (b, k) { b.className = k === i ? 'on' : ''; }); }
    function to(k, user) {
      if (busy) return; busy = true; clearTimeout(timer);
      var old = sl[i];
      old.classList.remove('on'); hb.classList.remove('vid');          // ztmavení
      i = k; dots(); load(k);
      setTimeout(function () {
        var ov = vid(old); if (ov) ov.pause();
        var s = sl[k], v = vid(s);
        ready(v, function () {
          if (v) { try { v.currentTime = 0; } catch (e) {} var p = v.play(); if (p && p.catch) p.catch(function () {}); }
          s.classList.add('on'); hb.classList.toggle('vid', !!v);         // rozsvícení
          busy = false;
          load((k + 1) % sl.length);
          if (running && !open) timer = setTimeout(next, FADE + HOLD);
        });
      }, FADE);
    }
    function next() { if (running && !open) to((i + 1) % sl.length); }
    function start() { if (running || sl.length < 2 || reduce) return; running = true; load(1); timer = setTimeout(next, HOLD); }
    function stop() { running = false; clearTimeout(timer); }
    dots();
    if (sl.length < 2) hd.style.display = 'none';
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
        m = document.createElement('video'); m.controls = true; m.disablePictureInPicture = true; m.autoplay = true; m.playsInline = true;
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
