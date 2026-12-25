// Weihnachtsaktion XMAS26 (−20 %): an vom 01.12.2026 bis 06.01.2027 nach Browserzeit,
// danach von selbst aus. Vorschau vorher: Seite mit ?aktion aufrufen.
// Laeuft ohne defer im <head>, damit beim Laden nichts nachrutscht.
(function () {
  var d = new Date(), t = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  if ((t < 20261201 || t > 20270106) && !/[?&]aktion/.test(location.search)) return;
  document.documentElement.classList.add('xmas-an');
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[href*="checkout.dodopayments.com"]:not([href*="pdt_0Nur4gkrez4xIDLEuw9A8"])').forEach(function (a) {
      a.href += '&discountCode=XMAS26';
    });
  });
})();
