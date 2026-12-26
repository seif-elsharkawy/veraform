/* ---------------------------------------------------------------------------
   CALCULATION TRACE
   The correction layer, shown as a chain rather than a number. Every factor is
   either applied with a stated basis or skipped with the reason it was skipped,
   and the ledger prints both, so a factor cannot be counted twice silently.
   --------------------------------------------------------------------------- */
(function(){
/* a capsule carries its rows under capsule.formula; reading a.formula only left
   the trace empty on every capsule card */
function _traceRows(a){
  if(!a) return [[null,null,null,null]];
  if(a.formula&&a.formula.length) return a.formula;
  if(a.capsule&&a.capsule.formula&&a.capsule.formula.length) return a.capsule.formula;
  return [[null,null,null,null]];
}
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function nf(x,d){ if(x==null||!isFinite(x)) return '—'; var p=Math.pow(10,d==null?4:d); return String(Math.round(x*p)/p); }
function rec(id){ return (window.SRCREC&&window.SRCREC.get)?window.SRCREC.get(id):null; }
function byId(id){ for(var i=0;i<DATA.length;i++) if(DATA[i].id===id) return DATA[i]; return null; }
function fkOf(a){
  /* a capsule carries its rows under capsule.formula; reading a.formula only
     made every capsule look like a salt, so azithromycin-250's dihydrate factor
     was described as a counter-ion and the hydrate double-count guard never
     fired on a capsule at all */
  var _r=(a&&a.formula&&a.formula.length)?a.formula:((a&&a.capsule&&a.capsule.formula)||[]);
  var n=(_r&&_r[0])?_r[0][0]:'';
  if(/trihydrate|dihydrate|monohydrate|hemihydrate|sesquihydrate|hyclate/i.test(n)) return 'hydrate';
  if(a&&a.factor&&a.factor!==1&&a.doseUnit!=='IU') return 'salt';
  if(a&&a.doseUnit==='IU') return 'potency-unit';
  return 'none';
}

var S=null;

function inputBlock(a){
  var isIU=a.doseUnit==='IU';
  var units=['mg','g','ug'].map(function(u){return '<option value="'+u+'"'+(u===a.doseUnit?' selected':'')+'>'+u+'</option>';}).join('');
  if(isIU) units='<option value="IU" selected>IU</option>'+units;
  var h='<div class="trgrid">';
  h+='<label class="trf"><span>Label claim</span><input id="trClaim" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(a.refDose))+'"></label>';
  h+='<label class="trf"><span>Unit</span><select id="trUnit">'+units+'</select></label>';
  h+='<label class="trf"><span>Salt / hydrate factor</span><input id="trFactor" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(a.factor==null?1:a.factor))+'"></label>';
  h+='<label class="trf"><span>Tablet weight (mg)</span><input id="trTw" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(a.tw==null?'':a.tw))+'"></label>';
  h+='<label class="trf"><span>Assay / potency (%)</span><input id="trAssay" type="text" inputmode="decimal" dir="ltr" placeholder="empty = 100.0%"></label>';
  h+='<label class="trf"><span>Assay basis</span><select id="trBasis"><option value="as-is">as-is</option><option value="dried">dried</option><option value="anhydrous">anhydrous</option></select></label>';
  h+='<label class="trf"><span>Water content (%)</span><input id="trMoist" type="text" inputmode="decimal" dir="ltr" placeholder="empty = 0%"></label>';
  h+='<label class="trf"><span>Water method</span><select id="trMethod"><option value="LOD">loss on drying</option><option value="KF">Karl Fischer</option></select></label>';
  h+='<label class="trf"><span>Overage (%)</span><input id="trOver" type="text" inputmode="decimal" dir="ltr" placeholder="empty = 0%"></label>';
  h+='</div>';
  h+='<div class="small" style="margin-top:6px">The factor and the tablet weight come from the record. The assay, the water content and the overage are empty until you enter them: an empty field is treated as an assumption, and the trace says so on the step rather than hiding it.</div>';
  return h;
}

function readInputs(a){
  function v(id){ var el=document.getElementById(id); return el?el.value:''; }
  return {
    claim:v('trClaim'), unit:v('trUnit'), factor:v('trFactor'), factorKind:fkOf(a),
    tabletWeight:v('trTw'), storedApiMg:_traceRows(a)[0][3],
    assay:{value:v('trAssay'), basis:v('trBasis')},
    moisture:{value:v('trMoist'), method:v('trMethod')},
    overage:v('trOver')
  };
}

function stepKey(title){
  var t=String(title||'').toLowerCase();
  if(/label claim/.test(t)) return 'claim';
  if(/salt|hydrate/.test(t)) return 'factor';
  if(/overage/.test(t)) return 'overage';
  if(/assay/.test(t)) return 'assay';
  if(/water/.test(t)) return 'water';
  if(/api mass/.test(t)) return 'api';
  if(/against the stored/.test(t)) return 'stored';
  if(/mass balance/.test(t)) return 'balance';
  if(/what changes/.test(t)) return 'row';
  return '';
}
function out(a){
  var inp=readInputs(a);
  var r=ENG.corrections(inp);
  var h='';
  /* errors come first: if the input is wrong, nothing below is worth reading */
  if(r.errors.length){
    h+='<div class="sec">Nothing has been calculated</div>';
    r.errors.forEach(function(e){
      h+='<div class="msg bad"><b>'+esc(e.title)+'</b><br>'+esc(e.detail)+(e.math?'<div class="trmath">'+esc(e.math)+'</div>':'')+'</div>';
    });
    h+='<div class="small">No result is shown, because there is no defensible one to show. The previous result is not left on the screen.</div>';
    return h;
  }
  /* the ledger: what was applied and what was not */
  h+='<div class="sec">Which factors were applied</div>';
  h+='<div class="trled">';
  h+='<div class="trlcol"><div class="trlt">Applied</div>';
  if(r.applied.length) h+=r.applied.map(function(x){return '<div class="trchip on"><b>'+esc(x.name)+'</b> '+esc(x.value)+'<i>'+esc(x.why)+'</i></div>';}).join('');
  else h+='<div class="small">Nothing. The claim is used as it stands.</div>';
  h+='</div>';
  h+='<div class="trlcol"><div class="trlt">Not applied</div>';
  if(r.skipped.length) h+=r.skipped.map(function(x){return '<div class="trchip off"><b>'+esc(x.name)+'</b><i>'+esc(x.why)+'</i></div>';}).join('');
  else h+='<div class="small">Nothing was skipped.</div>';
  h+='</div></div>';
  /* the chain */
  h+='<div class="sec">The chain, step by step</div>';
  h+='<div class="trsteps">';
  r.steps.forEach(function(s){
    h+='<div class="trstep" data-step="'+esc(stepKey(s.title))+'"><div class="trsn">'+s.n+'</div><div class="trsb">'
      +'<div class="trst">'+esc(s.title)+'</div>'
      +(s.eq?'<div class="treq">'+esc(s.eq)+'</div>':'')
      +((s.sub||s.res)?'<div class="trcalc">'+(s.sub?esc(s.sub):'')+(s.sub&&s.res?' <span class="arrow">&rarr;</span> ':'')+(s.res?'<b>'+esc(s.res)+'</b>':'')+'</div>':'')
      +(s.basis?'<div class="trbasis"><span>basis</span> '+esc(s.basis)+(s.source?' &middot; <span>source</span> '+esc(s.source):'')+'</div>':'')
      +(s.note?'<div class="trnote">'+esc(s.note)+'</div>':'')
      +'</div></div>';
  });
  h+='</div>';
  if(r.warnings.length){
    h+='<div class="sec">Warnings on this lot</div>';
    r.warnings.forEach(function(w){
      h+='<div class="msg warn"><b>'+esc(w.title)+'</b><br>'+esc(w.detail)+(w.math?'<div class="trmath">'+esc(w.math)+'</div>':'')+'</div>';
    });
  }
  if(r.balance){
    h+='<div class="sec">Mass balance</div>';
    h+='<div class="msg ok"><b>'+nf(r.balance.apiMg,4)+' mg</b> API + <b>'+nf(r.balance.excipientMg,4)+' mg</b> excipients = <b>'+nf(r.balance.tabletWeight,4)+' mg</b> tablet &middot; API load <b>'+nf(r.balance.loadPct,4)+'%</b>. The remainder is '+nf(r.balance.excipientMg,4)+' mg, which has to fit the excipient rows of the formula.</div>';
  }
  h+='<div class="small" style="margin-top:10px">Every limit shown here is labelled either with its source or as a rule of thumb. This tool holds no acceptance criterion of its own: where a number would be a limit, it points at your SOP or the API monograph instead of inventing one.</div>';
  return h;
}

function paint(a){
  var box=document.getElementById('trOut');
  if(box) box.innerHTML=out(a);
}

function open(id,focus){
  var a=byId(id)||DATA[0];
  var r=rec(a.id);
  var h='';
  h+='<div class="srlead">A label claim is not a weighing instruction. This trace takes the claim through the salt or hydrate factor, any overage, the assay and the water content, and shows every step with the basis it is on. A factor that would be counted twice is refused and the reason is printed.</div>';
  h+='<div class="trpick"><label for="trRec">Record</label><select id="trRec">'+DATA.map(function(x){
    return '<option value="'+esc(x.id)+'"'+(x.id===a.id?' selected':'')+'>'+esc(x.name)+'</option>';
  }).join('')+'</select></div>';
  h+='<div id="trInputs">'+inputBlock(a)+'</div>';
  h+='<div id="trOut"></div>';
  openSheet('Calculation trace', h);
  paint(a);
  if(focus){
    setTimeout(function(){
      var st=document.querySelector('#trOut [data-step="'+focus+'"]');
      var sc=document.getElementById('sheetBody');
      if(st&&sc){
        var top=st.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop;
        sc.scrollTop=Math.max(0,top-70);
        st.classList.add('flash');
        setTimeout(function(){ st.classList.remove('flash'); },3000);
      }
    },90);
  }
  var sel=document.getElementById('trRec');
  if(sel) sel.addEventListener('change',function(){ open(sel.value); });
  Array.prototype.forEach.call(document.querySelectorAll('#trInputs input, #trInputs select'),function(el){
    el.addEventListener('input',function(){ paint(a); });
    el.addEventListener('change',function(){ paint(a); });
  });
}
window.TRACE={open:open};
var __init=function(){
  var b=document.getElementById('btnTrace');
  if(b) b.addEventListener('click',function(){ open(DATA[0].id); });
  document.addEventListener('click',function(e){
    var t=e.target;
    if(t&&t.classList&&t.classList.contains('trgo')){ open(t.getAttribute('data-trid')); }
    if(t&&t.classList&&t.classList.contains('rowtrace')){ open(t.getAttribute('data-trid'),t.getAttribute('data-tstep')); }
  });
};
/* the application code is injected after the Firestore read, which happens
   after DOMContentLoaded has already fired. Registering the handler alone meant
   none of this ever ran on the normal path. Ready now? Run now. Otherwise
   listen. One place, so every handler inside it is covered. */
if(document.readyState!=='loading'){ __init(); } else { document.addEventListener('DOMContentLoaded',__init); }
})();
