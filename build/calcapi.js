/* The calculation server.
 *
 * The percentage allocation is not done in this page. The page sends the
 * record weight and the row masses to the Worker and shows what comes back.
 * While the answer is in flight, or when the Worker cannot answer at all
 * (network, 429, 500, timeout), the page keeps the record's stored figures and
 * says so. It never falls back to computing the column itself and never prints
 * a number it did not receive.
 *
 * What leaves the page: the record weight and the row masses. No record data,
 * no sources, nothing that identifies anyone.
 */
(function(){
  var CALC_URL='https://veraform-calc.eseif033.workers.dev/calc/allocation';
  var CALC_KEY='vf_0747a17e1b8f2bed4c55a9539473898f';
  var TIMEOUT_MS=8000;
  var cache={};   /* key -> {state:'pending'|'ok'|'error', result, error} */
  var inFlight=0;

  function keyFor(weight,masses){
    return String(weight)+'|'+masses.map(function(m){ return (m==null?'-':String(m)); }).join(',');
  }

  function ask(weight,masses){
    var w=Number(weight);
    if(!(w>0)||!masses||!masses.length) return null;
    var key=keyFor(w,masses);
    var entry=cache[key];
    /* an error is not a result: it is retried after a short cooldown rather than
       pinned for the rest of the session, which is what left a weight and row
       combination with no number until the page was reloaded */
    if(entry&&entry.state==='error'&&(Date.now()-(entry.failedAt||0))>30000){ delete cache[key]; entry=null; }
    if(entry) return entry;
    entry={state:'pending',result:null,error:null};
    cache[key]=entry;
    inFlight++;
    var ctl=null;
    try{ if(typeof AbortController!=='undefined') ctl=new AbortController(); }catch(e){}
    var timer=setTimeout(function(){ if(ctl) ctl.abort(); },TIMEOUT_MS);
    var opts={
      method:'POST',
      headers:{'Content-Type':'application/json','X-Veraform-Key':CALC_KEY},
      body:JSON.stringify({weight:w,rows:masses.map(function(m){ return {mass:(m==null?null:Number(m))}; })})
    };
    if(ctl) opts.signal=ctl.signal;
    fetch(CALC_URL,opts).then(function(r){
      clearTimeout(timer);
      if(!r.ok) throw new Error('HTTP '+r.status);
      return r.json();
    }).then(function(d){
      if(!d||d.ok!==true) throw new Error((d&&d.error)?String(d.error):'bad answer');
      entry.state='ok';
      entry.result={
        percents:(d.rows||[]).map(function(r){ return (r&&r.percent!=null)?Number(r.percent):null; }),
        total:(d.totalPercent!=null)?Number(d.totalPercent):null,
        allocated:!!d.allocated,
        note:(d.note!=null)?String(d.note):null
      };
    }).catch(function(e){
      clearTimeout(timer);
      entry.state='error';
      entry.result=null;
      entry.failedAt=Date.now();
      entry.error=String((e&&e.message)||e);
    }).then(function(){
      inFlight--;
      if(typeof window.renderCard==='function') window.renderCard();
      if(typeof window.refreshTwNote==='function') window.refreshTwNote();
    });
    return entry;
  }

  window.VF_CALC={
    /* per-row percentages from the server, or null while there is nothing to show */
    percents:function(weight,masses){ var e=ask(weight,masses); return (e&&e.state==='ok')?e.result.percents:null; },
    /* the column total from the server, or null */
    total:function(weight,masses){ var e=ask(weight,masses); return (e&&e.state==='ok')?e.result.total:null; },
    /* 'pending' | 'ok' | 'error' */
    state:function(weight,masses){ var e=ask(weight,masses); return e?e.state:'idle'; },
    /* the server's own note about this answer, when it sent one */
    note:function(weight,masses){ var e=ask(weight,masses); return (e&&e.state==='ok')?e.result.note:null; },
    pending:function(){ return inFlight>0; }
  };
})();
