/* Excelsior - avvio (excelsiorgdr.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Si carica per primo dal riquadro "in cima": prepara i dati salvati, il tema e l'ingresso riservato. */
(function () {
  /* I dati salvati nel browser prendono il prefisso "exc:", cosi' non si mescolano con quelli
     di altri forum sulle pagine condivise di msg.forumfree.it */
  try {
    var P = /^(wg|al|olf)[-_]/, S = Storage.prototype;
    ['getItem', 'setItem', 'removeItem'].forEach(function (m) {
      var o = S[m];
      S[m] = function (k) {
        var a = [].slice.call(arguments);
        if (typeof k === 'string' && P.test(k)) a[0] = 'exc:' + k;
        return o.apply(this, a);
      };
    });
  } catch (e) {}
  var H = document.documentElement;
  /* segnale per la base di emergenza in "Colori e stili": la grafica completa e' arrivata */
  H.classList.add('olf-skin', 'exc-skin');
  /* tema: notte (predefinito) o giorno */
  try { if (localStorage.getItem('wg-theme') === 'light') H.classList.add('wg-light'); } catch (e) {}
  /* ingresso riservato: chi non ha un account vede solo questa schermata */
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add('al-locked');
  var css = document.createElement('style');
  css.textContent =
    '#al-gate{display:none}' +
    'html.al-locked body>*:not(#al-gate){display:none!important}' +
    'html.al-locked body{overflow:hidden!important;padding:0!important}' +
    'html.al-locked body::before,html.al-locked body::after{content:none!important}' +
    'html.al-locked #al-gate{display:flex;position:fixed;inset:0;z-index:9;align-items:center;justify-content:center;padding:24px;overflow:hidden;background:#060607;font-family:Jost,"Segoe UI",Arial,sans-serif;color:#e9e8e5}' +
    '#al-gate .eg-bg{position:absolute;inset:-2%;background:url("https://images.unsplash.com/photo-1649267883103-f6ad38563bea?w=2000&q=60&auto=format&fit=crop") center/cover no-repeat;filter:grayscale(1) brightness(.42) contrast(1.15)}' +
    '#al-gate .eg-veil{position:absolute;inset:0;background:radial-gradient(ellipse 60% 70% at 50% 50%,rgba(6,6,7,.2),rgba(6,6,7,.92) 80%)}' +
    '#al-gate .eg-ring{position:absolute;left:50%;top:50%;width:620px;height:620px;margin:-310px 0 0 -310px;border-radius:50%;border:1px solid rgba(255,255,255,.14);box-shadow:0 0 0 40px rgba(255,255,255,.015),0 0 0 41px rgba(255,255,255,.08)}' +
    '#al-gate .eg-ring::before{content:"";position:absolute;inset:-14px;border-radius:50%;background:conic-gradient(from 210deg,#c8202f 0 22deg,transparent 22deg 300deg,#c8202f 300deg 306deg,transparent 306deg);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 2px));mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 2px))}' +
    '#al-gate .al-box{position:relative;width:100%;max-width:520px;text-align:center;padding:40px 40px 30px}' +
    '#al-gate .al-mark{display:inline-block;margin:0 0 22px;padding:7px 11px 6px;background:#c8202f;font:600 15px/1 Oswald,"Arial Narrow",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#fff}' +
    '#al-gate .al-k{margin:0 0 8px;font:400 10px/1 "Space Mono",monospace;letter-spacing:.24em;text-transform:uppercase;color:rgba(255,255,255,.6)}' +
    '#al-gate h1{margin:0 0 14px;padding-left:.2em;font:500 72px/1 "Bodoni Moda",Didot,Georgia,serif;letter-spacing:.2em;text-transform:uppercase;background:linear-gradient(180deg,#fff 0,#ececee 36%,#9a9aa0 50%,#626268 52%,#c9c9ce 72%,#fff 100%);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '#al-gate p{margin:0 auto 26px;max-width:420px;font:italic 400 20px/1.5 "Cormorant Garamond",Georgia,serif;color:rgba(255,255,255,.85)}' +
    '#al-gate .al-actions{display:flex;gap:10px;justify-content:center}' +
    '#al-gate a.al-btn{flex:1;max-width:200px;display:inline-block;padding:14px 16px 13px;font:500 12px/1 Oswald,"Arial Narrow",sans-serif;letter-spacing:.24em;text-transform:uppercase;text-decoration:none;border:1px solid rgba(255,255,255,.4);color:#fff;background:rgba(6,6,7,.4);transition:background .2s,border-color .2s}' +
    '#al-gate a.al-btn.is-main{background:#c8202f;border-color:#c8202f}' +
    '#al-gate a.al-btn:hover{border-color:#fff}' +
    '#al-gate small{display:block;margin-top:24px;font:400 9.5px/1.5 "Space Mono",monospace;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.5)}' +
    '@media (max-width:560px){#al-gate h1{font-size:42px;letter-spacing:.12em}#al-gate .eg-ring{width:420px;height:420px;margin:-210px 0 0 -210px}}';
  document.head.appendChild(css);
  var g = document.createElement('div');
  g.id = 'al-gate';
  g.innerHTML = '<div class="eg-bg"></div><div class="eg-veil"></div><div class="eg-ring"></div><div class="al-box"><div class="al-mark">Excelsior</div>' +
    '<div class="al-k">Terra-616 &middot; New York &middot; l&rsquo;alba dell&rsquo;Era degli Eroi</div>' +
    '<h1>Excelsior</h1>' +
    '<p>Eroi, villain e tutto quello che sta in mezzo. Accedi con il tuo account ForumFree, oppure registrati, per entrare in scena.</p>' +
    '<div class="al-actions"><a class="al-btn is-main" href="/?act=Login">Accedi</a>' +
    '<a class="al-btn" href="https://accounts.forumfree.it/?act=Reg&amp;cid=1089899">Registrati</a></div>' +
    '<small>gdr play by forum &middot; universo Marvel &middot; personaggi canon</small></div>';
  b.appendChild(g);
})();
