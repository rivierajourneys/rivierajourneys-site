/* RIVIERA JOURNEYS - ships.js (2026-12-28)
 * Cruise schedules: a tap on a ship opens a line under it with the excursion
 * price and ready-made links that already carry the ship and the date. */
(function () {
  var tb = document.querySelector('[data-cruise-schedule]');
  if (!tb) return;
  var cannes = location.pathname.indexOf('cannes') !== -1;
  var port = cannes ? 'Cannes' : 'Villefranche-sur-Mer';
  var routes = cannes ? '/shore-excursions/cannes' : '/shore-excursions/villefranche';
  var M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var css = document.createElement('style');
  css.textContent =
    '.ship-btn{font:inherit;color:inherit;background:none;border:0;padding:0;text-align:left;cursor:inherit;text-decoration:underline;text-decoration-color:var(--terra);text-decoration-thickness:1px;text-underline-offset:4px}' +
    '.ship-btn:focus-visible{outline:1px solid var(--terra);outline-offset:4px}' +
    '.month-row.is-open td{border-bottom-color:transparent}' +
    '.month-row.ship-ask td{background:var(--parch);padding:18px 16px 20px;border-left:2px solid var(--terra)}' +
    '.ship-ask p{font-family:var(--body);font-size:16px;font-weight:500;line-height:1.6;color:var(--slate);margin:0 0 14px}' +
    '.ship-ask-links{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center}' +
    '.ship-ask-links a{font-family:var(--sans);font-size:11px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--terra);padding:12px 0;text-decoration:none}' +
    '.ship-ask-links a:first-child{background:var(--terra);color:#fff;padding:13px 20px}';
  document.head.appendChild(css);

  function info(row) {
    var h = row;
    while (h && !h.classList.contains('month-header')) h = h.previousElementSibling;
    var year = h && (h.textContent.match(/20\d\d/) || [])[0];
    var d = (row.querySelector('.td-date').textContent || '').trim().split(/\s+/);
    var m = M.indexOf((d[1] || '').slice(0, 3));
    if (!year || m < 0) return null;
    return { ship: row.querySelector('.td-ship').textContent.trim(), day: d[0] + ' ' + d[1] + ' ' + year,
      iso: year + '-' + ('0' + (m + 1)).slice(-2) + '-' + ('0' + parseInt(d[0], 10)).slice(-2) };
  }
  function close() {
    var o = tb.querySelector('.ship-ask');
    if (!o) return null;
    var r = o.previousElementSibling;
    r.classList.remove('is-open');
    r.querySelector('.ship-btn').setAttribute('aria-expanded', 'false');
    o.parentNode.removeChild(o);
    return r;
  }
  function link(href, text) {
    var a = document.createElement('a');
    a.href = href; a.textContent = text;
    return a;
  }
  function open(row) {
    var x = info(row);
    if (!x) return;
    var tr = document.createElement('tr'), td = document.createElement('td'), p = document.createElement('p'), l = document.createElement('div');
    tr.className = 'month-row ship-ask';
    td.colSpan = 5;
    p.textContent = 'Ashore from ' + x.ship + ' on ' + x.day + '? A private excursion is \u20ac800 per vehicle, up to seven guests, planned around the hours of your ship.';
    l.className = 'ship-ask-links';
    var wa = link('https://wa.me/33669962272?text=' + encodeURIComponent('Hello, we arrive in ' + port + ' on ' + x.ship + ', ' + x.day + '. We would like a private shore excursion.'), 'Ask on WhatsApp');
    wa.target = '_blank'; wa.rel = 'noopener';
    l.appendChild(wa);
    l.appendChild(link('/book/shore-excursion?port=' + encodeURIComponent(port) + '&ship=' + encodeURIComponent(x.ship) + '&date=' + x.iso, 'Send a request'));
    l.appendChild(link(routes, 'See the routes'));
    td.appendChild(p); td.appendChild(l); tr.appendChild(td);
    row.classList.add('is-open');
    row.querySelector('.ship-btn').setAttribute('aria-expanded', 'true');
    row.parentNode.insertBefore(tr, row.nextSibling);
    if (window.rjHit) window.rjHit('ship');
  }
  Array.prototype.forEach.call(tb.querySelectorAll('.month-row .td-ship'), function (c) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'ship-btn'; b.textContent = c.textContent.trim();
    b.setAttribute('aria-expanded', 'false');
    c.textContent = ''; c.appendChild(b);
  });
  tb.addEventListener('click', function (e) {
    var row = e.target.closest && e.target.closest('.month-row');
    if (!row || row.classList.contains('ship-ask')) return;
    if (close() !== row) open(row);
  });
  var hint = document.getElementById('shipHint');
  if (hint) hint.hidden = false;
})();
