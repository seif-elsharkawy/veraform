/* ---------------------------------------------------------------------------
   FIRESTORE LOADER (proof of concept)

   The formulation records this page shows are read from Firestore when the
   page loads, instead of from the <script id="data"> block baked into the file.

   What it does, in order:
     1. reads every document in the "formulas" collection,
     2. puts those records into the page's own #data block (so the rest of the
        page — the list, the card, the search index, the sources — runs exactly
        as it does today, with no other change),
     3. then loads the application code (poc-app.js), which parses #data at
        startup as it always has.

   Everything else stays in the page: the excipient reference, the source
   records, the registered-product data, the coating table, the drafts and the
   calculation engine. Only the formulation records moved.

   A small panel in the corner says where the records came from, so a
   screenshot carries its own evidence.
   --------------------------------------------------------------------------- */
(function () {
  'use strict';

  var FB = {
    apiKey: "AIzaSyDuOuwNd2pd2f27wMavPYIt2WNy5nm7oGA",
    authDomain: "veraform-5dc23.firebaseapp.com",
    projectId: "veraform-5dc23",
    storageBucket: "veraform-5dc23.firebasestorage.app",
    messagingSenderId: "590555890361",
    appId: "1:590555890361:web:9bc5ea1376bd4cb93f9168"
  };
  var SDK = 'https://www.gstatic.com/firebasejs/12.7.0/';
  var SITE_KEY = '6Le1n04uAAAAACa30QqIixWD9IuTTILJq_Jisf6l';  /* same App Check key as the live page */
  var COLLECTION = 'formulas';
  var APP_SRC = 'poc-app.js';

  var box = document.createElement('div');
  box.id = 'fspoc';
  box.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:99999;' +
    'font:11.5px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;background:#12232e;color:#e8f6ff;' +
    'border:1px solid #3f7d8c;border-left:4px solid #d9a441;border-radius:8px;padding:8px 11px;' +
    'max-width:330px;box-shadow:0 6px 20px rgba(0,0,0,.3)';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function say(html, colour) {
    box.innerHTML = html;
    if (colour) box.style.borderLeftColor = colour;
    if (!box.parentNode && document.body) document.body.appendChild(box);
  }
  function clock() {
    var d = new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }

  /* Firestore refuses an array whose elements are arrays, and a few record fields
     are rows of cells (record.formula is [[...], [...]], record.methods too). Those
     are stored as a one-key map {_vfa: [...]} and turned back into arrays here, so
     what reaches the page is byte-for-byte the record the page shipped with. */
  function decode(v) {
    if (Array.isArray(v)) return v.map(decode);
    if (v && typeof v === 'object') {
      var k = Object.keys(v);
      if (k.length === 1 && k[0] === '_vfa' && Array.isArray(v._vfa)) return v._vfa.map(decode);
      var o = {};
      for (var i = 0; i < k.length; i++) o[k[i]] = decode(v[k[i]]);
      return o;
    }
    return v;
  }

  function bakedCount() {
    try { return (JSON.parse(document.getElementById('data').textContent) || []).length; }
    catch (e) { return -1; }
  }

  function boot() {
    var s = document.createElement('script');
    s.src = APP_SRC;
    s.onerror = function () {
      say('<b>Firestore proof of concept</b><br>' + esc(APP_SRC) + ' did not load', '#c0392b');
    };
    document.body.appendChild(s);
  }

  (async function () {
    var t0 = Date.now();
    say('<b>Firestore proof of concept</b><br>reading records from ' +
      esc(FB.projectId + '/' + COLLECTION) + ' \u2026');
    var recs = [], err = null;

    try {
      var mods = await Promise.all([
        import(SDK + 'firebase-app.js'),
        import(SDK + 'firebase-app-check.js'),
        import(SDK + 'firebase-firestore.js')
      ]);
      var appMod = mods[0], acMod = mods[1], fsMod = mods[2];

      /* One default app for the whole page: the trial-result form further down
         calls getApp() and initializeAppCheck() itself, so it finds this one and
         reuses its App Check instance instead of creating a second. */
      var app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(FB);
      try {
        acMod.initializeAppCheck(app, {
          provider: new acMod.ReCaptchaEnterpriseProvider(SITE_KEY),
          isTokenAutoRefreshEnabled: true
        });
      } catch (e) { /* already initialised on this app: fine */ }

      var db = fsMod.getFirestore(app);
      var snap = await fsMod.getDocs(fsMod.collection(db, COLLECTION));

      snap.forEach(function (d) {
        var r = decode(d.data() || {});
        var meta = r._meta || {};
        delete r._meta;
        r.__order = (meta.order == null ? 1e9 : meta.order);
        recs.push(r);
      });
      recs.sort(function (a, b) { return a.__order - b.__order; });
      recs.forEach(function (r) { delete r.__order; });
    } catch (e) {
      err = e;
    }

    var baked = bakedCount();
    document.getElementById('data').textContent = JSON.stringify(recs);

    if (err) {
      say('<b>Firestore proof of concept</b><br>read failed: ' + esc(err && err.message || err) +
        '<br>records in the page\u2019s own JSON block: ' + baked, '#c0392b');
    } else {
      say('<b>Firestore proof of concept</b><br>' +
        '<b>' + recs.length + '</b> records read from ' + esc(FB.projectId + '/' + COLLECTION) +
        ' in ' + (Date.now() - t0) + ' ms at ' + clock() +
        '<br>records in the page\u2019s own JSON block: ' + baked +
        '<br><span style="opacity:.7">' + recs.map(function (r) { return esc(r.id); }).join(', ') + '</span>',
        '#2f9e6b');
    }

    window.__FSPOC = { projectId: FB.projectId, collection: COLLECTION, records: recs, error: err };
    boot();
  })();
})();
