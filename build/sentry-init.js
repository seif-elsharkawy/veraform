/* Error reporting, before the app's own scripts so that a throw on the first
   render is still reported.

   The SDK itself is not in the page: Sentry's loader script fetches it, which
   keeps 358 KB off a page that is opened on a phone. The loader leaves a stub
   behind that queues init until the real SDK lands; the few errors that can be
   thrown in that gap are held here and handed over when it does.

   It only starts on the deployed page. A copy opened from disk, a local server
   or the smoke suite must not spend the project's quota or mix its errors with
   a reader's. And it carries no personal data - no form values, no dose
   entries, no address - because the page's whole job is someone's formulation
   work. */
(function(){
  try{
    var host=(window.location&&location.hostname)||'';
    if(!/^seif-elsharkawy\.github\.io$/i.test(host)) return;
    if(!window.Sentry||typeof window.Sentry.init!=='function') return;
    var early=[], ready=false;
    window.addEventListener('error',function(e){
      try{ if(!ready&&early.length<5) early.push(e); }catch(x){}
    });
    window.Sentry.init({
      dsn:'https://373b2eeb7f0f1f3229339015794c0a8e@o4512664224727040.ingest.us.sentry.io/4512664231018496',
      release:'veraform@__VF_RELEASE__',
      environment:'production',
      sendDefaultPii:false,
      tracesSampleRate:0,
      maxBreadcrumbs:30,
      /* error monitoring only: no session tracking, no replay, no logs */
      integrations:function(defs){
        return (defs||[]).filter(function(i){
          var n=String((i&&i.name)||'');
          return n!=='BrowserSession'&&n!=='Replay'&&n!=='BrowserReplay'&&n!=='BrowserLogs';
        });
      },
      beforeSend:function(ev){
        try{
          /* the reader's state lives in the URL hash (#api=...&dose=...): the
             path is enough to know which page, the fragment is theirs */
          if(ev&&ev.request){
            if(ev.request.url) ev.request.url=String(ev.request.url).split('#')[0].split('?')[0];
            delete ev.request.query_string;
            delete ev.request.data;
          }
          if(ev&&ev.user) delete ev.user;
          if(ev&&ev.extra) delete ev.extra;
        }catch(e){}
        return ev;
      }
    });
    if(typeof window.Sentry.onLoad==='function'){
      window.Sentry.onLoad(function(api){
        ready=true;
        try{
          var s=api||window.Sentry;
          early.forEach(function(e){ s.captureException((e&&e.error)||(e&&e.message)||'unknown error'); });
        }catch(x){}
        early.length=0;
      });
    }else{ ready=true; }
  }catch(e){}
})();
