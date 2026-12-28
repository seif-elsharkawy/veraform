/* ---------------------------------------------------------------------------
   FIRESTORE LOADER (proof of concept)

   The records this page shows are read from Firestore when the page loads. If
   Firestore does not answer within two seconds, or the read fails, the page
   renders the snapshot built into the file instead. It never goes blank and it
   never waits on the network without saying so.

   Order of events:
     1. the snapshot in the #data block is read straight away (it is the copy
        the build wrote, see build/formulas-snapshot.json);
     2. a card says the records are being read from Firestore and that the
        built-in copy will be used in two seconds;
     3. whichever arrives first wins: Firestore, or the two-second timeout;
     4. the page's own application code (poc-app.js) is loaded, and it parses
        #data exactly as it always has.

   ?firestore=off on the URL skips step 2 and goes straight to the snapshot, so
   the fallback can be shown without waiting for a real outage.

   A small panel in the corner says where the records came from, so a screenshot
   carries its own evidence.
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
  /* The drafts module is appended as its own script and cannot see inside this
     closure, but it needs the same key and the same app config: App Check is
     per app instance, the instance built here covers only this page's own app,
     and an app without the app's id gets no App Check token at all (the token
     exchange asks for apps/undefined). Both are published for it here rather
     than written out a second time. */
  try { window.__vfAppCheckSiteKey = SITE_KEY; } catch (e) {}
  try { window.__vfAppConfig = FB; } catch (e) {}
  var COLLECTION = 'formulas';
  var APP_SRC = 'poc-app.js';
  var TIMEOUT_MS = 2000;
  /* how long a read may still be on its way before the page says anything about
     it. A cold read takes 3 to 4.5 seconds; past this, it is not slow, it is
     stuck, and the visitor deserves the sentence. */
  var GRACE_MS = 12000;
  var OFF = /(\?|&)firestore=off\b/.test(location.search);
  /* The corner panel and the reading card are evidence for the people who
     maintain this tool, not something a formulator should have to read. They
     appear only when the URL asks for them (?debug=1); with the flag present
     they behave exactly as they always have. Without it a visitor sees
     nothing about milliseconds, and gets one plain sentence only if the read
     actually failed. */
  var DEBUG = /(\?|&)debug=1\b/.test(location.search);

  var box = document.createElement('div');
  box.id = 'fspoc';
  box.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:99999;' +
    'font:11.5px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;background:#12232e;color:#e8f6ff;' +
    'border:1px solid #3f7d8c;border-left:4px solid #d9a441;border-radius:8px;padding:8px 11px;' +
    'max-width:340px;box-shadow:0 6px 20px rgba(0,0,0,.3)';

  var card = document.createElement('div');
  card.id = 'fsload';
  card.style.cssText = 'position:fixed;left:50%;top:46%;transform:translate(-50%,-50%);z-index:99998;' +
    'font:13px/1.6 system-ui,-apple-system,Segoe UI,sans-serif;background:#12232e;color:#e8f6ff;' +
    'border:1px solid #3f7d8c;border-radius:10px;padding:14px 18px;max-width:420px;' +
    'box-shadow:0 10px 30px rgba(0,0,0,.35);text-align:center';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function mount(el) { if (!DEBUG) return; if (!el.parentNode && document.body) document.body.appendChild(el); }
  function say(html, colour) {
    if (!DEBUG) return;
    box.innerHTML = html;
    if (colour) box.style.borderLeftColor = colour;
    mount(box);
  }
  /* one plain sentence, for a visitor, when the read failed outright */
  function visitorNotice(text) {
    if (DEBUG) return;
    var el = document.getElementById('fsnotice');
    if (!el) {
      el = document.createElement('div');
      el.id = 'fsnotice';
      el.style.cssText = 'margin:0 0 10px;padding:8px 12px;border:1px solid #e3d5b4;background:#fdf8ec;' +
        'border-radius:8px;font:12.5px/1.5 system-ui,-apple-system,Segoe UI,sans-serif;color:#6b5416';
      var host = document.querySelector('main') || document.body;
      host.insertBefore(el, host.firstChild);
    }
    el.textContent = text;
  }
  /* the visitor's one sentence, removed when the live records land */
  function visitorClear() {
    var el = document.getElementById('fsnotice');
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }
  function clock() {
    var d = new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }
  function count(list) { return (list && list.length) || 0; }

  /* The copy the build wrote into this file. */
  function snapshot() {
    try { return JSON.parse(document.getElementById('data').textContent) || []; }
    catch (e) { return []; }
  }

  /* The build is the source for every record it ships. A stored copy of a
     shipped record is never used, however new it is: recency is not a test this
     page makes, and a check on it is how a stored copy printed over the build.
     Firestore is read for what the build does not ship - the records a reader
     adds - and for nothing else. The stored documents are left where they are:
     nothing is deleted or migrated, so a revert of this file is the rollback. */
  function merge(snap, stored) {
    var ids = {};
    (snap || []).forEach(function (r) { if (r && r.id != null) ids[r.id] = 1; });
    var out = (snap || []).slice();
    var added = 0, ignored = 0;
    (stored || []).forEach(function (r) {
      if (!r || r.id == null) return;
      if (ids[r.id]) { ignored++; return; }
      ids[r.id] = 1;
      out.push(r);
      added++;
    });
    return { records: out, added: added, ignored: ignored };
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

  function boot() {
    if (card.parentNode) card.parentNode.removeChild(card);
    var s = document.createElement('script');
    /* the page can carry its own application code in a text/plain block (the
       single-file build does) or load it from a file beside it (the proof of
       concept does); either way it runs after the records are settled */
    var inline = document.getElementById('appsrc');
    if (inline) {
      s.textContent = inline.textContent;
    } else {
      s.src = APP_SRC;
      s.onerror = function () {
        say('<b>Firestore</b><br>' + esc(APP_SRC) + ' did not load', '#c0392b');
      };
    }
    document.body.appendChild(s);
  }

  function readFirestore() {
    /* App Check is enforced for reads on this project: a read without a token
       comes back refused, and the refusal arrives late enough that the page has
       already fallen back. So the token is not optional - but the wait for it
       is, and the two downloads it needs do not have to be sequential. The app
       and App Check modules load first, the token exchange starts at once, and
       the Firestore module downloads while that exchange is in flight. */
    return Promise.all([
      import(SDK + 'firebase-app.js'),
      import(SDK + 'firebase-app-check.js')
    ]).then(function (mods) {
      var appMod = mods[0], acMod = mods[1];
      var app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(FB);
      var inst = null;
      try {
        inst = acMod.initializeAppCheck(app, {
          provider: new acMod.ReCaptchaEnterpriseProvider(SITE_KEY),
          isTokenAutoRefreshEnabled: true
        });
      } catch (e) { /* already initialised on this app: fine */ }
      /* The owner view reads the same project over REST and has to carry the
         same App Check token. It cannot initialise App Check itself: this is the
         app's one instance, and a second initialisation throws, which left the
         owner's read going out with a sign-in token and no App Check token, and
         being refused as "Permission denied on the service". So the instance is
         published here, for whoever needs a token next. */
      try {
        window.__vfAppCheckGetToken = function (force) {
          if (!inst || !acMod.getToken) return Promise.resolve(null);
          return acMod.getToken(inst, !!force)
            .then(function (r) { return (r && r.token) ? r.token : null; })
            .catch(function () { return null; });
        };
      } catch (e) {}
      var tokenP = (inst && acMod.getToken) ? acMod.getToken(inst).catch(function () { return null; }) : Promise.resolve(null);
      return import(SDK + 'firebase-firestore.js').then(function (fsMod) {
        var db = fsMod.getFirestore(app);
        return tokenP.then(function () {
          return fsMod.getDocs(fsMod.collection(db, COLLECTION));
        }).then(function (snap) {
        var recs = [];
        snap.forEach(function (d) {
          var r = decode(d.data() || {});
          var meta = r._meta || {};
          delete r._meta;
          r.__order = (meta.order == null ? 1e9 : meta.order);
          recs.push(r);
        });
          recs.sort(function (a, b) { return a.__order - b.__order; });
          recs.forEach(function (r) { delete r.__order; });
          return recs;
        });
      });
    });
  }

  function timeout(ms) {
    return new Promise(function (_, reject) {
      setTimeout(function () { reject(new Error('Firestore did not answer within ' + (ms / 1000).toFixed(1) + ' s')); }, ms);
    });
  }

  /* the three downloads below are the first thing the page does: they are
     started before the card is built, so they overlap with the browser's own
     work instead of queueing behind it */
  var PRE = null;
  function preload() {
    if (!PRE) {
      try {
        ['https://www.gstatic.com', 'https://firestore.googleapis.com'].forEach(function (h) {
          var l = document.createElement('link');
          l.rel = 'preconnect'; l.href = h; l.crossOrigin = 'anonymous';
          document.head.appendChild(l);
        });
      } catch (e) {}
      PRE = true;
    }
  }

  (function () {
    var snap = snapshot();
    var t0 = Date.now();
    preload();
    var done = false;
    var settled = false;
    var graceTimer = null;
    var fsPromise;

    if (OFF) {
      card.innerHTML = '<b>The Firestore read is switched off for this view</b><br>' +
        'Showing the ' + count(snap) + ' records built into this page, as it would if the ' +
        'database were unreachable.';
      mount(card);
      window.__FSPOC = { projectId: FB.projectId, collection: COLLECTION, source: 'snapshot', records: snap };
      setTimeout(function () {
        boot();
        setTimeout(function () {
          say('<b>Firestore proof of concept</b><br>the Firestore read is switched off for this view ' +
            '(<code>?firestore=off</code>)<br><b>showing the ' + count(snap) +
            ' records built into this page</b>', '#d9a441');
        }, 900);
      }, 600);
      return;
    }

    card.innerHTML = '<b>Reading formulation records from Firestore</b><br>' +
      '<span style="opacity:.8">' + esc(FB.projectId + '/' + COLLECTION) + '</span><br>' +
      '<span style="opacity:.7">If it does not answer in ' + (TIMEOUT_MS / 1000).toFixed(0) +
      ' s, this page uses its own copy of the ' + count(snap) + ' records.</span>';
    mount(card);
    say('<b>Firestore proof of concept</b><br>asking ' + esc(FB.projectId + '/' + COLLECTION) + ' \u2026');

    fsPromise = readFirestore();
    Promise.race([fsPromise, timeout(TIMEOUT_MS)]).then(function (recs) {
      done = true;
      settled = true;
      if (graceTimer) { clearTimeout(graceTimer); graceTimer = null; }
      var ms = Date.now() - t0;
      if (recs && recs.length) {
        var m = merge(snap, recs);
        document.getElementById('data').textContent = JSON.stringify(m.records);
        say('<b>Firestore proof of concept</b><br><b>' + recs.length + '</b> records read from ' +
          esc(FB.projectId + '/' + COLLECTION) + ' in ' + ms + ' ms at ' + clock() +
          '<br>' + m.added + ' added to the ' + count(snap) + ' built-in records; ' +
          m.ignored + ' stored copies of shipped records ignored',
          '#2f9e6b');
        window.__FSPOC = { projectId: FB.projectId, collection: COLLECTION, source: 'firestore+snapshot', records: m.records, stored: recs.length, added: m.added, ignored: m.ignored, ms: ms };
      } else {
        say('<b>Firestore proof of concept</b><br>Firestore answered with no records; showing the ' +
          count(snap) + ' built-in records', '#d9a441');
        window.__FSPOC = { projectId: FB.projectId, collection: COLLECTION, source: 'snapshot', records: snap };
      }
      boot();
    }, function (err) {
      done = true;
      var ms = Date.now() - t0;
      say('<b>Firestore proof of concept</b><br>Firestore did not answer in ' + ms + ' ms: ' +
        esc(err && err.message || err) + '<br><b>showing the ' + count(snap) +
        ' records built into this page</b>', '#d9a441');
      window.__FSPOC = { projectId: FB.projectId, collection: COLLECTION, source: 'snapshot', records: snap, error: String(err && err.message || err) };

      /* the page is showing the copy stored with it while the live records are
         still on their way: one plain sentence, in the page's own voice, and it
         goes as soon as they arrive */
      /* this is the failure branch, so the read is not "still loading": it did
         not answer. A visitor's first screen read that as a page that was broken
         and might never finish, when the truth is that the page is complete and
         the database is the thing that did not reply. */
      /* The read is slow here, not broken: it was allowed two seconds and a cold
         one takes three to four and a half. This used to say "the database did
         not answer" on every visit and take it back a second later, which is a
         warning about nothing. The page paints with its own copy quietly, and
         the sentence waits for a read that is genuinely stuck. */
      boot();
      graceTimer = setTimeout(function () {
        if (settled) return;
        visitorNotice('These records are the copy built into this page. The database has not answered yet, so they may not be the newest versions; everything on the page works from them.');
      }, GRACE_MS);
      /* If the read lands after the page has already started, say so and leave the
         page alone: swapping the records under an open calculation is worse than a
         stale banner. */
      fsPromise.then(function (late) {
        settled = true;
        if (graceTimer) { clearTimeout(graceTimer); graceTimer = null; }
        /* The read was slow, not broken. The records it returns are the live
           ones, so they are swapped in rather than discarded: a cold read takes
           3 to 4.5 seconds and the first paint is allowed two, which used to
           mean the database never reached the page at all. */
        if (!done) return;
        var lm = merge(snap, late);
        var swapped = false;
        try { swapped = !!(window.__vfSwapRecords && window.__vfSwapRecords(lm.records)); } catch (e) { swapped = false; }
        if (swapped) {
          visitorClear();
          say('<b>Firestore proof of concept</b><br><b>' + count(late) + '</b> records read from ' +
            esc(FB.projectId + '/' + COLLECTION) + ' in ' + (Date.now() - t0) + ' ms at ' + clock() +
            '<br>' + lm.added + ' added to the ' + count(snap) + ' built-in records; ' + lm.ignored +
            ' stored copies of shipped records ignored; the merged list has replaced the built-in copy on the page', '#2f9e6b');
          window.__FSPOC = { projectId: FB.projectId, collection: COLLECTION, source: 'firestore-late+snapshot', records: lm.records, stored: count(late), added: lm.added, ignored: lm.ignored, ms: Date.now() - t0 };
        } else {
          /* the records came back but the page could not take them: say that
             plainly rather than claiming either source */
          visitorNotice('These records are the copy built into this page. The database answered, but the page could not take its records.');
          say('<b>Firestore proof of concept</b><br>Firestore answered after ' + (Date.now() - t0) +
            ' ms with ' + count(late) + ' records, but the page could not swap them in. ' +
            '<b>Showing the ' + count(snap) + ' built-in records.</b>', '#c0392b');
          window.__FSPOC = { projectId: FB.projectId, collection: COLLECTION, source: 'snapshot', records: snap, error: 'late records could not be swapped in' };
        }
      }, function (lateErr) {
        settled = true;
        if (graceTimer) { clearTimeout(graceTimer); graceTimer = null; }
        visitorNotice('These records are the copy built into this page. The database could not be reached, so they may not be the newest versions.');
        /* a refusal used to be swallowed here, which made a broken read look
           like a slow one. If Firestore says no, the panel has to say so. */
        say('<b>Firestore proof of concept</b><br>the read was refused after ' +
          (Date.now() - t0) + ' ms: ' + esc(String((lateErr && lateErr.message) || lateErr).slice(0, 160)) +
          '<br><b>showing the ' + count(snap) + ' records built into this page</b>', '#c0392b');
      });
    });
  })();
})();
