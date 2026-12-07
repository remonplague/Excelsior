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
  /* tema: lato villain (notte, predefinito) o lato eroi (giorno) */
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
    'html.al-locked #al-gate{display:flex;position:fixed;inset:0;z-index:9;align-items:center;justify-content:center;padding:24px;overflow:hidden;background:radial-gradient(120% 80% at 50% 110%,#3b1f5c 0,#1a1030 45%,#0e0818 100%);font-family:Outfit,"Segoe UI",Arial,sans-serif;color:#e9e2f7}' +
    '#al-gate .eg-orbit{position:absolute;left:50%;top:50%;width:1100px;height:420px;margin:-210px 0 0 -550px;border:1px solid rgba(194,245,144,.18);border-radius:50%;transform:rotate(-14deg)}' +
    '#al-gate .eg-orbit.b{width:820px;height:300px;margin:-150px 0 0 -410px;border-color:rgba(167,123,255,.22);transform:rotate(12deg)}' +
    '#al-gate .eg-orbit i{position:absolute;top:50%;left:-5px;width:10px;height:10px;border-radius:50%;background:#c2f590;box-shadow:0 0 16px #9be15d}' +
    '#al-gate .eg-stars{position:absolute;inset:0;background-image:radial-gradient(1.5px 1.5px at 12% 22%,#fff,transparent),radial-gradient(1px 1px at 72% 16%,#fff,transparent),radial-gradient(1.5px 1.5px at 86% 64%,#e9e2f7,transparent),radial-gradient(1px 1px at 28% 78%,#fff,transparent),radial-gradient(1px 1px at 52% 40%,#c2f590,transparent),radial-gradient(1.5px 1.5px at 6% 58%,#a77bff,transparent);opacity:.8}' +
    '#al-gate .eg-city{position:absolute;left:0;right:0;bottom:0;height:34%;background:linear-gradient(180deg,transparent,#0e0818 80%),repeating-linear-gradient(90deg,#160d27 0 38px,#1b1130 38px 64px,#140b23 64px 92px);clip-path:polygon(0 60%,4% 60%,4% 30%,9% 30%,9% 52%,14% 52%,14% 12%,16% 12%,17% 0,18% 12%,20% 12%,20% 46%,27% 46%,27% 26%,33% 26%,33% 56%,40% 56%,40% 18%,45% 18%,45% 40%,52% 40%,52% 8%,55% 8%,55% 44%,62% 44%,62% 24%,69% 24%,69% 54%,76% 54%,76% 14%,80% 14%,80% 38%,88% 38%,88% 22%,94% 22%,94% 50%,100% 50%,100% 100%,0 100%)}' +
    '#al-gate .al-box{position:relative;width:100%;max-width:480px;text-align:center;padding:46px 38px 30px;background:linear-gradient(180deg,rgba(255,255,255,.09),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.16);border-radius:28px;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 30px 80px rgba(0,0,0,.5);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}' +
    '#al-gate .al-mark{display:flex;justify-content:center;margin:0 0 12px;color:#c2f590;filter:drop-shadow(0 0 12px rgba(155,225,93,.5))}' +
    '#al-gate h1{margin:0 0 8px;font:800 46px/1 Unbounded,"Arial Black",sans-serif;letter-spacing:-.01em;background:linear-gradient(180deg,#fff 0,#e6dcff 38%,#9d86d8 50%,#fff 56%,#d8ccff 100%);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '#al-gate .al-sub{margin:0 0 18px;font:600 12px/1.4 Outfit,sans-serif;letter-spacing:.08em;color:#c2f590}' +
    '#al-gate p{margin:0 0 24px;font:italic 400 18px/1.55 Fraunces,Georgia,serif;color:#e1d8f3}' +
    '#al-gate .al-actions{display:flex;gap:10px;justify-content:center}' +
    '#al-gate a.al-btn{flex:1;display:inline-block;padding:14px 16px 13px;font:600 14px/1 Outfit,sans-serif;text-decoration:none;border:1px solid rgba(255,255,255,.25);border-radius:999px;color:#fff;background:rgba(255,255,255,.06);transition:transform .2s,border-color .2s}' +
    '#al-gate a.al-btn.is-main{background:linear-gradient(180deg,rgba(255,255,255,.5),rgba(255,255,255,0) 52%),#9be15d;border-color:#c2f590;color:#14091f;box-shadow:0 10px 26px rgba(155,225,93,.35)}' +
    '#al-gate a.al-btn:hover{transform:translateY(-2px);border-color:#c2f590}' +
    '#al-gate small{display:block;margin-top:20px;font:500 12px/1.5 Outfit,sans-serif;color:#a596c8}';
  document.head.appendChild(css);
  var g = document.createElement('div');
  g.id = 'al-gate';
  g.innerHTML = '<div class="eg-stars"></div><div class="eg-orbit"><i></i></div><div class="eg-orbit b"></div><div class="eg-city"></div><div class="al-box"><div class="al-mark"><svg viewBox="0 0 40 40" width="58" height="58" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="20" cy="20" r="7.5"/><ellipse cx="20" cy="20" rx="17" ry="6.5" transform="rotate(-24 20 20)"/><path d="M31 6.5l1.2 3.3 3.3 1.2-3.3 1.2L31 15.5l-1.2-3.3-3.3-1.2 3.3-1.2z" fill="currentColor" stroke="none"/></svg></div>' +
    '<h1>Excelsior</h1>' +
    '<div class="al-sub">L&rsquo;alba dell&rsquo;Era degli Eroi &middot; New York</div>' +
    '<p>Eroi, villain e tutto quello che sta in mezzo. Accedi con il tuo account ForumFree, oppure registrati, per entrare in scena.</p>' +
    '<div class="al-actions"><a class="al-btn is-main" href="/?act=Login">Accedi</a>' +
    '<a class="al-btn" href="https://accounts.forumfree.it/?act=Reg&amp;cid=1089899">Registrati</a></div>' +
    '<small>gdr play by forum &middot; universo Marvel &middot; personaggi canon</small></div>';
  b.appendChild(g);
})();
