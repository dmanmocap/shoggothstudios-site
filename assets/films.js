(function () {
  var works = [].slice.call(document.querySelectorAll('.work'));
  var films = works.map(function (w) { return w.querySelector('.film'); });
  var root = document.documentElement;
  function current() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function shutAll() {
    works.forEach(function (w) {
      var box = w.querySelector('.filmbox');
      if (box.classList.contains('fill')) { box.classList.remove('fill'); w.querySelector('.film').pause(); w.querySelector('.big').focus(); }
    });
    root.classList.remove('noscroll');
    if (current()) { var x = document.exitFullscreen || document.webkitExitFullscreen; if (x) { var r = x.call(document); if (r && r.catch) r.catch(function () {}); } }
  }
  works.forEach(function (w, n) {
    var film = films[n], stage = w.querySelector('.filmbox'), shut = w.querySelector('.shut');
    film.addEventListener('play', function () { films.forEach(function (f) { if (f !== film) f.pause(); }); });
    w.querySelector('.big').addEventListener('click', function () {
      var p = film.play(); if (p && p.catch) p.catch(function () {});
      /* The film fills the window first. Some browsers never answer a full screen request, so it cannot wait for one. */
      stage.classList.add('fill'); root.classList.add('noscroll'); shut.focus();
      var go = stage.requestFullscreen || stage.webkitRequestFullscreen;
      if (go) { try { var r = go.call(stage); if (r && r.catch) r.catch(function () {}); } catch (e) {} }
    });
    shut.addEventListener('click', shutAll);
  });
  function changed() { if (!current()) shutAll(); }
  document.addEventListener('fullscreenchange', changed);
  document.addEventListener('webkitfullscreenchange', changed);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shutAll(); });
})();
