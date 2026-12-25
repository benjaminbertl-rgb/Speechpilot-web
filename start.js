// Startseite: Diktat-Vorfuehrung und Leiste zum Ausprobieren. Ohne Skript steht der fertige Text da.
(function () {
  var buehne = document.querySelector('.buehne'), feld = buehne.querySelector('.feld'), cursor = feld.querySelector('.cursor'),
      knopf = buehne.querySelector('.fuss button'), takt;
  function diktieren() {
    clearInterval(takt);
    var w = feld.querySelectorAll('span:not(.cursor)'), i = 0;
    feld.prepend(cursor);
    w.forEach(function (s) { s.classList.remove('da'); });
    buehne.classList.add('spricht');
    takt = setInterval(function () {
      if (i < w.length) { w[i].classList.add('da'); w[i++].after(cursor); return; }
      clearInterval(takt); buehne.classList.remove('spricht');
    }, 150);   // rund 4 Sekunden, unter der 5-Sekunden-Grenze fuer Bewegung ohne Pausenknopf
  }
  knopf.hidden = false;
  knopf.addEventListener('click', diktieren);
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) diktieren();

  var leiste = document.querySelector('.leiste');
  leiste.hidden = false;
  leiste.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var dd = leiste.querySelectorAll('.karte')[b.classList.contains('p') ? 1 : 0].querySelectorAll('dd')[+b.dataset.f];
    dd.textContent = b.textContent; dd.className = 'neu';
  });
})();
