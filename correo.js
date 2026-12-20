/* Correo: al dar clic en el correo se elige cómo escribir (Gmail, Outlook, app de correo o copiar) */
(function () {
  'use strict';
  var links = [].slice.call(document.querySelectorAll('a[href^="mailto:"]'));
  if (!links.length) return;

  var css = document.createElement('style');
  css.textContent =
    '.mailpick{position:absolute;z-index:200;min-width:220px;padding:6px 0;background:var(--surface,#F8F8F5);color:var(--ink,#373838);' +
    'border:1px solid var(--line,#D3D4CF);font:400 1rem/1.3 var(--jost,sans-serif);box-shadow:0 8px 24px rgba(0,0,0,.14)}' +
    '.mailpick[hidden]{display:none}' +
    '.mailpick a,.mailpick button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:0 18px;border:0;background:none;' +
    'color:inherit;font:inherit;text-align:left;text-decoration:none;cursor:pointer}' +
    '.mailpick a:hover,.mailpick button:hover,.mailpick a:focus-visible,.mailpick button:focus-visible{background:var(--ph,#E0E1DC);outline:none}' +
    '.mailpick small{display:block;padding:8px 18px 6px;color:var(--muted,#5C5E5E);font-size:.8rem;letter-spacing:.12em;text-transform:uppercase}';
  document.head.appendChild(css);

  var T = {
    es: { t: 'Escribir con', g: 'Gmail', o: 'Outlook', a: 'App de correo', c: 'Copiar correo', ok: 'Correo copiado', s: 'Contacto desde tu portafolio' },
    en: { t: 'Write with', g: 'Gmail', o: 'Outlook', a: 'Mail app', c: 'Copy email', ok: 'Email copied', s: 'Contact from your portfolio' }
  };
  var box = document.createElement('div');
  box.className = 'mailpick';
  box.hidden = true;
  box.setAttribute('role', 'menu');
  document.body.appendChild(box);
  var from = null;

  function close(back) {
    if (box.hidden) return;
    box.hidden = true;
    if (from) from.setAttribute('aria-expanded', 'false');
    if (back && from) from.focus();
  }

  function open(a) {
    var to = a.getAttribute('href').replace(/^mailto:/, '').split('?')[0];
    var t = T[(document.documentElement.lang || 'es').slice(0, 2)] || T.es;
    var su = encodeURIComponent(t.s), e = encodeURIComponent(to);
    box.innerHTML =
      '<small></small>' +
      '<a role="menuitem" target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to=' + e + '&su=' + su + '">' + t.g + '</a>' +
      '<a role="menuitem" target="_blank" rel="noopener" href="https://outlook.live.com/mail/0/deeplink/compose?to=' + e + '&subject=' + su + '">' + t.o + '</a>' +
      '<a role="menuitem" href="mailto:' + to + '?subject=' + su + '">' + t.a + '</a>' +
      '<button type="button" role="menuitem">' + t.c + '</button>';
    box.querySelector('small').textContent = t.t;
    var copy = box.querySelector('button');
    copy.addEventListener('click', function () {
      function done() { copy.textContent = t.ok; setTimeout(function () { close(true); }, 900); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(to).then(done, fallback);
      else fallback();
      function fallback() {
        var i = document.createElement('input'); i.value = to; document.body.appendChild(i); i.select();
        try { document.execCommand('copy'); } catch (err) {}
        document.body.removeChild(i); done();
      }
    });
    [].slice.call(box.querySelectorAll('a')).forEach(function (x) { x.addEventListener('click', function () { close(false); }); });

    box.hidden = false;
    from = a;
    a.setAttribute('aria-expanded', 'true');
    var r = a.getBoundingClientRect(), w = box.offsetWidth;
    var left = Math.min(Math.max(8, r.left), document.documentElement.clientWidth - w - 8);
    var top = r.bottom + 8;
    if (top + box.offsetHeight > innerHeight && r.top - box.offsetHeight - 8 > 0) top = r.top - box.offsetHeight - 8;
    box.style.left = left + scrollX + 'px';
    box.style.top = top + scrollY + 'px';
    box.querySelector('a').focus({ preventScroll: true });
  }

  links.forEach(function (a) {
    a.setAttribute('aria-haspopup', 'menu');
    a.setAttribute('aria-expanded', 'false');
    a.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      if (!box.hidden && from === a) close(false); else open(a);
    });
  });
  document.addEventListener('click', function (ev) { if (!box.contains(ev.target)) close(false); });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') close(true); });
  window.addEventListener('resize', function () { close(false); });
})();
