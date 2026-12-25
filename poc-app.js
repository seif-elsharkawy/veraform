
var DATA=JSON.parse(document.getElementById('data').textContent);
var COAT=JSON.parse(document.getElementById('coat').textContent);
var SRC=JSON.parse(document.getElementById('src').textContent);
var PAIR=JSON.parse(document.getElementById('pairs').textContent);
var REG=JSON.parse(document.getElementById('regdata').textContent);
var UREG=REG.apis||{}, FORMS=REG.forms||{}, SNAPD=REG.snap||{};
var CHEM=JSON.parse(document.getElementById('chemdata').textContent);
var EXCREF=JSON.parse(document.getElementById('excref').textContent);
/* ---------- v5: entries you add yourself, saved in this browser ---------- */
var USER_KEY='apiform.v5.userApis', CHK_KEY='apiform.v5.checklist';
var STORAGE_OK=true;
try{ localStorage.setItem('apiform.probe','1'); localStorage.removeItem('apiform.probe'); }catch(e){ STORAGE_OK=false; }
var USR=[];
try{ var _raw=localStorage.getItem(USER_KEY); if(_raw){ var _arr=JSON.parse(_raw); if(Array.isArray(_arr)) USR=_arr.map(function(u){ var c=normUser(u,{assignId:false}); return c.ok?c.row:null; }).filter(Boolean); } }catch(e){ USR=[]; }
USR.forEach(function(u){ u.user=true; DATA.push(u); });
var byId={}; DATA.forEach(function(a){byId[a.id]=a;});
/* a record that is a documented composition with a published gap is listed and
   explained, but it is not built here: it is not a formula, so it is kept out of
   every count of formulas and out of the published badge. */
DATA.forEach(function(a){ a.modelled=(a.kind!=='docgap'); });
function isModelled(a){ return !!(a&&a.modelled); }
function modelledCount(){ return DATA.filter(isModelled).length; }
function docGapCount(){ return DATA.filter(function(a){return a.kind==='docgap';}).length; }
var pairIdx={}; (PAIR.pairs||[]).forEach(function(p){pairIdx[p.a+'|'+p.b]=p;});
var S={id:null,dose:null,form:'tablet',coat:'ready',batch:1000,api2:null,dose2:null,api3:null,dose3:null,verOnly:false,pubOnly:false,formFilter:null,letter:'',sortMode:'az',pubMode:''};
var _scrollMem={};
var q=document.getElementById('q'),chips=document.getElementById('chips'),
    ctl=document.getElementById('controls'),card=document.getElementById('card');

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function fmt(n){ if(n==null||isNaN(n)) return '-'; var r=Math.round(n*10)/10; return (Math.abs(r-Math.round(r))<0.05? String(Math.round(r)) : r.toFixed(1)); }
function norm(s){return (s||'').toLowerCase().replace(/[\u064B-\u065F\u0670]/g,'').replace(/[^a-z0-9\u0600-\u06FF]+/g,' ').trim();}
function short(a){return String(a.name).replace(/\s*\(.*\)$/,'');}
function pkey(a,b){return a<b?a+'|'+b:b+'|'+a;}
function apiFlag(id){return (PAIR.apiFlags||{})[id]||{};}
DATA.forEach(function(a){
  var extra=[];
  Object.keys(a.brands||{}).forEach(function(k){ (a.brands[k]||[]).forEach(function(b){extra.push(b[0]);}); });
  a._n=norm(a.name+' '+a.aliases.join(' ')+' '+a.cls+' '+extra.join(' '));
});

/* ---------- digits: every number in and out is Latin ---------- */
function latDigits(s){
  s=String(s==null?'':s);
  s=s.replace(/[\u0660-\u0669]/g,function(c){return String(c.charCodeAt(0)-0x0660);});
  s=s.replace(/[\u06F0-\u06F9]/g,function(c){return String(c.charCodeAt(0)-0x06F0);});
  s=s.replace(/[\u066B]/g,'.');
  s=s.replace(/[\u066C\u060C\u00A0\u202F\u2009\s]/g,'');
  return s;
}
function cleanNum(s){
  s=latDigits(s).replace(/[^0-9.]/g,'');
  var i=s.indexOf('.');
  if(i>=0) s=s.slice(0,i+1)+s.slice(i+1).replace(/\./g,'');
  return s;
}
/* the dose fields keep a leading minus, so a negative entry is seen and
   refused instead of being quietly turned into a positive one */
function cleanNumSigned(s){
  s=latDigits(String(s==null?'':s));
  var neg=/^\s*-/.test(s);
  var t=cleanNum(s);
  return (neg?'-':'')+t;
}
function bindNum(el,onval,onbad,opts){
  if(!el) return;
  var clean=(opts&&opts.signed)?cleanNumSigned:cleanNum;
  el.addEventListener('input',function(){
    var raw=el.value, c=clean(raw);
    if(c!==raw) el.value=c;
    var v=parseFloat(c);
    if(isFinite(v)&&v>0) onval(v);
    else if(onbad) onbad(c);
  });
  el.addEventListener('blur',function(){ el.value=clean(el.value); });
}

/* ---------- calculation (same model as the build script) ---------- */
/* practical limits used as warnings only; the engine never clamps a weight to them */
var MIN_TW=100, BIG_TW=1000, MAX_TW=1300;
var CAPS=[['000',960],['00',665],['0',475],['1',350],['2',260],['3',210],['4',145],['5',70]];

function distribute(R,refs,los,his){
  var n=refs.length,pct=[],active={},i,rem=R,w,viol;
  for(i=0;i<n;i++){pct[i]=0;active[i]=1;}
  for(var it=0;it<n+2;it++){
    var keys=Object.keys(active); if(!keys.length) break;
    w=0; keys.forEach(function(k){w+=refs[k];});
    keys.forEach(function(k){pct[k]= w? rem*refs[k]/w : rem/keys.length;});
    viol=keys.filter(function(k){return pct[k]<los[k]-1e-9||pct[k]>his[k]+1e-9;});
    if(!viol.length) break;
    viol.forEach(function(k){pct[k]=Math.min(Math.max(pct[k],los[k]),his[k]);rem-=pct[k];delete active[k];});
  }
  for(var j=0;j<8;j++){
    rem=R-pct.reduce(function(s,x){return s+x;},0);
    if(rem<=1e-9) break;
    var cand=[]; for(i=0;i<n;i++) if(pct[i]<his[i]-1e-9) cand.push(i);
    if(!cand.length) break;
    var th=0; cand.forEach(function(k){th+=his[k]-pct[k];});
    if(th<=1e-9) break;
    cand.forEach(function(k){var add=Math.min(rem*(his[k]-pct[k])/th,his[k]-pct[k]);pct[k]+=add;});
  }
  return pct;
}
function others(){
  var out=[];
  [['api2','dose2'],['api3','dose3']].forEach(function(k){
    var id=S[k[0]]; if(!id||!byId[id]) return;
    var x=byId[id], d=S[k[1]]||x.refDose;
    out.push({id:x.id,name:x.formula[0][0],label:short(x),dose:d,unit:x.doseUnit,mg:d*x.factor,api:x});
  });
  return out;
}
function calcTablet(a,dose,list,over){
  var res=ENG.tablet(engTabletInput(a,dose,list||{},over||{}));
  res.apiName=(a.formula&&a.formula[0])?a.formula[0][0]:a.name;
  return res;
}
function calcCapsule(a,dose){
  var res=ENG.capsule(engCapsuleInput(a,dose));
  return res;
}

/* ---------- rendering ---------- */
/* A single roman numeral in a 10px chip reads as nothing at all, so the chip
   says the word "class" when the value is a numeral, and keeps the record's own
   words when it is a sentence. */
function bcsChip(v){
  var t=String(v==null?'':v).split(' - ')[0].trim();
  if(!t) return 'BCS not stated';
  if(/^(I{1,3}V?|IV|V|[0-9]+)(\s*\/\s*(I{1,3}V?|IV|V|[0-9]+))?(\s*(at|up to)\b.*)?$/i.test(t)) return 'BCS class '+t;
  return 'BCS: '+t;
}
function segBtn(val,cur,label,sub,dis,title){
  return '<button type="button" data-v="'+val+'" class="'+(cur===val?'on':'')+'"'+(dis?' disabled title="'+esc(title||'')+'"':'')+'>'+label+(sub?'<small>'+sub+'</small>':'')+'</button>';
}
function apiSlotHTML(n,a){
  var idKey='api'+n, doseKey='dose'+n;
  var label=(n===2?'Second API':'Third API');
  var h='<div class="ctl"><div class="lab">'+label+'</div>';
  if(!S[idKey]){
    h+='<button type="button" class="addbtn" id="add'+n+'">+ Add '+(n===2?'second':'third')+' API</button>';
    h+='</div>';
    return h;
  }
  var x=byId[S[idKey]];
  h+='<div class="pairrow"><select id="'+idKey+'sel">';
  DATA.forEach(function(y){
    if(y.id===a.id) return;
    if(n===2&&y.id===S.api3) return;
    if(n===3&&y.id===S.api2) return;
    h+='<option value="'+esc(y.id)+'"'+(y.id===S[idKey]?' selected':'')+'>'+esc(short(y))+' \u2014 '+esc(markText(y))+'</option>';
  });
  h+='</select></div>';
  h+='<div class="doserow" style="margin-top:8px"><input id="'+doseKey+'" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="'+esc(String(S[doseKey]))+'"'+(x.doseMode==='fixed'?' disabled':'')+'><span class="unit">'+esc(x.doseUnit)+'</span></div>';
  h+='<div class="small" style="margin-top:6px">'+(n===2?'Second':'Third')+' API dose: <b id="activeDose'+n+'">'+fmt(S[doseKey])+' '+esc(x.doseUnit)+'</b></div>';
  if(x.doseMode==='fixed') h+='<div class="small" style="margin-top:4px">Fixed for this API: it is a 100,000 IU/g premix, so the strength comes from the premix.</div>';
  h+='<button type="button" class="addbtn rm" id="rm'+n+'">Remove '+(n===2?'second':'third')+' API</button>';
  h+='</div>';
  return h;
}
function formDefaultDose(a,form){
  if(form==='capsule'&&a.capsule&&a.capsule.refDose) return a.capsule.refDose;
  return a.refDose;
}
/* the weight field answers one question - what would the drug load be at a
   tablet this heavy - and it says what the card is doing with the number. The
   card is the record's own figures until a weight is entered; from then on the
   table's column is computed for that weight, on a different basis from this
   readout, and the sentence says so instead of claiming nothing changes. */
function twReadout(a){
  var rec=Number(a&&a.tw);
  var typed=(window.S&&S.tw!=null)?Number(S.tw):null;
  if(typed==null||!isFinite(typed)||!(typed>0)) return 'The record\u2019s own tablet weight: <b>'+fmt(rec)+' mg</b>. This card is the record\u2019s own figures; nothing has been recomputed.';
  /* what the table below is actually doing, so the readout cannot claim the
     card is unchanged while the column beside it is a computed one */
  var _calcState='idle';
  try{
    if(window.VF_CALC && typeof recordCalcInputs==='function'){
      var _ci=recordCalcInputs(a,(window.S&&S.form)?S.form:null,null,null,null);
      if(_ci) _calcState=window.VF_CALC.state(_ci.tw,_ci.masses);
    }
  }catch(e){ _calcState='idle'; }
  var api=0, any=false;
  [['dose',null],['dose2','api2'],['dose3','api3']].forEach(function(p){
    if(p[1]&&!S[p[1]]) return;
    var v=Number(S[p[0]]); if(isFinite(v)&&v>0){ api+=v; any=true; }
  });
  var load=(any&&typed>0)?(api/typed*100):null;
  var recLoad=(function(){ var sum=null; (a.formula||[]).forEach(function(r){ if(!/^active$/i.test(String(r[1]||''))) return; var v=Number(r[2]); if(isFinite(v)) sum=(sum==null?0:sum)+v; }); return sum; })();
  var _tail = (_calcState==='ok')
    ? ('The table below has recomputed its column for the '+fmt(typed)+' mg you entered, so its figures and this readout are on different bases.')
    : ((_calcState==='error')
      ? 'The table below is showing the record\u2019s own figures because the calculation is unavailable, and this readout is the record\u2019s own figure at its own tablet weight.'
      : 'The table below recomputes its column for the weight you enter, on a different basis from this readout.');
  return 'At <b>'+fmt(typed)+' mg</b> the drug load would be '+(load!=null?('<b>'+f2(load)+'%</b>'):'-')+' &middot; '+
    'the record\u2019s own tablet is <b>'+fmt(rec)+' mg</b>'+(recLoad!=null?(' at <b>'+f2(recLoad)+'%</b>'):'')+'. '+_tail;
}
window.twReadout=twReadout;
/* the readout is redrawn when the calculation answers: the sentence depends on
   whether the table's column is the server's or the record's, and that changes
   after the request, not while the field is being typed into */
window.refreshTwNote=function(){
  try{
    var note=document.getElementById('twNote'); if(!note) return;
    var a=null;
    if(typeof DATA!=='undefined'&&window.S&&S.id){
      for(var i=0;i<DATA.length;i++){ if(DATA[i].id===S.id){ a=DATA[i]; break; } }
    }
    if(a) note.innerHTML=twReadout(a);
  }catch(e){}
};
/* the live readout: the same figure the card's summary prints, recomputed for
   the dose in the field. Where the record states no strength, or the form has
   no quantitative formula, it says so instead of showing a number. */
function _updateDl(a){
  var el=document.getElementById('dlRead'); if(!el) return;
  var note=document.getElementById('dlNote');
  try{
    if(a.doseMode==='fixed'||S.dose==null||S.dose===''){
      el.textContent='\u2013';
      if(note) note.textContent='No dose entered, so there is no drug load to state.';
      return;
    }
    var list=(S.form==='tablet')?others():[];
    var res=calcTablet(a,S.dose,list,null);
    if(!res||!res.ok){
      el.textContent='\u2013';
      if(note) note.textContent='The card cannot compute a formula at this dose, so no drug load is stated here.';
      return;
    }
    var f=apiFigures(a,res);
    if(f.pct==null){
      el.textContent='\u2013';
      if(note) note.textContent='This record states no active percentage, so no drug load is stated here.';
      return;
    }
    el.textContent=f2(f.pct)+'%';
    if(note) note.textContent=(f.n>1?('Drug load, '+f.n+' actives. '):'')+'Same figure as the card prints for this dose.';
  }catch(e){ el.textContent='\u2013'; }
}
function renderControls(){
  var a=byId[S.id]; if(!a){ctl.innerHTML='';return;}
  /* a documented composition is not built here, so it has no controls - but it
     still belongs to a substance, and the strip is navigation, not a control:
     standing on the 50 mg you must be able to get back to the 400 mg */
  if(a.kind==='docgap'){ ctl.innerHTML=strengthStrip(a); return; }
  var c=a.capsule||{state:'none'};
  var capOK=(c.state==='full'||c.state==='qualitative'||c.state==='brands_only'||c.state==='softgel'||c.state==='sr_pellets');
  var capTitle=capOK?'':(c.reason||'No capsule data for this API');
  var h=strengthStrip(a);
  var otherFormCtl=(S.form!=='tablet'&&S.form!=='capsule');
  if(!otherFormCtl){
  h+='<div class="ctl edit"><div class="lab">Dose</div><div class="doserow">';
  var noCapFormula=(S.form==='capsule'&&c.state!=='full');
  h+='<input id="dose" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="'+esc(S.dose==null?'':String(S.dose))+'"'+((a.doseMode==='fixed'||noCapFormula)?' disabled':'')+'>';
  h+='<span class="unit">'+esc(a.doseUnit)+'</span>';
  h+='</div><div class="small" style="margin-top:6px">Active dose: <b id="activeDose">'+fmt(S.dose)+' '+esc(a.doseUnit)+'</b></div>';
  if(noCapFormula) h+='<div class="small" style="margin-top:6px">No quantitative capsule formula for this API, so there is nothing to recalculate from a dose.</div>';
  if(a.doseMode==='fixed') h+='<div class="small" style="margin-top:6px">Dose is fixed for this row: the drug is a 100,000 IU/g premix, so a different dose means a different premix strength, not a different tablet weight.</div>';
  h+='</div>';
  /* Coating is a fact about the product, and it is edited here beside the dose:
     the two things a reader changes sit together, the two figures they read sit
     beside them */
  if(S.form==='tablet'){
    h+='<div class="ctl edit"><div class="lab">Coating</div>'+
       '<div class="seg" id="segcoat">'+segBtn('ready',S.coat,'Ready-mix','',false)+segBtn('inhouse',S.coat,'In-house','',false)+'</div>'+
       '<div class="small">'+(S.coat==='inhouse'?'In-house coat, made on the line.':'Ready-mix coat, bought as a powder.')+'</div></div>';
  }
  /* the target tablet weight, which the refusal messages point at. The record's
     own weight is the default; a weight the person types is theirs, and the
     composition is then this tool's refit at that weight. */
  if(S.form==='tablet'&&a.tw!=null&&a.doseMode!=='fixed'){
    h+='<div class="ctl edit"><div class="lab">Drug load at another tablet weight</div><div class="doserow">';
    h+='<input id="tw" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="'+esc((function(v){var n=Number(v);return isFinite(n)?String(Math.round(n*10)/10):String(v);})(S.tw!=null?S.tw:a.tw))+'"><span class="unit">mg</span></div>';
    h+='<div class="small" id="twCap"></div>';
    h+='</div>';
  }
  }
  if(S.form==='tablet'&&a.tw!=null&&a.doseMode!=='fixed'){
    h+='<div class="ctl read dlcell"><div class="lab">Drug load at this dose</div>'+
       '<div class="dlread"><b id="dlRead">\u2013</b></div>'+
       '<div class="small" id="dlNote">The card prints this for this dose.</div></div>';
  }
  /* the long explanation and the reset belong to the row, not inside one of
     its cells: every cell keeps the same three lines - label, figure, caption -
     and the prose sits under all three, where it explains all three. */
  if(S.form==='tablet'&&a.tw!=null&&a.doseMode!=='fixed'){
    h+='<div class="ctlrowNote" style="grid-column:1/-1">';
    h+='<div class="small" id="twNote">'+twReadout(a)+'</div>';
    h+='<div class="small" style="margin-top:6px'+(S.tw!=null?'':' display:none')+'" id="twResetWrap"><button type="button" class="mini" id="twReset">Back to the record\'s weight</button></div>';
    h+='</div>';
  }
  var nforms=FORMSEL.filter(function(f){return formAvailable(a,f[0]);}).length;
  h+='<details class="ctl formctl"><summary><span class="lab" style="margin:0">Dosage form</span> <b>'+esc(formLabel(S.form))+'</b> <span class="small">\u00b7 change ('+nforms+' of '+FORMSEL.length+' form'+(FORMSEL.length===1?'':'s')+' '+(nforms===1?'has':'have')+' a sourced composition)</span></summary><div class="body" style="padding-top:10px">';
  h+='<div class="formgrid" id="formGrid">';
  FORMSEL.forEach(function(f){
    var ok=formAvailable(a,f[0]);
    h+='<button type="button" class="fbtn'+(S.form===f[0]?' on':'')+(ok?'':' off')+'" data-v="'+f[0]+'">'+esc(f[1])+(ok?'':'<i>no data yet</i>')+'</button>';
  });
  h+='</div>';
  h+='<div class="small" style="margin-top:7px">A form marked "no data yet" opens with the reason instead of a made-up formula.</div>';
  h+='</div></details>';
  /* the second-API control is back, and it proposes rather than assembles: a
     combination built here is a product no document has made, so the card says
     which state it is in and prints no formula it cannot source */
  if(S.form==='tablet'&&a.doseMode!=='fixed'){
    var _used={}; _used[a.id]=1; if(S.api2)_used[S.api2]=1; if(S.api3)_used[S.api3]=1;
    var _opts=DATA.filter(function(x){return !_used[x.id]&&x.kind!=='docgap';}).map(function(x){return '<option value="'+esc(x.id)+'">'+esc(short(x))+'</option>';}).join('');
    var _lab=(S.api2?esc(short(byId[S.api2])):'one API')+(S.api3?(' + '+esc(short(byId[S.api3]))):'');
    h+='<details class="ctl formctl" id="comboCtl"><summary><span class="lab" style="margin:0">Propose a combination</span> <b>'+_lab+'</b> <span class="small">\u00b7 add a second or third API</span></summary><div class="body" style="padding-top:10px">';
    h+='<div class="small">This proposes a design for APIs that have no published formula together. It prints no formula and no number that is not sourced; where nothing is published for the set, it says so and gives the reasoning with its sources.</div>';
    h+='<div class="doserow" style="margin-top:8px"><select id="api2sel" style="min-height:38px;font:inherit;font-size:13px;border:1px solid var(--line);border-radius:8px;padding:6px 8px;background:#fff;color:var(--ink);max-width:100%">'+_opts+'</select>';
    h+='<button type="button" class="mini" id="add2" style="margin-left:8px">'+(S.api2?'Replace second API':'Add second API')+'</button></div>';
    if(S.api2) h+='<div class="small" style="margin-top:8px">Second API: <b>'+esc(short(byId[S.api2]))+'</b> <button type="button" class="mini" id="rm2" style="margin-left:6px">Remove</button>'+(S.api3?' &middot; Third API: <b>'+esc(short(byId[S.api3]))+'</b> <button type="button" class="mini" id="rm3" style="margin-left:6px">Remove</button>':'')+'</div>';
    if(S.api2&&!S.api3) h+='<div class="doserow" style="margin-top:8px"><select id="api3sel" style="min-height:38px;font:inherit;font-size:13px;border:1px solid var(--line);border-radius:8px;padding:6px 8px;background:#fff;color:var(--ink);max-width:100%">'+_opts+'</select><button type="button" class="mini" id="add3" style="margin-left:8px">Add third API</button></div>';
    h+='</div></details>';
  }
  ctl.innerHTML=h;
  (function(){
    var s2=document.getElementById('api2sel'), a2=document.getElementById('add2');
    if(a2) a2.onclick=function(){ var v=s2&&s2.value; if(!v) return; S.api2=v; S.dose2=byId[v]?byId[v].refDose:null; renderControls(); renderCard(); };
    var s3=document.getElementById('api3sel'), a3=document.getElementById('add3');
    if(a3) a3.onclick=function(){ var v=s3&&s3.value; if(!v) return; S.api3=v; S.dose3=byId[v]?byId[v].refDose:null; renderControls(); renderCard(); };
    var r2=document.getElementById('rm2'); if(r2) r2.onclick=function(){ S.api2=null; S.api3=null; S.dose2=null; S.dose3=null; renderControls(); renderCard(); };
    var r3=document.getElementById('rm3'); if(r3) r3.onclick=function(){ S.api3=null; S.dose3=null; renderControls(); renderCard(); };
  })();
  _updateDl(a);
  Array.prototype.forEach.call(ctl.querySelectorAll('#segcoat button'),function(b){
    b.onclick=function(){ S.coat=b.getAttribute('data-v'); renderControls(); renderCard(); };
  });
  Array.prototype.forEach.call(ctl.querySelectorAll('.sbtn'),function(b){
    b.onclick=function(){ var id=b.getAttribute('data-sid'); if(id&&id!==S.id) select(id); };
  });
  /* an unusable dose clears the panel: a number left over from a different
     input is worse than no number at all */
  function doseBad(activeId,unitFn,key){
    return function(raw){
      /* keep what was typed so the refusal can name it; an empty field is null */
      S[key]=(raw===''||raw==null)?null:raw;
      var active=document.getElementById(activeId);
      if(active) active.textContent='- '+(unitFn?unitFn():'');
      renderCard();
    };
  }
  bindNum(document.getElementById('dose'),function(v){S.dose=v; var active=document.getElementById('activeDose'); if(active) active.textContent=fmt(v)+' '+a.doseUnit; renderCard();
    /* the published count is stated at each record's own dose, and the note
       about the record on screen has to follow the dose it is shown at */
    try{ if(typeof renderChips==='function') renderChips(DATA); }catch(e){}
  },doseBad('activeDose',function(){return a.doseUnit;},'dose'),{signed:true});
  var _twEl=document.getElementById('tw');
  if(_twEl) bindNum(_twEl,function(v){
    if(v==null||!(v>0)||Math.abs(v-a.tw)<1e-6){ S.tw=null; } else { S.tw=v; }
    var note=document.getElementById('twNote');
    if(note) note.innerHTML=twReadout(a);
    var wrap=document.getElementById('twResetWrap'); if(wrap) wrap.style.display=(S.tw!=null?'':'none');
    renderCard();
    try{ if(typeof renderChips==='function') renderChips(DATA); }catch(e){}
  },null,{});
  var _twR=document.getElementById('twReset');
  if(_twR) _twR.onclick=function(){ S.tw=null; renderControls(); renderCard(); };
  bindNum(document.getElementById('dose2'),function(v){S.dose2=v; var active=document.getElementById('activeDose2'); if(active) active.textContent=fmt(v)+' '+byId[S.api2].doseUnit; renderCard();},doseBad('activeDose2',function(){return byId[S.api2]?byId[S.api2].doseUnit:'';},'dose2'),{signed:true});
  bindNum(document.getElementById('dose3'),function(v){S.dose3=v; var active=document.getElementById('activeDose3'); if(active) active.textContent=fmt(v)+' '+byId[S.api3].doseUnit; renderCard();},doseBad('activeDose3',function(){return byId[S.api3]?byId[S.api3].doseUnit:'';},'dose3'),{signed:true});
  function addSlot(n){
    var used={}; used[S.id]=1; if(S.api2) used[S.api2]=1; if(S.api3) used[S.api3]=1;
    var pick=DATA.filter(function(x){return !used[x.id];})[0];
    if(!pick) return;
    S['api'+n]=pick.id; S['dose'+n]=pick.refDose;
    renderControls(); renderCard();
  }
  [2,3].forEach(function(n){
    var add=document.getElementById('add'+n);
    if(add) add.onclick=function(){ addSlot(n); };
    var rm=document.getElementById('rm'+n);
    if(rm) rm.onclick=function(){
      S['api'+n]=null; S['dose'+n]=null;
      if(n===2){ S.api3=null; S.dose3=null; }
      renderControls(); renderCard();
    };
    var sel=document.getElementById('api'+n+'sel');
    if(sel) sel.onchange=function(){
      var x=byId[sel.value]; if(!x) return;
      S['api'+n]=x.id; S['dose'+n]=x.refDose;
      renderControls(); renderCard();
    };
  });
  Array.prototype.forEach.call(document.querySelectorAll('#formGrid .fbtn'),function(b){
    b.onclick=function(){
      var v=b.getAttribute('data-v');
      var prev=formDefaultDose(a,S.form), next=formDefaultDose(a,v);
      if(Math.abs((S.dose||0)-prev)<1e-9) S.dose=next;
      S.form=v; renderControls(); renderCard();
    };
  });
}

/* ---------- combination compatibility ---------- */
function pairsOf(a,list){
  var nodes=[{id:a.id,label:short(a),api:a}].concat(list.map(function(o){return {id:o.id,label:o.label,api:o.api};}));
  var out=[];
  for(var i=0;i<nodes.length;i++) for(var j=i+1;j<nodes.length;j++){
    out.push({x:nodes[i],y:nodes[j],e:pairIdx[pkey(nodes[i].id,nodes[j].id)]||null});
  }
  return out;
}
function pairVerdict(p){
  var e=p.e,v={e:e};
  if(!e){
    v.cls='warn'; v.short='Not assessed';
    v.why='No curated entry for this pair in this tool. That is not the same as safe: check it in a current interaction source and run a binary compatibility study before you build it.';
  } else if(e.v==='market'){ v.cls='ok'; v.short='Marketed combination'; v.why=esc(e.why); }
  else if(e.v==='plausible'){ v.cls='ok'; v.short='Plausible'; v.why=esc(e.why); }
  else if(e.v==='separate'){ v.cls='warn'; v.short='Used together, not one tablet'; v.why=esc(e.why); }
  else { v.cls='bad'; v.short='Risky'; v.why=esc(e.why); }
  if(e&&e.prod&&e.prod.length) v.prod=e.prod.map(function(q){return esc(q[0])+' - '+esc(q[1])+': '+esc(q[2]);}).join('; ');
  return v;
}
function pairFlags(a,b){
  var out=[], fa=apiFlag(a.id), fb=apiFlag(b.id);
  function push(x){ if(out.indexOf(x)<0) out.push(x); }
  [[a,fa],[b,fb]].forEach(function(p){
    var api=p[0], fl=p[1];
    if(fl.enteric) push(short(api)+' is acid-labile and only works as enteric-coated pellets or granules, so it cannot be pressed into a plain immediate-release tablet with the other API.');
    if(fl.premix) push(short(api)+' is dosed as a diluted premix, so its strength is set by the premix, not by the tablet weight.');
    if(fl.charge==='cation') push(short(api)+' is a permanently charged cation: it ion-pairs with anionic excipients and with anionic APIs, and the complex is far less soluble.');
    if(fl.charge==='anion') push(short(api)+' is a carboxylic-acid API, so it is anionic at intestinal pH.');
    if(fl.amine) push(short(api)+' is a primary amine: it reacts with reducing sugars such as lactose and mannitol, so a combination tablet should avoid them.');
    if(fl.hygroscopic) push(short(api)+' picks up moisture, so keep water out of the granulation and control the drying end point.');
    if(fl.light) push(short(api)+' is light-sensitive: protect the blend and the finished tablet from light.');
  });
  if((fa.charge==='cation'&&fb.charge==='anion')||(fa.charge==='anion'&&fb.charge==='cation')){
    push('One API is a cation and the other a carboxylic-acid anion: expect ion pairing and a drop in solubility. Prove the pair in water and in buffer before you compress it.');
  }
  return out;
}

/* ---------- preferred manufacturing mechanism ---------- */
var MECH={
 monolayer:{n:'Monolayer (one blend, one compression)',eq:'a standard rotary tablet press',fb:'none needed, any plant with a tablet press can run it'},
 bilayer:{n:'Bilayer tablet',eq:'a bilayer press with two feed stations',fb:'without one, compress each API as its own monolayer tablet and pack the two together, or fill two separate granules into a capsule if you have a capsule filler'},
 trilayer:{n:'Tri-layer tablet (or a bilayer plus a third layer)',eq:'a triple-layer press, or a bilayer press run in two passes',fb:'without either, put the API that needs separating into a capsule with the other two as a tablet, or make two products'},
 tit:{n:'Tablet-in-tablet (compression-coated)',eq:'a compression-coating press',fb:'without one, a bilayer if the two only need separation, otherwise two separate products'},
 capsule:{n:'Capsule with separate granules or pellets',eq:'a capsule filler plus a fluid bed or granulator for the pellets',fb:'without a capsule filler, keep the APIs as separate products, because the acid-labile component cannot go into a plain tablet'},
 granules:{n:'Separate granules in one tablet',eq:'a granulator plus a standard rotary press',fb:'without a granulator, check whether a direct-compression grade exists for each API, otherwise wet granulation is unavoidable'},
 none:{n:'No single-unit form at these doses',eq:null,fb:'split the product into two units, for example one tablet with the two higher-dose APIs and a second with the third, or move to a higher-load grade of the excipient system'}
};
function autoMech(a,b,res){
  var fa=apiFlag(a.id), fb=apiFlag(b.id);
  if(fa.enteric||fb.enteric){
    return {m:'capsule',judge:true,src:[],why:'Formulation judgement from the row properties alone: one of the two is acid-labile and only works enteric-coated, so the two cannot share a compression step. This pair has no curated entry, so check it before you build.'};
  }
  if((fa.charge==='cation'&&fb.charge==='anion')||(fa.charge==='anion'&&fb.charge==='cation')){
    return {m:'bilayer',judge:true,src:[],why:'Formulation judgement from the row properties alone: a cation and a carboxylic-acid anion can ion-pair, so keep the two solids apart in separate layers with a seal coat between them. This pair has no curated entry, so check it before you build.'};
  }
  if(res&&res.drug>45){
    return {m:'granules',judge:true,src:[],why:'Formulation judgement from the load alone: at this drug load both powders will need granulation for flow, and a bilayer press is not justified just to keep two granulates apart. This pair has no curated entry, so check it before you build.'};
  }
  return {m:'monolayer',judge:true,src:[],why:'Formulation judgement from the row properties alone: nothing in either row forces separation, so one blend and one compression is the thing to try first. This pair has no curated entry, so check it before you build.'};
}
function autoMech3(a,list,res,pairs){
  var all=[a].concat(list.map(function(o){return o.api;}));
  var enteric=all.filter(function(x){return apiFlag(x.id).enteric;});
  var risky=pairs.filter(function(p){return p.e&&p.e.v==='risky';});
  var sep=pairs.filter(function(p){return p.e&&p.e.v==='separate';});
  var unk=pairs.filter(function(p){return !p.e;});
  if(!res.ok) return {m:'none',judge:true,src:[],why:'The combined load does not fit one unit at these doses. '+res.bad[0]};
  if(enteric.length) return {m:'capsule',judge:true,src:[],why:'Formulation judgement. '+enteric.map(function(x){return short(x);}).join(' and ')+' is acid-labile and only works enteric-coated, so the three cannot share one compression step: a capsule holding three separate granulations or pellets is the only single-unit option.'};
  if(risky.length>=2) return {m:'capsule',judge:true,src:[],why:'Formulation judgement. More than one pair here is a contact risk, so keep all three apart: three separate granulations or pellets in one capsule. Even then the pairs can interact once they dissolve, so measure dissolution of the combination against each single product.'};
  if(risky.length===1){
    var r=risky[0];
    return {m:'trilayer',judge:true,src:[],why:'Formulation judgement. '+r.x.label+' + '+r.y.label+' is the pair that has to be kept apart, so give that pair its own layers with a seal coat between them: a tri-layer tablet, or a bilayer with the third API blended into the layer that suits it.'};
  }
  if(sep.length){
    var s=sep[0];
    return {m:'trilayer',judge:true,src:[],why:'Formulation judgement. '+s.x.label+' + '+s.y.label+' needs different release, so separate that pair into two layers and put the third API with the layer it matches: a tri-layer tablet, or a capsule holding the pellets and the granules.'};
  }
  if(unk.length) return {m:'monolayer',judge:true,src:[],why:'Formulation judgement, but thin: at least one pair here is not assessed in this tool. A monolayer is the first thing to try if all three pairs pass a binary compatibility study; until then treat it as a starting point only.'};
  return {m:'monolayer',judge:true,src:[],why:'Formulation judgement. None of the three pairs is flagged and the combined load compresses, so one blend and one compression is the first thing to try. Prove it with a three-way compatibility blend before you scale.'};
}
function mechBlock(a,list,res,pairs){
  var m;
  if(list.length===1){
    var e=pairs[0].e;
    m=(e&&e.mech)?e.mech:autoMech(a,list[0].api,res);
  } else {
    m=autoMech3(a,list,res,pairs);
  }
  var M=MECH[m.m]||MECH.monolayer;
  var h='<h3>Preferred mechanism</h3>';
  h+='<div class="mech"><b>'+esc(M.n)+'</b>'+(m.judge?' <span class="tag">formulation judgement</span>':' <span class="tag pub">from the published product</span>')+'<br>'+esc(m.why)+'</div>';
  if(M.eq){
    h+='<p class="small" style="margin:6px 0 4px"><b>Equipment:</b> needs '+esc(M.eq)+'. Check your plant has one before you plan the batch. If it does not: '+esc(M.fb)+'.</p>';
  } else {
    h+='<p class="small" style="margin:6px 0 4px"><b>What that forces instead:</b> '+esc(M.fb)+'.</p>';
  }
  if(m.src&&m.src.length) h+=srcList(m.src);
  return h;
}
/* ---- a combination no document has made -------------------------------
   When two or three APIs have nothing published about them together, the tool
   still proposes a design. It is a proposal, not data: every line says which
   record field or which document it rests on, no number is invented, and where
   a number would be needed and none is published the line says so. ------- */
/* Every combination says, in words, which of the four states it is in. The
   label is computed from the record: how many actives it holds, whether its
   reference list is populated, and whether its excipient rows are the tool's
   proposal rather than a document's. */
function comboState(a,list){
  try{
    if(list&&list.length) return {k:'none',t:'Nothing published for this set of APIs. No source this tool holds gives a formula, a dissolution profile or a compatibility study for them together; the design below is a proposal to test.'};
    var actives=(a.formula||[]).filter(function(r){ return /active/i.test(String(r&&r[1]||'')); });
    if(actives.length<2) return null;
    var refs=(a.refs||[]).length;
    var rows=(a.formula||[]).filter(function(r){ return !/active/i.test(String(r&&r[1]||'')); });
    var allProposal=rows.length&&rows.every(function(r){ return /proposal/i.test(String(r&&r[4]||'')+String(r&&r[5]||'')); });
    if(allProposal&&refs) return {k:'actives',t:'The actives are published together in a named document; the excipient levels on this card are this tool\u2019s proposal, not that document\u2019s figures.'};
    if(refs) return {k:'held',t:'Published together, with the reference held: this record carries the document its formula comes from, and it is listed on the References tab.'};
    return {k:'notheld',t:'Published together, but the reference is not held: this record names the combination and carries no document for it, so nothing on this card can be traced to a source.'};
  }catch(e){ return null; }
}
function proposalBlock(a,list){
  if(!a||!a.formula||!list||!list.length) return '';
  var all=[a].concat(list.filter(function(o){return o&&o.api;}).map(function(o){return o.api;}));
  if(all.length<2) return '';
  var names=all.map(function(x){ return short(x); });
  var pairs=pairsOf(a,list);
  var h='<div class="comboprop" data-comboprop="1">';
  h+='<h3>Proposed design: '+names.map(esc).join(' + ')+'</h3>';
  h+='<p class="small"><b>No published data for this combination.</b> None of the sources this tool holds gives a formula, a dissolution profile or a compatibility study for '+names.map(esc).join(' + ')+' together. What follows is a proposal to test, not a result, and every rule in it names where it comes from.</p>';
  /* the route, and why */
  var badPair=pairs.filter(function(p){ var v=pairVerdict(p); return v&&/incompat|caution|avoid/i.test(String(v.short||'')+' '+String(v.cls||'')); });
  var route, why, cite;
  if(badPair.length){
    route='Bilayer tablet, one API per layer';
    why='a pair in this combination is flagged against being in one blend: '+badPair.map(function(p){return esc(p.x.label)+' + '+esc(p.y.label);}).join(', ')+'. Separating them into two layers is the way to keep them apart in one tablet.';
    cite=badPair.map(function(p){ var v=pairVerdict(p); return v&&v.e&&v.e.src?v.e.src.map(function(i){return SRC[i]?esc(SRC[i][0]):'';}).filter(Boolean).join('; '):''; }).filter(Boolean).join('; ');
  } else if(all.some(function(x){ return String(x.doseMode||'').match(/modified|extended|er\b|sr\b/i)||(x.capsule&&x.capsule.state==='release'); })){
    route='Bilayer tablet, immediate-release layer and modified-release layer';
    why='at least one API in this set is held at a modified-release strength in its own record, so its release has to be set separately from the other.';
    cite='this record\u2019s own dose-mode entry';
  } else {
    route='Single-layer tablet, direct compression or wet granulation';
    why='no pair in this set is flagged against a shared blend, and none of the records holds a modified-release strength, so nothing in the records asks for the APIs to be separated.';
    cite='the pair checks on this card and each record\u2019s own process entry';
  }
  h+='<p class="small"><b>Route: '+esc(route)+'.</b> Chosen because '+why+(cite?(' Source for that: '+cite+'.'):'')+'</p>';
  /* what to expect, in words, from the records' own entries */
  h+='<p class="small"><b>What is expected in dissolution and release.</b> ';
  all.forEach(function(x,i){
    var bcs=String(x.bcs||'').split(' - ')[0];
    h+=(i?' ':'')+esc(short(x))+' is recorded here as BCS '+esc(bcs||'not stated')+
       (bcs==='I'?' (high solubility, high permeability), so it is expected to release quickly once the tablet disintegrates':(bcs==='II'?' (low solubility, high permeability), so its release is expected to be limited by dissolution of the particle itself':(bcs==='III'?' (high solubility, low permeability), so its release is expected to be fast but its absorption is not':(bcs==='IV'?' (low solubility, low permeability), so both its dissolution and its absorption are expected to limit it':' and no BCS class is recorded for it'))))+
       (x.process?(' Its own record gives its process as '+esc(String(x.process).split(';')[0])+'.'):'');
  });
  h+='</p>';
  h+='<p class="small"><b>What is not known, and is not filled in here.</b> No release rate, no proportion between the APIs, no tablet weight and no dissolution limit is printed for this combination: none of them is published for it, and this tool will not invent one. Those are the numbers your first trial measures. The proportion between the APIs has to come from their licensed doses, which are on each record, and the choice is yours.</p>';
  h+='<p class="small">Every number this card does print comes from the individual records and carries that record\u2019s own reference. Nothing on this block is a published combination formula, and this tool has verified nothing.</p>';
  return h+'</div>';
}
function comboBlock(a,list,res){
  var pairs=pairsOf(a,list), h='', srcs=[], flags=[];
  h+='<h3>Compatibility check'+(pairs.length>1?' ('+pairs.length+' pairs)':'')+'</h3>';
  pairs.forEach(function(p){
    var v=pairVerdict(p);
    h+='<div class="pairline"><div class="pairhead"><b>'+esc(p.x.label)+' + '+esc(p.y.label)+'</b><span class="v '+v.cls+'">'+esc(v.short)+'</span></div>';
    h+='<div class="small">'+v.why+'</div>';
    if(v.prod) h+='<div class="small"><b>Marketed:</b> '+v.prod+'</div>';
    else h+='<div class="small"><b>Marketed:</b> no combination product is known for this pair in the sources used here.</div>';
    h+='</div>';
    if(v.e&&v.e.src) v.e.src.forEach(function(i){ if(srcs.indexOf(i)<0) srcs.push(i); });
    pairFlags(p.x.api,p.y.api).forEach(function(f){ if(flags.indexOf(f)<0) flags.push(f); });
  });
  if(flags.length) h+='<ul class="cau" style="margin:6px 0 8px">'+flags.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>';
  h+=mechBlock(a,list,res,pairs);
  h+='<p class="small" style="margin:6px 0 4px">The excipients below are '+esc(short(a))+'&rsquo;s own system, refitted for the combined drug load. It is not a published combination formula, and it does not model the other APIs&rsquo; own binder, disintegrant or coating needs.</p>';
  h+='<p class="small">Formulation screen only, not a clinical interaction check. Confirm the pairs clinically in a current interaction database before anyone takes it.</p>';
  if(srcs.length) h+='<details class="srcfold"><summary>Sources for this combination<span></span></summary><div class="body">'+srcList(srcs)+'</div></details>';
  return h;
}
function srcList(ids){
  var h='<ol class="refs">';
  ids.forEach(function(i){ var s=SRC[i]; if(!s) return; h+='<li>'+esc(s[0])+(s[1]?'<br><a href="'+esc(s[1])+'" target="_blank" rel="noopener">'+esc(s[1])+'</a>':'')+'</li>'; });
  return h+'</ol>';
}
function coatBlock(a,core){
  var t=a.coatType, mode=S.coat, h='';
  var rec = (t==='enteric')?COAT.enteric[a.id]:null;
  h+='<h3>Coating</h3>';
  if(S.form==='capsule' && !(a.id==='omeprazole')){
    return h+'<div class="msg warn">A powder-filled capsule is not film coated; the coating control applies to the tablet. Switch to Tablet to see the coating recipe.</div>';
  }
  h+='<div class="batchrow"><span>Core batch weight</span><input id="batch" type="text" inputmode="decimal" dir="ltr" value="'+S.batch+'"><span>g</span></div>';
  if(mode==='ready'){
    if(t==='enteric'){
      h+='<div class="msg warn">Ready-mix enteric: '+esc(rec.name)+'.</div>';
      h+='<div class="stack">';
      rec.layers.forEach(function(l){ h+='<div class="sitem"><div class="sname">'+esc(l[0])+'</div>'
        +'<div class="sline"><span class="slab">% w/w gain</span><span class="sval">'+fmt(l[1])+'</span></div>'
        +'<div class="sline"><span class="slab">g for batch</span><span class="sval">'+fmt(S.batch*l[1]/100)+'</span></div></div>'; });
      h+='</div>';
    } else {
      var wg=COAT.cosmetic.ready.wg;
      var powder=S.batch*wg/100;
      h+='<div class="msg ok">'+esc(a.coatName)+'. Ready-mix powder <b>'+fmt(powder)+' g</b> for '+fmt(S.batch)+' g of cores at '+fmt(wg)+'% weight gain, dispersed in water to 15% solids (about '+fmt(powder*(100/15-1))+' g of water).</div>';
    }
    h+='<details><summary>Process parameters<span></span></summary><div class="body"><table><tbody>';
    (t==='enteric'?rec.process:COAT.cosmetic.ready.process).forEach(function(p){ h+='<tr><td class="nm">'+esc(p[0])+'</td><td>'+esc(p[1])+'</td></tr>'; });
    h+='</tbody></table><p class="small">Source: '+(t==='enteric'?'the row sources':'Colorcon Opadry sheet (ref 36)')+'. Starting ranges only: set them on your own pan and check the appearance and the weight gain.</p></div></details>';
    h+='<p class="small">'+esc('Source: '+(t==='enteric'?'the enteric system in the row references':'Colorcon Opadry aqueous coating sheet'))+'</p>';
    return h;
  }
  /* in-house */
  if(t==='enteric'){
    h+='<div class="msg warn">'+esc(rec.note)+'</div>';
    h+='<div class="stack">';
    rec.layers.forEach(function(l){
      var dry=S.batch*l[1]/100;
      h+='<div class="sitem"><div class="sname">'+esc(l[0])+'</div>'
        +'<div class="sline"><span class="slab">% w/w gain</span><span class="sval">'+fmt(l[1])+'</span></div>'
        +'<div class="sline"><span class="slab">g for batch</span><span class="sval">'+fmt(dry)+'</span></div>';
      l[2].forEach(function(cp){ h+='<div class="sline ssub"><span class="sval"><b>'+esc(cp[0])+'</b> <span class="small">('+esc(cp[1])+'% of layer, '+fmt(dry*(parseFloat(cp[1])||0)/100)+' g)</span></span></div>'; });
      h+='</div>';
    });
    h+='</div>';
    h+='<details><summary>Process parameters<span></span></summary><div class="body"><table><tbody>';
    rec.process.forEach(function(p){ h+='<tr><td class="nm">'+esc(p[0])+'</td><td>'+esc(p[1])+'</td></tr>'; });
    h+='</tbody></table></div></details>';
    return h;
  }
  var ih=COAT.cosmetic.inhouse, dry=S.batch*ih.wg/100, disp=dry/(ih.solids/100), water=disp-dry;
  h+='<table><thead><tr><th>Component</th><th class="num">% dry film</th><th class="num">% dispersion</th><th class="num">g for batch</th></tr></thead><tbody>';
  ih.components.forEach(function(cp){
    var g=(cp[1]==='to volume')?water:dry*cp[1]/100;
    h+='<tr><td class="nm">'+esc(cp[0])+'</td><td class="num">'+(cp[1]==='to volume'?'-':fmt(cp[1]))+'</td><td class="num">'+(cp[2]==='to volume'?'-':fmt(cp[2]))+'</td><td class="num">'+fmt(g)+'</td></tr>';
  });
  h+='</tbody></table>';
  h+='<div class="total">Dry film <b>'+fmt(dry)+' g</b> at '+fmt(ih.wg)+'% weight gain · dispersion <b>'+fmt(disp)+' g</b> at '+fmt(ih.solids)+'% solids · water <b>'+fmt(water)+' g</b></div>';
  h+='<p class="small" style="margin-top:8px">'+esc(ih.gradeNote)+'</p>';
  h+='<details><summary>Process parameters<span></span></summary><div class="body"><table><tbody>';
  ih.process.forEach(function(p){ h+='<tr><td class="nm">'+esc(p[0])+'</td><td>'+esc(p[1])+'</td></tr>'; });
  h+='</tbody></table><p class="small">Starting ranges from the film-coating study (ref 37) and the Colorcon sheet (ref 36). Set them on your own pan.</p></div></details>';
  return h;
}
function brandsBlock(a,form){
  var list=(a.brands&&a.brands[form])||[];
  var h='';
  if(form==='capsule'&&a.capsule&&a.capsule.state!=='full'&&a.capsule.state!=='qualitative'&&a.capsule.state!=='brands_only'){
    h+='<div class="msg warn">'+esc(a.capsule.reason||'')+'</div>';
    var alt=((a.brands&&a.brands.capsule&&a.brands.capsule.length)?a.brands.capsule:((a.brands&&a.brands.softgel)||[]));
    if(alt.length){ h+='<p class="small">Capsules that do exist in Egypt for this API:</p>'; list=alt; }
    else return h;
  }
  if(!list.length) return h+(a.user?'<p class="small">Your own entry: no brand table was recorded. Add the products you know if you have them.</p>':'<p class="small">No brand found for this form in the source used.</p>');
  h+='<div class="stack">';
  list.forEach(function(b){ h+='<div class="sitem"><div class="sname">'+esc(b[0])+'</div>'
    +'<div class="sline"><span class="slab">Strength</span><span class="sval">'+esc(b[1]||'-')+'</span></div>'
    +'<div class="sline"><span class="slab">Manufacturer</span><span class="sval">'+esc(b[2])+'</span></div></div>'; });
  h+='</div>';
  if(a.brandNote) h+='<p class="small" style="margin-top:8px">'+esc(a.brandNote)+'</p>';
  h+='<p class="small">Market snapshot: Egyptian Drug Database (CC0), data as published June 2026. Availability and strengths change, and this is not a regulatory reference: check the product on the EDA database before you quote it. Single-ingredient products only.</p>';
  return h;
}

/* ---------- v7: dosage forms, US regulatory ---------- */
var FORMSEL=[
 ['tablet','Tablet, immediate release'],
 ['tablet_er','Tablet, extended release'],
 ['capsule','Hard capsule'],
 ['softgel','Softgel'],
 ['sachet','Sachet / granules'],
 ['suspension','Oral suspension'],
 ['syrup','Syrup / oral solution'],
 ['drops_oral','Oral drops'],
 ['drops_eye','Eye drops'],
 ['drops_ear','Ear drops'],
 ['nasal','Nasal spray or nasal drops'],
 ['cream','Cream'],
 ['ointment','Ointment'],
 ['gel','Gel'],
 ['suppository','Suppository'],
 ['injection','Injection']
];
var FMETA={
 tablet_er:{proc:'Wet granulation or direct compression with a release-controlling polymer (hypromellose, xanthan, povidone), or a matrix tablet; the reference products in this tool are matrix systems.',
   ctrl:['Dissolution profile at several time points, not a single-point test','Matrix uniformity and hardness, because hardness drives release','Alcohol-induced dose dumping for the matrix used'],
   notes:['The polymer system is the product; changing grade changes the profile','Crushing or splitting destroys the release control']},
 softgel:{proc:'Fill a liquid or semi-solid into a gelatin shell on a rotary-die machine, then dry and tumble.',
   ctrl:['Fill weight and shell seal integrity','Shell moisture and brittleness','Leak test, and drug solubility in the fill vehicle'],
   notes:['The fill vehicle is the formulation: oil, surfactant or PEG-based','Gelatin shell is moisture-sensitive; a liquid fill is not a powder blend']},
 sachet:{proc:'Dry blend or granulate, then fill the unit dose into a sachet; enteric-coated pellets are coated before filling.',
   ctrl:['Content uniformity of a single sachet, which is a unit dose','Moisture pick-up and flow','For enteric pellets: acid resistance in 0.1 N HCl before the buffer step'],
   notes:['A sachet is a unit dose, so blend uniformity is a release test','Taste and mouthfeel matter because it is swallowed dispersed']},
 suspension:{proc:'Either a powder blend for reconstitution at the point of use, or a ready-to-use suspension built on a suspending agent and a vehicle.',
   ctrl:['Preservative efficacy (PET) against the labelled preservative system','pH and buffer capacity','Resuspendability and sedimentation volume after standing','Viscosity and pourability','Uniformity of the dose after shaking'],
   notes:['The preservative system and the pH are the two things that decide shelf life','Sugar-free versus sugar changes the vehicle, the sweetness and the viscosity','A powder for reconstitution trades shelf life for a shorter in-use period']},
 syrup:{proc:'Dissolve or suspend in the vehicle, adjust pH, add preservative and flavour, then filter or homogenise.',
   ctrl:['pH and buffer capacity','Preservative efficacy','Specific gravity and density (dose by volume)','Clarity and absence of crystal growth on storage'],
   notes:['Sugar-based versus sugar-free (sorbitol, maltitol) changes mouthfeel, osmolality and stability','Antioxidant and chelator where the drug oxidises','The vehicle, not the drug, usually sets the taste-masking work']},
 drops_oral:{proc:'A concentrated solution or suspension filled into a dropper bottle; dose is counted in drops.',
   ctrl:['Drop volume and its repeatability (the dropper is part of the dose)','Viscosity, because it sets the drop size','pH and preservative','Uniformity of the delivered dose'],
   notes:['A drop formulation is not a small syrup: viscosity and surface tension decide the dose','Preservative and pH still apply']},
 drops_eye:{proc:'Sterile filtration or aseptic processing and fill, single-dose or multi-dose container.',
   ctrl:['Sterility and container closure integrity','Preservative (or a preservative-free unit-dose presentation)','Tonicity and pH, both comfort and stability','Particulate matter and clarity','Drop size and delivered volume'],
   notes:['Ophthalmic grade excipients only; a preservative such as benzalkonium chloride is itself a formulation decision','Sterility is a release test, not a process note']},
 drops_ear:{proc:'Sterile or preserved solution or suspension filled into a dropper bottle.',
   ctrl:['Sterility and preservative','pH','Viscosity, which sets contact time in the ear','Dropper volume'],
   notes:['Not interchangeable with eye drops, even at the same drug concentration','The vehicle is often more viscous than an eye drop']},
 nasal:{proc:'A preserved or sterile solution or suspension in a metered pump, or drops.',
   ctrl:['Sterility or preservative efficacy','Droplet or particle size distribution for a spray','pH and tonicity','Device delivery, priming and shot weight'],
   notes:['The device is part of the product: the same liquid in a different pump is a different product','Mucosal tolerance limits the excipient choice']},
 cream:{proc:'Emulsion (oil-in-water or water-in-oil), homogenised and filled.',
   ctrl:['Viscosity and rheology','Droplet size and homogeneity','Preservative efficacy in a multi-dose jar or tube','Phase separation and freeze-thaw stability'],
   notes:['The emulsion type decides release and skin feel','Preservative partitioning between phases can leave the water phase under-protected']},
 ointment:{proc:'Melt or disperse the drug in the base, then cool and fill.',
   ctrl:['Homogeneity of the dispersion (a suspended drug can settle or agglomerate)','Viscosity and spreadability','For ophthalmic ointment: sterility and metal particle limits'],
   notes:['The base is occlusive, so it changes absorption compared with a cream','A suspended drug in an ointment needs a particle-size control']},
 gel:{proc:'Disperse the gelling agent, neutralise if needed, add drug and solvent, de-aerate and fill.',
   ctrl:['Viscosity and yield value','Homogeneity','pH, especially for a carbomer that only gels when neutralised','Drug release or penetration, not a dissolution test'],
   notes:['Alcohol content is often part of the vehicle and changes penetration','A gel is a semi-solid: viscosity and homogeneity replace the tablet tests']},
 suppository:{proc:'Melt-cast into a mould or compression; the base is the formulation.',
   ctrl:['Uniformity of content and mass','Melting point or dissolution behaviour of the base','Hardness and mould release'],
   notes:['The base (hydrogenated vegetable oil or a PEG) sets release and storage temperature','Polymorphism of the base can change the melting behaviour on storage']},
 injection:{proc:'Aseptic fill, or terminal sterilisation, in a single-dose or multi-dose container.',
   ctrl:['Sterility and bacterial endotoxin','pH and tonicity','Particulate matter and clarity','Assay and related substances','Container closure integrity'],
   notes:['No preservative in a single-dose presentation','The pH and the buffer decide both stability and injection-site tolerance']}
};
function formAvailable(a,k){
  if(a.gel) return (k==='gel');
  /* a tablet form is offered only where the record actually holds a tablet
     composition: a capsule record whose tablet half was removed has no tablet
     to show, and a button that opens an empty card is not a form */
  if(k==='tablet') return !!((a.formula&&a.formula.length)||a.tw!=null);
  if(k==='capsule'){ var c=a.capsule||{state:'none'}; return (c.state==='full'||c.state==='qualitative'||c.state==='brands_only'||c.state==='softgel'||c.state==='sr_pellets'); }
  if(k==='gel'&&a.gel) return true;
  return !!(FORMS[a.id]&&FORMS[a.id][k]);
}
function formLabel(k){ for(var i=0;i<FORMSEL.length;i++){ if(FORMSEL[i][0]===k) return FORMSEL[i][1]; } return k; }
function noDataReason(a,k){
  if(k==='tablet') return 'No tablet composition is held for this API: its composition is a capsule fill, and no tablet source is recorded for it.';
  if(k==='nasal') return 'None of the APIs in this tool has a nasal product in the US listing set used for this snapshot, so there is no sourced nasal composition to show.';
  if(k==='drops_ear') return 'No single-ingredient ear drop of this API is in the US listing set: the ear products that exist are combinations (ciprofloxacin with dexamethasone or hydrocortisone).';
  return 'No single-ingredient '+esc(short(a))+' product in this form with a label composition was found in the US listing set (openFDA, snapshot '+esc(SNAPD.dl)+').';
}
function formCard(a,k){
  if(k==='gel'&&a.gel&&window.gelCard) return window.gelCard(a);
  var f=(FORMS[a.id]||{})[k];
  var m=FMETA[k]||{};
  var h='';
  if(!f){
    h+='<div class="nodata"><b>No data yet for '+esc(formLabel(k))+' of '+esc(short(a))+'.</b><br>'+noDataReason(a,k)+'</div>';
    if(m.ctrl&&m.ctrl.length){
      h+='<details><summary>What this form would need</summary><div class="body"><ul class="cau">';
      m.ctrl.forEach(function(c){ h+='<li>'+esc(c)+'</li>'; });
      h+='</ul></div></details>';
    }
    return h;
  }
  h+='<div class="fblock"><div class="fname">'+esc(f.brand||'')+' &middot; '+esc(f.str||'')+'</div>';
  h+='<div class="fmeta">'+esc(f.df||'')+(f.route?' &middot; '+esc(f.route):'')+' &middot; '+esc(f.lab||'')+(f.cat?' &middot; '+esc(f.cat):'')+(f.appno?' &middot; '+esc(f.appno):'')+(f.ndc?' &middot; NDC '+esc(f.ndc):'')+'</div></div>';
  h+='<h3>Composition stated on the label</h3>';
  h+='<table><thead><tr><th>Ingredient</th><th>Function</th></tr></thead><tbody>';
  (f.ings||[]).forEach(function(x){ h+='<tr><td class="nm">'+esc(x.n)+'</td><td>'+esc(x.f)+'</td></tr>'; });
  h+='</tbody></table>';
  h+='<p class="formnote">The label lists these ingredients without quantities, so no percentage is shown for this form and none has been calculated. For the tablet and capsule forms the tool does calculate a formula; for the forms on this list the composition below is the sourced one.</p>';
  if(m.proc) h+='<h3>Process</h3><p style="font-size:14px;margin:0">'+esc(m.proc)+'</p>';
  if(m.ctrl&&m.ctrl.length){ h+='<h3>Critical controls for this form</h3><ul class="cau">'; m.ctrl.forEach(function(c){ h+='<li>'+esc(c)+'</li>'; }); h+='</ul>'; }
  if(m.notes&&m.notes.length){ h+='<h3>Formulation points to preserve</h3><ul class="cau">'; m.notes.forEach(function(c){ h+='<li>'+esc(c)+'</li>'; }); h+='</ul>'; }
  h+='<p class="small">Source: openFDA drug/NDC record for '+esc(f.brand||'')+' ('+esc(f.lab||'')+', NDC '+esc(f.ndc||'-')+') and its label, set '+esc(f.set||'-')+', effective '+esc(f.eff||'-')+'. Snapshot '+esc(SNAPD.dl)+'.</p>';
  if(a.trial&&window.trialSheet) h+=window.trialSheet(a);
  return h;
}
function usRegBlock(a){
  var u=UREG[a.id];
  var h='';
  if(!u){ return '<p class="small">'+(a.user?'Your own entry: no US regulatory record in this snapshot.':'No US regulatory record in this snapshot.')+'</p>'; }
  if(u.st!=='ok'){
    h+='<div class="nodata"><b>No US listing.</b> '+esc(short(a))+' does not appear as a single-ingredient product in the Orange Book data files (snapshot '+esc(SNAPD.ob)+'), so there is no US reference listed drug, TE code, patent or exclusivity record to show, and no label excipient list.';
    if(u.combos&&u.combos.length) h+=' It appears in the file only inside combination products ('+esc(u.combos.slice(0,3).join('; '))+(u.ncomb>3?' and '+(u.ncomb-3)+' more':'')+').';
    h+='</div>';
    return h+regFoot();
  }
  h+='<div class="kv">';
  h+='<div><b>Reference listed drug</b>'+esc(u.brand)+' &middot; '+esc(u.appfull||u.app)+'</div>';
  h+='<div><b>Dosage form and route</b>'+esc(prettyDF(u.df))+'</div>';
  h+='<div><b>Application</b>'+esc(u.appno)+(u.appdate?' &middot; '+esc(prettyDate(u.appdate)):'')+'</div>';
  h+='<div><b>Marketing status</b>'+esc(u.type==='DISCN'?'DISCN - discontinued in the Orange Book':(u.type==='RX'?'RX - prescription':(u.type==='OTC'?'OTC - over the counter':u.type)))+'</div>';
  h+='<div><b>Reference standard</b>'+esc(u.rs==='Yes'?'Yes':'No')+'</div>';
  h+='</div>';
  h+='<h3>Strength by strength</h3><div class="stack">';
  (u.str||[]).forEach(function(s){
    var te=s.te?esc(s.te):'not given in the source';
    var pats=(s.pat||[]);
    var patLine=pats.length?(pats.length+' listed, latest expiry '+esc(latestDate(pats.map(function(p){return p.e;})))):
      'none listed';
    var exc=(s.exc||[]);
    var excLine=exc.length?esc(exc.map(function(e){return e.c+(e.d?' - '+e.d:'');}).join('; ')):'none listed';
    h+='<div class="sitem"><div class="sname">'+esc(prettyStrength(s.s))+'</div>'
      +'<div class="sline"><span class="slab">TE code</span><span class="sval">'+te+'</span></div>'
      +'<div class="sline"><span class="slab">Approval</span><span class="sval">'+esc(prettyDate(s.ap))+'</span></div>'
      +'<div class="sline"><span class="slab">Patents</span><span class="sval">'+patLine+'</span></div>'
      +'<div class="sline"><span class="slab">Exclusivity</span><span class="sval">'+excLine+'</span></div>'
      +'</div>';
  });
  h+='</div>';
  var allPat=[]; (u.str||[]).forEach(function(s){ (s.pat||[]).forEach(function(p){ if(!allPat.some(function(x){return x.n===p.n&&x.e===p.e;})) allPat.push(p); }); });
  if(allPat.length){
    h+='<details class="sub"><summary>All patents listed ('+allPat.length+')</summary><div class="body"><table><thead><tr><th>US patent</th><th>Expires</th><th>Flags</th></tr></thead><tbody>';
    allPat.forEach(function(p){
      var fl=[]; if(p.ds==='Y') fl.push('drug substance'); if(p.dp==='Y') fl.push('drug product'); if(p.u) fl.push(esc(p.u)); if(p.dl==='Y') fl.push('delisted');
      h+='<tr><td class="nm">'+esc(p.n)+'</td><td>'+esc(p.e||'not stated')+'</td><td>'+fl.join(', ')+'</td></tr>';
    });
    h+='</tbody></table></div></details>';
  }
  h+='<h3>What the reference product contains</h3>';
  var lab=u.lab||{};
  if(lab.excipients){
    h+='<p style="font-size:13.5px;margin:0 0 6px">'+esc(lab.excipients)+'</p>';
    h+='<p class="small">openFDA label for '+esc(lab.brand||u.brand)+' ('+esc(lab.mfr||'')+'), set '+esc(lab.set_id||'-')+', effective '+esc(fmtEff(lab.effective_time))+'.</p>';
  } else if(lab.found){
    h+='<div class="msg warn">A label record exists for '+esc(u.appno)+' in openFDA, but it does not state the inactive ingredients in a form this tool can quote.</div>';
  } else {
    h+='<div class="msg warn">No label record for '+esc(u.appno)+' in openFDA, so the reference product\'s excipient list cannot be shown. This application is marked discontinued in the Orange Book, and openFDA does not carry its label.</div>';
  }
  if(u.alt&&u.alt.length) h+='<p class="small">Other RLD applications the Orange Book flags for this ingredient: '+esc(u.alt.join(' | '))+'</p>';
  if(u.fn) h+='<p class="small">'+esc(u.fn)+'</p>';
  return h+regFoot();
}
function regFoot(){
  return '<p class="small" style="margin-top:10px">Snapshot: Orange Book data files last modified '+esc(SNAPD.ob)+', downloaded '+esc(SNAPD.dl)+'; openFDA label records pulled the same day. The Orange Book is updated monthly, so a newer edition may exist by the time you read this.</p>'
   +'<p class="small">This is US data only. It says nothing about Egyptian registration, which is the EDA\'s: a product can be approved here and unregistered in Egypt, or the reverse.</p>';
}
function prettyStrength(s){
  if(!s) return '';
  var t=String(s).replace(/\bEQ\b/g,'equivalent to').replace(/(\d)\s*MCG\b/g,'$1 mcg').replace(/(\d)\s*MG\b/g,'$1 mg').replace(/(\d)\s*GM\b/g,'$1 g').replace(/(\d)\s*ML\b/g,'$1 mL');
  t=t.replace(/\s+/g,' ').replace(/equivalent to\s+/gi,'equivalent to ');
  return t.charAt(0).toUpperCase()+t.slice(1);
}
function prettyDF(s){
  if(!s) return '';
  var parts=String(s).split(';');
  var df=parts[0].toLowerCase(), rt=(parts[1]||'').toLowerCase();
  return df.charAt(0).toUpperCase()+df.slice(1)+(rt?', '+rt:'');
}
function prettyDate(s){
  if(!s) return 'not given';
  if(/Approved Prior to/i.test(s)) return 'approved before 1982 (the file gives no date)';
  return 'approved '+s;
}
function latestDate(ds){
  var best=null,bt=-1;
  ds.forEach(function(d){ var t=Date.parse(d); if(!isNaN(t)&&t>bt){bt=t;best=d;} });
  return best||'not stated';
}
function fmtEff(s){
  if(!s) return '-';
  s=String(s); if(s.length!==8) return s;
  var m=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return parseInt(s.slice(6,8),10)+' '+m[parseInt(s.slice(4,6),10)-1]+' '+s.slice(0,4);
}


function _src(e){
  var s=(e.s&&e.s.length)?e.s.join(', '):'PubChem record, no primary source named';
  if(e.d&&e.d.length){var d=String(e.d[0]); if(d&&!/^https?:/i.test(d)&&d.length<110&&d.toLowerCase()!==String((e.s||[])[0]||'').toLowerCase()) s+=' \u00b7 '+d;}
  return s;
}
function _val(list,apiName,baseName){
  if(!list||!list.length) return '';
  var h='';
  list.forEach(function(e){
    h+='<div class="val">'+esc(e.v)+(e.bf?' <span class="bf">(for the base'+(baseName?', '+esc(baseName):'')+')</span>':'')+'</div>';
    h+='<div class="src">'+esc(_src(e))+'</div>';
  });
  return h;
}
function _row(label,inner){
  return '<div class="vrow"><div class="lbl">'+label+'</div>'+(inner||'<div class="na">Not stated in the sources consulted.</div>')+'</div>';
}
function chemBlock(a){
  var c=CHEM.apis[a.id];
  if(!c) return '<p class="small"><b>No chemical record is held for this entry in this build.</b> That is a gap in this tool, not a statement that none exists: no structure, SMILES or InChIKey has been recorded here, and none is implied.</p>';
  var h='';
  h+='<div class="structbox">';
  if(c.png) h+='<img class="struct" alt="Structure of '+esc(c.name)+'" src="data:image/png;base64,'+c.png+'">';
  h+='<div class="structmeta"><b>'+esc(c.name)+'</b>';
  h+='<div class="small">2D structure from PubChem CID '+c.cid+'.'+(c.basecid?' Drawn for the salt/hydrate as marketed; the parent substance is CID '+c.basecid+'.':'')+'</div>';
  if(c.smiles) h+='<div class="small" style="margin-top:5px">SMILES</div><div class="code">'+esc(c.smiles)+'</div>';
  if(c.inchikey) h+='<div class="small" style="margin-top:5px">InChIKey</div><div class="code">'+esc(c.inchikey)+'</div>';
  h+='</div></div>';
  /* The factor shown is the factor the calculation applies, read from the same
     field the engine reads. It is never recomputed here: a second method on the
     same screen produced a competing number, and for a salt that carries two
     base molecules per formula unit it was wrong by a factor of two. The two
     molecular weights are shown as a check on the record, never as the factor. */
  var applied=apiFactor(a);
  var fac='<div class="val" data-factor="'+esc(String(applied))+'">'+esc(String(applied))+' mg of the marketed substance per 1 mg of base</div>'+
          '<div class="src">Stored with this row, and the number every calculation in this tool applies to the dose.</div>';
  if(c.basemw&&c.mw){
    var r=parseFloat(c.mw)/parseFloat(c.basemw);
    if(isFinite(r)){
      if(Math.abs(r-applied)<=0.005){
        fac+='<div class="src">The two molecular weights in this record agree with it: '+esc(c.mw)+' / '+esc(c.basemw)+' = '+r.toFixed(3)+'.</div>';
      } else {
        fac+='<div class="src">The two molecular weights in this record give '+esc(c.mw)+' / '+esc(c.basemw)+' = '+r.toFixed(3)+'. That is <b>not</b> the factor and is not used as one. Dividing one weight by the other once only gives the factor for a salt that carries one base molecule per formula unit, in the same hydrate form the dose refers to; where the formula unit carries two, or the dose refers to a different hydrate, the ratio is not comparable with the factor. The calculation uses '+esc(String(applied))+'. If the two ought to agree, the row needs checking against its source.</div>';
      }
    }
  }
  h+=_row('Molecular formula and weight','<div class="val">'+esc(c.formula||'-')+' \u00b7 '+esc(c.mw||'-')+' g/mol</div><div class="src">PubChem CID '+c.cid+', computed formula and molecular weight</div>');
  h+=_row('Salt / hydrate factor',fac);
  h+=_row('pKa',_val(c.pka));
  h+=_row('Ionisation across the GI pH range','<div class="val">'+esc(c.ion.txt)+'</div>');
  h+=_row('logP',_val(c.logp));
  h+=_row('logD at a stated pH','');
  h+=_row('Melting point',_val(c.mp));
  h+=_row('Polymorphic forms',_val(c.poly));
  h+=_row('Aqueous solubility',_val(c.sol));
  h+=_row('Solubility in formulation solvents',_val(c.solv));
  h+=_row('Hygroscopicity',_val(c.hyg));
  var deg='';
  (c.degr||[]).forEach(function(e){ deg+='<div class="val">'+esc(e.v)+'</div><div class="src">'+esc(e.t)+' \u00b7 '+esc((e.s||[]).join(', '))+'</div>'; });
  h+=_row('Degradation routes',deg);
  var comp='';
  if(c.kegg&&c.kegg.id){
    var nm=(c.kegg.names||[]).join(' | ');
    comp+='<div class="val">'+esc(nm)+'</div>';
    comp+='<div class="src">KEGG DRUG '+esc(c.kegg.id)+' name field. '+(c.kegg.usp?'A USP name is listed, which means a USP monograph exists for this substance. ':'No USP name is listed in this entry. ')+(c.kegg.jp?'A Japanese Pharmacopoeia (JP) name is listed. ':'')+'Ph. Eur. and BP status is not verified in this build: check the current edition before relying on a compendial limit, and note that monograph tests and limits are not reproduced here.</div>';
  } else comp='<div class="val na">No pharmacopoeial name found in the sources consulted, and Ph. Eur./BP status is not verified in this build.</div>';
  h+=_row('Compendial identity',comp);
  h+=_row('Storage as stated by the source',_val(c.storage));
  h+=_row('Incompatibilities',_val(c.incompat));
  if(c.lab&&c.lab.lines&&c.lab.lines.length){
    var L='';
    c.lab.lines.slice(0,6).forEach(function(t){ L+='<div class="val">'+esc(t)+'</div>'; });
    L+='<div class="src">openFDA label for '+esc(c.lab.brand||'')+' ('+esc(c.lab.mfr||'')+'), set '+esc(c.lab.set||'')+', effective '+esc(c.lab.eff||'')+'</div>';
    h+=_row('Statements on the US label',L);
  }
  h+='<p class="small" style="margin-top:8px">Every value above is quoted from the named source, and where a source gives several values they are all shown rather than averaged. Values marked "(for the base)" come from the record of the parent substance, because the salt record carries no experimental data. Values were pulled on '+esc(CHEM.snap&&CHEM.snap.pv?CHEM.snap.pv:'21 December 2026')+'.</p>';
  return h;
}
function _exRow(label,inner){return '<div class="vrow"><div class="lbl">'+label+'</div>'+(inner||'<div class="na">Not stated in the sources consulted.</div>')+'</div>';}
function _exVal(list){
  if(!list||!list.length) return '';
  var h='';list.forEach(function(e){h+='<div class="val">'+esc(e.v)+'</div><div class="src">'+esc((e.s||[]).join(', ')||'PubChem record, no primary source named')+'</div>';});return h;
}
/* ---------- FDA IID, read as what it is ----------
   The IID records, for an approved product of a given dosage form and route,
   the highest potency of that inactive ingredient seen per unit dose. It is a
   record of what exists, not a limit, not a recommendation, not a typical
   level and not a safety threshold.                                                  */
function iidBlock(d){
  if(!d||!d.oral||!d.oral.length){
    return '<div class="val na">No IID record for this ingredient in this build.</div>';
  }
  var withVal=[],noVal=0;
  d.oral.forEach(function(x){ if(x.max&&!/^(na|n\/a)$/i.test(String(x.max).trim())) withVal.push(x); else noVal++; });
  var h='';
  h+='<div class="iidhead">Highest amount of this ingredient recorded per unit dose in an approved product, by dosage form.</div>';
  if(withVal.length){
    h+='<table class="iid"><thead><tr><th>Dosage form</th><th class="num">Maximum potency per unit dose</th></tr></thead><tbody>';
    withVal.forEach(function(x){ h+='<tr><td class="nm">'+esc(x.form)+'</td><td class="num">'+esc(x.max)+'</td></tr>'; });
    h+='</tbody></table>';
  } else {
    h+='<div class="val">The IID lists this ingredient in oral dosage forms, but records no potency amount for any of them.</div>';
  }
  var blank=d.oral.filter(function(x){return withVal.indexOf(x)<0;}).map(function(x){return x.form;});
  h+='<div class="iidforms">Dosage forms listed with no potency amount ('+blank.length+'): '+esc(blank.slice(0,10).join(', ')+(blank.length>10?', and '+(blank.length-10)+' more':'')||'none')+'.</div>';
  h+='<div class="iidforms">Route: the IID file records a route and a dosage form on each row. This build stores the dosage form and the routes recorded for the ingredient as a whole ('+esc((d.routes||[]).join(', ')||'not stated')+'), so the route for a single row cannot be shown here. Read it from the IID file before quoting one of these figures in a submission.</div>';
  h+='<div class="iidwarn"><b>What this number is not:</b> it is not a recommended level, not a typical use level, not a safety limit and not a maximum allowed concentration. It is the top of the range that happens to exist in approved products of that dosage form. A formulation can use more, and would then have to justify it on its own evidence; a formulation can use less, and usually does.</div>';
  h+='<div class="src">FDA Inactive Ingredient Database, Inactive Ingredient Search for Approved Drug Products. Database last updated 19 October 2026, data through 21 September 2026, updated quarterly; accessed 21 December 2026. '+(d.iid_count?d.iid_count+' IID records for this ingredient across every route and dosage form.':'')+' Routes recorded: '+esc((d.routes||[]).join(', ')||'not stated')+'.</div>';
  h+='<div class="iidsep"><b>Separately:</b> a typical formulation use level from the literature is <i>not</i> available in this build (the Handbook of Pharmaceutical Excipients is the reference and is not open access), and no in-house precedent has been recorded here. The only sourced figure on this card is the IID one above. Enter your own precedent in the studio if you have one.</div>';
  return h;
}
function exItem(d){
  var h='<div class="exitem" data-n="'+esc((d.name+' '+(d.grades||[]).join(' ')+' '+(d.fn||[]).join(' ')).toLowerCase())+'">';
  h+='<h4>'+esc(d.name)+'</h4>';
  h+='<p class="sub">'+esc((d.fn||[]).join(' \u00b7 ')||'Function not stated in the tool data')+(d.cid?' \u00b7 PubChem CID '+d.cid:'')+'</p>';
  h+='<details><summary>Properties</summary><div class="body">';
  h+=_exRow('Molecular weight',d.mw?'<div class="val">'+esc(d.mw)+' g/mol'+(d.formula?' \u00b7 '+esc(d.formula):'')+'</div><div class="src">PubChem CID '+d.cid+', computed</div>':'<div class="val na">No single molecular weight: this is a polymer or a mixture of variable composition.</div>');
  h+=_exRow('Grade used in the formulas',(d.grades&&d.grades.length)?'<div class="val">'+esc(d.grades.join('; '))+'</div><div class="src">Names as they appear in this tool\u2019s own formulas</div>':'');
  h+=_exRow('Solubility',_exVal(d.sol));
  h+=_exRow('HLB (surfactants)','');
  h+=_exRow('Viscosity grade',_exVal(d.visc));
  h+=_exRow('Typical particle size','');
  h+=_exRow('FDA IID: maximum potency per unit dose',iidBlock(d));
  h+=_exRow('Monograph','');
  h+=_exRow('Key incompatibilities',_exVal(d.incompat));
  h+=_exRow('Hygroscopicity',_exVal(d.hyg));
  h+=_exRow('Identification',(d.cas||d.unii)?'<div class="val">'+(d.cas?'CAS '+esc(d.cas)+' ':'')+(d.unii?'\u00b7 UNII '+esc(d.unii):'')+'</div><div class="src">FDA Inactive Ingredient Database</div>':'');
  h+='</div></details></div>';
  return h;
}
function openExcRef(){
  var h='';
  h+='<p class="small" style="margin:0 0 8px">The excipients this tool uses, with the properties a formulation chemist needs. Molecular weight, solubility and incompatibility statements come from PubChem records with the source named under each value. HLB, viscosity grade, particle size and pharmacopoeial monographs are left blank where this build could not source them: the Handbook of Pharmaceutical Excipients is the reference for those, and it is not open access.</p>';
  h+='<div class="iidpanel"><div class="iidpt">How the FDA IID figure is used in this tool</div>';
  h+='<div class="iidp"><b>Maximum potency per unit dose</b> is the highest amount of that inactive ingredient recorded in an approved product of that dosage form and route. That is all it is.</div>';
  h+='<div class="iidp">It is <b>not</b> a recommended concentration, <b>not</b> a typical use level, <b>not</b> a universal safety limit, and <b>not</b> a maximum allowable concentration for every formulation. Those are four different claims and this tool makes none of them.</div>';
  h+='<div class="iidp">What the tool shows: the maximum potency per unit dose with its dosage form and route, the number of IID records behind it, the database date and the access date. What it does not have: a literature typical level or an in-house precedent for each excipient. Those are named as missing rather than estimated.</div>';
  h+='<div class="iidp">An actual formulation-specific justification belongs with the formula, not with the database: record it on the excipient row in the studio, and it is kept with the version.</div></div>';
  h+='<input class="exq" id="exq" type="search" placeholder="Filter excipients \u00b7 hypromellose, stearate, surfactant">';
  h+='<div id="exlist">';
  EXCREF.list.forEach(function(d){ h+=exItem(d); });
  h+='</div>';
  openSheet('Excipients ('+EXCREF.list.length+')',h);
  var q=document.getElementById('exq');
  q.addEventListener('input',function(){
    var v=q.value.toLowerCase().trim();
    Array.prototype.forEach.call(document.querySelectorAll('#exlist .exitem'),function(el){
      var n=el.getAttribute('data-n')||'';
      el.style.display=(!v||n.indexOf(v)>=0)?'':'none';
    });
  });
}


/* ---------- v8: verified in-house records ---------- */
var VER_KEY='apiform.v8.verified';
var VER=[];
try{ var _v=localStorage.getItem(VER_KEY); if(_v){ var _va=JSON.parse(_v); if(Array.isArray(_va)) VER=_va.filter(function(r){return r&&r.api;}); } }catch(e){ VER=[]; }
function verSave(){ try{ localStorage.setItem(VER_KEY,JSON.stringify(VER)); }catch(e){} }
function verFor(id){ return VER.filter(function(r){return r.api===id;}); }
function verNewId(){ return 'ver-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,6); }
var VFIELDS=[
 ['company','Company where it was applied','text',''],
 ['product','Product name','text',''],
 ['batch','Batch size','text','e.g. 50 kg'],
 ['date','Date','date',''],
 ['formula','Formula as actually executed','textarea','Paste the executed formula, one line per ingredient: name, % w/w, mg'],
 ['changes','Changes from the suggested formula','textarea','What you changed and why'],
 ['psize','Particle size','text','e.g. API d50 45 um'],
 ['lod','Granule LOD','text','e.g. 1.8%'],
 ['hardness','Tablet hardness','text','e.g. 7-9 kp'],
 ['force','Compression force','text','e.g. 15 kN'],
 ['speed','Press speed','text','e.g. 30 rpm'],
 ['gran','Granulation details','textarea','Binder, amount, water, kneading and drying time, mill screen'],
 ['coat','Coating parameters','textarea','Product, solids, spray rate, inlet temperature, pan speed, weight gain'],
 ['disso','Dissolution profile','textarea','Medium, apparatus, rpm, timepoints and % released'],
 ['assay','Assay and other results','text','e.g. 99.2% assay, 0.4% total impurities'],
 ['stab','Stability timepoints','textarea','Condition, timepoints, results'],
 ['approved','Approved by','text','Name and role']
];
function verSection(a){
  var rs=verFor(a.id), n=rs.length;
  var h='<details'+(n?'':'')+'><summary>In-house batch records'+(n?' ('+n+')':'')+'</summary><div class="body">'+
    '<p class="small"><b>What this field is asking for.</b> The company\u2019s own batch manufacturing record for a batch it actually made: what was weighed and what was done, in numbers, rather than what a paper says should be done. '+
    'Before designing anything, find out whether your own site has made something close, and read that record: it is faster and more truthful than any published paper.</p>';
  if(!n){
    h+='<p class="small">Nothing here yet. A formula in this tool is a literature starting point, not a validated formula. When one has actually been made at your plant and worked, record it with <b>Record an in-house batch</b>: the record then carries your company, the date and the batch results, and the card shows it as your in-house record. That is your record of your own work; this tool has verified nothing.</p>';
  } else {
    rs.forEach(function(r){
      h+='<div class="exitem"><h4>'+esc(r.product||'Untitled product')+' '+markChip(a)+'</h4>';
      h+='<p class="sub">In-house record'+(r.company?' \u00b7 '+esc(r.company):'')+(r.date?' \u00b7 '+esc(r.date):'')+(r.approved?' \u00b7 approved by '+esc(r.approved):'')+'</p>';
      var rows=[['Company',r.company],['Product',r.product],['Batch size',r.batch],['Date',r.date],
        ['Formula as executed',r.formula],['Changes from the suggestion',r.changes],
        ['Particle size',r.psize],['Granule LOD',r.lod],['Hardness',r.hardness],['Compression force',r.force],['Press speed',r.speed],
        ['Granulation',r.gran],['Coating',r.coat],['Dissolution',r.disso],['Assay and results',r.assay],['Stability',r.stab],['Approved by',r.approved]];
      rows.forEach(function(x){ if(x[1]) h+='<div class="vrow"><div class="lbl">'+esc(x[0])+'</div><div class="val" style="white-space:pre-wrap">'+esc(x[1])+'</div></div>'; });
      h+='<div class="verbar"><button type="button" data-edit="'+esc(r.id)+'">Edit record</button><button type="button" data-del="'+esc(r.id)+'">Delete record</button></div>';
      h+='</div>';
    });
  }
  h+='<div class="verbar"><button type="button" class="pri" data-new="'+esc(a.id)+'">Record an in-house batch</button></div>';
  h+='</div></details>';
  return h;
}
function openVerForm(apiId,recId){
  var a=byId[apiId]; if(!a) return;
  var r=recId?VER.filter(function(x){return x.id===recId;})[0]:null;
  var h='<p class="small" style="margin:0 0 10px">This record says the formula was made and worked at your site. It is kept in this browser, like your own entries, and it is the only thing in this tool that marks a formula as verified.</p>';
  h+='<form id="verForm">';
  VFIELDS.forEach(function(f){
    var v=r?(r[f[0]]||''):'';
    h+='<div class="verfield"><label>'+esc(f[1])+'</label>';
    if(f[2]==='textarea') h+='<textarea id="vf_'+f[0]+'" placeholder="'+esc(f[3])+'">'+esc(v)+'</textarea>';
    else h+='<input id="vf_'+f[0]+'" type="'+f[2]+'" placeholder="'+esc(f[3])+'" value="'+esc(v)+'">';
    h+='</div>';
  });
  h+='<div class="verbar"><button type="submit" class="pri">Save record</button><button type="button" id="vfCancel">Cancel</button></div></form>';
  openSheet(r?'Edit in-house record':'Record an in-house batch',h);
  document.getElementById('vfCancel').onclick=closeSheet;
  document.getElementById('verForm').onsubmit=function(ev){
    ev.preventDefault();
    var rec={id:r?r.id:verNewId(),api:apiId,saved_at:new Date().toISOString()};
    VFIELDS.forEach(function(f){ rec[f[0]]=(document.getElementById('vf_'+f[0]).value||'').trim(); });
    if(!rec.product){ alert('A product name is needed: the record has to say what was made.'); return; }
    if(r){ var i=VER.findIndex(function(x){return x.id===r.id;}); if(i>=0) VER[i]=rec; }
    else VER.push(rec);
    verSave(); closeSheet(); renderCard();
  };
}
document.addEventListener('click',function(e){
  var t=e.target;
  if(!t||!t.getAttribute) return;
  var n=t.getAttribute('data-new'); if(n){ openVerForm(n,null); return; }
  var ed=t.getAttribute('data-edit'); if(ed){ var rec=VER.filter(function(x){return x.id===ed;})[0]; if(rec) openVerForm(rec.api,ed); return; }
  var dl=t.getAttribute('data-del'); if(dl){ if(confirm('Delete this in-house record?')){ VER=VER.filter(function(x){return x.id!==dl;}); verSave(); renderCard(); } }
});

/* ---- the record's own source, named by what it actually is -----------------
   "the document" says nothing a reader can act on. Each record's copy names its
   source by type instead - leaflet, label, paper, guideline, patent - and keeps
   "document" where the record's own metadata does not establish a single type.
   A wrong type is worse than a vague word, so anything mixed or unrecognised
   stays "document". The generic copy (the scope box, the chip legend, the
   proposal help) is not touched: it speaks about sources in general. */
function srcKindOf(name){
  var s=String(name||'');
  if(/\b(US|EP|CN|WO|JP|KR)\s?[\d][\d,\/\.]{4,}|\bpatent\b/i.test(s)) return 'patent';
  if(/(summary of product characteristics|\bsmpc\b|package leaflet|patient information leaflet|\bleaflet\b)/i.test(s)) return 'leaflet';
  if(/(prescribing information|product label|product labelling|product labeling|\bdailymed\b|\bopenfda\b)/i.test(s)) return 'label';
  if(/(\bguidance\b|\bguideline\b|\bich\b|\btrs\s*\d)/i.test(s)) return 'guideline';
  if(/(journal|et al\.|\bpmc\b|peer.?reviewed|\bj pharm\b|int j pharm|pharm res|pharmaceutics|acta pharm|rev cienc|quim nova|iistj|chem eng|proceedings|conference|dissolution technol)/i.test(s)) return 'paper';
  return null;
}
function srcKindsOf(text){
  var t=String(text||''), out={};
  [['patent',/\b(US|EP|CN|WO|JP|KR)\s?[\d][\d,\/\.]{4,}|\bpatent\b/i],
   ['leaflet',/summary of product characteristics|\bsmpc\b|package leaflet|patient information leaflet|\bleaflet\b/i],
   ['label',/prescribing information|product label|product labelling|product labeling|\bdailymed\b|\bopenfda\b|\bFDA label\b/i],
   ['guideline',/\bguidance\b|\bguideline\b|\bich\b|\btrs\s*\d/i],
   ['paper',/\bpaper\b|\bjournal\b|\bstudy\b|\bet al\.|\bpmc\b|peer.?reviewed|\bmonograph\b/i]
  ].forEach(function(k){ if(k[1].test(t)) out[k[0]]=1; });
  return Object.keys(out);
}
function srcWord(a){
  try{
    /* the document the copy means is the one the record's own basis sentence
       names: that is where "the document" comes from in the first place */
    /* a record with no basis sentence of its own (the docgap records) is
       classified on its own account of its source, not on nothing */
    var _bt=String((a&&a.basis)||'');
    if(!_bt&&a&&a.docgap) _bt=String(a.docgap.what||'')+' '+String(a.docgap.whyNoFormula||'');
    var _bk=srcKindsOf(_bt);
    window.__srcBasisKinds=_bk;
    if(_bk.length===1) return _bk[0];
    if(_bk.length>1) return 'document';
    /* no fallback to the reference list: it is assembled later than the first
       paint, which made the word differ between the first render and the
       settled one. The basis sentence is record data and is there from the
       start, so the word is the same on every paint. */
    return 'document';
    var b=(typeof basisInfo==='function')?basisInfo(a||{}):null;
    if(!b) return 'document';
    var names=[];
    /* the document the formula rests on first: that is what the copy means by
       "the document". The full reference list is the fallback only when the
       record names no basis document. */
    (b.docs||[]).forEach(function(d){ if(d&&d.name) names.push(String(d.name)); });
    if(!names.length) (b.cited||[]).forEach(function(d){ if(d&&d.name) names.push(String(d.name)); });
    window.__srcDocs=names.slice(0,4);
    if(!names.length) return 'document';
    var kinds={}, n=0;
    names.forEach(function(x){ var k=srcKindOf(x); if(k){ kinds[k]=1; n++; } });
    var keys=Object.keys(kinds);
    /* every cited source has to classify, and to the same type: one unclassified
       name could be the one the sentence is about */
    if(keys.length===1&&n===names.length) return keys[0];
    return 'document';
  }catch(e){ return 'document'; }
}
/* the copy that speaks about sources in general, or about a document as a
   concept, and must not be renamed */
var SRC_KEEP=[
 'not a regulatory document',
 'a document with its page',
 'no document gives it and this is the tool\u2019s proposal',
 'no document gives it and this is the tool\'s proposal',
 'a figure a published document states',
 'with no document behind it',
 'no document behind it',
 'A document that lists which excipients',
 'does a document on this record state',
 'a document already states',
 'is not a document',
 'not a document,'
];
function srcSubText(s,w){
  if(!s||!/document/i.test(s)) return s;
  var keep=[], i=0, prot=s;
  SRC_KEEP.forEach(function(p){
    var idx=prot.indexOf(p);
    while(idx>-1){
      var tok='\u0001K'+(i++)+'\u0001';
      prot=prot.slice(0,idx)+tok+prot.slice(idx+p.length);
      keep.push([tok,p]);
      idx=prot.indexOf(p,idx+tok.length);
    }
  });
  var out=prot
    .replace(/\bThe document\b/g,'The '+w)
    .replace(/\bthe document\b/g,'the '+w)
    .replace(/\bThis document\b/g,'This '+w)
    .replace(/\bthis document\b/g,'this '+w)
    .replace(/\bThat document\b/g,'That '+w)
    .replace(/\bthat document\b/g,'that '+w)
    .replace(/\bA document\b/g,'A '+w)
    .replace(/\ba document\b/g,'a '+w)
    .replace(/\bNo document\b/g,'No '+w)
    .replace(/\bThe cited document\b/g,'The cited '+w)
    .replace(/\bthe cited document\b/g,'the cited '+w)
    .replace(/\bany document\b/g,'any '+w)
    .replace(/\bAny document\b/g,'Any '+w)
    .replace(/\bno document\b/g,'no '+w)
    .replace(/\bits document\b/g,'its '+w)
    .replace(/\bnamed document\b/g,'named '+w)
    .replace(/\bdocument\u2019s\b/g,w+'\u2019s')
    .replace(/\bdocument's\b/g,w+"'s");
  keep.forEach(function(k){ out=out.split(k[0]).join(k[1]); });
  return out;
}
function srcSubNodes(root,a){
  var w=srcWord(a);
  window.__srcWord=w;
  if(w==='document'){ window.__srcCount=0; return 0; }
  var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false), nodes=[], n;
  while((n=walker.nextNode())) nodes.push(n);
  var c=0;
  nodes.forEach(function(t){
    /* the record's name is its identifier: it reads the same in the rail and on
       the card, so it is not renamed here */
    var p=t.parentNode, skip=false;
    while(p&&p!==root){
      var cl=(p.className||'').toString();
      if(/\bnamestrip\b/.test(cl)||(/\brhead\b/.test(cl)&&p.querySelector&&p.querySelector('h2')&&p.contains(t)&&/^H2$/.test(t.parentNode.tagName))){ skip=true; break; }
      if(/^H2$/.test(p.tagName)&&p.parentNode&&/\bmdid\b/.test((p.parentNode.className||'').toString())){ skip=true; break; }
      p=p.parentNode;
    }
    if(skip) return;
    /* the one-word provenance chip: "document" there labels where a level came
       from, so it takes the same name as the copy around it */
    if(t.nodeValue&&t.nodeValue.trim()==='DOCUMENT'&&t.parentNode&&t.parentNode.classList&&t.parentNode.classList.contains('mk')){
      t.nodeValue=t.nodeValue.replace('DOCUMENT',w.toUpperCase()); c++; return;
    }
    if(t.nodeValue&&t.nodeValue.trim()==='document'&&t.parentNode&&t.parentNode.classList&&t.parentNode.classList.contains('rkind')){
      t.nodeValue=t.nodeValue.replace('document',w); c++; return;
    }
    var s=t.nodeValue, o=srcSubText(s,w);
    if(o!==s){ t.nodeValue=o; c++; }
  });
  window.__srcCount=c;
  return c;
}
/* the card is built, then partly rebuilt again - panels on a tab click, row
   notes, the total line - so naming the source once is not enough: a watcher
   names whatever arrives later, and re-arms on every render for the record on
   screen. Text that already names its source is left alone, so a second pass
   costs nothing. */
var _srcObs=null;
/* the row chip is a marker, not prose: same casing and size, the noun only */
function srcChipWord(a){
  var w=srcWord(a);
  return (w==='document')?'DOCUMENT':w.toUpperCase();
}
window.srcChipWord=srcChipWord;
function srcWatch(a){
  try{
    if(_srcObs){ _srcObs.disconnect(); _srcObs=null; }
    var host=document.querySelector('#card .card');
    if(!host) return;
    var w=srcWord(a);
    if(w==='document'){ window.__srcWord=w; return; }
    srcSubNodes(host,a);
    if(!window.MutationObserver) return;
    _srcObs=new MutationObserver(function(muts){
      for(var i=0;i<muts.length;i++){
        var m=muts[i];
        if(m.type==='childList'){
          for(var j=0;j<m.addedNodes.length;j++){
            var n=m.addedNodes[j];
            if(n.nodeType===3){ var o=srcSubText(n.nodeValue,w); if(o!==n.nodeValue) n.nodeValue=o; }
            else if(n.nodeType===1){ try{ srcSubNodes(n,a); }catch(e){} }
          }
        } else if(m.type==='characterData'){
          var t=m.target, o2=srcSubText(t.nodeValue,w);
          if(o2!==t.nodeValue) t.nodeValue=o2;
        }
      }
    });
    _srcObs.observe(host,{childList:true,subtree:true,characterData:true});
  }catch(e){}
}
function renderCard(){
  var a=byId[S.id]; if(!a){card.innerHTML='';return;}
  if(a.kind==='docgap'){
    card.innerHTML='<div class="card">'+(typeof coverageBlock==='function'?coverageBlock(a):'')+((typeof docGapCard==='function')?docGapCard(a):'')+
      (typeof methodsBlock==='function'?methodsBlock(a):'')+'</div>';
    try{ if(typeof numberReferences==='function') numberReferences(card); }catch(e){}
    try{ history.replaceState(null,'','#api='+a.id); }catch(e){}
    return;
  }
  var res=null, tw=null, isCap=(S.form==='capsule'), cap=a.capsule||{state:'none'};
  var otherForm=(S.form!=='tablet'&&S.form!=='capsule');
  var list=(S.form==='tablet')?others():[];
  /* a linked API is a proposal, never an ingredient: this record's own formula
     and its own figures are computed on their own, and the other API is shown
     as its own formula beside it. Adding two formulas together would be
     inventing a formulation no document has made. */
  var _linked=list.slice();
  if(_linked.length) list=[];
  var h='';
  h+='<div class="card'+(verFor(a.id).length?' vercard':'')+'">';
  h+='<h2>'+esc(a.name)+(a.user?' <span class="ownbadge">your entry</span>':'')+(list.length?' <span class="plus">+ '+list.map(function(o){return esc(o.label);}).join(' + ')+'</span>':'')+'</h2>';
  h+='<p class="sub">'+esc(a.cls)+list.map(function(o){return ' + '+esc(o.api.cls);}).join('')+(a.strength?(' &middot; <b>'+esc(a.strength)+'</b>'):'')+'</p>';
  h+='<!--SUMSLOT-->';
  if(S.comboNotice&&S.comboNotice.length){
    var _cn=S.comboNotice.map(function(id){ return byId[id]?esc(byId[id].name):esc(id); }).join(' + ');
    h+='<div class="msg warn" data-combonotice="1" style="margin:0 0 12px">This link carries a second API: <b>'+_cn+'</b>. No document in this tool’s sources gives a formula for the two together, so the card proposes a design to test instead of a formula, and says so in words. A documented combination has its own record: open it from <b>Combinations</b> in the record filters.</div>';
    try{ h+=proposalBlock(a,list); }catch(e){}
  }
  /* a second or third API linked to this record: if no document in the sources
     gives a formula for them together, the card proposes a design and says so */
  try{
    if(list.length&&!pairsOf(a,list).some(function(p){ return p.e&&p.e.prod; })){
      h+=proposalBlock(a,list);
    }
  }catch(e){}
  h+='<div class="msg" id="comboState" style="display:none;margin:0 0 12px"></div>';
  h+=(typeof coverageBlock==='function'?coverageBlock(a):'');
  if(_linked.length){
    _linked.forEach(function(o){
      var x=o.api, rows=(x.formula||[]);
      h+='<div class="otherapi" data-other-api="'+esc(x.id)+'" style="margin:14px 0 0">';
      h+='<h3>'+esc(x.name)+' &mdash; its own formula, at its own dose</h3>';
      h+='<p class="small">This is '+esc(short(x))+'\u2019s own record, printed as its own formula. It is not part of a combined composition: no document in this tool\u2019s sources gives a formula for the two together, so nothing here has been added to anything else.</p>';
      h+='<div class="tblwrap"><table class="mbt fmt"><thead><tr><th>Component</th><th class="num"><span class="thlab">% w/w</span></th><th class="num"><span class="thlab">mg</span></th></tr></thead><tbody>';
      rows.forEach(function(r){
        h+='<tr><td class="nm">'+esc(String(r[0]||''))+'<div class="refsub">'+esc(String(r[4]||''))+'</div></td><td class="num">'+esc(fmt(r[2]))+'</td><td class="num">'+esc(fmt(r[3]))+'</td></tr>';
      });
      h+='</tbody></table></div>';
      h+='<p class="small">'+esc(short(x))+'\u2019s own tablet weight: '+(x.tw!=null?fmt(x.tw)+' mg':'not stated in its record')+'. Its own figures are its own; they are not combined with '+esc(short(a))+'\u2019s.</p>';
      h+='</div>';
    });
  }
  /* BCS is an oral solid's classification. On a topical gel the badge is not
     marked not-applicable: it is not rendered at all, the same way the field in
     Properties is not rendered. A chip that says "not applicable" is still a
     chip about a field this form does not have. */
  h+='<div class="badges">'+(S.form==='gel'?'':'<span class="b">'+esc(bcsChip(a.bcs))+'</span>')+'<span class="b grey">'+esc(String(a.process||'not stated').split(';')[0])+'</span><span class="b grey">'+(otherForm?formLabel(S.form):(isCap?'Capsule':(list.length?'Tablet, '+(list.length+1)+' APIs':'Tablet')))+'</span>'+(verFor(a.id).length?'<span class="b ver">Your in-house record</span>':'')+'</div>';
  /* a BCS class with nothing behind it is a bare claim: the note names the row
     or the report the class rests on, and where the sources disagree it prints
     both rather than choosing for the reader */
  if(a.bcsNote) h+='<p class="small" data-bcsnote="1">BCS: '+esc(a.bcsNote)+'</p>';

  if(otherForm){
    h+=formCard(a,S.form);
    /* the rule the section is built on, said once at the top of it */
    h+='<p class="small" data-gatherrule="1"><b>How to read this section.</b> A data-gathering checklist is only useful if every line tells you either where to get the thing or why the thing does not exist for your case. Every field below holds a value, or says which kind of empty it is.</p>';
  if(window.unknownsBlock) h+=window.unknownsBlock(a);
    h+='<details><summary>Properties</summary><div class="body"><div class="kv">';
    /* three states a field can be in, and they are not interchangeable: it holds
       a value; it exists but is empty and says which kind of empty; or it does
       not apply to this dosage form and is not rendered at all. BCS is an oral
       solid's classification, so a gel does not show the field. */
    var _props=[['Usual dose',a.dose],['Solubility',a.sol],['pH stability',a.ph],['Main challenge',a.challenge],[(S.form==='gel'?'Process for the gel form':(S.form==='capsule'?'Process for the capsule form':'Process for the tablet form')),a.process]];
    if(S.form!=='gel') _props.unshift(['BCS class',a.bcs]);
    _props.forEach(function(x){
      /* an empty field says which kind of empty it is: this tool has not
         recorded it, it does not apply, or no such data exists. A blank is not
         an allowed state. */
      var _val=x[1];
      if(_val==null||String(_val).trim()===''){
        _val='Not recorded in this build. The field exists so it can be filled; an empty field here means this tool has not recorded it, not that no such data exists.';
      }
      h+='<div><b>'+esc(x[0])+'</b>'+esc(_val)+'</div>';
    });
    h+='</div></div></details>';
    h+='<details><summary>Cautions</summary><div class="body"><ul class="cau">';
    /* a caution that cites a document cites by pointer, so the number is the
       card's own and not a number typed by hand into the data */
    if(a.cautionsHTML&&a.cautionsHTML.length){ a.cautionsHTML.forEach(function(c){ h+='<li>'+c+'</li>'; }); }
    else { a.cautions.forEach(function(c){ h+='<li>'+esc(c)+'</li>'; }); }
    h+='</ul></div></details>';
      if(S.form==='gel'){
        /* the Orange Book does not apply to a topical gel, so the field is not
           shown at all; what is shown is the register entry this record holds,
           the way the Orange Book row on a tablet shows the actual listing */
        h+='<details><summary>Regulatory listing</summary><div class="body">'+
           '<div class="kv"><div><b>Held here</b>'+esc(a.id==='aescin-deas-gel'?'Reparil Gel N (10 mg + 50 mg)/g gel, summary of product characteristics, Polish register of medicinal products (Rejestr Produktów Leczniczych), section 2.':'No register entry is held for this record.')+'</div></div>'+
           '</div></details>';
      } else {
        h+='<details><summary>US regulatory (Orange Book)</summary><div class="body">'+usRegBlock(a)+'</div></details>';
      }
    h+='<details><summary>Chemical data</summary><div class="body">'+chemBlock(a)+'</div></details>';
    /* a gel is not a tablet or a capsule, so no engine section renders one: the
       methods section still appears, and says what the databases hold or do not */
    if(S.form==='gel'&&window.methodsBlock){ try{ h+=methodsBlock(a); }catch(e){} }
  h+=verSection(a);
    var rid=a.refs.slice();
    h+='<details><summary>References</summary><div class="body">'+(a.user&&a.source?'<p class="small"><b>Your source:</b> '+esc(a.source)+'</p>':'')+srcList(rid)+'</div></details>';
    h+='</div>';
    card.innerHTML=h;
  try{ srcWatch(a); }catch(e){}
    /* a card drawn for a non-tablet form takes the same shell as every other
       record: the five tabs, the references re-homed, the combination state and
       the print control. Leaving this branch out is what made the gel the one
       card without tabs. */
    try{ mergedUI(a); }catch(e){}
    try{ if(typeof numberReferences==='function') numberReferences(card); }catch(e){}
    try{ mdRefHome(card); }catch(e){}
    try{ mdComboState(a); }catch(e){}
    try{ if(typeof mdEnsurePrint==='function') mdEnsurePrint(); }catch(e){}
    var _eb2=document.getElementById('editMe'), _db2=document.getElementById('delMe');
    if(_eb2) _eb2.onclick=function(){ openForm(byId[S.id]); };
    if(_db2) _db2.onclick=function(){ deleteEntry(S.id); };
    try{ var hs2='#api='+a.id+'&form='+S.form; history.replaceState(null,'',hs2); }catch(e){}
    return;
  }
  if(isCap){
    if(cap.state==='full'){
      res=calcCapsule(a,S.dose); tw=res.fill;
      h+=capsuleResultHTML(res,a);
      h+=bsButton(a);
      if(cap.sizeNote) h+='<p class="small">'+esc(cap.sizeNote)+'</p>';
      if(cap.process) h+='<p class="small">'+esc(cap.process)+'</p>';
    } else if(cap.state==='qualitative'){
      h+='<div class="msg warn">'+esc(cap.reason)+'</div>';
      h+='<h3>What is in the capsule</h3>';
      h+='<table><tbody>';
      (cap.ingredients||[]).forEach(function(x){h+='<tr><td class="nm">'+esc(x)+'</td></tr>';});
      h+='</tbody></table>';
      h+='<div class="total">Capsule size <b>'+esc(cap.size||'-')+'</b> \u00b7 '+esc(cap.kind||'')+(cap.shell?' \u00b7 shell: '+esc(cap.shell):'')+'</div>';
      h+='<p class="small">No percentages are shown because the source does not publish the fill amounts. Nothing is calculated from an incomplete composition.</p>';
    } else {
      h+='<div class="msg warn">'+esc(cap.reason||'No capsule data for this API.')+'</div>';
      if(cap.kind) h+='<p class="small">Marketed capsule type: '+esc(cap.kind)+'.</p>';
      h+='<div class="refuse">No capsule formula is printed, because this tool has no sourced composition for it. A fill weight invented here would look like a formula and would not be one.</div>';
    }
    if(S.api2) h+='<div class="msg warn">Additional APIs are set, but a fixed-dose combination is built as a tablet here. Switch to Tablet to use them.</div>';
    h+=coatBlock(a,1);
  } else {
    if(a.doseMode==='fixed'){
      h+='<div class="msg warn">This row is a fixed published prototype: the API is a 100,000 IU/g premix, so the dose is set by the premix strength, not by the tablet weight.</div>';
    }
    /* a weight the reader types is a readout, not a rebuild: the formula on the
       card is the record's, always. The what-if at another weight lives in the
       Formula studio, which is where this card already points. */
    res=calcTablet(a,S.dose,list,null); tw=res.tw;
    if(list.length) h+=comboBlock(a,list,res);
    h+=tabletResultHTML(res,a,list);
    if(res.ok){ h+=bsButton(a); h+=coatBlock(a,res.tw*(1-res.drug/100)); }
  }

  if(window.unknownsBlock) h+=window.unknownsBlock(a);
  h+='<details><summary>Properties</summary><div class="body"><div class="kv">';
  [['BCS class',a.bcs],['Usual dose',a.dose],['Solubility',a.sol],['pH stability',a.ph],['Main challenge',a.challenge],['Process'+(isCap&&cap.process?' (capsule)':' (tablet)'),(isCap&&cap.process)?cap.process:a.process]].forEach(function(x){
    h+='<div><b>'+esc(x[0])+'</b>'+esc(x[1])+'</div>';
  });
  h+='</div></div></details>';

  list.forEach(function(o){
    h+='<details><summary>'+esc(o.label)+' properties</summary><div class="body"><div class="kv">';
    [['BCS class',o.api.bcs],['Usual dose',o.api.dose],['Solubility',o.api.sol],['pH stability',o.api.ph],['Main challenge',o.api.challenge],['Process (tablet)',o.api.process]].forEach(function(x){
      h+='<div><b>'+esc(x[0])+'</b>'+esc(x[1])+'</div>';
    });
    h+='</div></div></details>';
  });

  h+='<details><summary>Why each excipient</summary><div class="body"><ul class="why">';
  var wl=(isCap&&cap.formula)?cap.formula:a.formula;
  wl.forEach(function(f){ h+='<li><b>'+esc(f[0])+'</b> — '+esc(f[4])+'</li>'; });
  h+='</ul></div></details>';

  h+='<details><summary>Cautions</summary><div class="body"><ul class="cau">';
  a.cautions.forEach(function(c){ h+='<li>'+esc(c)+'</li>'; });
  h+='</ul></div></details>';

  h+='<details><summary>Brands in Egypt</summary><div class="body">'+brandsBlock(a,S.form);
  if(list.length) h+='<p class="small">These are single-ingredient products. A combination product, where one exists for a pair, is named in the compatibility check above.</p>';
  h+='</div></details>';
  h+='<details><summary>US regulatory (Orange Book)</summary><div class="body">'+usRegBlock(a)+'</div></details>';
  h+='<details><summary>Chemical data</summary><div class="body">'+chemBlock(a)+'</div></details>';
  h+=verSection(a);

  /* the stored composition here is the tablet formula's, at the record's own
     tablet weight. On a capsule card it is a different composition entirely, so
     it is not rendered at all rather than rendered out of sight. */
  if(S.form==='tablet'){
  var _bi=basisInfo(a);
  var _title=a.user?'The formula you entered':(_bi.cls==='starting'?'Stored composition':'Published formula');
  h+='<details><summary>'+_title+' ('+fmt(a.refDose)+' '+esc(a.doseUnit)+')'+(a.user?'':' - for comparison')+'</summary><div class="body">';
  h+=basisBlock(a);
  /* The stored figures and the calculated ones are both shown, each labelled.
     Two unlabelled numbers for the same row read as a contradiction. */
  var refRes=null;
  try{ refRes=calcTablet(a,a.refDose,[]); }catch(e){ refRes=null; }
  var refRows=(refRes&&refRes.ok)?refRes.rows:null;
  h+='<p class="small"><b>Stored figures</b> are what this row records. <b>Recalculated</b> is the same row computed at its own reference dose by this tool, which rounds each percentage and mass; where the two differ, both are shown and the calculated table above is the one the arithmetic uses.</p>';
  h+='<div class="stack">';
  (a.formula||[]).forEach(function(f,i){
    var cr=(refRows&&refRows[i])?refRows[i]:null, extra='';
    if(cr){
      var dp=(cr.dispPct!=null?cr.dispPct:cr.pct), dm=(cr.dispMg!=null?cr.dispMg:cr.mg);
      if(Math.abs(dp-f[2])>0.005||Math.abs(dm-f[3])>0.05)
        extra='<div class="sline"><span class="slab">recalculated</span><span class="sval">'+f2(dp)+'% &middot; '+fmt(dm)+' mg</span></div>';
    }
    h+='<div class="sitem"><div class="sname">'+(typeof roleTag==='function'?roleTag(f[1],/active/i.test(f[1]||'')?'api':'exc'):'')+esc(f[0])+'</div>'
      +'<div class="sline"><span class="slab">% w/w stored</span><span class="sval">'+fmt(f[2])+'</span></div>'
      +'<div class="sline"><span class="slab">mg stored</span><span class="sval">'+fmt(f[3])+'</span></div>'+extra+'</div>';
  });
  h+='</div><p class="small">Reference tablet weight: '+fmt(a.tw)+' mg. '+esc(a.basis)+'.</p></div></details>';
  }

  var refIds=a.refs.slice();
  list.forEach(function(o){ refIds=refIds.concat(o.api.refs); });
  h+='<details><summary>References</summary><div class="body">'+(a.user&&a.source?'<p class="small"><b>Your source:</b> '+esc(a.source)+'</p>':'')+srcList(refIds)+'</div></details>';

  if(a.user) h+='<div class="myrow" style="margin-top:10px"><div><div class="nm">Your entry</div><div class="meta">'+esc(a.source||'')+'</div></div><div style="display:flex;gap:6px"><button type="button" class="mini" id="editMe">Edit</button><button type="button" class="mini danger" id="delMe">Delete</button></div></div>';
  h+='<details><summary>How the numbers were calculated</summary><div class="body">';
  h+='<p class="small">The dose is converted to the weight of the API substance (for a salt, a hydrate or a premix this is not the same number as the label claim). The tablet weight is the one you or the row sets as a target, and it is checked against every constraint: the excipient minimums and maximums, and any drug loading floor or ceiling. If the target cannot satisfy them, no formula is printed. The excipients share the remaining mass in proportion to their reference percentages, held inside their own minimum and maximum, and the whole composition is then re-added and checked against the tablet weight.</p>';
  h+='<p class="small">The reference product&rsquo;s drug loading is shown for comparison and is never carried over to a different dose or a different API. The calculation steps above show every equation with its numbers.</p>';
  h+='<p class="small">Capsule sizing uses the measured bulk and tapped density of your blend against the published capsule volumes, and reports the two published volume sets separately where they disagree. Without a measured density no size is estimated.</p>';
  h+='<p class="small">Digits: numbers are shown and calculated in Latin digits. Arabic-Indic digits typed or pasted into a number field are converted on entry.</p></div></details>';
  h+='</div>';
  h=h.replace('<!--SUMSLOT-->',(res&&res.ok)?cardSummary(a,res,isCap):'');
  card.innerHTML=h;
  try{ srcWatch(a); }catch(e){}
  try{ mergedUI(a); }catch(e){}
  try{ if(typeof numberReferences==='function') numberReferences(card); }catch(e){}
  try{ mdRefHome(card); }catch(e){}
  try{ mdComboState(a); }catch(e){}
  try{ if(typeof mdEnsurePrint==='function') mdEnsurePrint(); }catch(e){}

  var _eb=document.getElementById('editMe'), _db=document.getElementById('delMe');
  if(_eb) _eb.onclick=function(){ openForm(byId[S.id]); };
  if(_db) _db.onclick=function(){ deleteEntry(S.id); };
  var b=document.getElementById('batch');
  if(b){
    b.addEventListener('input',function(){
      var raw=b.value, start=b.selectionStart, end=b.selectionEnd, c=cleanNum(raw);
      if(start==null) start=raw.length;
      if(end==null) end=start;
      var cleanStart=cleanNum(raw.slice(0,start)).length, cleanEnd=cleanNum(raw.slice(0,end)).length;
      if(c!==raw) b.value=c;
      var v=parseFloat(c);
      if(isFinite(v)&&v>0){
        S.batch=v; var pos=window.scrollY; renderCard(); window.scrollTo(0,pos);
        var nb=document.getElementById('batch');
        if(nb){ nb.value=c; nb.focus(); nb.setSelectionRange(cleanStart,cleanEnd); }
      }
    });
    b.addEventListener('blur',function(){ b.value=cleanNum(b.value); });
  }
  try{
    var hs='#api='+a.id+'&dose='+S.dose+'&form='+S.form+'&coat='+S.coat;
    if(list[0]) hs+='&api2='+list[0].id+'&dose2='+list[0].dose;
    if(list[1]) hs+='&api3='+list[1].id+'&dose3='+list[1].dose;
    history.replaceState(null,'',hs);
  }catch(e){}
}

/* ---- the record index -------------------------------------------------------
   One list, grouped by the dosage form the record opens on, so a newcomer can
   see what is in the tool without already knowing a name. The status word on a
   row is rowStateTag's own verdict on that record's rows - the same function the
   card's row chips use - collapsed to the shortest true phrase. No second
   computation, no score. */
var _idxTags={};
/* a documented combination is a record whose own formula carries more than one
   active: it is a product a document made, not two records joined here */
function isCombo(a){
  if(!a||a.kind==='docgap') return false;
  return (a.formula||[]).filter(function(r){ return r&&/^active$/i.test(String(r[1]||'')); }).length>1;
}
function recForm(a){
  if(a.kind==='docgap') return 'docgap';
  if(a.gel) return 'gel';
  var c=a.capsule||{};
  return (c.primary||c.state==='full')?'capsule':'tablet';
}
function idxTags(a){
  if(Object.prototype.hasOwnProperty.call(_idxTags,a.id)) return _idxTags[a.id];
  var tags=[];
  try{
    var f=recForm(a);
    if(f==='tablet'||f==='capsule'){
      var res=(f==='capsule')?calcCapsule(a,a.refDose):calcTablet(a,a.refDose,[],{});
      tags=((res&&res.rows)||[]).map(function(r){ return rowStateTag(r,a); });
    }
  }catch(e){ tags=[]; }
  _idxTags[a.id]=tags;
  return tags;
}
/* ONE API, SEVERAL STRENGTHS. The index lists a substance once; its strengths
   live on the card, because the strength belongs to the card - a reader standing
   on metformin who wants the 200 should not go back to the index and hunt.
   The map is explicit: an identity parsed out of a title is a guess, and two
   records of one molecule must never end up apart because their titles differ. */
/* the group is read from the data, not written by hand: two records belong to
   one substance when they share an alias, and the alias list is a field every
   record carries. A hand-written list is a rule that only reaches the records
   someone remembered to add to it. */
var _apiOf=null;
function apiMap(){
  if(_apiOf) return _apiOf;
  var par={}, byAlias={};
  DATA.forEach(function(a){ par[a.id]=a.id; });
  function root(x){ while(par[x]!==x){ par[x]=par[par[x]]; x=par[x]; } return x; }
  DATA.forEach(function(a){
    (a.aliases||[]).forEach(function(al){
      var k=String(al||'').trim().toLowerCase(); if(!k) return;
      if(byAlias[k]){ var r1=root(byAlias[k]), r2=root(a.id); if(r1!==r2) par[r1]=r2; }
      else byAlias[k]=a.id;
    });
  });
  _apiOf={};
  DATA.forEach(function(a){ _apiOf[a.id]=root(a.id); });
  return _apiOf;
}
function apiKey(a){ return apiMap()[a.id]||a.id; }
function apiRecord(a){
  var k=apiKey(a), sib=apiSiblings(a);
  for(var i=0;i<sib.length;i++){ if(sib[i].id===k) return sib[i]; }
  return sib[0]||a;
}
/* the group's first record in the data, which is the one the substance is
   listed under: the strip says "this tool" against it and the index row takes
   its name */
function apiBase(a){
  var k=apiKey(a), sib=apiSiblings(a);
  return sib[0]||a;
}
/* what the strip calls the substance: the alias every record of the group
   shares, so a card that says its salt form is not stated is not labelled with
   another record's salt */
function apiStripName(a){
  var sib=apiSiblings(a), inter=null;
  sib.forEach(function(x){
    var set={}; (x.aliases||[]).forEach(function(al){ var t=String(al||'').trim().toLowerCase(); if(t) set[t]=1; });
    if(inter===null){ inter=set; return; }
    Object.keys(inter).forEach(function(t){ if(!set[t]) delete inter[t]; });
  });
  /* the label is Latin script: an Arabic alias is a name the tool holds, not the
     name to head a strip with when a Latin one is shared too */
  var base=apiBase(a), tok=null, any=null;
  ((base.aliases)||[]).forEach(function(al){
    var t=String(al||'').trim().toLowerCase(); if(!inter||!inter[t]) return;
    if(!any) any=t;
    if(!tok && /^[a-z][a-z0-9 .\-\/]*$/.test(t)) tok=t;
  });
  tok=tok||null;
  if(!tok){
    /* no Latin alias is shared by every record of the group: the base record's
       own name is the substance, and it is Latin */
    return String(apiBase(a).name||a.name||'').replace(/\s*\(.*\)$/,'');
  }
  if(!tok) return String(base.name||a.name||'').replace(/\s*\(.*\)$/,'');
  return tok.charAt(0).toUpperCase()+tok.slice(1);
}
function apiName(a){
  return String(apiRecord(a).name||a.name||'').replace(/\s*\(.*\)$/,'');
}
function apiSiblings(a){
  var k=apiKey(a);
  return DATA.filter(function(x){ return apiKey(x)===k; });
}
/* a row's state has to be true of every record it stands for: "published
   formula" on a substance whose other strengths are the tool's proposal asserts
   provenance for the strength that is open and, by proximity, for the rest. */
function apiStatus(sib){
  var n=sib.length, p=sib.filter(isPublished).length;
  if(n>1){
    if(p===n) return 'all '+n+' published';
    if(p) return p+' of '+n+' published';
    var st={};
    sib.forEach(function(x){ var k=idxStatus(x); st[k]=(st[k]||0)+1; });
    var keys=Object.keys(st);
    if(keys.length===1) return keys[0];
    return keys.map(function(k){ return st[k]+' '+k; }).join(' \u00b7 ');
  }
  return idxStatus(sib[0]);
}
/* the index's rows: one per API, in the group of the first form its records
   are built in. Counting and rendering both read this one list, so a button
   cannot say 3 and then show 1 row. */
function apiRowsOf(list){
  var byKey={}, out=[];
  ['tablet','capsule','gel','docgap'].forEach(function(g){
    list.filter(function(a){ return recForm(a)===g; }).forEach(function(a){
      var k=apiKey(a);
      if(byKey[k]){ byKey[k].recs.push(a); return; }
      var row={key:k,group:g,recs:[a]}; byKey[k]=row; out.push(row);
    });
  });
  out.forEach(function(r){
    r.sortKey=String(apiName(r.recs[0])).toLowerCase();
  });
  out.sort(function(x,y){ return x.sortKey.localeCompare(y.sortKey,'en',{sensitivity:'base'}); });
  return out;
}
function formWord(a){
  var f=recForm(a);
  if(f==='docgap') return 'not built here';
  return {tablet:'tablet',capsule:'capsule',gel:'gel'}[f]||f;
}
/* the strength a record is: the active mass its own composition carries, and
   where a record states no composition (a documented composition that prints no
   dose), the strength its own title names. A default dose is not a strength, so
   it is not read as one. */
function activeMassOf(a){
  var rows=a.formula||[], parts=[], tot=0;
  rows.forEach(function(r){
    if(/active/i.test(String(r&&r[1]||''))){
      var mg=Number(r[3]);
      if(isFinite(mg)&&mg>0){ parts.push(mg); tot+=mg; }
    }
  });
  return {parts:parts,tot:tot};
}
function strengthLabel(a){
  /* a topical or per-gram product states its strength per gram or per 100 g,
     and a milligram figure would be the batch, not the strength */
  if(a&&a.strength) return String(a.strength);
  var unit=(/\biu\b/i.test(String(a.dose||''))&&!/\bmg\b/i.test(String(a.dose||'')))?' IU':' mg';
  var rows=(a.formula||[]).filter(function(r){ return /active/i.test(String(r&&r[1]||'')); });
  /* a combination states the actives it carries, in the document's order */
  if(rows.length>1){
    if(rows.length>2) return rows.length+' actives';
    return rows.map(function(r){ return fmt(Number(r[3])); }).join('/')+' mg';
  }
  /* the record's own reference dose is its label strength; the active mass in
     the formula can be a salt (20.7 mg of atorvastatin calcium is 20 mg of
     atorvastatin), so the salt mass is not printed as the strength */
  var t=Number(a.refDose)||null;
  if(t) return fmt(t)+unit;
  var c=Number((a.capsule||{}).refDose)||null;
  if(c) return fmt(c)+' mg';
  var m=String(a.name||'').match(/(\d+(?:\.\d+)?)\s*(mg|IU|g)\b/i);
  if(m) return m[1]+' '+m[2];
  return 'strength not stated';
}
/* what a record actually is, beyond its substance: a sustained-release tablet is
   not another strength of a gastro-retentive one, and a four-active combination
   is not a strength of a single-ingredient product. Both facts are read from the
   record itself - the capsule state, and the words its own title uses - so the
   strip never has to be told which records to group. */
function relOf(a){
  if(!a) return 'immediate';
  var c=a.capsule||{};
  if(/sr_pellets|enteric/i.test(String(c.state||''))) return 'enteric-coated pellets';
  var t=String(a.name||'')+' '+((a.aliases||[]).join(' '));
  var m=t.match(/gastro-?\s?retentive|sustained[\s-]?release|extended[\s-]?release|modified[\s-]?release|delayed[\s-]?release|prolonged[\s-]?release|enteric/i);
  return m?String(m[0]).toLowerCase().replace(/\s+/g,' '):'immediate';
}
/* one active is one active: the salt form does not make a different product, so
   the key is the count, and a combination carries its actives by name */
function activesKey(a){
  var rows=((a&&a.formula)||[]).filter(function(r){ return r&&/^active$/i.test(String(r[1]||'')); });
  if(rows.length<=1) return '1';
  return rows.length+'|'+rows.map(function(r){ return String(r[0]||'').toLowerCase().replace(/\s*\(.*\)$/,'').trim(); }).sort().join('+');
}
/* a strength is another record of the same API, in the same dosage form and the
   same release type, carrying the same actives: it differs in strength only */
function strengthSiblings(a){
  if(!a) return [];
  var form=recForm(a), rel=relOf(a), act=activesKey(a);
  return apiSiblings(a).filter(function(x){
    return recForm(x)===form && relOf(x)===rel && activesKey(x)===act;
  });
}
function otherSiblings(a){
  var st=strengthSiblings(a);
  return apiSiblings(a).filter(function(x){ return st.indexOf(x)<0; });
}
function activeCount(a){ return ((a&&a.formula)||[]).filter(function(r){ return r&&/^active$/i.test(String(r[1]||'')); }).length; }
/* why this record is not another strength: the form it is built in, its release,
   or the actives it carries */
function sibWhy(a,x){
  var bits=[];
  if(recForm(x)!==recForm(a)) bits.push(formWord(x));
  if(relOf(x)!==relOf(a)) bits.push(relOf(x));
  /* a record that is not built here carries no formula, so its active count says
     nothing about the product and is not compared */
  var na=activeCount(a), nx=activeCount(x);
  if(na&&nx){
    if(na!==nx) bits.push(nx+' active'+(nx===1?'':'s')+' against '+na);
    else if(nx>1&&activesKey(x)!==activesKey(a)) bits.push('a different combination');
  }
  return bits.join(', ');
}
/* the strip says which strength is open and what each one is: a bare number is
   not enough where 50 mg is a capsule and 400 mg is a tablet */
function strengthStrip(a){
  var sib=strengthSiblings(a), others=otherSiblings(a);
  if(sib.length<2 && !others.length) return '';
  /* one strength is not a choice: with no sibling to switch to, the strip shows
     no buttons, only the records of this substance that are not strengths */
  var _btns=(sib.length>=2);
  var forms={}; sib.forEach(function(x){ forms[recForm(x)]=1; });
  var mixed=Object.keys(forms).length>1;
  var h='<div class="sstrip" id="sstrip"><span class="sstriplab">'+esc(apiStripName(a))+(sib.length>2?(' \u00b7 '+sib.length+' strengths'):'')+'</span><div class="sstripbtns">';
  /* two records of one API can share a strength (a patent formula and the
     marketed label at 100 mg). A strip of two identical buttons is not a choice,
     so a repeated label carries the word that tells them apart. */
  var _labs=sib.map(function(x){ return strengthLabel(x)+(mixed?(' \u00b7 '+formWord(x)):''); });
  var _dup={}; _labs.forEach(function(l){ _dup[l]=(_dup[l]||0)+1; });
  sib.forEach(function(x,i){
    if(!_btns) return;
    var lbl=_labs[i];
    if(_dup[lbl]>1){
      var pm=String(x.name||'').match(/\(([^)]+)\)/);
      var tag=pm?pm[1].split(/[ ,]/).slice(0,2).join(' '):(x.id===apiBase(x).id?'this tool':'variant');
      lbl+=' \u00b7 '+tag;
    }
    h+='<button type="button" class="sbtn'+(x.id===S.id?' on':'')+'" data-sid="'+esc(x.id)+'">'+esc(lbl)+'</button>';
  });
  h+='</div>';
  /* the records of this substance that are not strengths are still reachable,
     and are named for what they are: a different form, a different release, or
     a combination, never a strength they do not have */
  if(others.length){
    h+='<div class="sstripalt" data-sibalt="1">Also recorded under '+esc(apiStripName(a).toLowerCase())+': '+others.map(function(x){
      var w=sibWhy(a,x);
      return '<button type="button" class="sbtn alt'+(x.id===S.id?' on':'')+'" data-sid="'+esc(x.id)+'">'+esc(String(x.name||'').replace(/\s*\(.*\)$/,''))+'</button>'+(w?' <span class="sibwhy">('+esc(w)+')</span>':'');
    }).join(' &middot; ')+'. Not a strength of this record.</div>';
  }
  h+='</div>';
  return h;
}
function idxStatus(a){
  if(a.kind==='docgap') return 'not built here';
  if(recForm(a)==='gel') return 'composition only';
  /* rowStateTag answers a question about a row's level, not about the record's
     provenance: on a record whose card says "Published formula, used as stated"
     the rows can still be the tool's own levels, and an index word taken from
     the rows alone would contradict the badge. Where the card states the
     formula's provenance, the index says that first. */
  var cls=''; try{ cls=(basisInfo(a)||{}).cls||''; }catch(e){ cls=''; }
  if(cls==='published') return 'published formula';
  if(cls==='adapted'||cls==='adapted-mass') return 'adapted by this tool';
  var tags=idxTags(a);
  if(!tags.length) return 'no formula rows';
  var n=tags.length;
  var doc=tags.filter(function(t){return t==='DOCUMENT';}).length;
  var prop=tags.filter(function(t){return t==='PROPOSAL';}).length;
  var der=tags.filter(function(t){return t==='DERIVED';}).length;
  if(doc===n) return 'every row sourced';
  if(prop===n) return 'the tool\u2019s proposal';
  if(prop>0) return prop+' of '+n+' proposed';
  if(der>0) return 'arithmetic only';
  return 'no published level';
}
function idxStrength(a){
  if(a&&a.strength) return String(a.strength);
  var f=recForm(a), t=Number(a.refDose)||null, c=Number((a.capsule||{}).refDose)||null;
  /* the unit is the record's own: a record dosed in international units must not
     have its number printed as milligrams by the index */
  var txt=String(a.dose||'');
  var iu=(/\biu\b/i.test(txt)&&!/\bmg\b/i.test(txt))?' IU':' mg';
  if(f==='capsule'&&c) return fmt(c)+' mg capsule';
  if(t&&c&&Math.abs(t-c)>0.001) return fmt(t)+' mg tablet \u00b7 '+fmt(c)+' mg capsule';
  if(t) return fmt(t)+iu;
  /* a record with no reference dose still states its strength in its own title:
     the index reads that rather than saying it states none */
  var m=String(a.name||'').match(/(\d+(?:\.\d+)?)\s*(mg|IU|g)\b/i);
  return m?(m[1]+' '+m[2]):'strength not stated';
}
/* the five-second summary at the top of a card: four figures the card prints
   below, taken from the same fields the table prints them from, and one line of
   state. It adds no figure the card does not already carry. */
/* the drug load the card prints, computed once: the summary cell and the
   live readout beside the dose both read this, so they cannot disagree */
function apiFigures(a,res){
  var sm={}; try{ sm=storedRowMap(a)||{}; }catch(e){ sm={}; }
  var apiPct=null, apiMg=null, nAct=0;
  ((res&&res.rows)||[]).forEach(function(r){
    var st=sm[String(r.name)];
    var dp=(st&&st[0]!=null)?st[0]:(r.dispPct!=null?r.dispPct:r.pct);
    var dm=(st&&st[1]!=null)?st[1]:(r.dispMg!=null?r.dispMg:r.mg);
    if(r.kind==='api'){
      nAct++;
      apiMg=(apiMg==null?dm:(apiMg+(dm||0)));
      apiPct=(apiPct==null?dp:(apiPct+(dp||0)));
    }
  });
  return {pct:apiPct,mg:apiMg,n:nAct};
}
/* When the tool's own allocation adds up to something other than 100.00 while
   the masses close on the tablet weight, the tile prints the masses' figure and
   this sentence says which number is which: the allocation's, rounded, or the
   record's printed percentages. Nothing is adjusted in either direction. */
function _allocNote(a){
  try{
    if(window.__vfTotalSrc==='tool'){
      var t=window.__vfAllocTotal;
      if(!t||t.allocated==null||t.fromMass==null) return '';
      if(Math.abs(t.allocated-t.fromMass)<=0.05) return '';
      return ' The tool\u2019s allocation adds to '+f2(t.allocated)+'% because each row\u2019s percentage is rounded before it is printed; '+
        'the masses add to '+f2(t.massSum)+' mg against a '+f2(t.tw)+' mg tablet, so the column closes on '+f2(t.fromMass)+'%.';
    }
    var rows=(a&&a.formula)||[];
    var sum=0,n=0;
    rows.forEach(function(r){ var p=Number(r[2]); if(isFinite(p)){ sum+=p; n++; } });
    if(!n||Math.abs(sum-100)<=0.005) return '';
    return ' This is the record\u2019s own figure: its '+n+' printed percentages add to '+f2(sum)+
      '%, each rounded as the document gives it, and nothing here has been adjusted.';
  }catch(e){ return ''; }
}
function cardSummary(a,res,isCap){
  if(!res||!res.ok) return '';
  var sm={}; try{ sm=storedRowMap(a)||{}; }catch(e){ sm={}; }
  var sp=0, apiMg=null, apiPct=null, m=0, nAct=0;
  (res.rows||[]).forEach(function(r){
    var s=sm[String(r.name)];
    var dp=(s&&s[0]!=null)?s[0]:(r.dispPct!=null?r.dispPct:r.pct);
    var dm=(s&&s[1]!=null)?s[1]:(r.dispMg!=null?r.dispMg:r.mg);
    m++;
    /* the tile adds the same column the table prints, from the same function */
    if(dp!=null) sp+=(typeof rowPctCol==='function'?rowPctCol(dp,dm,(r.tw!=null?Number(r.tw):(res.tw!=null?Number(res.tw):0)),r.note).col:dp);
    /* a combination has more than one active row: the summary then adds the
       actives the table prints rather than showing the last one and calling it
       the drug load */
    if(r.kind==='api'){ nAct++; }
  });
  /* the row chips are computed over the record's own formula rows, so the
     summary counts the same rows with the same function; counting the engine's
     row objects instead reads the wrong fields and calls every row a proposal */
  var frows=(a.formula||[]).filter(function(r){ return !!r; });
  var tags=frows.map(function(r){ return rowStateTag(r,a); });
  var _af=apiFigures(a,res); apiPct=_af.pct; apiMg=_af.mg; nAct=_af.n||nAct;
  var n=tags.length||m;
  var doc=tags.filter(function(t){return t==='DOCUMENT';}).length;
  var der=tags.filter(function(t){return t==='DERIVED';}).length;
  var prop=n-doc-der;
  var apiIdx=-1;
  frows.forEach(function(r,i){ if(/^active$/i.test(String(r[1]||''))) apiIdx=i; });
  /* the allocation comes back in the order of the rows the table prints. On a
     capsule record those are the capsule's rows, not a.formula's, which is the
     tablet's list and may be empty: looking the active up in frows left the
     index at -1 and the drug-load chip kept the stored figure while the table
     printed the allocated one. */
  var calcIdx=-1;
  (res.rows||[]).forEach(function(r,i){ if(calcIdx<0&&r.kind==='api') calcIdx=i; });
  if(calcIdx<0) calcIdx=apiIdx;
  var derOnlyActive=(der===1)&&apiIdx>=0&&tags[apiIdx]==='DERIVED';
  var line;
  var _cls=''; try{ _cls=(basisInfo(a)||{}).cls||''; }catch(e){ _cls=''; }
  /* a record whose badge says the formula is a document's, used as stated, has
     every row from that document: the row tags describe levels, not provenance,
     and the summary must not contradict the badge above it */
  if(_cls==='published') line='Every one of the '+n+' rows is the document\u2019s own figure, as it states it.';
  else if(doc===n) line='Every one of the '+n+' rows carries a published source.';
  else if(doc>0) line=doc+' of the '+n+' rows carry a published source; the rest are this tool\u2019s own figures.';
  else if(derOnlyActive&&prop>0) line='No row carries a published level: the active level is this tool\u2019s arithmetic on the strength the record states, and the excipient levels are its proposal.';
  else if(der>0&&prop===0) line='No row carries a published level: every row is this tool\u2019s arithmetic on the strength the record states.';
  else if(der>0) line='No row carries a published level: '+der+' of the '+n+' rows are this tool\u2019s arithmetic on the strength the record states and '+prop+' are its proposal.';
  else line='No row carries a published level: the figures are this tool\u2019s proposal.';
  var w=isCap?((res.fill!=null)?res.fill:null):((a.tw!=null)?a.tw:res.tw);
  var cell=function(v,lab){ return '<div class="sumcell"><b>'+v+'</b><span>'+lab+'</span></div>'; };
  /* the drug load cell follows the column beside it: when the table is printing
     the server's figures, the header prints the same figure and its label says
     which basis it is on, so the two cannot disagree on one screen */
  var _dlPct=apiPct, _dlLab=(nAct>1?('drug load, '+nAct+' actives (printed rows)'):'drug load');
  try{
    /* the drug-load figure follows the column the table prints: on a record
       whose column this tool builds, the table's active percentage is the
       allocated one, so the chip beside it has to be that same figure and not
       the stored one it was built from. The two were a hundredth apart on the
       doxycycline capsule, which is the kind of disagreement a reader finds
       before they trust anything else on the card. */
    if(window.VF_CALC && typeof recordCalcInputs==='function' && typeof basisInfo==='function' && basisInfo(a).cls==='starting'
       && !(typeof compFiguresAreDocumented==='function' && compFiguresAreDocumented(a))){
      var _ci=recordCalcInputs(a,(window.S&&S.form)?S.form:null,res,null,null);
      if(_ci && calcIdx>=0){
        var _ps=window.VF_CALC.percents(_ci.tw,_ci.masses);
        if(_ps && _ps[calcIdx]!=null){
          _dlPct=_ps[calcIdx];
          _dlLab=(Math.abs(_ps[calcIdx]-(apiPct==null?0:apiPct))>0.005)
            ?(nAct>1?('drug load, '+nAct+' actives (computed here)'):'drug load (computed here)')
            :_dlLab;
        }else if(window.VF_CALC.state(_ci.tw,_ci.masses)!=='ok'){
          _dlLab=(nAct>1?('drug load, '+nAct+' actives (record figure)'):'drug load (record figure)');
        }
      }
    }
  }catch(e){}
  return '<div class="sum" data-summary="1">'+
    /* the drug load cell prints the figure the table prints: for a combination
       that is the sum of the actives' printed percentages, and the label says
       so, because the masses divided give 61.67% and a reader who divides must
       not be left to think one of the two is wrong */
    cell((_dlPct!=null?f2(_dlPct):'-')+'%',_dlLab)+
    cell((w!=null?fmt(w):'-')+' mg',(isCap?'fill mass':'tablet weight'))+
    cell((apiMg!=null?fmt(apiMg):'-')+' mg',(nAct>1?('active mass, '+nAct+' actives'):'active mass'))+
    (function(){
      var _ta=(typeof window.toolAllocTotal==='function')?window.toolAllocTotal(a,(window.S&&S.form)?S.form:null):null;
      var _v=(_ta!=null?_ta:sp);
      window.__vfTotalSrc=(_ta!=null?'tool':'record');
      var _l=(_ta!=null)?'total of the rows':'total of the rows \u00b7 the record\u2019s own figures';
      return cell(f2(_v)+'%',_l);
    })()+
    '<div class="sumline">'+esc(line)+'</div>'+
    ((function(){ var _n=_allocNote(a); return _n?('<div class="sumnote">'+esc(_n.trim())+'</div>'):''; })())+
    '</div>';
}
window.cardSummary=cardSummary;


/* ---- the section bar ---------------------------------------------------------
   Six jumps, nothing moved: every section stays where it was and in the order
   it was in, so a reader who ignores the bar reads exactly the card they read
   before. The bar only opens a section and scrolls to it. */
function _secFind(card,re){
  var ds=card.querySelectorAll('details');
  for(var i=0;i<ds.length;i++){
    var s=ds[i].querySelector('summary');
    if(s&&re.test(String(s.textContent||'').replace(/\s+/g,' ').trim())) return ds[i];
  }
  return null;
}
function buildSectionBar(a){
  var host=document.querySelector('#card .card');
  if(!host||host.querySelector('.secbar')) return;
  var defs=[
    ['Composition',function(c){ return c.querySelector('.formula-head')||c.querySelector('.mbstrip')||c.querySelector('.sum'); }],
    ['Checks',function(c){ return c.querySelector('.mbline')||c.querySelector('.wg.q'); }],
    ['Specification',function(c){ return _secFind(c,/^Specification/i); }],
    ['Trials',function(c){ return _secFind(c,/^(Saved versions|In-house batch records)/i); }],
    ['Calculation',function(c){ return _secFind(c,/^Calculation steps/i); }],
    ['References',function(c){ return _secFind(c,/^References/i); }]
  ];
  var bar=document.createElement('nav');
  bar.className='secbar'; bar.setAttribute('data-secbar','1'); bar.setAttribute('aria-label','Sections of this card');
  var any=false;
  defs.forEach(function(d){
    var t=null; try{ t=d[1](host); }catch(e){ t=null; }
    if(!t) return;
    any=true;
    var b=document.createElement('button');
    b.type='button'; b.className='secbtn'; b.textContent=d[0];
    b.onclick=function(){
      try{
        if(t.tagName==='DETAILS') t.open=true;
        /* the bar wraps to two rows on a phone, so the offset is its measured
           height rather than a number: the section's own summary must clear it */
        var off=(stackH()||((bar.getBoundingClientRect().height||44)+stripH()))+10;
        _scrollToEl(t,off);
        Array.prototype.forEach.call(bar.querySelectorAll('.secbtn'),function(x){ x.className='secbtn'; });
        b.className='secbtn on';
      }catch(e){}
    };
    bar.appendChild(b);
  });
  if(!any) return;
  /* under the summary, so the card still opens with its name and its five-second
     figures and the bar takes over once they scroll away */
  /* the bar is a direct child of the card, right under the pinned head: a bar
     nested inside a short parent would only stick for that parent's height */
  var head=host.querySelector('.rhead');
  if(head&&head.nextSibling) host.insertBefore(bar,head.nextSibling);
  else if(head) host.appendChild(bar);
  else host.insertBefore(bar,host.firstChild);
  try{ buildNameStrip(); }catch(e){}
}
window.buildSectionBar=buildSectionBar;

/* ---- the name strip --------------------------------------------------------
   While a card scrolls, the record it belongs to has to stay on screen: the
   name sits in its own row, printed exactly as the card prints it (the
   parenthetical included, wrapping rather than being cut), and the section bar
   sits directly under it. Both live in ONE sticky wrapper, so they can never
   cross: two separately sticky rows engage at different scroll positions and
   the lower one rides up over the upper one. The wrapper's height is measured,
   never assumed, because it changes when the name wraps on a narrow screen. */
function stackEl(){
  return document.querySelector('#card .card .stickstack');
}
function headEl(){ return document.querySelector('#card .card .rhead'); }
function headH(){ var h=headEl(); return h?Math.ceil(h.getBoundingClientRect().height):0; }
function barEl(){ return document.querySelector('#card .card .secbar'); }
function barH(){ var b=barEl(); return b?Math.ceil(b.getBoundingClientRect().height):0; }
/* the pinned block is the record head; the section bar pins directly under it,
   at the head's measured height. Both are direct children of the card, so the
   head sticks for the whole card rather than for a short parent's height. */
function stackH(){ return headH()+barH(); }
function stripH(){ return 0; }
/* the four cells stay in the pinned head only when they sit on the name's own
   line. When the head is too narrow for that, they leave the pinned block and
   sit in the scrolling part above the table: one copy, in flow, never both. */
function placeCells(){
  var host=document.querySelector('#card .card'); if(!host) return 'none';
  var head=host.querySelector('.rhead'); if(!head) return 'none';
  var sum=head.querySelector('.sum'), out=host.querySelector('.sumout');
  if(!sum) return 'none';
  if(out&&out.parentNode&&out.querySelector('.sum')){
    var line=head.querySelector('.sumline');
    head.insertBefore(sum,line||null);
    if(!out.firstChild&&out.parentNode) out.parentNode.removeChild(out);
    out=host.querySelector('.sumout');
  }
  var h2=head.querySelector('h2');
  var wrapped=!!(h2&&sum&&sum.getBoundingClientRect().top>h2.getBoundingClientRect().top+6);
  if(wrapped){
    if(!out){ out=document.createElement('div'); out.className='sumout'; host.insertBefore(out,head.nextSibling); }
    out.appendChild(sum);
  } else if(out&&out.parentNode&&!out.firstChild){ out.parentNode.removeChild(out); }
  return wrapped?'out':'in';
}
window.placeCells=placeCells;
function syncPin(){
  try{ placeCells(); }catch(e){}
  var host=document.querySelector('#card .card'); if(!host) return;
  var head=headEl(), bar=barEl();
  if(!head) return;
  var hh=headH();
  host.style.setProperty('--head-h',hh+'px');
  if(bar) bar.style.setProperty('top',hh+'px');
  host.style.setProperty('--stack-h',(hh+(bar?barH():0))+'px');
}
/* one switch: whether the subtitle and the chips stay inside the pinned head
   (full) or drop out of it and scroll away with the rest of the card (lean) */
window.PIN_HEAD_FULL=false;
function applyPinMode(){
  var host=document.querySelector('#card .card'); if(!host) return;
  var head=host.querySelector('.rhead'), id=host.querySelector('.mdid');
  if(!head||!id) return;
  var sub=head.querySelector('.sub'), badges=head.querySelector('.badges');
  var meta=host.querySelector('.headmeta');
  if(window.PIN_HEAD_FULL){
    if(meta&&meta.parentNode){
      while(meta.firstChild) id.appendChild(meta.firstChild);
      meta.parentNode.removeChild(meta);
    }
    return;
  }
  if(!meta){
    meta=document.createElement('div'); meta.className='headmeta';
    head.parentNode.insertBefore(meta,head.nextSibling);
  }
  if(sub&&sub.parentNode!==meta) meta.appendChild(sub);
  if(badges&&badges.parentNode!==meta) meta.appendChild(badges);
}
window.applyPinMode=applyPinMode;
window.syncPin=syncPin;
function syncStrip(){
  var host=document.querySelector('#card .card');
  if(!host) return;
  var st=host.querySelector('.stickstack');
  var h=st?Math.ceil(st.getBoundingClientRect().height):0;
  if(h>0) host.style.setProperty('--stack-h',h+'px');
}
function buildNameStrip(){
  /* the thin name strip is gone: the record head itself is the pinned block, so
     the name is printed once, in the head, at the size the card has always used
     for it. Any strip or wrapper an earlier build left behind is removed. */
  var host=document.querySelector('#card .card'); if(!host) return;
  var old=host.querySelector('.namestrip'); if(old&&old.parentNode) old.parentNode.removeChild(old);
  var stack=host.querySelector('.stickstack');
  var bar=host.querySelector('.secbar');
  if(stack){
    if(bar&&stack.contains(bar)) host.insertBefore(bar,stack);
    if(stack.parentNode) stack.parentNode.removeChild(stack);
  }
  try{ applyPinMode(); }catch(e){}
  try{ syncPin(); }catch(e){}
}
window.buildNameStrip=buildNameStrip;



/* the scrolling element is the right pane on a wide screen and the window on a
   narrow one; the card remembers its place on whichever it is */

/* the scroll container is the right pane on a wide screen and the window on a
   narrow one: a jump has to move whichever one is actually scrolling */
function _scrollToEl(el,off){
  var pane=(window.innerWidth>=1100)?document.querySelector('.paneR'):null;
  if(pane&&pane.contains(el)){
    var y=el.getBoundingClientRect().top-pane.getBoundingClientRect().top+pane.scrollTop-(off||0);
    pane.scrollTo({top:Math.max(0,y),behavior:'auto'});
    return;
  }
  var y2=el.getBoundingClientRect().top+window.scrollY-(off||0);
  window.scrollTo({top:Math.max(0,y2),behavior:'auto'});
}
function _paneScroll(v){
  var p=(window.innerWidth>=1100)?document.querySelector('.paneR'):null;
  if(p){ if(v===undefined) return p.scrollTop||0; p.scrollTop=v; return; }
  if(v===undefined) return window.scrollY||0;
  window.scrollTo(0,v);
}

/* ---- the substance list's own controls: letter index, date sort, the ten-row
   window. Every figure and every label here comes from the record: the date is
   the record's own lastReviewed, and a record that carries none is put last
   with the reason printed under the control rather than given a date it does
   not have. ---------------------------------------------------------------- */
var LETTERS='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
function _letterOf(a){
  var n=String(apiName(a)||'').trim().charAt(0).toUpperCase();
  return LETTERS.indexOf(n)>=0?n:'#';
}
function _initial(r){ return _letterOf(r.recs[0]); }
/* every count in the rail is counted over the records the filters above it
   leave, so a chip can never claim rows the list under it is not showing */
function _railSource(){
  var list=_listBase();
  if(S.verOnly) list=list.filter(function(a){ return verFor(a.id).length; });
  if(S.pubMode==='pub') list=list.filter(isPublished);
  else if(S.pubMode==='prop') list=list.filter(function(a){ return !isPublished(a)&&a.kind!=='docgap'; });
  if(S.letter) list=list.filter(function(a){ return _letterOf(a)===S.letter; });
  return list;
}
function _rowDate(r){
  var best='';
  r.recs.forEach(function(x){
    var rec=(window.SRCREC&&window.SRCREC.get)?window.SRCREC.get(x.id):null;
    var d=rec&&rec.lastReviewed?String(rec.lastReviewed).slice(0,10):'';
    if(d&&d>best) best=d;
  });
  return best;
}
function _sortRows(rows,mode){
  var dir=(mode==='old')?-1:1;
  return rows.slice().sort(function(x,y){
    var dx=_rowDate(x), dy=_rowDate(y);
    if(!dx&&!dy) return x.sortKey.localeCompare(y.sortKey,'en',{sensitivity:'base'});
    if(!dx) return 1;
    if(!dy) return -1;
    if(dx===dy) return x.sortKey.localeCompare(y.sortKey,'en',{sensitivity:'base'});
    return dx<dy?dir:-dir;
  });
}
function _buildListCtl(){
  if(document.getElementById('listctl')) { _paintListCtl(apiRowsOf(DATA),apiRowsOf(DATA)); return; }
  /* the third pill joins the two that were already there, and borrows their
     class so it cannot look like a different kind of control */
  var lf=document.getElementById('lfilter');
  if(lf&&!document.getElementById('lfProp')){
    var pb=document.createElement('button');
    pb.type='button'; pb.className='lf'; pb.id='lfProp'; pb.setAttribute('data-f','prop');
    pb.innerHTML='Proposal (starting range) <span class="n" id="lfPropN">0</span>';
    var qb=document.getElementById('lfQ');
    if(qb) lf.insertBefore(pb,qb); else lf.appendChild(pb);
  }
  var host=document.querySelector('.paneL');
  var chipsEl=document.getElementById('chips');
  if(!host||!chipsEl) return;
  var box=document.createElement('div');
  box.id='listctl';
  var row1=document.createElement('div');
  row1.className='lrow'; row1.setAttribute('role','group'); row1.setAttribute('aria-label','Filter the list by first letter');
  var all=document.createElement('button');
  all.type='button'; all.className='lt all'+(S.letter?'':' on'); all.setAttribute('data-l','');
  all.textContent='All';
  all.onclick=function(){ S.letter=''; renderChips(_listBase()); };
  row1.appendChild(all);
  /* two rows of letters, 14 and 13, spelled out rather than left to flex
     wrapping: with All in the first row, the split is All + A-M, then N-Z */
  function addLetter(host,L){
    var b=document.createElement('button');
    b.type='button'; b.className='lt'; b.setAttribute('data-l',L); b.textContent=L;
    b.setAttribute('aria-label','Substances starting with '+L);
    b.onclick=function(){ if(this.classList.contains('empty')) return; S.letter=(S.letter===L?'':L); renderChips(_listBase()); };
    host.appendChild(b);
  }
  LETTERS.slice(0,13).forEach(function(L){ addLetter(row1,L); });
  box.appendChild(row1);
  var row1b=document.createElement('div');
  row1b.className='lrow'; row1b.setAttribute('role','group'); row1b.setAttribute('aria-label','Substances starting with N to Z');
  LETTERS.slice(13).forEach(function(L){ addLetter(row1b,L); });
  box.appendChild(row1b);
  var row2=document.createElement('div');
  row2.className='lrow';
  var lab=document.createElement('label');
  lab.className='lsortlbl'; lab.setAttribute('for','lsort'); lab.textContent='Sort';
  var sel=document.createElement('select');
  sel.id='lsort';
  [['az','A to Z'],['new','Newest reviewed'],['old','Oldest reviewed']].forEach(function(o){
    var op=document.createElement('option'); op.value=o[0]; op.textContent=o[1];
    if(S.sortMode===o[0]) op.selected=true;
    sel.appendChild(op);
  });
  sel.onchange=function(){ S.sortMode=this.value; renderChips(_listBase()); };
  row2.appendChild(lab); row2.appendChild(sel);
  box.appendChild(row2);
  var note=document.createElement('div');
  note.className='lnote'; note.id='lctlNote';
  box.appendChild(note);
  /* the count sits under the Sort control, left-aligned: it describes the list
     below it, so it belongs to the control that shapes that list */
  var win=document.createElement('div');
  win.className='lwin'; win.id='lctlWin';
  row2.appendChild(win);
  host.insertBefore(box,chipsEl);
  _paintListCtl(apiRowsOf(DATA),apiRowsOf(DATA));
}
function _listBase(){
  var qq=document.getElementById('q');
  return (qq&&qq.value)?DATA.filter(function(a){ return a._n.indexOf(norm(qq.value))>=0; }):DATA;
}
function _paintListCtl(allRows,shownRows){
  var box=document.getElementById('listctl'); if(!box) return;
  var have={};
  (allRows||[]).forEach(function(r){ have[_initial(r)]=1; });
  Array.prototype.forEach.call(box.querySelectorAll('.lt'),function(b){
    var L=b.getAttribute('data-l')||'';
    if(!L){ b.className='lt all'+(S.letter?'':' on'); return; }
    var on=(S.letter===L), has=!!have[L];
    b.className='lt'+(has?'':' empty')+(on?' on':'');
    b.setAttribute('aria-pressed',on?'true':'false');
    if(!has) b.setAttribute('aria-disabled','true'); else b.removeAttribute('aria-disabled');
  });
  var note=document.getElementById('lctlNote');
  if(note){
    if(S.sortMode==='az'){ note.textContent=''; note.hidden=true; }
    else{
      var miss=apiRowsOf(DATA).filter(function(r){ return !_rowDate(r); });
      note.hidden=false;
      note.textContent='Sorted on the date each record\u2019s sources were last reviewed'+
        (miss.length?(': '+miss.map(function(r){ return apiName(r.recs[0]); }).join(' and ')+' carr'+(miss.length>1?'y':'ies')+' no review date, so '+(miss.length>1?'they are':'it is')+' listed last either way.'):'.');
    }
  }
  var win=document.getElementById('lctlWin');
  if(win){
    /* the count describes the list on screen, not a set passed in from a caller
       that may be the unfiltered one: it is read from the rows actually rendered */
    var rowsNow=document.querySelectorAll('#chips .idxrow').length;
    var n=rowsNow||(shownRows||[]).length;
    win.textContent=(n>10)?('Showing 10 of '+n+' \u2014 scroll for the rest'):(n?(n+(n===1?' record':' records')):'');
  }
}
function _fitList(){
  var g=document.querySelector('#chips .idxgrp');
  var box=document.getElementById('listctl');
  if(!g){ if(box) box.classList.remove('tight'); return; }
  g.classList.remove('scrollbox');
  g.style.maxHeight='';
  var rows=g.querySelectorAll('.idxrow');
  if(rows.length<=10) return;
  g.classList.add('scrollbox');
  var top=g.getBoundingClientRect().top;
  var tenth=rows[9].getBoundingClientRect().bottom;
  var h=Math.round(tenth-top+8);
  if(h>0) g.style.maxHeight=h+'px';
}
function renderChips(list){
  var _keepScroll=(chips.scrollTop||0);
  chips.innerHTML='';
  var base=list;
  if(S.verOnly) base=base.filter(function(a){return verFor(a.id).length;});
  var all=modelledCount(), pub=DATA.filter(isPublished).length;
  var nAll=document.getElementById('lfAllN'), nPub=document.getElementById('lfPubN'), note=document.getElementById('lfNote');
  if(nAll) nAll.textContent=all;
  if(nPub) nPub.textContent=pub;
  /* the count is at each record's own dose: a record displayed at an adapted
     dose carries the adapted badge and is not claimed as published here */
  var _openAdapted=(S.id&&byId[S.id]&&typeof doseAdapted==='function')?doseAdapted(byId[S.id]):false;
  var _adNote=_openAdapted?' The record on screen is shown at a dose it was not written for, so its badge reads adapted by this tool, not published.':'';
  /* a record can print a published formula's percentages while computing the
     masses itself at another strength: it is badged adapted, so it is not in
     the published count, and the line says where it went */
  var _massRecs=DATA.filter(function(a){ var r=(window.SRCREC&&window.SRCREC.get)?window.SRCREC.get(a.id):null; return !!(r&&r.massesFromTool); }).length;
  var _massNote=_massRecs?(' '+(1===_massRecs?'One more record prints':'Further records print')+' a published formula\'s percentages but computes the masses at a strength the document does not print, so '+(1===_massRecs?'it is':'they are')+' badged adapted rather than published.'):'';
  var _dg=docGapCount();
  var _dgLine=_dg?((_dg===1?'1 further record is':'')+(_dg>1?(_dg+' further records are'):'')+' a documented composition that is not built here and prints no formula.'):'';
  var _counts=_dg?(all+' records built on this tool, and '+_dg+' documented composition'+(_dg>1?'s':'')+' that ' + (_dg>1?'are':'is') + ' not built here.'):'';
  if(note) note.textContent=(S.pubOnly?('Showing '+base.filter(isPublished).length+' of '+all+' records: only those whose formula is published in a named document, at that record\'s own dose.'):(pub+' of '+all+' records on this tool rest on a published formula, counted at each record\'s own dose.'))+(S.pubOnly?'':' '+_counts+_massNote)+_adNote;
  /* two true numbers in one panel: the records are the unit of a formula, the
     substances are the unit of the list, and the sentence says which is which */
  if(note){
    var _k={}; DATA.forEach(function(x){ _k[apiKey(x)]=1; });
    var _nrec=DATA.length, _napi=Object.keys(_k).length;
    if(_napi<_nrec) note.textContent+=' The list is one row each: '+_nrec+' records across '+_napi+' substances. A substance held in more than one form appears under each of its forms, so the form filters overlap by design.';
  }
  try{ _paintFormFilters(); }catch(e){}
  var _sumEl=document.getElementById('lfSum');
  if(_sumEl){
    var _ku={}; DATA.forEach(function(x){ _ku[apiKey(x)]=1; });
    var _rs=_railSource();
    var _nr=_rs.length, _ns=apiRowsOf(_rs).length;   /* every record the rail shows, documented gaps included */
    _sumEl.textContent=(S.pubMode==='pub'?'Published formulas only \u00b7 ':S.pubMode==='prop'?'Proposals only \u00b7 ':'')+_nr+(1===_nr?' record':' records')+' \u00b7 '+_ns+(1===_ns?' substance':' substances')+' \u00b7 one row each';
  }
  var lf=document.getElementById('lfilter');
  if(lf) Array.prototype.forEach.call(lf.querySelectorAll('.lf'),function(b){
    /* "All records" carries data-f="all"; the state it stands for is the empty
       one, so it is on when no published/proposal choice is made */
    var _k=b.getAttribute('data-f')||''; if(_k==='all') _k='';
    if(_k==='trials'){ b.className='lf'+(S.verOnly?' on':''); return; }
    b.className='lf'+((_k===(S.pubMode||''))?' on':'');
  });
  /* published and proposal are one question with three answers, and both
     answers are the tool's own existing test: a proposal is a record the tool
     builds from a starting range, so a documented composition it does not build
     is in neither list and the caption under the pills says so */
  var _isProp=function(a){ return !isPublished(a)&&a.kind!=='docgap'; };
  var shown=base;
  if(S.pubMode==='pub') shown=shown.filter(isPublished);
  else if(S.pubMode==='prop') shown=shown.filter(_isProp);
  /* the three pills count the same unit, the record, the way the two pills
     that were already here counted it; the list under them counts substances
     and its own caption says which unit it is */
  /* the three pills count records inside the letter and search above them, so
     "All records" under C counts the records behind the C rows, not all 48 */
  var _pbase=_listBase();
  if(S.verOnly) _pbase=_pbase.filter(function(a){ return verFor(a.id).length; });
  if(S.letter) _pbase=_pbase.filter(function(a){ return _letterOf(a)===S.letter; });
  /* "All records" keeps the meaning it already had: the records this tool
     builds. The documented compositions it does not build are counted
     separately and are not part of this number */
  /* the pill counts every record the list shows, the documented gaps included:
     a pill that says 49 above a list of 51 is the mismatch a reader notices
     first, and the gaps are records with their own explanation in the list */
  var _elAllN=document.getElementById('lfAllN'); if(_elAllN) _elAllN.textContent=_pbase.length;
  var _elPubN=document.getElementById('lfPubN'); if(_elPubN) _elPubN.textContent=_pbase.filter(isPublished).length;
  var _elPropN=document.getElementById('lfPropN');
  if(_elPropN) _elPropN.textContent=_pbase.filter(_isProp).length;
  /* the form buttons count what they filter, so the number on a button and the
     number of rows it produces cannot disagree */
  /* the buttons count the rows they produce. The rows are APIs now, so the
     buttons count APIs: a filter that says 3 and then shows 5 rows is the defect
     this panel has produced three times. */
  var _ffc={tablet:0,capsule:0,gel:0,docgap:0,combo:0};
  var _chipSrc=_railSource();
  ['tablet','capsule','gel','docgap'].forEach(function(f){
    _ffc[f]=apiRowsOf(_chipSrc.filter(function(a){ return recForm(a)===f; })).length;
  });
  _ffc.combo=apiRowsOf(_chipSrc.filter(isCombo)).length;
  [['ffTabletN','tablet'],['ffCapsuleN','capsule'],['ffGelN','gel'],['ffDocgapN','docgap'],['ffComboN','combo']].forEach(function(p){
    var el=document.getElementById(p[0]); if(el) el.textContent=_ffc[p[1]];
  });
  if(S.formFilter) shown=shown.filter(function(a){ return matchForm(a,S.formFilter); });
  /* ONE group at a time. The pills above choose a form; under them sits that
     form's name and count and only its substances - never a second group, and
     nothing after it. With no pill chosen the list is flat under one heading,
     because stacking every group is the thing this replaced. */
  var _rows=apiRowsOf(shown);
  var _rowsAll=_rows.slice();
  if(S.letter) _rows=_rows.filter(function(r){ return _initial(r)===S.letter; });
  if(S.sortMode!=='az') _rows=_sortRows(_rows,S.sortMode);
  var _headName;
  if(!S.formFilter) _headName='All substances';
  else if(S.formFilter==='combo') _headName='Combinations';
  else if(S.formFilter==='docgap') _headName='Documented compositions, not built here';
  else _headName=formLabel(S.formFilter);
  /* the heading names the letter the list is narrowed to, so a filtered list
     never sits under a heading that says it is the whole list */
  if(S.letter) _headName=_headName+' starting with '+S.letter;
  /* an empty form still gets its heading and a sentence: a pill that is
     clicked and produces nothing at all reads as a broken control */
  if(!_rows.length&&S.formFilter){
    var ew=document.createElement('div'); ew.className='idxgrp'; ew.setAttribute('data-idxgrp',S.formFilter);
    var eh=document.createElement('div'); eh.className='idxhead';
    eh.innerHTML='<span class="idxname">'+esc(_headName)+'</span><span class="idxn">0</span>';
    ew.appendChild(eh);
    var em2=document.createElement('div'); em2.className='chipempty';
    em2.textContent='No substance in this tool has a sourced '+_headName.toLowerCase()+' composition yet.';
    ew.appendChild(em2);
    chips.appendChild(ew);
  }
  if(!_rows.length&&(S.letter||S.pubMode||S.pubOnly)){
    var em3=document.createElement('div'); em3.className='chipempty';
    em3.textContent=(S.letter?'No substance in this tool starts with '+S.letter:  'No record here is '+(S.pubMode==='prop'?'a proposal':'a published formula'))+' under the filters above. Tap All to see every substance.';
    chips.appendChild(em3);
  }
  if(_rows.length){
    var wrap=document.createElement('div'); wrap.className='idxgrp'; wrap.setAttribute('data-idxgrp',S.formFilter||'all');
    var head=document.createElement('div'); head.className='idxhead';
    head.innerHTML='<span class="idxname">'+esc(_headName)+'</span><span class="idxn">'+_rows.length+'</span>';
    wrap.appendChild(head);
    _rows.forEach(function(r){
      var sib=r.recs;
      var openRec=sib.filter(function(x){ return x.id===S.id; })[0]||sib[0];
      var b=document.createElement('button');
      b.type='button'; b.className='idxrow'+(sib.some(function(x){return x.id===S.id;})?' on':''); b.setAttribute('data-id',openRec.id);
      if(sib.length>1) b.setAttribute('data-api',r.key);
      var nm=esc(apiName(openRec));
      var _st=strengthSiblings(openRec);
      var strTxt=(_st.length>1)
        ? (_st.length+' strengths \u00b7 '+_st.map(function(x){ return strengthLabel(x); }).join(' / '))
        : idxStrength(openRec);
      b.innerHTML='<span class="idxnme">'+nm+(openRec.user?'<i class="mine">yours</i>':'')+'</span>'+
                  '<span class="idxstr">'+esc(strTxt)+'</span>'+
                  '<span class="idxst">'+esc(apiStatus(sib))+'</span>';
      b.onclick=function(){ select(openRec.id); };
      wrap.appendChild(b);
    });
    chips.appendChild(wrap);
  }
  /* a filter that hides every record has to say so: a first-time visitor
     clicking it otherwise watches the whole strip disappear with no reason */
  if(S.verOnly && !shown.length){
    var _em='No record here has one of your trials yet: this shows only the records you have saved a trial version of, and nothing is saved on this device yet. Tap the filter again to see all '+all+' records.';
    var em=document.createElement('div');
    em.className='chipempty'; em.textContent=_em;
    chips.appendChild(em);
    /* the strip is hidden on the landing page and on a phone, so the sentence
       has to reach the line that is visible there, or the filter looks broken */
    if(note) note.textContent=_em;
  }
  try{ _paintListCtl(_rowsAll,_rows); }catch(e){}
  try{ _fitList(); }catch(e){}
  var sel=document.getElementById('chipsel');
  if(sel){
    var opts=['<option value="">'+shown.length+' of '+DATA.length+' records \u2014 choose one</option>'];
    shown.forEach(function(a){
      opts.push('<option value="'+esc(a.id)+'"'+(a.id===S.id?' selected':'')+'>'+esc(a.name)+(a.kind==='docgap'?' \u2014 documented composition, not built here':(isPublished(a)?' \u2014 published formula':' \u2014 starting range'))+'</option>');
    });
    sel.innerHTML=opts.join('');
    sel.onchange=function(){ if(this.value) select(this.value); };
  }
}
/* after a record is chosen, put the card where the reader is looking */
function _bringCardIntoView(){
  var card=document.getElementById('card'); if(!card) return;
  var pane=document.querySelector('.paneR');
  if(window.innerWidth>=1100){
    if(pane) pane.scrollTop=0;
    return;
  }
  /* the index row scrolls itself into view as part of the same tap, so the
     card's position is only final on the next frame: measure there, not here,
     or the two scrolls fight and the reader stays at the top of the page */
  requestAnimationFrame(function(){
    /* land on the controls - the dose and the strengths - not on the card's
       body: those are what a reader opens a record to change */
    var ctl=document.getElementById('controls');
    var target=(ctl&&ctl.children.length)?ctl:card;
    var top=target.getBoundingClientRect().top+window.scrollY-8;
    window.scrollTo({top:Math.round(Math.max(0,top)),behavior:'auto'});
  });
}
function select(id){
  var a=byId[id]; if(!a) return;
  /* the form a record opens on is the form its own document describes: a
     record whose composition is a capsule fill opens as a capsule, one whose
     composition is a tablet opens as a tablet, and a capsule product the tool
     holds no fill for does not pretend to be one */
  var _cap=a.capsule||{};
  /* the right pane keeps its own place per record: coming back to a card returns
     you where you were, and opening a new one starts at its top rather than
     wherever the last card happened to end */
  if(S.id) { try{ _scrollMem[S.id]=_paneScroll(); }catch(e){} }
  S.comboNotice=null;
  S.id=id; S.tw=null; S.form=a.gel?'gel':((_cap.primary||_cap.state==='full')?'capsule':'tablet'); S.dose=formDefaultDose(a,S.form); S.coat='ready';
  S.api2=null; S.dose2=null; S.api3=null; S.dose3=null;
  q.value='';
  renderChips(DATA); renderControls(); renderCard();
  /* the deep link has to land on the record in the index as well as on its card */
  /* the row is not scrolled into view: the list is bounded and the row the
     reader touched is already where they left it, so scrolling it would jump
     the list under their finger */

  try{ _paneScroll(_scrollMem[a.id]||0); }catch(e){}
  /* a tap takes the reader to the record: below 1100 the card is under the
     list, so the page moves to the record's controls; at 1100 and up the card
     is beside the list and its pane returns to the top. */
  try{ _bringCardIntoView(); }catch(e){}
  try{ if(('#'+encodeURIComponent('api='+id))!==location.hash) history.replaceState(null,'','#api='+encodeURIComponent(id)); }catch(e){}
  window.scrollTo({top:0,behavior:'smooth'});
}
function search(){
  var t=norm(q.value);
  if(!t){ renderChips(DATA); ctl.innerHTML=''; S.id=null;
    card.innerHTML='<div class="empty">'+modelledCount()+' APIs on this tool. Type a name or a brand, or tap one above.'+(DATA.filter(function(a){return a.user;}).length?' Your own entries are included, marked "yours".':'')+'</div>'; return; }
  var hits=DATA.filter(function(a){return a._n.indexOf(t)>=0;});
  renderChips(hits);
  if(hits.length===1){ if(S.id!==hits[0].id){ select(hits[0].id); q.value=''; } }
  else if(!hits.length){
    /* nothing is written while he types. A name becomes an entry only when he
       commits to it, which is Enter on a search that found nothing - see the
       keydown handler below - so a half-typed word is never recorded */
    var typed=q.value;
    var onList=false;
    if(window.demandHas) try{ onList=demandHas(typed); }catch(e){}
    card.innerHTML='<div class="empty">Nothing matches "'+esc(typed)+'". Try the INN name, a brand, or an alias. This version covers '+DATA.length+' APIs.'+
      '<div class="nores" data-nores="1"><b>This tool does not have that record yet.</b> '+
      (onList
        ? 'This name is on your list of searches that found nothing, on this device only. It is not sent anywhere.'
        : 'Press Enter to put this name on the list of searches that found nothing, kept on this device only. Nothing is sent anywhere.')+
      ' <button type="button" class="btn ghost" data-ask="'+esc(typed)+'">Ask about it</button></div></div>';
    ctl.innerHTML='';
  }
}
window.addEventListener('hashchange',function(){
  var m=/[#&]api=([^&]+)/.exec(location.hash);
  if(m&&byId[m[1]]&&m[1]!==S.id){ select(decodeURIComponent(m[1])); }
});
q.addEventListener('input',search);
document.addEventListener('click',function(e){
  var t=e.target&&e.target.closest?e.target.closest('[data-ask]'):null;
  if(!t) return;
  if(window.askOpen) askOpen(t.getAttribute('data-ask'),(window.S&&S.id)||null);
});
q.addEventListener('keydown',function(e){
  if(e.key!=='Enter') return;
  /* Enter is the commit: it either opens the result he picked, or it writes the
     typed name to the not-found list. Typing alone writes nothing. */
  var typed=(q.value||'').trim(), t=norm(typed);
  if(!t) return;
  var hits=DATA.filter(function(a){ return a._n.indexOf(t)>=0; });
  if(hits.length){ if(S.id!==hits[0].id) select(hits[0].id); q.value=''; return; }
  if(typed.length>=3 && window.demandLog){ try{ demandLog(typed); }catch(err){} search(); }
});
(function(){
  var doOpen=/[#&]open=1/.test(location.hash);
  var m=/[#&]api=([^&]+)/.exec(location.hash);
  if(m&&byId[m[1]]){
    var d=/[#&]dose=([^&]+)/.exec(location.hash), f=/[#&]form=([^&]+)/.exec(location.hash), c=/[#&]coat=([^&]+)/.exec(location.hash);
    S.id=m[1]; S.dose=d?parseFloat(latDigits(decodeURIComponent(d[1]))):byId[m[1]].refDose;
    if(!isFinite(S.dose)||S.dose<=0) S.dose=byId[m[1]].refDose;
    if(f&&FORMSEL.some(function(x){return x[0]===f[1];})) S.form=f[1];
    else { /* a bare link names the record, not the form: open the form the
              record's own document describes, the same way a click does */
      var _rc=byId[m[1]], _cp=_rc.capsule||{};
      S.form=_rc.gel?'gel':((_cp.primary||_cp.state==='full')?'capsule':'tablet');
    }
    if(c&&(c[1]==='ready'||c[1]==='inhouse')) S.coat=c[1];
    /* a link may still carry a second API. The tool no longer assembles one, so
       it opens the primary record and says what the link asked for rather than
       showing a different formula in silence. */
    S.comboNotice=[];
    [['api2','dose2'],['api3','dose3']].forEach(function(k){
      var mm=new RegExp('[#&]'+k[0]+'=([^&]+)').exec(location.hash);
      if(mm&&byId[mm[1]]&&byId[mm[1]].id!==S.id&&S.comboNotice.indexOf(byId[mm[1]].id)<0) S.comboNotice.push(byId[mm[1]].id);
    });
    renderChips(DATA); renderControls(); renderCard();
    if(doOpen) Array.prototype.forEach.call(document.querySelectorAll('details'),function(x){x.open=true;});
    /* a link that names a record lands on that record, not on the top of the
       page: the card is brought into view and its chip is centred in the strip,
       so a person sent a link sees the thing they were sent to */
    setTimeout(function(){
      try{
        var chp=chips.querySelector('.chip.on');
        if(chp&&chp.scrollIntoView) chp.scrollIntoView({block:'nearest',inline:'center'});
        var el=document.querySelector('.card');
        if(el&&el.scrollIntoView) el.scrollIntoView({block:'start'});
      }catch(e){}
    },60);
    return;
  }
  renderChips(DATA);
  card.innerHTML='<div class="empty">'+modelledCount()+' APIs on this tool. Type a name or a brand, or tap one above.'+(DATA.filter(function(a){return a.user;}).length?' Your own entries are included, marked "yours".':'')+'</div>';
})();

/* ================= v5: your own APIs ================= */
/* Every field the card actually renders is checked or given an explicit
   default here, so an imported row can never reach the renderer half-built.
   A row that cannot be completed is refused with the reason, in words. */
function normUser(u,opts){
  opts=opts||{};
  var miss=[];
  if(!u||typeof u!=='object'||Array.isArray(u)) return {ok:false,missing:['the entry is not an object']};
  var name=String(u.name==null?'':u.name).trim();
  if(!name) miss.push('a name');
  var cls=String(u.cls==null?'':u.cls).trim();
  if(!cls) miss.push('a drug class');
  var rd=(u.refDose==null||u.refDose==='')?NaN:parseFloat(u.refDose);
  if(!isFinite(rd)||rd<=0) miss.push('a formula dose above 0');
  var f=Array.isArray(u.formula)?u.formula:null;
  if(!f||f.length<2) miss.push('a formula with an API row and at least one excipient row');
  else{
    if(!f[0]||!f[0][0]||!(parseFloat(f[0][2])>0)) miss.push('the API row of the formula (a name and a % w/w)');
    for(var i=1;i<f.length;i++){
      if(!f[i]||!f[i][0]||!(parseFloat(f[i][2])>0)) miss.push('formula row '+(i+1)+' (a name and a % w/w)');
    }
  }
  if(miss.length) return {ok:false,missing:miss};
  var id=u.id?String(u.id):(opts.assignId?uniqId(name):null);
  if(!id) return {ok:false,missing:['an id']};
  var tw=(u.tw!=null&&isFinite(u.tw)&&u.tw>0)?parseFloat(u.tw):null;
  var formula=f.map(function(r){
    var pct=parseFloat(r[2])||0, mg=parseFloat(r[3]);
    if(!isFinite(mg)) mg=0;
    return [String(r[0]),String(r[1]||'Excipient'),pct,mg,String(r[4]==null?'':r[4]),(r[5]==null?null:r[5]),(r[6]==null?null:r[6]),r[7]||0];
  });
  if(tw==null){ var sm=0; formula.forEach(function(r){ sm+=r[3]; }); tw=(sm>0?sm:null); }
  if(tw==null){ var ap=formula[0][2]; if(ap>0) tw=(rd*((u.factor!=null&&isFinite(u.factor)&&u.factor>0)?u.factor:1))*100/ap; }
  if(tw!=null) formula.forEach(function(r){ if(!(r[3]>0)) r[3]=r[2]*tw/100; });
  var row={
    id:id, name:name, cls:cls, refDose:rd,
    aliases:Array.isArray(u.aliases)?u.aliases.map(String):[],
    bcs:String(u.bcs==null?'':u.bcs).trim()||'Not classified - BCS not entered',
    dose:String(u.dose==null?'':u.dose).trim()||(fmt(rd)+' mg'),
    sol:String(u.sol==null?'':u.sol).trim()||'Not entered',
    ph:String(u.ph==null?'':u.ph).trim()||'Not entered',
    challenge:String(u.challenge==null?'':u.challenge).trim()||'Not entered',
    process:String(u.process==null?'':u.process).trim()||'Not entered',
    basis:String(u.basis==null?'':u.basis).trim()||'Imported from a JSON export',
    cautions:Array.isArray(u.cautions)?u.cautions.map(String):[],
    refs:Array.isArray(u.refs)?u.refs:[],
    brands:(u.brands&&typeof u.brands==='object'&&!Array.isArray(u.brands))?u.brands:{},
    doseUnit:String(u.doseUnit==null?'mg':u.doseUnit),
    factor:(u.factor!=null&&isFinite(u.factor)&&u.factor>0)?parseFloat(u.factor):1,
    tw:tw, formula:formula, user:true,
    source:String(u.source==null?'':u.source).trim()||'Imported from JSON',
    addedAt:u.addedAt||new Date().toISOString(),
    updatedAt:new Date().toISOString()
  };
  return {ok:true,row:row,missing:[]};
}
function validUser(u){ return normUser(u,{assignId:false}).ok; }
function slugOf(s0){
  var t=norm(s0).replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
  return t||'my-api';
}
function uniqId(name){
  var base=slugOf(name), id=base, n=2;
  while(byId[id]){ id=base+'-'+n; n++; }
  return id;
}
function indexRow(a){
  var extra=[];
  Object.keys(a.brands||{}).forEach(function(k){ (a.brands[k]||[]).forEach(function(b){ extra.push(b[0]); }); });
  a._n=norm(a.name+' '+(a.aliases||[]).join(' ')+' '+a.cls+' '+extra.join(' '));
}
function stripRow(a){ var o={}; Object.keys(a).forEach(function(k){ if(k!=='_n') o[k]=a[k]; }); return o; }
function saveUser(){
  USR=DATA.filter(function(a){return a.user;});
  try{ localStorage.setItem(USER_KEY, JSON.stringify(USR.map(stripRow))); STORAGE_OK=true; }
  catch(e){ STORAGE_OK=false; }
  updateMineCount();
}
function updateMineCount(){
  var n=document.getElementById('mineN');
  if(!n) return;
  var c=DATA.filter(function(a){return a.user;}).length;
  n.textContent=c;
  /* one rule for every count in the Tools panel: a badge means something is
     there. At zero it tells the reader nothing and the row looks broken, so the
     badge goes and the row stays, because this row is where his APIs appear and
     where the export lives. Drafts is the other case: with nothing behind it
     the whole row goes, since it opens a sheet of drafts that do not exist. */
  n.hidden=(c===0);
}
var sheetEl=document.getElementById('sheet'), sheetBody=document.getElementById('sheetBody'), sheetTitle=document.getElementById('sheetTitle');
function openSheet(title,html){
  sheetTitle.textContent=title; sheetBody.innerHTML=html; sheetEl.hidden=false;
  document.body.style.overflow='hidden'; sheetEl.querySelector('.sheetIn').scrollTop=0;
}
function closeSheet(){ sheetEl.hidden=true; document.body.style.overflow=''; }
document.getElementById('sheetX').onclick=closeSheet;
sheetEl.addEventListener('click',function(e){ if(e.target===sheetEl) closeSheet(); });
document.addEventListener('keydown',function(e){ if(e.key==='Escape' && !sheetEl.hidden) closeSheet(); });

/* ---------- the add / edit form ---------- */
var EXC=[], EDITING=null;
function blankExc(){ return {n:'',f:'',p:'',lo:'',hi:'',w:''}; }
function openForm(e){
  if(e && !e.user) return;
  EDITING=e?e.id:null;
  EXC=[];
  if(e&&e.formula&&e.formula.length>1){
    e.formula.slice(1).forEach(function(r){
      EXC.push({n:r[0]||'',f:r[1]||'',p:(r[2]==null?'':String(r[2])),lo:(r[5]==null?'':String(r[5])),hi:(r[6]==null?'':String(r[6])),w:r[4]||''});
    });
  }
  if(!EXC.length) EXC=[blankExc(),blankExc(),blankExc()];
  var bcs=(e&&e.bcs)||'', parts=bcs.split(' - '), sel=('I,II,III,IV'.split(',').indexOf(parts[0])>=0?parts[0]:'');
  var note=sel?parts.slice(1).join(' - '):(bcs.indexOf('Not classified')===0?'':bcs);
  var h='';
  if(!STORAGE_OK) h+='<div class="err">This browser is blocking local storage, so a new entry will not survive closing the file. Use Export in My entries before you close it.</div>';
  h+='<div class="err" id="ferr" hidden></div>';
  h+='<p class="small" style="margin:0 0 10px">Saved in this browser on this device, not inside the file. <b>My entries</b> holds the export that keeps a copy.</p>';
  h+='<div class="fld"><label>API name</label><input id="f_name" autocomplete="off" value="'+esc(e?e.name:'')+'" placeholder="e.g. Sitagliptin phosphate"></div>';
  h+='<div class="fld"><label>Also known as <span class="hint">(INN, brands, Arabic name - comma separated; used for search)</span></label><input id="f_alias" autocomplete="off" value="'+esc(e?(e.aliases||[]).join(', '):'')+'" placeholder="sitagliptin, Januvia, سيتاجليبتين"></div>';
  h+='<div class="grid2"><div class="fld"><label>Drug class</label><input id="f_cls" autocomplete="off" value="'+esc(e?e.cls:'')+'" placeholder="DPP-4 inhibitor"></div>';
  h+='<div class="fld"><label>BCS class</label><select id="f_bcssel"><option value=""'+(!sel?' selected':'')+'>Not known</option>';
  ['I','II','III','IV'].forEach(function(x){ h+='<option value="'+x+'"'+(sel===x?' selected':'')+'>Class '+x+'</option>'; });
  h+='</select></div></div>';
  h+='<div class="fld"><label>BCS note <span class="hint">(what limits it)</span></label><input id="f_bcsnote" autocomplete="off" value="'+esc(note)+'" placeholder="high solubility, high permeability"></div>';
  h+='<div class="grid2"><div class="fld"><label>Usual dose <span class="hint">(text)</span></label><input id="f_dose" autocomplete="off" value="'+esc(e?e.dose:'')+'" placeholder="100 mg once daily"></div>';
  h+='<div class="fld"><label>Dose for this formula (mg)</label><input id="f_refdose" type="text" inputmode="decimal" dir="ltr" autocomplete="off" value="'+esc(e?String(e.refDose):'')+'" placeholder="100"></div></div>';
  h+='<div class="fld"><label>Salt / hydrate factor <span class="hint">(mg of substance per mg of base; 1 if the dose is already the substance)</span></label><input id="f_factor" type="text" inputmode="decimal" dir="ltr" autocomplete="off" value="'+esc(e?String(e.factor||1):'1')+'"></div>';
  h+='<div class="fld"><label>Solubility</label><textarea id="f_sol" placeholder="Soluble in water; solubility falls below pH 5...">'+esc(e?e.sol:'')+'</textarea></div>';
  h+='<div class="fld"><label>pH stability</label><textarea id="f_ph" placeholder="Stable pH 3-8; hydrolyses outside it...">'+esc(e?e.ph:'')+'</textarea></div>';
  h+='<div class="fld"><label>Main challenge</label><textarea id="f_chal" placeholder="What will be hard about this molecule in a tablet">'+esc(e?e.challenge:'')+'</textarea></div>';
  h+='<div class="fld"><label>Process <span class="hint">(optional)</span></label><input id="f_proc" autocomplete="off" value="'+esc(e?e.process:'')+'" placeholder="Direct compression / wet granulation"></div>';
  h+='<div class="sec">Excipient system (your own formula)</div>';
  h+='<p class="small" style="margin:0 0 8px">Percent w/w of each excipient. The API takes what is left, and the tablet weight follows from the dose and that API percentage. min/max are the range the tool may refit that excipient inside when the dose changes; leave them blank to hold the percentage fixed.</p>';
  h+='<div id="f_exc"></div>';
  h+='<button type="button" class="tbtn" id="f_addrow" style="margin:0 0 10px">+ Add excipient row</button>';
  h+='<div class="calcbox" id="f_calc"></div>';
  h+='<div class="fld"><label>Formula basis <span class="hint">(one line: where these percentages come from)</span></label><input id="f_basis" autocomplete="off" value="'+esc(e?e.basis:'')+'" placeholder="In-house trial batch T-2026-014"></div>';
  h+='<div class="fld"><label>Coating <span class="hint">(optional one line)</span></label><input id="f_coat" autocomplete="off" value="'+esc(e?e.coatName:'')+'" placeholder="Ready-mix film coat, 3% weight gain"></div>';
  h+='<div class="fld"><label>Cautions <span class="hint">(one per line)</span></label><textarea id="f_caut" placeholder="One caution per line">'+esc(e?(e.cautions||[]).join('\n'):'')+'</textarea></div>';
  h+='<div class="fld"><label>Your source <span class="hint">(the paper, report or URL these numbers come from)</span></label><input id="f_src" autocomplete="off" value="'+esc(e?e.source:'')+'" placeholder="DOI, URL, or your report number"></div>';
  h+='<div style="display:flex;gap:8px;margin-top:4px"><button type="button" class="tbtn primary" id="f_save">'+(EDITING?'Save changes':'Save entry')+'</button><button type="button" class="tbtn" id="f_cancel">Cancel</button></div>';
  openSheet(EDITING?'Edit API':'Add a new API', h);
  renderExc(); updCalc();
  document.getElementById('f_addrow').onclick=function(){ EXC.push(blankExc()); renderExc(); updCalc(); };
  document.getElementById('f_cancel').onclick=closeSheet;
  document.getElementById('f_save').onclick=saveForm;
  var box=document.getElementById('f_exc');
  box.addEventListener('input',function(ev){
    var t=ev.target; if(!t.getAttribute) return;
    var i=parseInt(t.getAttribute('data-i'),10), k=t.getAttribute('data-k');
    if(isNaN(i)||!k||!EXC[i]) return;
    var v=t.value;
    if(k==='p'||k==='lo'||k==='hi'){ var c=cleanNum(v); if(c!==v) t.value=c; v=c; }
    EXC[i][k]=v; updCalc();
  });
  box.addEventListener('click',function(ev){
    var t=ev.target; if(!t.getAttribute) return;
    var i=parseInt(t.getAttribute('data-rm'),10);
    if(isNaN(i)) return;
    EXC.splice(i,1); if(!EXC.length) EXC=[blankExc()];
    renderExc(); updCalc();
  });
  ['f_refdose','f_factor'].forEach(function(id){ var el=document.getElementById(id); if(el) el.addEventListener('input',updCalc); });
}
function renderExc(){
  var h='';
  EXC.forEach(function(x,i){
    h+='<div class="exc"><div class="excHead"><span>Excipient '+(i+1)+'</span><button type="button" class="xrow" data-rm="'+i+'" aria-label="Remove">&times;</button></div>';
    h+='<div class="grid2"><div class="fld" style="margin:0"><label>Ingredient</label><input data-k="n" data-i="'+i+'" autocomplete="off" value="'+esc(x.n)+'" placeholder="MCC PH102"></div>';
    h+='<div class="fld" style="margin:0"><label>Function</label><input data-k="f" data-i="'+i+'" autocomplete="off" value="'+esc(x.f)+'" placeholder="Diluent"></div></div>';
    h+='<div class="grid3"><div class="fld" style="margin:0"><label>% w/w</label><input data-k="p" data-i="'+i+'" type="text" inputmode="decimal" dir="ltr" autocomplete="off" value="'+esc(x.p)+'"></div>';
    h+='<div class="fld" style="margin:0"><label>min %</label><input data-k="lo" data-i="'+i+'" type="text" inputmode="decimal" dir="ltr" autocomplete="off" value="'+esc(x.lo)+'"></div>';
    h+='<div class="fld" style="margin:0"><label>max %</label><input data-k="hi" data-i="'+i+'" type="text" inputmode="decimal" dir="ltr" autocomplete="off" value="'+esc(x.hi)+'"></div></div>';
    h+='<div class="fld" style="margin:0"><label>Why this excipient</label><input data-k="w" data-i="'+i+'" autocomplete="off" value="'+esc(x.w)+'" placeholder="What it does in this formula"></div>';
    h+='</div>';
  });
  document.getElementById('f_exc').innerHTML=h;
}
function formNums(){
  var rd=parseFloat(cleanNum((document.getElementById('f_refdose')||{}).value||''));
  var fac=parseFloat(cleanNum((document.getElementById('f_factor')||{}).value||''));
  if(!isFinite(fac)||fac<=0) fac=1;
  var sum=0;
  EXC.forEach(function(x){ var p=parseFloat(cleanNum(x.p)); if(isFinite(p)) sum+=p; });
  return {rd:rd,fac:fac,sum:sum,api:100-sum,tw:(isFinite(rd)&&rd>0&&100-sum>0)?rd*fac*100/(100-sum):0};
}
function updCalc(){
  var el=document.getElementById('f_calc'); if(!el) return;
  var n=formNums(), bad=n.api<=0;
  el.className='calcbox'+(bad?' bad':'');
  if(bad){ el.innerHTML='The excipients add up to <b>'+fmt(n.sum)+'%</b>. They must leave room for the API, so the total has to stay below 100%.'; return; }
  el.innerHTML='Excipients <b>'+fmt(n.sum)+'%</b> &middot; API <b>'+fmt(n.api)+'%</b>'+(n.tw?' &middot; tablet weight <b>'+fmt(n.tw)+' mg</b>':'')+(isFinite(n.rd)&&n.rd>0?'':' &middot; enter the formula dose to see the tablet weight');
}
function showErr(list){
  var el=document.getElementById('ferr'); if(!el) return;
  el.hidden=false;
  el.innerHTML='<b>Check this:</b><ul>'+list.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>';
  el.scrollIntoView({block:'nearest'});
}

function saveForm(){
  var g=function(id){ var el=document.getElementById(id); return el?el.value:''; };
  var errs=[];
  var name=g('f_name').trim();
  if(!name) errs.push('The API name is required.');
  var cls=g('f_cls').trim();
  if(!cls) errs.push('The drug class is required.');
  var n=formNums();
  if(!isFinite(n.rd)||n.rd<=0) errs.push('The dose for this formula must be a number above 0.');
  var sol=g('f_sol').trim(); if(!sol) errs.push('Solubility is required.');
  var ph=g('f_ph').trim(); if(!ph) errs.push('pH stability is required.');
  var chal=g('f_chal').trim(); if(!chal) errs.push('The main challenge is required.');
  var srcTxt=g('f_src').trim();
  if(!srcTxt) errs.push('A source is required: the paper, report or URL these numbers come from.');
  var rows=[], sum=0;
  EXC.forEach(function(x,i){
    var nm=(x.n||'').trim(), p=parseFloat(cleanNum(x.p));
    if(!nm && !isFinite(p)) return;
    if(!nm){ errs.push('Excipient row '+(i+1)+' has a percentage but no ingredient name.'); return; }
    if(!isFinite(p)||p<=0){ errs.push('Excipient row '+(i+1)+' ('+nm+') needs a % w/w above 0.'); return; }
    var lo=parseFloat(cleanNum(x.lo)), hi=parseFloat(cleanNum(x.hi));
    if(!isFinite(lo)) lo=p;
    if(!isFinite(hi)) hi=p;
    if(lo>hi){ var t=lo; lo=hi; hi=t; }
    if(lo<0) lo=0;
    rows.push({n:nm,f:(x.f||'').trim()||'Excipient',p:p,lo:lo,hi:hi,w:(x.w||'').trim()});
    sum+=p;
  });
  if(!rows.length) errs.push('Add at least one excipient with its percentage.');
  if(sum>=100) errs.push('The excipients add up to '+fmt(sum)+'%: they must leave room for the API, so the total has to stay below 100%.');
  if(errs.length){ showErr(errs); return; }
  var apiPct=100-sum, apiMg=n.rd*n.fac, tw=apiMg*100/apiPct;
  var bsel=g('f_bcssel'), bnote=g('f_bcsnote').trim();
  var bcs=bsel?(bsel+(bnote?' - '+bnote:'')):(bnote?'Not classified - '+bnote:'Not classified - BCS not entered');
  var caut=g('f_caut').split('\n').map(function(x){return x.trim();}).filter(Boolean);
  var id=EDITING||uniqId(name);
  var old=(EDITING&&byId[EDITING])?byId[EDITING]:null;
  var formula=[[name,'Active',apiPct,apiMg,'The API, as entered by you in this tool.',null,null,0]];
  rows.forEach(function(r){ formula.push([r.n,r.f,r.p,r.p*tw/100,r.w||'',r.lo,r.hi,0]); });
  var row={
    id:id,name:name,
    aliases:g('f_alias').split(',').map(function(x){return x.trim();}).filter(Boolean),
    cls:cls,bcs:bcs,dose:g('f_dose').trim()||(fmt(n.rd)+' mg'),
    sol:sol,ph:ph,challenge:chal,process:g('f_proc').trim()||'Not entered',
    basis:g('f_basis').trim()||'Your own formula, entered by hand',
    cautions:caut,refs:[],tw:tw,formula:formula,
    doseUnit:'mg',refDose:n.rd,factor:n.fac,doseMode:'scale',
    capsule:{state:'none',reason:'No capsule data: this is your own entry, so the tool has no capsule formula for it.'},
    coatType:'cosmetic',coatName:g('f_coat').trim()||'Ready-mix film coat (Opadry type)',
    brands:{},user:true,source:srcTxt,
    addedAt:(old&&old.addedAt)||new Date().toISOString(),
    updatedAt:new Date().toISOString()
  };
  indexRow(row);
  var i=DATA.findIndex(function(a){return a.id===id;});
  if(i>=0) DATA[i]=row; else DATA.push(row);
  byId[id]=row;
  saveUser();
  closeSheet();
  renderChips(DATA);
  select(id);
}
function deleteEntry(id){
  var a=byId[id];
  if(!a||!a.user) return;
  if(!confirm('Delete "'+a.name+'" from your entries? It is removed from this browser and cannot be undone here. Your exported JSON still has it.')) return;
  DATA=DATA.filter(function(x){return x.id!==id;});
  delete byId[id];
  saveUser();
  if(S.id===id){ S.id=null; S.api2=null; S.api3=null; card.innerHTML=''; ctl.innerHTML=''; }
  renderChips(DATA);
  openMine();
}
function stamp(){
  var d=new Date();
  function p(n){ return (n<10?'0':'')+n; }
  return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'-'+p(d.getHours())+p(d.getMinutes());
}
function download(name,text,mime){
  try{
    var blob=new Blob([text],{type:mime||'application/json'});
    var url=URL.createObjectURL(blob);
    var a=document.createElement('a');
    a.href=url; a.download=name; document.body.appendChild(a); a.click();
    setTimeout(function(){ try{ URL.revokeObjectURL(url); a.parentNode.removeChild(a); }catch(e){} },2000);
  }catch(e){ alert('The browser could not build the file: '+e.message); }
}
function exportJSON(){
  if(!USR.length&&!VER.length&&!VERS.length){ alert('There are no entries of your own to export yet.'); return; }
  var out={tool:'API Formulation Tool',version:10,kind:'user-apis',exported_at:new Date().toISOString(),
    count:USR.length,entries:USR.map(stripRow),
    verified:VER,verified_count:VER.length,
    versions:VERS,version_count:VERS.length,
    densities:DENS,
    model:'v10',
    migration_note:'Entries exported by v5, v8 or v9 import unchanged: the fields of a saved API are the same in v10. What changed is the calculation. A v9 export carries the reference drug loading implicitly through the tablet weight; v10 reads the same tablet weight as a target weight to check, not as a loading to scale, so an old entry can now produce a refusal where v9 produced a number. The entry itself is not modified.'};
  download('my-apis-'+stamp()+'.json',JSON.stringify(out,null,1),'application/json');
}
function csvCell(v){ return '"'+String(v==null?'':v).replace(/"/g,'""')+'"'; }
function exportCSV(){
  if(!USR.length){ alert('There are no entries of your own to export yet.'); return; }
  var head=['id','name','aliases','drug_class','bcs','usual_dose','formula_dose_mg','salt_factor','solubility','ph_stability','main_challenge','process','formula_basis','coating','cautions','source','added_at','updated_at','excipients'];
  var lines=[head.map(csvCell).join(',')];
  USR.forEach(function(a){
    var exc=(a.formula||[]).slice(1).map(function(r){ return [r[0],r[1],r[2],(r[5]==null?'':r[5]),(r[6]==null?'':r[6]),r[4]].join(' ~ '); }).join(' || ');
    lines.push([a.id,a.name,(a.aliases||[]).join('; '),a.cls,a.bcs,a.dose,a.refDose,a.factor,a.sol,a.ph,a.challenge,a.process,a.basis,a.coatName,(a.cautions||[]).join(' | '),a.source,a.addedAt,a.updatedAt,exc].map(csvCell).join(','));
  });
  download('my-apis-'+stamp()+'.csv','\ufeff'+lines.join('\r\n'),'text/csv');
}
function importJSON(txt){
  var obj;
  try{ obj=JSON.parse(txt); }catch(e){ return {ok:false,msg:'That is not valid JSON: '+e.message}; }
  var arr=Array.isArray(obj)?obj:(obj&&Array.isArray(obj.entries)?obj.entries:null);
  if(!arr) return {ok:false,msg:'No entries found. Expected the JSON exported from this tool (an object with an entries list).'};
  var added=0,updated=0,skipped=0,why=[];
  arr.forEach(function(u){
    var chk=normUser(u,{assignId:true});
    if(!chk.ok){ skipped++; why.push((u&&u.name?String(u.name):'an unnamed entry')+': needs '+chk.missing.join(', ')); return; }
    u=chk.row;
    u.user=true;
    var id=u.id||uniqId(u.name);
    if(byId[id]&&!byId[id].user) id=uniqId(u.name);
    u.id=id;
    indexRow(u);
    var i=DATA.findIndex(function(a){return a.id===id;});
    if(i>=0) DATA[i]=u; else DATA.push(u);
    byId[id]=u;
    if(i>=0) updated++; else added++;
  });
  if(obj&&Array.isArray(obj.verified)){
    obj.verified.forEach(function(r){ if(r&&r.api){ var i=VER.findIndex(function(x){return x.id===r.id;}); if(i>=0) VER[i]=r; else VER.push(r); } });
    verSave();
  }
  var nv=0;
  if(obj&&Array.isArray(obj.versions)){
    obj.versions.forEach(function(v){ if(v&&v.api&&!VERS.some(function(x){return x.id===v.id;})){ VERS.push(v); nv++; } });
    VERS.sort(function(x,y){ return String(y.ts||'').localeCompare(String(x.ts||'')); });
    versSave();
  }
  if(obj&&obj.densities&&typeof obj.densities==='object'){
    Object.keys(obj.densities).forEach(function(k){ DENS[k]=obj.densities[k]; });
    densSave();
  }
  saveUser(); renderChips(DATA);
  var msg='Imported: '+added+' new, '+updated+' replaced'+(skipped?', '+skipped+' not imported':'')+(nv?', '+nv+' saved formula versions':'')+'.';
  if(why.length) msg+=' Not imported, because the entry does not carry what the card has to show: '+why.join('; ')+'.';
  if(obj&&obj.version&&obj.version<10) msg+=' This file came from version '+obj.version+' and was migrated: the entries are unchanged, but the tablet calculation now treats the stored tablet weight as a target to check instead of a drug loading to scale.';
  return {ok:true,msg:msg};
}
function openMine(){
  var h='';
  h+='<div class="msg warn" style="margin:0 0 10px"><b>Where your entries live:</b> in this browser, on this device, not inside the HTML file. Clearing site data, clearing history with "cookies and site data", or working in a private window removes them. The export below is the only copy that leaves this browser.</div>';
  h+='<div class="sec">How the round trip works</div>';
  h+='<ol class="small" style="margin:0 0 12px;padding-left:18px;line-height:1.5">';
  h+='<li>Add your API. It saves itself here and appears in search and in the chips, marked <b>yours</b>.</li>';
  h+='<li><b>Export JSON</b> writes every entry you added, with every field, to one file. That file is the backup and the thing to send back.</li>';
  h+='<li>Keep the JSON as your copy. Importing it restores these entries in this browser, or carries them into a later build of the tool; nothing leaves this device unless you export it yourself.</li>';
  h+='<li><b>Export CSV</b> is for reading or editing in Excel. Use the JSON to send back: the CSV flattens the excipient table into one cell per API.</li>';
  h+='<li><b>Import JSON</b> puts a file back into this browser, after clearing site data or on another device. Same id is replaced, a new id is added. Built-in rows are never touched.</li>';
  h+='</ol>';
  h+='<div style="display:flex;gap:7px;flex-wrap:wrap;margin:0 0 12px"><button class="tbtn primary" id="expJson" type="button">Export JSON</button><button class="tbtn" id="expCsv" type="button">Export CSV</button><button class="tbtn" id="impBtn" type="button">Import JSON</button></div>';
  h+='<div id="impBox" hidden style="margin:0 0 12px"><div class="fld"><label>Pick the JSON file</label><input type="file" id="impFile" accept=".json,application/json"></div><div class="fld"><label>or paste the JSON here</label><textarea id="impText" placeholder="Paste the exported JSON"></textarea></div><button class="tbtn" id="impGo" type="button">Import the pasted text</button></div>';
  h+='<div id="impMsg"></div>';
  h+='<div class="sec">Your entries ('+USR.length+')</div>';
  if(!USR.length) h+='<div class="empty">Nothing added yet. Use "+ Add new API".</div>';
  USR.forEach(function(a){
    h+='<div class="myrow"><div><div class="nm">'+esc(a.name)+markChip(a)+'</div><div class="meta">'+esc(fmt(a.refDose)+' mg \u00b7 '+a.formula.length+' ingredients \u00b7 added '+String(a.addedAt||'').slice(0,10))+'</div></div>';
    h+='<div style="display:flex;gap:6px"><button class="mini" type="button" data-open="'+esc(a.id)+'">Open</button><button class="mini" type="button" data-edit="'+esc(a.id)+'">Edit</button><button class="mini danger" type="button" data-del="'+esc(a.id)+'">Delete</button></div></div>';
  });
  h+='<p class="small" style="margin-top:10px">The 35 built-in APIs cannot be edited or deleted: they are curated, with a source per row. To change one, add your own version instead, and send it back so the next version carries the correction.</p>';
  openSheet('My entries',h);
  document.getElementById('expJson').onclick=exportJSON;
  document.getElementById('expCsv').onclick=exportCSV;
  document.getElementById('impBtn').onclick=function(){ var b=document.getElementById('impBox'); b.hidden=!b.hidden; };
  document.getElementById('impGo').onclick=function(){
    var t=document.getElementById('impText').value, r=importJSON(t), el=document.getElementById('impMsg');
    el.innerHTML='<div class="msg '+(r.ok?'ok':'bad')+'">'+esc(r.msg)+'</div>';
    if(r.ok) setTimeout(openMine,600);
  };
  document.getElementById('impFile').onchange=function(){
    var f=this.files&&this.files[0]; if(!f) return;
    var fr=new FileReader();
    fr.onload=function(){ var r=importJSON(String(fr.result)), el=document.getElementById('impMsg'); el.innerHTML='<div class="msg '+(r.ok?'ok':'bad')+'">'+esc(r.msg)+'</div>'; if(r.ok) setTimeout(openMine,600); };
    fr.readAsText(f);
  };
  Array.prototype.forEach.call(sheetBody.querySelectorAll('[data-open]'),function(b){ b.onclick=function(){ var id=b.getAttribute('data-open'); closeSheet(); select(id); }; });
  Array.prototype.forEach.call(sheetBody.querySelectorAll('[data-edit]'),function(b){ b.onclick=function(){ openForm(byId[b.getAttribute('data-edit')]); }; });
  Array.prototype.forEach.call(sheetBody.querySelectorAll('[data-del]'),function(b){ b.onclick=function(){ deleteEntry(b.getAttribute('data-del')); }; });
}

/* ---------- preformulation data collection checklist ---------- */
var SB=49;
var CHK=[
 {g:'The molecule and the dose',id:'assay',t:'Assay and impurity profile of the API lot',
  w:'How pure the material you will actually compress is, and which impurities must not grow. It sets the specification you will be judged against and can stop the project before any formula work.',
  r:[SB+7,SB+8]},
 {g:'The molecule and the dose',id:'dose',t:'Dose and target release profile',
  w:'The dose fixes the drug load and the smallest tablet you can make; immediate or modified release decides the whole design before you choose an excipient.',
  r:[SB+0,SB+9]},
 {g:'The molecule and the dose',id:'bcs',t:'BCS class (solubility and permeability)',
  w:'Says whether dissolution or permeability limits absorption, which fixes the dissolution method and whether a biowaiver can replace a bioequivalence study.',
  r:[SB+2,SB+3,0]},
 {g:'The molecule and the dose',id:'pka',t:'pKa and ionisation state at each pH',
  w:'Gives the charge on the molecule at gastric and intestinal pH, which decides salt selection, pH-dependent solubility, and whether it ion-pairs with charged excipients or with a second API.',
  r:[SB+21,SB+0]},
 {g:'Solubility and stability in solution',id:'sol',t:'Solubility in water and in the relevant media across pH',
  w:'A pH-solubility profile at 37 °C (water, 0.1 N HCl, pH 4.5, pH 6.8, and fasted and fed intestinal media) shows where the drug dissolves in the gut and which dissolution medium will discriminate.',
  r:[SB+0,SB+12]},
 {g:'Solubility and stability in solution',id:'phstab',t:'pH-stability profile in solution and in dispersion',
  w:'Shows the pH window where the molecule survives, which sets the granulation liquid, the pH of the excipient system, and the coating.',
  r:[SB+4,SB+0]},
 {g:'The solid state',id:'poly',t:'Polymorphism and salt-form screening (XRPD, DSC, TGA)',
  w:'Decides which solid form you develop, and whether granulation, drying or compression can convert it into a form with different solubility and stability.',
  r:[SB+16,SB+17]},
 {g:'The solid state',id:'psd',t:'Particle size distribution and morphology (laser diffraction, SEM)',
  w:'Sets flow, blend uniformity and dissolution rate; needles or a coarse cut may have to be milled before they can be blended or compressed.',
  r:[SB+18,SB+1]},
 {g:'The solid state',id:'hygro',t:'Hygroscopicity (dynamic vapour sorption, or storage over saturated salt solutions)',
  w:'Decides the drying end point, the packaging, and whether the API can survive an aqueous granulation or a film coat.',
  r:[SB+1,SB+4]},
 {g:'Powder and compression',id:'density',t:'Bulk and tapped density, with the Carr index and the Hausner ratio',
  w:'The first test of whether direct compression is possible: a poor Carr index or Hausner ratio means the powder will not fill the die evenly and needs granulation.',
  r:[SB+10,SB+13,SB+14]},
 {g:'Powder and compression',id:'flow',t:'Flow (angle of repose, flow through an orifice, or a shear cell)',
  w:'Predicts weight variation and die fill at production speed, and whether a glidant or a different process is needed.',
  r:[SB+11,SB+1]},
 {g:'Powder and compression',id:'comp',t:'Compressibility and compactability (hardness against compression force, Heckel analysis)',
  w:'Shows whether the API makes a strong compact on its own or needs a dry binder, a granulation, or a lower drug load.',
  r:[SB+15,SB+1]},
 {g:'Compatibility and stability',id:'compat',t:'Excipient compatibility by binary mixtures (1:1, 40 °C/75% RH, 4 weeks, assay plus XRPD or DSC)',
  w:'Rules excipients in or out before you spend a batch: it is the only evidence that this filler, binder or lubricant does not degrade this molecule.',
  r:[SB+19,SB+9]},
 {g:'Compatibility and stability',id:'forced',t:'Forced degradation (acid, base, oxidation, heat, light, humidity)',
  w:'Gives you a stability-indicating method and shows which degradation routes the formula has to protect against; without it an assay change cannot be told apart from a method artefact.',
  r:[SB+20,SB+6]},
 {g:'Compatibility and stability',id:'photo',t:'Photostability (ICH Q1B)',
  w:'Decides whether the tablet needs an opaque or pigmented coat and whether the packaging has to be light-protective.',
  r:[SB+5,SB+4]}
];
function chkState(){ try{ return JSON.parse(localStorage.getItem(CHK_KEY)||'{}')||{}; }catch(e){ return {}; } }
function chkSave(st){ try{ localStorage.setItem(CHK_KEY,JSON.stringify(st)); }catch(e){} }
function openChecklist(){
  var st=chkState(), done=0;
  CHK.forEach(function(c){ if(st[c.id]) done++; });
  var h='';
  h+='<p class="small" style="margin:0 0 10px">The data to have in hand before you commit to a formula for an API you have no product for. Each line says what it decides, so you know why it is on the list. Ticks are saved in this browser.</p>';
  h+='<div class="progress"><span><b id="chkN">'+done+'</b> / '+CHK.length+'</span><span class="bar"><i id="chkBar" style="width:'+Math.round(100*done/CHK.length)+'%"></i></span></div>';
  var g='';
  CHK.forEach(function(c){
    if(c.g!==g){ g=c.g; h+='<div class="sec">'+esc(g)+'</div>'; }
    var refs=c.r.map(function(i){ return SRC[i]?esc(SRC[i][0]):''; }).filter(Boolean).join('; ');
    h+='<div class="chk'+(st[c.id]?' done':'')+'" data-id="'+esc(c.id)+'"><input type="checkbox" '+(st[c.id]?'checked':'')+' aria-label="'+esc(c.t)+'"><div><p class="t">'+esc(c.t)+'</p><p class="w">'+esc(c.w)+'</p><p class="r">'+refs+'</p></div></div>';
  });
  h+='<button type="button" class="mini" id="chkClear" style="margin-top:6px">Clear all ticks</button>';
  h+='<p class="small" style="margin-top:10px">The same list is on the Preformulation checklist sheet of the Excel, so you can keep it with the batch records.</p>';
  openSheet('Preformulation checklist',h);
  function refresh(){
    var st2=chkState(), d=0;
    CHK.forEach(function(c){ if(st2[c.id]) d++; });
    document.getElementById('chkN').textContent=d;
    document.getElementById('chkBar').style.width=Math.round(100*d/CHK.length)+'%';
  }
  Array.prototype.forEach.call(sheetBody.querySelectorAll('.chk'),function(row){
    var cb=row.querySelector('input');
    cb.onchange=function(){
      var st2=chkState(), id=row.getAttribute('data-id');
      if(cb.checked) st2[id]=true; else delete st2[id];
      chkSave(st2);
      row.className='chk'+(cb.checked?' done':'');
      refresh();
    };
    row.onclick=function(ev){ if(ev.target===cb) return; cb.checked=!cb.checked; cb.onchange(); };
  });
  document.getElementById('chkClear').onclick=function(){
    if(!confirm('Clear every tick on the checklist?')) return;
    chkSave({});
    openChecklist();
  };
}

/* ================= v9: trial batch sheet ================= */
var BS=null;
var BS_STAGE_LBL={intra:'Granulation',extra:'Final blend',split:'Split 50/50',liquid:'In the liquid',sub:'Subcoat',coat:'Coating'};

function bsAllText(a){ var t=a.process||''; if(a.capsule&&a.capsule.process) t+=' '+a.capsule.process; return t; }
function bsProcText(a,form){ if(form==='capsule'&&a.capsule&&a.capsule.process) return a.capsule.process; return a.process||''; }

function bsRouteInfo(a,form){
  var t=bsProcText(a,form).toLowerCase(), found=[];
  function add(k,n){ var i=t.indexOf(n); if(i>=0&&!found.some(function(f){return f[0]===k;})) found.push([k,i]); }
  if(/drug layering|sugar spheres/.test(t)) return {routes:['pellet'],def:'pellet'};
  add('dc','direct compression'); add('wg','wet granul'); add('dg','roller compaction'); add('dg','dry granul');
  found.sort(function(x,y){return x[1]-y[1];});
  var routes=found.map(function(f){return f[0];});
  if(/no aqueous granulation/.test(t)) routes=routes.filter(function(r){return r!=='wg';});
  if(!routes.length) routes=(form==='capsule')?['powder']:['dc'];
  return {routes:routes,def:routes[0]};
}

function bsDefaultStage(fn,route,coatFlag){
  var f=(fn||'').toLowerCase();
  if(route==='pellet'){
    if(f.indexOf('pellet core')>=0) return 'intra';
    if(f.indexOf('drug layering')>=0) return 'liquid';
    if(f.indexOf('separating')>=0||f.indexOf('subcoat')>=0) return 'sub';
    if(/enteric|plasticis|anti-tacking/.test(f)) return 'coat';
    if(f.indexOf('active')>=0) return 'liquid';
    return 'intra';
  }
  if(coatFlag) return 'coat';
  if(route==='wg'){
    if(/lubricant|glidant|anti-tacking/.test(f)) return 'extra';
    if(f.indexOf('disintegrant')>=0) return 'split';
    if(f.indexOf('binder')>=0 && f.indexOf('dry binder')<0) return 'liquid';
    return 'intra';
  }
  if(route==='dg'){ if(/lubricant|glidant/.test(f)) return 'extra'; return 'intra'; }
  return 'intra';
}

function bsLiquidFrom(a){
  var t=bsAllText(a).toLowerCase();
  if(/ethanol|alcohol|isopropyl/.test(t)) return 'ethanol 95%';
  return 'purified water';
}

function bsDryInfo(a){
  var t=bsAllText(a).replace(/\u00b0/g,' ');
  var out={temp:null,below:false,water:null,text:null};
  var m=t.match(/(?:dry|drying)[^.;]{0,60}?\b(?:at|below|to)\s*(\d{2,3})\s*C\b/i);
  if(m){ out.temp=parseInt(m[1],10); out.below=/below/i.test(m[0]); out.text=m[0].replace(/\s+/g,' ').trim(); }
  var w=t.match(/water content of\s*([\d.]+)\s*%/i);
  if(w) out.water=w[1]+'%';
  return out;
}

function bsFmtG(g){
  if(g==null||isNaN(g)) return '-';
  if(g>=10000) return Math.round(g).toLocaleString('en-US');
  if(g>=1000) return g.toFixed(0);
  if(g>=100) return g.toFixed(1);
  if(g>=10) return g.toFixed(2);
  if(g>=1) return g.toFixed(2);
  return g.toFixed(3);
}
function bsFmtKg(g){ return (g/1000).toFixed(3)+' kg'; }

function bsCount(){
  var tw=BS.tw||1;
  if(BS.mode==='tab') return Math.max(1,Math.round(BS.tabs||1));
  return Math.max(1,Math.round((BS.kg||1)*1000000/tw));
}

/* rows with the capsule fill scaling applied, and the stage groups */
function bsRows(){
  var k=(BS.capScale||1);
  return (BS.res.rows||[]).map(function(r){ return {name:r.name,fn:r.fn,pct:(r.dispPct!=null?r.dispPct:r.pct),mg:(r.dispMg!=null?r.dispMg:r.mg)*k,coat:r.coat}; });
}
function bsGroups(){
  var rows=bsRows(), out={core:[],coat:[],sub:[],liq:[],intra:[],extra:[],split:[],lub:[],glid:[]};
  rows.forEach(function(r,i){
    var st=BS.stage[i]||'intra';
    if(st==='coat'){ out.coat.push(i); return; }
    if(st==='sub'){ out.sub.push(i); out.core.push(i); return; }
    out.core.push(i);
    if(/glidant|anti-tacking/i.test(r.fn)&&!/lubricant/i.test(r.fn)){ out.glid.push(i); return; }
    if(/lubricant/i.test(r.fn)){ out.lub.push(i); return; }
    if(st==='liquid') out.liq.push(i);
    else if(st==='extra') out.extra.push(i);
    else if(st==='split') out.split.push(i);
    else out.intra.push(i);
  });
  return out;
}
function bsHasCoat(){
  var rows=bsRows(), t=0;
  rows.forEach(function(x){ if(BS.route!=='pellet'&&x.coat) t+=x.mg; });
  return t>0;
}
function bsBinderG(){ var rows=bsRows(),g=bsGroups(),N=bsCount(),t=0; g.liq.forEach(function(i){t+=rows[i].mg*N/1000;}); return t; }

function openBatchSheet(id){
  var a=byId[id]; if(!a) return;
  var key=id+'|'+S.form+'|'+S.dose+'|'+(S.api2||'')+'|'+(S.dose2||'')+'|'+(S.api3||'')+'|'+(S.dose3||'')+'|'+S.coat;
  if(!BS||BS.key!==key){
    var list=(S.form==='tablet')?others():[];
    var res=(S.form==='capsule')?calcCapsule(a,S.dose):calcTablet(a,S.dose,list);
    var tw=(S.form==='capsule')?res.fill:res.tw;
    var ri=bsRouteInfo(a,S.form);
    BS={key:key,api:id,form:S.form,res:res,list:list,tw:tw,routes:ri.routes,route:ri.def,
        mode:'kg',kg:1,tabs:Math.max(1,Math.round(1000/(tw||1))),liquid:bsLiquidFrom(a),conc:10,liqPct:25,
        capScale:1,capSum:0,stage:{},no:'',date:'',op:'',chk:'',eq:''};
    if(res.rows&&res.rows.length){
      var sum=0; res.rows.forEach(function(r){sum+=r.mg;});
      BS.capSum=sum;
      if(S.form==='capsule'&&sum>0&&res.fill&&Math.abs(res.fill-sum)/res.fill>0.02){ BS.capScale=res.fill/sum; }
      res.rows.forEach(function(r,i){ BS.stage[i]=bsDefaultStage(r.fn,BS.route,r.coat); });
    }
  }
  var el=document.getElementById('bsheet');
  el.hidden=false; el.classList.add('on');
  document.body.classList.add('bs-on');
  renderBatchSheet();
}

function closeBatchSheet(){
  var el=document.getElementById('bsheet');
  if(el){ el.hidden=true; el.classList.remove('on'); }
  document.body.classList.remove('bs-on');
}

function bsSetRoute(r){
  BS.route=r;
  if(BS.res.rows) BS.res.rows.forEach(function(x,i){ BS.stage[i]=bsDefaultStage(x.fn,r,x.coat); });
}

function renderBatchSheet(){
  var a=byId[BS.api]; if(!a) return;
  var bar='';
  bar+='<div class="bsbar">';
  bar+='<div class="bsbtitle"><b>Trial batch sheet</b> <span>'+esc(short(a))+'</span></div>';
  bar+='<div class="bsbgrp"><label for="bsSize">Batch size'+(bsHasCoat()?' (finished)':'')+'</label>';
  bar+='<input id="bsSize" type="text" inputmode="decimal" dir="ltr" value="'+(BS.mode==='kg'?BS.kg:BS.tabs)+'">';
  bar+='<select id="bsUnit"><option value="kg"'+(BS.mode==='kg'?' selected':'')+'>kg</option><option value="tab"'+(BS.mode==='tab'?' selected':'')+'>'+(BS.form==='capsule'?'capsules':'tablets')+'</option></select></div>';
  bar+='<div class="bsbgrp"><label for="bsRoute">Route</label><select id="bsRoute">';
  BS.routes.forEach(function(r){
    var lbl={dc:'Direct compression',wg:'Wet granulation',dg:'Dry granulation / roller compaction',powder:'Blend and fill',pellet:'Drug layering onto pellets'}[r]||r;
    bar+='<option value="'+r+'"'+(BS.route===r?' selected':'')+'>'+esc(lbl)+'</option>';
  });
  bar+='</select></div>';
  if(BS.route==='wg'||BS.route==='pellet'){
    bar+='<div class="bsbgrp"><label for="bsLiq">Liquid</label><select id="bsLiq">';
    ['purified water','ethanol 95%','water + ethanol'].forEach(function(l){
      bar+='<option value="'+esc(l)+'"'+(BS.liquid===l?' selected':'')+'>'+esc(l)+'</option>';
    });
    bar+='</select></div>';
    if(bsBinderG()>0){
      bar+='<div class="bsbgrp"><label for="bsConc">'+(BS.route==='pellet'?'Suspension % w/w solids':'Binder solution % w/w')+'</label><input id="bsConc" type="text" inputmode="decimal" dir="ltr" value="'+BS.conc+'"></div>';
    } else {
      bar+='<div class="bsbgrp"><label for="bsLiqPct">Liquid, % of solids</label><input id="bsLiqPct" type="text" inputmode="decimal" dir="ltr" value="'+BS.liqPct+'"></div>';
    }
  }
  bar+='<div class="bsbgrp bsbact"><button type="button" class="tbtn primary" id="bsPrint">Print</button><button type="button" class="tbtn" id="bsClose">Close</button></div>';
  bar+='</div>';
  if(BS.route==='wg'||BS.route==='dg'||BS.route==='pellet'){
    bar+='<details class="bssplit"><summary>Where each component goes in the process</summary><div class="bssplitin">';
    bar+='<p class="small">The defaults follow the function of each excipient. Change any of them and the quantities in the steps below change with it.</p>';
    BS.res.rows.forEach(function(r,i){
      if(r.coat && BS.route!=='pellet'){ return; }
      var opts=(BS.route==='pellet')?['intra','liquid','sub','coat']:['intra','extra','split','liquid'];
      bar+='<div class="bsstage"><span>'+esc(r.name)+'</span><select data-i="'+i+'">';
      opts.forEach(function(o){ bar+='<option value="'+o+'"'+(BS.stage[i]===o?' selected':'')+'>'+esc(BS_STAGE_LBL[o])+'</option>'; });
      bar+='</select></div>';
    });
    bar+='</div></details>';
  }
  var body='<div class="bsdoc" id="bsDoc">'+bsDocHtml(a,bsCount())+'</div>';
  var el=document.getElementById('bsheet');
  el.innerHTML=bar+body;
  var size=document.getElementById('bsSize');
  size.addEventListener('input',function(){
    var c=cleanNum(size.value);
    if(c!==size.value) size.value=c;
    var v=parseFloat(c); if(!isFinite(v)||v<=0) return;
    if(BS.mode==='kg') BS.kg=v; else BS.tabs=v;
    bsRefreshDoc();
  });
  document.getElementById('bsUnit').addEventListener('change',function(){
    var v=this.value;
    if(v!==BS.mode){
      var N=bsCount();
      if(v==='tab'){ BS.mode='tab'; BS.tabs=N; } else { BS.mode='kg'; BS.kg=N*BS.tw/1000000; }
    }
    renderBatchSheet();
  });
  document.getElementById('bsRoute').addEventListener('change',function(){ bsSetRoute(this.value); renderBatchSheet(); });
  var liq=document.getElementById('bsLiq');
  if(liq) liq.addEventListener('change',function(){ BS.liquid=this.value; bsRefreshDoc(); });
  var conc=document.getElementById('bsConc');
  if(conc) conc.addEventListener('input',function(){
    var c=cleanNum(conc.value); if(c!==conc.value) conc.value=c;
    var v=parseFloat(c); if(!isFinite(v)||v<=0||v>=100) return;
    BS.conc=v; bsRefreshDoc();
  });
  var lp=document.getElementById('bsLiqPct');
  if(lp) lp.addEventListener('input',function(){
    var c=cleanNum(lp.value); if(c!==lp.value) lp.value=c;
    var v=parseFloat(c); if(!isFinite(v)||v<=0||v>300) return;
    BS.liqPct=v; bsRefreshDoc();
  });
  bsBindHead();
  document.getElementById('bsPrint').onclick=function(){ window.print(); };
  document.getElementById('bsClose').onclick=closeBatchSheet;
  Array.prototype.forEach.call(el.querySelectorAll('.bsstage select'),function(sel){
    sel.onchange=function(){ BS.stage[parseInt(sel.getAttribute('data-i'),10)]=sel.value; bsRefreshDoc(); };
  });
}

function bsRefreshDoc(){
  var a=byId[BS.api]; if(!a) return;
  var doc=document.getElementById('bsDoc'); if(!doc) return;
  doc.innerHTML=bsDocHtml(a,bsCount());
  bsBindHead();
}

function bsBindHead(){
  [['bsNo','no'],['bsDate','date'],['bsOp','op'],['bsChk','chk'],['bsEq','eq']].forEach(function(f){
    var el=document.getElementById(f[0]); if(!el) return;
    el.addEventListener('input',function(){ BS[f[1]]=el.value; });
  });
}

/* ---- limits ---- */
function bsMassLimit(tw){
  if(tw<=80) return '\u00b110% of the average mass (Ph. Eur. 2.9.5)';
  if(tw<250) return '\u00b17.5% of the average mass (Ph. Eur. 2.9.5)';
  return '\u00b15% of the average mass (Ph. Eur. 2.9.5)';
}
function bsCapMassLimit(f){
  return (f<300?'\u00b110%':'\u00b17.5%')+' of the average mass (Ph. Eur. 2.9.5, capsules)';
}

function bsDocHtml(a,N){
  var tw=BS.tw||0, route=BS.route, isCap=(BS.form==='capsule');
  var rows=bsRows(), G=bsGroups();
  var gOf=function(i){ return rows[i].mg*N/1000; };
  var coreG=0; G.core.forEach(function(i){coreG+=gOf(i);});
  var coatG=0; G.coat.concat(G.sub).forEach(function(i){coatG+=gOf(i);});
  var totalG=tw*N/1000;
  var coreMg=0, coatMg=0;
  rows.forEach(function(r){ if(route!=='pellet'&&r.coat){coatMg+=r.mg;} else {coreMg+=r.mg;} });
  var coatPlan=(!isCap)?bsCoatPlan(a,coreMg*N/1000,coatMg*N/1000):null;
  var filmMg=(coatPlan&&coatPlan.kind!=='row')?(coreMg*coatPlan.wg/100):0;
  var drugMg=0; rows.forEach(function(r){ if(/^Active/.test(r.fn)) drugMg+=r.mg; });
  var drugPct=tw?100*drugMg/tw:0;
  var dry=bsDryInfo(a);
  var enteric=(a.coatType==='enteric');
  var coatPct=0; G.coat.concat(G.sub).forEach(function(i){coatPct+=rows[i].pct;});
  var binderG=0, binderNames=[];
  G.liq.forEach(function(i){ binderG+=gOf(i); binderNames.push(rows[i].name); });
  var intraSolidsG=0;
  G.intra.forEach(function(i){intraSolidsG+=gOf(i);});
  G.split.forEach(function(i){intraSolidsG+=gOf(i)/2;});
  var liquidG=0, liqMode='';
  if(binderG>0&&BS.conc>0&&BS.conc<100){ liquidG=binderG*(100-BS.conc)/BS.conc; liqMode='binder'; }
  else if(intraSolidsG>0){ liquidG=intraSolidsG*BS.liqPct/100; liqMode='pct'; }
  var unit=isCap?'capsule':'tablet';
  var names=function(arr){ return arr.map(function(i){return rows[i].name;}).join(', '); };
  var li=function(arr,frac){
    if(!arr.length) return '';
    return arr.map(function(i){ var g=gOf(i)*(frac==null?1:frac); return '<b>'+esc(rows[i].name)+'</b> '+bsFmtG(g)+' g';}).join('<br>');
  };
  var lij=function(parts){
    return parts.filter(function(x){return x&&x.length;}).join('<br>');
  };
  var h='';

  h+='<div class="bskicker">Trial batch sheet</div>';
  h+='<h1>'+esc(short(a))+' '+fmt(S.dose)+' '+esc(a.doseUnit)+(BS.list.length?BS.list.map(function(o){return ' + '+fmt(o.dose)+' '+esc(o.unit)+' '+esc(o.label);}).join(''):'')+' '+unit+'</h1>';
  h+='<p class="bsub">Veraform &middot; the formula is a calculation from the ranges you set, not a validated process. Each target below is either tagged with its source or marked as a starting point to set on your own equipment. Blank targets are deliberate: the source does not give a number.</p>';
  h+='<p class="bslegend"><b>How to read a target:</b> a bracketed tag is a general pharmacopoeial chapter value (Ph. Eur.), used here as a template. &ldquo;Starting point&rdquo; means you set it on your own equipment. A blank cell means the source gives no number. <b>Your product monograph and your company SOP govern</b>: where they differ from a line here, they win.</p>';
  h+='<table class="bsmeta">';
  h+='<tr><th>Batch no.</th><td><input class="bsf" id="bsNo" value="'+esc(BS.no)+'"></td><th>Date</th><td><input class="bsf" id="bsDate" value="'+esc(BS.date)+'"></td></tr>';
  h+='<tr><th>Batch size</th><td colspan="3">'+(BS.mode==='kg'?'<b>'+(BS.kg).toFixed(3)+' kg</b> = ':'')+'<b>'+N.toLocaleString('en-US')+'</b> '+(isCap?'capsules':'tablets')+' &middot; '+(coatMg>0?('cores <b>'+bsFmtKg(coreMg*N/1000)+'</b> + coating <b>'+bsFmtKg(coatMg*N/1000)+'</b> = <b>'+bsFmtKg(totalG)+'</b> finished (the batch size counts the finished units)'):((isCap?'fill':'cores')+' <b>'+bsFmtKg(coreMg*N/1000)+'</b> as listed'))+'</td></tr>';
  var unitTxt;
  if(isCap){ unitTxt='Fill weight <b>'+fmt(tw)+' mg</b> per capsule.'; }
  else if(coatMg>0){ unitTxt='Core <b>'+fmt(coreMg)+' mg</b> + coating <b>'+fmt(coatMg)+' mg</b> = <b>'+fmt(tw)+' mg</b> finished. The press makes the core; nothing is compressed at the finished weight.'; }
  else if(filmMg>0){ unitTxt='Core <b>'+fmt(coreMg)+' mg</b> per tablet. '+(coatPlan.optional?'The film, if you apply it, adds about <b>'+fmt(filmMg)+' mg</b>':'The '+(coatPlan.kind==='enteric'?'enteric coat':'film')+' adds about <b>'+fmt(filmMg)+' mg</b>')+' ('+fmt(coatPlan.wg)+'% weight gain'+(coatPlan.optional?'':' on the core; finished about <b>'+fmt(coreMg+filmMg)+' mg</b>')+').'; }
  else { unitTxt='Core <b>'+fmt(coreMg)+' mg</b> per tablet.'; }
  h+='<tr><th>Unit weight</th><td colspan="3">'+unitTxt+'</td></tr>';
  h+='<tr><th>Route</th><td colspan="3">'+esc({dc:'Direct compression',wg:'Wet granulation',dg:'Dry granulation / roller compaction',powder:'Blend and fill',pellet:'Drug layering onto pellets'}[route]||route)+' &middot; from the row&rsquo;s process: &ldquo;'+esc(bsProcText(a,BS.form))+'&rdquo;</td></tr>';
  h+='<tr><th>Operator</th><td><input class="bsf" id="bsOp" value="'+esc(BS.op)+'"></td><th>Checked by</th><td><input class="bsf" id="bsChk" value="'+esc(BS.chk)+'"></td></tr>';
  h+='<tr><th>Equipment</th><td colspan="3"><input class="bsf" id="bsEq" value="'+esc(BS.eq)+'" placeholder="granulator / dryer / mill / press or encapsulator / pan"></td></tr>';
  h+='</table>';

  /* 1. formula */
  h+='<div class="bssec"><h2>1. Formula, scaled to this batch</h2>';
  h+='<table><thead><tr><th class="n" style="width:20px">#</th><th>Component</th><th>Function</th><th class="n">% w/w</th><th class="n">mg per '+unit+(coatMg>0?' (finished)':' (core)')+'</th><th class="n">g per batch</th>'+(route==='wg'||route==='dg'||route==='pellet'?'<th>Stage</th>':'')+'<th class="wcol">Weighed (g)</th></tr></thead><tbody>';
  rows.forEach(function(r,i){
    h+='<tr'+(/^Active/.test(r.fn)?' class="act"':'')+'><td class="n">'+(i+1)+'</td><td>'+esc(r.name)+'</td><td>'+esc(r.fn)+'</td><td class="n">'+(r.pct!=null?(Math.round(r.pct*100)/100).toFixed(2):'-')+'</td><td class="n">'+fmt(r.mg)+'</td><td class="n">'+bsFmtG(gOf(i))+'</td>'+(route==='wg'||route==='dg'||route==='pellet'?'<td>'+esc(BS_STAGE_LBL[BS.stage[i]||'intra'])+'</td>':'')+'<td class="wcol">&nbsp;</td></tr>';
  });
  var labCore=(route==='pellet')?'Pellet core and drug layer':'Core, before coating';
  var labCoat=(route==='pellet')?'Subcoat and enteric coat':'Coating';
  h+='</tbody><tfoot><tr><td colspan="5"><b>'+labCore+'</b></td><td class="n"><b>'+bsFmtG(coreG)+'</b></td>'+(route==='wg'||route==='dg'||route==='pellet'?'<td></td>':'')+'<td class="wcol">&nbsp;</td></tr>';
  if(coatG>0) h+='<tr><td colspan="5">'+labCoat+'</td><td class="n">'+bsFmtG(coatG)+'</td>'+(route==='wg'||route==='dg'||route==='pellet'?'<td></td>':'')+'<td class="wcol">&nbsp;</td></tr>';
  h+='<tr><td colspan="5"><b>Total</b></td><td class="n"><b>'+bsFmtG(totalG)+'</b></td>'+(route==='wg'||route==='dg'||route==='pellet'?'<td></td>':'')+'<td class="wcol">&nbsp;</td></tr></tfoot></table>';
  h+='<p class="bsnote">% w/w and mg are the tool&rsquo;s calculated values for this dose; grams are those amounts multiplied by '+N.toLocaleString('en-US')+'.';
  if(BS.capScale&&BS.capScale!==1) h+=' The capsule formula in the source is written for '+fmt(BS.capSum)+' mg of fill and this dose fills '+fmt(tw)+' mg, so every amount is scaled by '+fmt(tw/BS.capSum)+' to keep the fill weight right.';
  if(route==='wg'||route==='pellet') h+=' The granulating liquid is not in this table: it is removed in drying.';
  if(coatMg>0) h+=' The mg column is on the finished tablet: the core rows add to '+fmt(coreMg)+' mg and the coating row to '+fmt(coatMg)+' mg. The press target is the core weight, not this one.';
  var pctSum=0; rows.forEach(function(r){pctSum+=r.pct;});
  if(Math.abs(pctSum-100)>=0.05){
    var dil=''; for(var q=0;q<rows.length;q++){ if(/diluent/i.test(rows[q].fn)){ dil=rows[q].name; break; } }
    h+=' The percentages in this row add up to '+pctSum.toFixed(1)+'%, so the components weigh '+bsFmtG(coreG+coatG)+' g against '+bsFmtG(totalG)+' g of '+(isCap?'capsules':'tablets')+': '+(dil?'make up the difference with '+esc(dil)+' and record what you added.':'record the difference and how you made it up.');
  }
  h+='</p></div>';

  /* 2. liquid */
  if(route==='wg'||route==='pellet'){
    h+='<div class="bssec"><h2>2. '+(route==='pellet'?'Drug-layering suspension':'Granulating liquid')+'</h2>';
    h+='<table><thead><tr><th>What</th><th class="n">g per batch</th><th>How</th></tr></thead><tbody>';
    if(liqMode==='binder'){
      if(route==='pellet'){
        h+='<tr><td>Solids to disperse: '+esc(binderNames.join(' + '))+'</td><td class="n">'+bsFmtG(binderG)+'</td><td>Weigh together; the API goes into the same suspension.</td></tr>';
        h+='<tr><td>'+esc(BS.liquid)+'</td><td class="n">'+bsFmtG(liquidG)+'</td><td>Disperse the solids to a '+BS.conc+'% w/w suspension (total solids).</td></tr>';
        h+='<tr><td><b>Total suspension to spray</b></td><td class="n"><b>'+bsFmtG(binderG+liquidG)+'</b></td><td>Record the amount actually sprayed and the spray time.</td></tr>';
        h+='</tbody></table>';
        h+='<p class="bsnote">The '+BS.conc+'% w/w solids is a starting value you set on the fluid bed, not a number from the source row. The solids mass is the row&rsquo;s own; the liquid follows from the concentration you choose.</p>';
      } else {
        h+='<tr><td>'+esc(binderNames.join(' + '))+' (binder)</td><td class="n">'+bsFmtG(binderG)+'</td><td>Weigh into the liquid.</td></tr>';
        h+='<tr><td>'+esc(BS.liquid)+'</td><td class="n">'+bsFmtG(liquidG)+'</td><td>Dissolve or disperse the binder to a '+BS.conc+'% w/w solution.</td></tr>';
        h+='<tr><td><b>Total liquid to add</b></td><td class="n"><b>'+bsFmtG(binderG+liquidG)+'</b></td><td>Record the amount actually added and the addition time.</td></tr>';
        h+='</tbody></table>';
        h+='<p class="bsnote">The '+BS.conc+'% w/w concentration is a starting value you set on the granulator, not a number from the source row. The binder mass is the row&rsquo;s own; the liquid follows from the concentration you choose.</p>';
      }
    } else {
      h+='<tr><td>'+esc(BS.liquid)+'</td><td class="n">'+bsFmtG(liquidG)+'</td><td>Add to the intra-granular solids ('+bsFmtG(intraSolidsG)+' g) and take it to the endpoint.</td></tr>';
      h+='</tbody></table>';
      h+='<p class="bsnote">This row&rsquo;s formula has no binder, so there is no solution strength to work from. The amount above is '+BS.liqPct+'% of the intra-granular solids, a starting point you set, not a value from the source. Add to the endpoint, record the amount actually used, and change the percentage here if your granulator needs more or less.</p>';
    }
    if(BS.liquid!=='purified water'){
      h+='<p class="bsnote bswarn"><b>Solvent:</b> '+esc(BS.liquid)+' is a flammable solvent. The solvent grade, the granulator, the dryer, the earthing and bonding and the extraction must all be approved for this use on your site before the batch is run, and the operator exposure assessed. This sheet does not approve any of that.</p>';
    }
    h+='</div>';
  }

  /* 3. steps */
  var steps=bsSteps({a:a,rows:rows,N:N,tw:tw,route:route,isCap:isCap,G:G,gOf:gOf,drugPct:drugPct,dry:dry,enteric:enteric,coatPct:coatPct,coatG:coatG,coreG:coreG,binderG:binderG,liquidG:liquidG,liqMode:liqMode,li:li,lij:lij,unit:unit,coreMg:coreMg,coatMg:coatMg,filmMg:filmMg,coatOptional:(coatPlan?coatPlan.optional:false),coatKind:(coatPlan?coatPlan.kind:'')});
  h+='<div class="bssec"><h2>3. Process steps, in order</h2>';
  h+='<table class="bssteps"><thead><tr><th class="n" style="width:18px">#</th><th>Step</th><th>What to charge and the settings</th><th>In-process check</th><th>Target and acceptance</th><th class="wcol">Actual</th><th class="wini">Init.</th></tr></thead><tbody>';
  steps.forEach(function(st,k){
    h+='<tr><td class="n">'+(k+1)+'</td><td><b>'+esc(st.t)+'</b></td><td>'+st.ch+'</td><td>'+st.chk+'</td><td>'+st.tg+'</td><td class="wcol">&nbsp;</td><td class="wini">&nbsp;</td></tr>';
  });
  h+='</tbody></table></div>';

  /* 4. finished tests */
  h+='<div class="bssec bskeep"><h2>4. Finished-product tests</h2>';
  h+='<p class="bsnote" style="margin:0 0 6px"><b>Template values, not your specification.</b> The limits below are the general Ph. Eur. chapter values, put here so the sheet has a starting criterion. Your product monograph sets the specification and your SOP sets the method and the sampling; check both before you release anything against this sheet.</p>';
  h+='<table><thead><tr><th>Test</th><th>Method</th><th>Acceptance</th><th class="wcol">Result</th></tr></thead><tbody>';
  h+='<tr><td>Description</td><td>Visual</td><td>Record the appearance actually obtained</td><td class="wcol">&nbsp;</td></tr>';
  h+='<tr><td>Identification</td><td>Per the monograph (IR or HPLC)</td><td><b>Not loaded</b>: per the monograph for this API</td><td class="wcol">&nbsp;</td></tr>';
  h+='<tr><td>Assay</td><td>HPLC, validated method</td><td>95.0&ndash;105.0% of the label claim (Ph. Eur. Tablets / Capsules monograph, unless this API&rsquo;s own monograph states otherwise)</td><td class="wcol">&nbsp;</td></tr>';
  h+='<tr><td>Uniformity of content</td><td>Ph. Eur. 2.9.40</td><td>'+(drugMg<25||drugPct<25?'Required: the dose is below 25 mg or below 25% of the unit weight. AV &le; 15 (Ph. Eur. 2.9.40)':'Not triggered (dose &ge; 25 mg and &ge; 25% of the unit weight); run it if your SOP asks. AV &le; 15')+'</td><td class="wcol">&nbsp;</td></tr>';
  /* the placeholder is gone: where the card carries a specification, this row
     points at it rather than restating a blank */
  h+='<tr><td>Dissolution</td><td>Apparatus, medium, volume and timepoints</td><td>'+
     ((a.spec&&a.spec.dissolution)
       ? 'Set by the monograph and by the label: the compendial tests and their Q, the USP database conditions and the FDA recommended method are in the specification section on this card. This sheet sets no limit of its own'
       : '<b>Not loaded</b>: the compendial limits are deferred, and a method is not inferred from BCS class here. Set both from the monograph or your development protocol before the batch')+'</td><td class="wcol">&nbsp;</td></tr>';
  h+='<tr><td>Water content</td><td>Karl Fischer or LOD</td><td><b>Not loaded</b>: per the monograph, deferred. Record the method you use</td><td class="wcol">&nbsp;</td></tr>';
  h+='<tr><td>Microbial limits</td><td>Ph. Eur. 5.1.4</td><td>Per the monograph for this route of administration</td><td class="wcol">&nbsp;</td></tr>';
  h+='</tbody></table></div>';

  /* 5. sign-off */
  h+='<div class="bssec bskeep"><h2>5. Yield and sign-off</h2>';
  h+='<table class="bssign"><tbody>';
  h+='<tr><th>Expected '+(isCap?'capsules':'tablets')+'</th><td>'+N.toLocaleString('en-US')+'</td><th>Obtained</th><td class="wcol">&nbsp;</td><th>Yield %</th><td class="wcol">&nbsp;</td></tr>';
  h+='<tr><th>Rejects and reason</th><td colspan="5" class="wcol">&nbsp;</td></tr>';
  h+='<tr><th>Deviations from this sheet</th><td colspan="5" class="wcol bstall">&nbsp;</td></tr>';
  h+='<tr><th>Done by</th><td class="wcol">&nbsp;</td><th>Checked by</th><td class="wcol">&nbsp;</td><th>Approved by</th><td class="wcol">&nbsp;</td></tr>';
  h+='</tbody></table></div>';

  h+='<p class="bsfoot">Sources on this sheet: Ph. Eur. 2.9.5 (uniformity of mass), 2.9.7 (friability), 2.9.1 (disintegration), 2.9.40 (uniformity of content), the Tablets and Capsules monographs (assay); the tool&rsquo;s coating references '+(enteric?'(ref 8 enteric study, ref 36 Colorcon)':'(ref 36 Colorcon Opadry sheet, ref 37 HPMC coating study)')+'; and the row&rsquo;s own process text for the route and any drying condition. Everything not tagged is a starting point to confirm on your equipment, not a validated value. A sheet filled in is a trial record: not a validation, a release, or a transfer approval.</p>';
  return h;
}

function bsCoatPlan(a,coreG,coatG){
  var nm=a.coatName||'', m=nm.match(/([0-9.]+)(?:\s*[-\u2013]\s*([0-9.]+))?\s*%/);
  var rowPct=m?parseFloat(m[1]):null;
  var out={optional:(/^none/i.test(nm)||/or uncoated/i.test(nm)),lines:[],wg:0,note:nm,dry:0};
  if(coatG>0){ out.kind='row'; out.wg=coreG?100*coatG/coreG:0; return out; }
  if(a.coatType==='enteric'&&COAT.enteric[a.id]){
    out.kind='enteric';
    COAT.enteric[a.id].layers.forEach(function(l){ out.lines.push({name:l[0],pct:l[1],g:coreG*l[1]/100}); out.wg+=l[1]; });
    return out;
  }
  if(S.coat==='inhouse'){
    var ih=COAT.cosmetic.inhouse, dry=coreG*ih.wg/100, disp=dry/(ih.solids/100);
    out.kind='inhouse'; out.wg=ih.wg; out.dry=dry;
    ih.components.forEach(function(cp){
      var g=(cp[1]==='to volume')?(disp-dry):dry*cp[1]/100;
      out.lines.push({name:cp[0],pct:(cp[1]==='to volume'?null:cp[1]),g:g});
    });
    return out;
  }
  out.kind='ready';
  out.wg=(rowPct!=null?rowPct:COAT.cosmetic.ready.wg);
  out.dry=coreG*out.wg/100;
  return out;
}

function bsSteps(c){
  var st=[], a=c.a, route=c.route, isCap=c.isCap, rows=c.rows, gOf=c.gOf, G=c.G, li=c.li, lij=c.lij;
  var unit=c.unit;
  var lub=G.lub;

  st.push({t:'Dispensing and checking',
    ch:'Weigh every material in the formula table separately, into labelled containers. Sieve the API and any lumpy excipient; record the mesh.',
    chk:'Each weight against this sheet; API identity, grade and certificate of analysis',
    tg:'As weighed, no substitution. Record the balance ID and the sieve mesh in the Actual column.'});

  if(route==='pellet'){
    st.push({t:'Drug-layering suspension',
      ch:'Dissolve the binder in the liquid, then disperse the API in it: '+li(G.liq),
      chk:'Appearance, no lumps; solids content',
      tg:'A smooth suspension with no undissolved polymer. Record the mixing time and the solids % you used.'});
    st.push({t:'Drug layering onto sugar spheres',
      ch:'Charge the sugar spheres: '+li(G.intra)+'. Spray the suspension on them in a fluid bed.',
      chk:'Weight gain of the pellets; appearance; yield',
      tg:'Weight gain that puts on the drug layer in the formula. Inlet temperature, spray rate and air volume: set on your fluid bed and record them.'});
    st.push({t:'Subcoat',
      ch:'Apply the subcoat: '+li(G.sub),
      chk:'Weight gain; appearance',
      tg:'The subcoat percentage in the formula. Record the parameters you ran.'});
    st.push({t:'Enteric coat',
      ch:'Apply the enteric layer: '+li(G.coat),
      chk:'Weight gain; then the acid stage',
      tg:'The enteric percentage in the formula'+(c.enteric?', then intact for 2 h in 0.1 N HCl (the acid stage the row study used, ref 8)':'')+'.'});
    st.push({t:'Drying to the target water content',
      ch:'Dry the coated pellets.',
      chk:'Water content (Karl Fischer)',
      tg:(c.dry.water?'&le; '+c.dry.water+' (from the row&rsquo;s process text)':'Not stated in the source: set it from your own stability work and record it')+'.'});
    st.push({t:(isCap?'Encapsulation':'Compression'),
      ch:isCap?('Fill '+fmt(c.tw)+' mg of pellets into each capsule.'):'Compress the coated pellets into tablets. The row&rsquo;s process warns that this needs care; pellets are normally filled into capsules.',
      chk:isCap?'Fill weight on 20 capsules; lock length; appearance':'Weight, hardness, friability',
      tg:isCap?bsCapMassLimit(c.tw)+'. Check the fill weight at the start, the middle and the end of the run.':bsMassLimit(c.tw)+'.'});
    return st;
  }

  if(route==='dc'||route==='powder'){
    if(c.drugPct<20){
      st.push({t:'Pre-blend by geometric dilution',
        ch:'Mix the API with an equal portion of the diluent, then keep doubling with more diluent until the API is dispersed through it. The API is '+fmt(c.drugPct)+'% of the '+unit+'.',
        chk:'Visual homogeneity: no streaks, no lumps',
        tg:'A uniform colour and texture before anything else goes in. The 20% trigger is this tool&rsquo;s rule for when a pre-blend is needed, not a pharmacopoeial one.'});
      st.push({t:'Blending',
        ch:'Add the rest of the blend and mix: '+li(G.intra.concat(G.extra).concat(G.split).filter(function(i){return G.lub.indexOf(i)<0 && G.glid.indexOf(i)<0 && !/^Active/.test(rows[i].fn);})),
        chk:'Blend time and speed; blend uniformity if your SOP asks for it',
        tg:'A uniform blend. RSD &le; 5.0% is the usual criterion where a blend sample is taken: set it against your SOP, it is not a pharmacopoeial limit.'});
    } else {
      st.push({t:'Blending',
        ch:'Charge the API and every blend component except the lubricant and glidant: '+li(G.intra.concat(G.extra).concat(G.split).filter(function(i){return G.lub.indexOf(i)<0 && G.glid.indexOf(i)<0;})),
        chk:'Blend time and speed; blend uniformity if your SOP asks for it',
        tg:'A uniform blend. RSD &le; 5.0% is the usual criterion where a blend sample is taken: set it against your SOP, it is not a pharmacopoeial limit.'});
    }
    if(G.lub.length||G.glid.length){
      st.push({t:'Lubrication',
        ch:'Add the glidant and the lubricant and blend briefly: '+li(G.glid.concat(G.lub)),
        chk:'Blend time',
        tg:'Short, and recorded (practice, not a sourced limit): over-blending a magnesium stearate blend slows disintegration and dissolution.'});
    }
  }

  if(route==='wg'){
    st.push({t:'Pre-mix the intra-granular powders',
      ch:'Charge the granulator with: '+lij([li(G.intra),li(G.split,0.5)]),
      chk:'Mixing time and impeller speed',
      tg:'A uniform powder mix before any liquid goes in. Record the speed you ran.'});
    st.push({t:'Granulation',
      ch:'Add the '+(c.liqMode==='binder'?'binder solution':'granulating liquid')+' (section 2) in a stream or by spray: '+(c.liqMode==='binder'?bsFmtG(c.binderG+c.liquidG)+' g of solution':'about '+bsFmtG(c.liquidG)+' g of liquid')+'. Impeller and chopper settings: set on your granulator.',
      chk:'Endpoint: granule formation, motor load or torque, appearance',
      tg:'A damp mass that holds together and crumbles when pressed. Record the liquid actually added and the endpoint you judged it by: there is no universal endpoint, it is set on your machine.'+(c.liqMode==='binder'&&BS.liquid!=='purified water'?' <b>Solvent:</b> '+esc(BS.liquid)+' needs site approval for the equipment and the handling before the run.':'')});
    st.push({t:'Wet milling (if used)',
      ch:'Pass the wet mass through a mill or screen.',
      chk:'Granule size; screen condition',
      tg:'Screen size: set it for your granulator and record it. Skip this step if your process does not wet mill.'});
    st.push({t:'Drying',
      ch:'Dry the granules. '+(c.dry.temp?('Drying temperature '+(c.dry.below?'at or below ':'')+c.dry.temp+' &deg;C, from the row&rsquo;s process text; confirm on your dryer whether that is the inlet air or the bed temperature.'):'Inlet temperature: set on your dryer and record it.'),
      chk:'Loss on drying (LOD), or water content by Karl Fischer',
      tg:(c.dry.water?('Water content &le; '+c.dry.water+' (from the row&rsquo;s process text).'):'The target LOD is product-specific and not stated in the source. Set it from your own stability and compression work and record it; 1&ndash;3% is the usual working range for an aqueous granulation, not a sourced limit.')});
    st.push({t:'Dry milling and sizing',
      ch:'Mill the dried granules and record the screen.',
      chk:'Granule size distribution; fines',
      tg:'Screen size: set it for your mill. Record the fines level: too many fines brings back the flow problem the granulation was meant to fix.'});
    st.push({t:'Final blend',
      ch:'Add the extra-granular components: '+lij([li(G.extra),li(G.split,0.5),li(G.glid)]),
      chk:'Blend time and speed',
      tg:'A uniform blend. Record the time; RSD &le; 5.0% if a blend sample is taken (your SOP, not a pharmacopoeial limit).'});
    if(G.lub.length){
      st.push({t:'Lubrication',
        ch:'Add the lubricant and blend briefly: '+li(G.lub),
        chk:'Blend time',
        tg:'Short, and recorded (practice, not a sourced limit): over-blending a magnesium stearate blend slows disintegration and dissolution.'});
    }
  }

  if(route==='dg'){
    st.push({t:'Pre-blend',
      ch:'Blend the intra-granular powders: '+li(G.intra),
      chk:'Visual homogeneity',
      tg:'Uniform before compaction.'});
    st.push({t:'Roller compaction',
      ch:'Compact the blend into ribbons.',
      chk:'Ribbon density or thickness; roll force, gap, roll speed',
      tg:'Settings are machine-specific: set them, record them, and keep the ribbon consistent across the run. No sourced target exists for this system.'});
    st.push({t:'Milling and screening',
      ch:'Mill the ribbons and screen the granules.',
      chk:'Granule size distribution; fines',
      tg:'Screen size: set it for your mill and record it.'});
    st.push({t:'Final blend and lubrication',
      ch:'Add the extra-granular components, the glidant and the lubricant: '+li(G.extra.concat(G.glid).concat(G.lub)),
      chk:'Blend time',
      tg:'Short and uniform, and recorded (practice, not a sourced limit).'});
  }

  if(isCap){
    st.push({t:'Encapsulation',
      ch:'Fill '+fmt(c.tw)+' mg of the blend into each capsule (size '+esc(((a.capsule&&a.capsule.size)||'-'))+').',
      chk:'Fill weight on 20 capsules; lock length; appearance',
      tg:bsCapMassLimit(c.tw)+'. Check the fill weight at the start, the middle and the end of the run. '+
         'Disintegration: the criterion is set by the monograph for this product, and the general chapter gives the criterion for the dosage form. '+
         '<b>This build does not cite a capsule disintegration time, so none is printed here</b>: that is a sourcing gap on this card, and the limit has to come from the monograph before it is used.'});
  } else {
    st.push({t:'Compression',
      ch:'Compress at <b>'+fmt(c.coreMg)+' mg per tablet</b>, the uncoated core.'+(c.coatMg>0?(' After coating the finished tablet is '+fmt(c.tw)+' mg, which is '+fmt(c.coatMg)+' mg more: do not set the press to that number.'):(c.filmMg>0?(c.coatOptional?' The film, if you apply it, adds about '+fmt(c.filmMg)+' mg on top.':' The '+(c.coatKind==='enteric'?'enteric coat':'film')+' adds about '+fmt(c.filmMg)+' mg on top, so the finished tablet is about '+fmt(c.coreMg+c.filmMg)+' mg.'):''))+' Set the pre-compression, main compression and turret speed, and record them.',
      chk:'Weight of 20 tablets; hardness; thickness; friability; disintegration; appearance',
      tg:'Mass: '+bsMassLimit(c.coreMg)+' on the core weight'+((c.coatMg>0||c.filmMg>0)?'; the mass limit applies to the core before coating, and again to the finished tablet if the coating is applied':'' )+'. Friability: &le;1.0% loss with no tablet cracked or broken (Ph. Eur. 2.9.7). Disintegration: '+(c.enteric?'intact in 0.1 N HCl, then in pH 6.8 buffer within 60 min (Ph. Eur. 2.9.1)':(c.coatG>0?'&le;30 min, film-coated (Ph. Eur. 2.9.1)':(/^none/i.test(a.coatName||'')?'&le;15 min uncoated, or &le;30 min if you apply the optional film (Ph. Eur. 2.9.1)':'&le;30 min, film-coated (Ph. Eur. 2.9.1)')))+'. Hardness and thickness: no pharmacopoeial limit, set them from the friability and disintegration results and record the range you accept.'});
  }

  if(!isCap){
    var cp=bsCoatPlan(a,c.coreG,c.coatG);
    var chTxt='', tgTxt='';
    if(cp.kind==='row'){
      chTxt='Apply the coating: '+bsFmtG(c.coatG)+' g of dry film on '+bsFmtG(c.coreG)+' g of cores, that is '+fmt(cp.wg)+'% weight gain on the core ('+fmt(c.coatMg)+' mg per tablet).';
      tgTxt='Weight gain '+fmt(cp.wg)+'% on the core weight (the row states '+fmt(c.coatPct)+'%, which is on the finished tablet).';
    } else if(cp.kind==='enteric'){
      chTxt='Apply the enteric system in layers on '+bsFmtG(c.coreG)+' g of cores: '+cp.lines.map(function(l){return esc(l.name)+' '+fmt(l.pct)+'% = '+bsFmtG(l.g)+' g';}).join('; ')+'.';
      tgTxt='Each layer at the percentage shown ('+fmt(cp.wg)+'% total), then intact for 2 h in 0.1 N HCl (ref 8).';
    } else if(cp.kind==='inhouse'){
      chTxt='Apply the in-house HPMC film at '+fmt(cp.wg)+'% weight gain on '+bsFmtG(c.coreG)+' g of cores: '+cp.lines.map(function(l){return esc(l.name)+' '+bsFmtG(l.g)+' g';}).join('; ')+'.';
      tgTxt='Weight gain '+fmt(cp.wg)+'% on the core weight; dispersion solids '+fmt(COAT.cosmetic.inhouse.solids)+'% (ref 37).';
    } else {
      chTxt='Apply the film coat: '+bsFmtG(cp.dry)+' g of ready-mix on '+bsFmtG(c.coreG)+' g of cores at '+fmt(cp.wg)+'% weight gain ('+fmt(c.filmMg)+' mg per tablet), dispersed in water to 15% solids (about '+bsFmtG(cp.dry*(100/15-1))+' g of water).';
      tgTxt='Weight gain '+fmt(cp.wg)+'% on the core weight (the row states: &ldquo;'+esc(cp.note)+'&rdquo;).';
    }
    st.push({t:'Film coating'+(cp.optional?' (optional for this row)':''),
      ch:chTxt+(cp.optional?' The row says the product may be uncoated; skip this step if you are not coating.':''),
      chk:'Weight gain on a sample; appearance'+(cp.kind==='enteric'?'; the acid stage':''),
      tg:tgTxt+' Inlet temperature, bed temperature, pan speed and spray rate: the tool&rsquo;s coating references give starting ranges; set them on your pan and record them.'});
  }
  return st;
}

function bsButton(a){
  return '<div class="bsbtnrow"><button type="button" class="bsbtn" data-bs="'+esc(a.id)+'">Trial batch sheet</button><span class="small">Grams for a batch size you choose, the process steps in order, and the in-process checks to write the results next to. Prints on A4.</span></div>';
}

document.addEventListener('click',function(e){
  var t=e.target;
  if(!t||!t.getAttribute) return;
  var b=t.getAttribute('data-bs');
  if(b){ openBatchSheet(b); }
});

/* ---------- toolbar ---------- */
document.getElementById('btnNew').onclick=function(){ openForm(null); };
document.getElementById('btnMine').onclick=openMine;
document.getElementById('btnChk').onclick=openChecklist;
document.getElementById('btnExc').onclick=openExcRef;
(function(){
  var lf=document.getElementById('lfilter');
  if(!lf) return;
  lf.addEventListener('click',function(ev){
    var b=ev.target&&ev.target.closest?ev.target.closest('.lf'):null;
    if(!b) return;
    var _f=b.getAttribute('data-f')||'';
    /* "Records with my trials" is a filter over the same list, so it toggles and
       leaves the published/proposal choice where it was */
    if(_f==='trials'){
      S.verOnly=!S.verOnly;
      var qq0=document.getElementById('q');
      renderChips(qq0&&qq0.value?DATA.filter(function(a){return a._n.indexOf(norm(qq0.value))>=0;}):DATA);
      return;
    }
    S.pubMode=(_f==='pub'||_f==='prop')?_f:'';
    S.pubOnly=(S.pubMode==='pub');
    var qq=document.getElementById('q');
    renderChips(qq&&qq.value?DATA.filter(function(a){return a._n.indexOf(norm(qq.value))>=0;}):DATA);
  });
})();
document.getElementById('btnSrc').onclick=openSources;
document.getElementById('btnAbout').onclick=openAbout;
document.getElementById('btnTest').onclick=openTests;
/* ---------- the Tools panel: one control, three groups ---------- */
(function(){
  var tb=document.getElementById('btnTools'), pn=document.getElementById('toolsPanel');
  if(!tb||!pn) return;
  function setOpen(o){ pn.hidden=!o; tb.setAttribute('aria-expanded',o?'true':'false'); tb.className='tbtn'+(o?' primary':''); }
  tb.addEventListener('click',function(){ setOpen(pn.hidden); });
  pn.addEventListener('click',function(e){
    var b=e.target&&e.target.closest?e.target.closest('button'):null;
    if(b) setOpen(false);
  });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!pn.hidden) setOpen(false); });
  document.addEventListener('click',function(e){
    if(pn.hidden) return;
    if(tb.contains(e.target)||pn.contains(e.target)) return;
    setOpen(false);
  });
})();
updateMineCount();

/* ================= v10.1: label every table cell from its column head =================
   Screen-only styling uses these labels to stack a row on a phone. Nothing here changes
   a value: the label is the text of the column head the cell already sits under. */
function rtabPass(){
  var ts=document.querySelectorAll('table');
  for(var i=0;i<ts.length;i++){
    var t=ts[i];
    var head=t.querySelector('thead tr');
    if(!head) continue;
    var labels=[], ths=head.children, n=0;
    for(var j=0;j<ths.length;j++){
      /* the column head can carry a chip ("our arithmetic") and a lock icon
         before the unit; the label a stacked row shows is the unit alone, not
         the chip text run into it */
      var _lab=ths[j].querySelector?ths[j].querySelector('.thlab'):null;
      var txt=((_lab?_lab.textContent:ths[j].textContent)||'').replace(/\s+/g,' ').trim();
      labels.push(txt==='#'?'':txt);
      if(ths[j].tagName==='TH') n++;
    }
    if(n<3) continue;
    if(t.className.indexOf('rtab')<0) t.className=(t.className?t.className+' ':'')+'rtab';
    /* a table wider than the pane scrolls inside itself rather than dragging the
       whole page sideways, and its first column stays put so a number is never
       orphaned from the name it belongs to. Idempotent: a wrapped table is left
       alone, so the observer that watches this DOM cannot loop. */
    if(t.closest&&t.closest('#card')&&!(t.parentNode&&String(t.parentNode.className||'').indexOf('tblwrap')>=0)){
      var _w=document.createElement('div'); _w.className='tblwrap';
      t.parentNode.insertBefore(_w,t); _w.appendChild(t);
    }
    var rows=t.querySelectorAll('tbody tr, tfoot tr');
    for(var r=0;r<rows.length;r++){
      var cells=rows[r].children, idx=0, wide=false;
      for(var c=0;c<cells.length;c++){
        var cell=cells[c];
        if(cell.tagName!=='TD'&&cell.tagName!=='TH') continue;
        var span=parseInt(cell.getAttribute('colspan')||'1',10);
        if(span>1) wide=true;
        var L=labels[idx]||'';
        if(cell.getAttribute('data-label')!==L) cell.setAttribute('data-label',L);
        if(idx===0&&L===''){ if(cell.className.indexOf('rtfirst')<0) cell.className=(cell.className?cell.className+' ':'')+'rtfirst'; }
        idx+=span;
      }
      if(wide){ if(rows[r].className.indexOf('rtwide')<0) rows[r].className=(rows[r].className?rows[r].className+' ':'')+'rtwide'; }
    }
  }
}
/* some records are drawn by their own renderer - a documented composition this
   tool does not build, the gel - and those cards were arriving with no tab bar
   at all: every section stacked, nothing to click. Whatever path drew the card,
   the tabs are put on it here, once, and the pass is a no-op when they are
   already there. */
/* the numbered reference list is minted AFTER the tabs are built, so it can
   arrive in the card's own flow and be classified into Composition on a later
   pass. This moves it, and the heading that goes with it, into the References
   panel every time it is called. */
/* the combination state is read off the rendered card, not off the data: what
   matters is whether a reference actually landed in the list and whether the
   excipient rows actually carry a document's figures or this tool's proposal */
function mdComboState(a){
  try{
    var _slot=document.getElementById('comboState');
    if(!_slot) return;
    var _list=(typeof others==='function')?others():[];
    var _actives=((a&&a.formula)||[]).filter(function(r){ return /active/i.test(String(r&&r[1]||'')); }).length;
    var _nrefs=document.querySelectorAll('#card ol.reflist li').length;
    var _propRows=document.querySelectorAll('#card table.mbt tbody .rkind.proposal, #card table.mbt tbody [data-kind="proposal"]').length;
    var _k='', _t='';
    if(_list.length){ _k='none'; _t='Nothing published for this set of APIs. No source this tool holds gives a formula, a dissolution profile or a compatibility study for them together; the design below is a proposal to test.'; }
    else if(_actives>=2&&_nrefs===0){ _k='notheld'; _t='Published together, but the reference is not held: this record names the combination and its reference list is empty, so nothing on this card can be traced to a source.'; }
    else if(_actives>=2&&_propRows>0){ _k='actives'; _t='The actives are published together in a named document; the excipient levels on this card are this tool\u2019s proposal, not that document\u2019s figures.'; }
    else if(_actives>=2){ _k='held'; _t='Published together, with the reference held: this record carries the document its formula comes from, and it is listed on the References tab.'; }
    if(_k){
      _slot.setAttribute('data-combostate',_k);
      _slot.className='msg '+(_k==='held'?'ok':(_k==='actives'?'':'warn'));
      _slot.style.display='';
      _slot.innerHTML='<b>Combination state.</b> '+esc(_t);
    }
  }catch(e){}
}
/* the print control and its masthead, on any card */
function mdEnsurePrint(){
  try{
    var host=document.querySelector('#card .card'); if(!host) return;
    if(!host.querySelector('#mdPrintHead')){
      var _ph=document.createElement('div');
      _ph.id='mdPrintHead';
      _ph.innerHTML='<div class="pm-row"><span class="pm-mark">'+((document.querySelector('header .brandmark')||{}).outerHTML||'')+'</span><span class="pm-brand">Veraform</span></div><div class="pm-line"><b class="pm-api"></b> &middot; <span class="pm-tab"></span></div>';
      host.insertBefore(_ph,host.firstChild);
    }
    if(!host.querySelector('#mdPrint')){
      var bar=host.querySelector('.secbar');
      var _pb=document.createElement('button');
      _pb.type='button'; _pb.id='mdPrint'; _pb.className='mdprint';
      _pb.textContent='Print this tab';
      _pb.onclick=function(){ try{ mdPrintHead(); mdPrintClean(true); mdPrintWrap(true); window.print(); }catch(e){} };
      if(bar&&bar.parentNode) bar.parentNode.insertBefore(_pb,bar.nextSibling); else host.appendChild(_pb);
    }
  }catch(e){}
}
function mdRefHome(host){
  try{
    host=host||document.querySelector('#card .card');
    if(!host) return;
    var refP=null;
    Array.prototype.forEach.call(host.querySelectorAll('.mdpanel'),function(p){
      if(p.getAttribute('data-tab')==='References & Source Records') refP=p;
    });
    if(!refP) return;
    Array.prototype.forEach.call(host.querySelectorAll('.refnumhead'),function(h){
      if(refP.contains(h)) return;
      var ol=h.nextElementSibling;
      refP.appendChild(h);
      if(ol&&ol.tagName&&ol.tagName.toLowerCase()==='ol') refP.appendChild(ol);
    });
    Array.prototype.forEach.call(host.querySelectorAll('ol.reflist'),function(ol){
      if(refP.contains(ol)) return;
      var hd=ol.previousElementSibling;
      if(hd&&hd.classList&&hd.classList.contains('refnumhead')){ refP.appendChild(hd); }
      refP.appendChild(ol);
    });
  }catch(e){}
}
function mdEnsure(){
  try{
    var host=document.querySelector('#card .card');
    if(!host) return;
    if(host.querySelector('.secbar')) return;
    var a=byId[S.id];
    if(!a) return;
    mergedUI(a);
    mdRefHome(host);
  }catch(e){}
}
function mdPrintHead(){
  try{
    var h=document.getElementById('mdPrintHead'); if(!h) return;
    var a=byId[S.id]||null;
    var tab=document.querySelector('.secbtn.on');
    var api=h.querySelector('.pm-api'), tb=h.querySelector('.pm-tab');
    if(api) api.textContent=a?a.name:'';
    if(tb) tb.textContent=tab?tab.textContent.trim():'';
  }catch(e){}
}
/* a cell whose whole content is the expander glyph or the info glyph is a
   control, and a control does not belong on paper: it is hidden for the print
   and put back afterwards */
function mdPrintClean(on){
  try{
    var sel='#card table.mbt td, #card table.mbt th, #card table.mbt td *, #card table.mbt th *';
    Array.prototype.forEach.call(document.querySelectorAll(sel),function(c){
      if(c.tagName==='TABLE'||c.tagName==='TR'||c.tagName==='THEAD'||c.tagName==='TBODY') return;
      var t=(c.textContent||'').trim();
      if(t==='+'||t==='i'){
        if(on){ c.setAttribute('data-print-hidden','1'); c.style.display='none'; }
        else if(c.getAttribute('data-print-hidden')){ c.style.display=''; c.removeAttribute('data-print-hidden'); }
      }
    });
  }catch(e){}
}
/* a running masthead that repeats on every printed page: the sheet is put in a
   table whose header row carries the masthead, and the browser repeats a
   thead on each page. Nothing is cloned per page; the nodes are moved once
   for the print and put back afterwards. */
function mdPrintWrap(on){
  try{
    var host=document.querySelector('#card .card'); if(!host) return;
    var tbl=document.getElementById('mdprintwrap');
    if(on){
      if(tbl) return;
      var head=host.querySelector('#mdPrintHead');
      var nodes=[],n;
      for(n=host.firstChild;n;n=n.nextSibling) nodes.push(n);
      tbl=document.createElement('table'); tbl.id='mdprintwrap'; tbl.className='mdprintwrap';
      var thead=document.createElement('thead'), trh=document.createElement('tr'), tdh=document.createElement('td');
      trh.appendChild(tdh); thead.appendChild(trh); tbl.appendChild(thead);
      var tbody=document.createElement('tbody'), trb=document.createElement('tr'), tdb=document.createElement('td');
      trb.appendChild(tdb); tbody.appendChild(trb); tbl.appendChild(tbody);
      nodes.forEach(function(x){ if(x===head) tdh.appendChild(x); else tdb.appendChild(x); });
      host.appendChild(tbl);
    } else if(tbl){
      var back=tbl.querySelector('tbody td'), hd=tbl.querySelector('thead td');
      if(hd&&hd.firstChild) host.insertBefore(hd.firstChild,tbl);
      while(back&&back.firstChild) host.insertBefore(back.firstChild,tbl);
      if(tbl.parentNode) tbl.parentNode.removeChild(tbl);
    }
  }catch(e){}
}
/* the printed watermark: the mark, drawn as SVG so it stays sharp at any page
   size, rotated about 30 degrees and centred. It is a fixed element, so Chrome
   paints it on every printed page, and it sits behind the content at low
   opacity - it is a mark on the paper, not a layer over the numbers. */
function mdPrintMark(){
  try{
    if(document.getElementById('mdPrintMark')) return;
    var d=document.createElement('div');
    d.id='mdPrintMark'; d.setAttribute('aria-hidden','true');
    /* the word alone, no glyph. The drawing is an <img> and not an inline <svg>:
       a fixed box repeats on every printed page, but Chrome paints an inline SVG
       child of it only on the first page. An image is content, so it repeats and
       it prints without the reader switching on background graphics.
       The viewBox is tight around the word, so the image's width IS the word's
       length and the length can be set in mm in the stylesheet. */
    var art='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 2000" preserveAspectRatio="xMidYMid meet">'
      +'<g transform="rotate(-55 952 956)"><text x="952" y="956" text-anchor="middle" dominant-baseline="central" font-family="Helvetica,Arial,sans-serif" font-size="228" letter-spacing="22" fill="#1c4f7c">VERAFORM</text></g>'
      +'</svg>';
    d.innerHTML='<img alt="" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art)+'">';
    document.body.appendChild(d);
  }catch(e){}
}
mdPrintMark();
/* the print dialog takes the file name from document.title, and the tab has to
   keep showing the record. So the title is swapped for the length of the print
   and put back afterwards, with a second restore on visibilitychange in case
   afterprint never fires. Slug: lowercase, words and salt forms hyphenated,
   nothing a Windows file name cannot hold. */
function mdSlug(s){
  var t=String(s||'').toLowerCase().replace(/[\u2010-\u2015]/g,'-').replace(/[^a-z0-9]+/g,'-')
    .replace(/-+/g,'-').replace(/^-+|-+$/g,'').slice(0,80);
  if(!t) t='record';
  if(/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(t)) t='x-'+t;
  return t;
}
function mdPrintFileName(){
  var a=byId[S.id]||null, tb=document.querySelector('.secbtn.on');
  var tab=tb?tb.textContent.trim():'';
  /* no record open: the name is the tool's own, so it is not repeated. The
     check is on the record's name, not on the slug, because an empty name
     slugs to "record" and that is not a name */
  var nm=a?String(a.name||'').trim():'';
  if(!nm||mdSlug(nm)==='veraform') return 'veraform'+(tab?'-'+mdSlug(tab):'');
  return mdSlug(nm)+'-veraform'+(tab?'-'+mdSlug(tab):'');
}
function mdTitleRestore(){
  if(window.__mdTitle!=null){ try{ document.title=window.__mdTitle; }catch(e){} window.__mdTitle=null; }
}
window.addEventListener('beforeprint',function(){
  try{ }catch(e){}
  mdPrintHead(); mdPrintClean(true); mdPrintWrap(true);
  try{ if(window.__mdTitle==null) window.__mdTitle=document.title; document.title=mdPrintFileName(); }catch(e){}
});
window.addEventListener('afterprint',function(){ mdPrintWrap(false); mdPrintClean(false); mdTitleRestore(); try{ syncPin(); }catch(e){} });
document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible') mdTitleRestore(); });
var rtabT=null;
function rtabSoon(){ if(rtabT) return; rtabT=setTimeout(function(){ rtabT=null; try{ rtabPass(); }catch(e){} try{ mdEnsure(); }catch(e){} },60); }
if(window.MutationObserver){ new MutationObserver(rtabSoon).observe(document.documentElement,{childList:true,subtree:true}); }
rtabPass();
try{ mdEnsure(); }catch(e){}

/* ---- desktop master-detail: the right pane opens on a record -----------------
   Below 1100px nothing here runs and the page is the single column it was. */
/* the form filter row exists only on a wide screen, so the narrow page keeps the
   DOM it had: nothing is added to a phone that the phone cannot use */
/* one form, sixteen of them: the left list filters by the form a substance is
   held in, and choosing a form there also opens the card in that form, so the
   ability to formulate a capsule from a tablet record is not lost with the
   control that used to carry it */
/* a form is only counted, and only listed, where the tool holds a composition
   for it: a published formula, a proposal, an adapted formula, or a sourced
   label composition. A brands_only, qualitative, pellets or softgel entry that
   carries no composition is not a dosage form the tool holds, and printing a
   number for it would be a number with nothing inside it. */
function formHeld(a,key){
  if(key==='combo') return isCombo(a);
  if(key==='docgap') return recForm(a)==='docgap';
  if(key==='tablet'){ var f=recForm(a); return a.kind!=='docgap' && f!=='docgap' && f!=='gel'; }
  if(key==='capsule') return ((a.capsule||{}).state)==='full';
  if(key==='gel') return !!(a.gel || (FORMS[a.id]||{}).gel);
  return !!(FORMS[a.id] && FORMS[a.id][key]);
}
function matchForm(a,key){
  if(!key) return true;
  return formHeld(a,key);
}
function _pickForm(key){
  S.formFilter=key||null;
  if(S.id && key && key!=='combo' && key!=='docgap'){
    var a=byId[S.id];
    if(a&&formAvailable(a,key)){
      S.form=key;
      try{ renderControls(); renderCard(); }catch(e){}
    }
  }
  renderChips(DATA);
}
function _paintCoat(){
  Array.prototype.forEach.call(document.querySelectorAll('#coatseg button'),function(b){
    b.className=(b.getAttribute('data-v')===S.coat?'on':'');
  });
}
function _paintFormFilters(){
  try{ _paintCoat(); }catch(e){}
  var _src=(typeof _railSource==='function')?_railSource():DATA;
  var elAll=document.getElementById('ffAllN');
  if(elAll) elAll.textContent=apiRowsOf(_src).length;
  FORMSEL.forEach(function(f){
    /* the number on a pill is the number of substances the tool holds that form
       for, inside the filters above it, which is the same test the list under it
       uses */
    var n=apiRowsOf(_src.filter(function(a){ return formHeld(a,f[0]); })).length;
    var sp=document.querySelector('[data-n="'+f[0]+'"]');
    if(!sp) return;
    sp.textContent=n?String(n):'\u2014';
    var b=sp.parentNode;
    b.className='ff'+(n?'':' empty')+(S.formFilter===f[0]?' on':'');
  });
  var c=document.getElementById('ffComboN'), d=document.getElementById('ffDocgapN');
  if(c) c.textContent=apiRowsOf(_src.filter(isCombo)).length;
  if(d) d.textContent=apiRowsOf(_src.filter(function(a){ return recForm(a)==='docgap'; })).length;
  Array.prototype.forEach.call(document.querySelectorAll('#ffilter > .ff'),function(b){
    var k=b.getAttribute('data-ff')||'';
    b.className='ff'+(k===''?' all':'')+((S.formFilter||'')===k?' on':'');
  });
}
function _buildFormFilters(){
  var host=document.querySelector('.paneL')||document.querySelector('.wrap');
  if(!host) return;
  var has=document.getElementById('ffilter');
  if(has){ _paintFormFilters(); return; }
  var row=document.createElement('div');
  row.className='ffilter'; row.id='ffilter';
  row.innerHTML='<button type="button" class="ff all" data-ff="">All substances <span class="n" id="ffAllN">0</span></button>'+
    '<div class="ffscroll" id="ffscroll" role="group" aria-label="Dosage forms"></div>'+
    '<div class="ffnote" id="ffnote">A dimmed form has no data yet.</div>'+
    '<div class="statepills"><div class="statelab">States, not forms</div>'+
      '<button type="button" class="ff state" data-ff="combo">Combinations <span class="n" id="ffComboN">0</span></button>'+
      '<button type="button" class="ff state" data-ff="docgap">Not built <span class="n" id="ffDocgapN">0</span></button>'+
      '<div class="statecap">Combinations are records with more than one active; Not built are documented compositions this tool does not calculate. Both count substances already in the list above, so they are states over the same substances, not more forms.</div>'+
    '</div>';
  var chipsEl=document.getElementById('chips');
  host.insertBefore(row,chipsEl||null);
  /* the two quiet controls at the foot of the sidebar, in flow under STATES at
     390 and pinned to the bottom edge at 1440; the list above them carries a
     bottom inset equal to their height so its last row is never hidden */
  if(!document.getElementById('sideFoot')){
    var foot=document.createElement('div');
    foot.className='sidefoot'; foot.id='sideFoot';
    foot.innerHTML='<button type="button" class="sfoot" id="btnAboutFoot">About</button>'+
                   '<button type="button" class="sfoot" id="btnHelpFoot">Help and feedback</button>';
    host.insertBefore(foot,row.nextSibling);
    var ab=document.getElementById('btnAboutFoot');
    if(ab) ab.onclick=function(){ if(window.aboutSheet) aboutSheet(); else if(window.openAbout) openAbout(); };
    var hp=document.getElementById('btnHelpFoot');
    if(hp) hp.onclick=function(){ if(window.askOpen) askOpen('',null); };
  }
  try{
    /* the two controls are the last child of the pane and stick to its bottom
       edge; the pane itself is the scroller, so no row can hide behind them */
    var ft=document.getElementById('sideFoot'), pane=document.querySelector('.paneL');
    if(ft&&pane){
      var sc=pane.querySelector('.sideScroll');
      if(sc&&sc.parentElement===pane){ while(sc.firstElementChild){ pane.insertBefore(sc.firstElementChild, sc); } sc.parentElement.removeChild(sc); }
      pane.appendChild(ft);
      pane.style.paddingBottom='';
    }
  }catch(e){}
  /* the record filters are a different unit from the substance filters; each
     block says which unit it counts so the two are not read as one list */

  var sc=row.querySelector('#ffscroll');
  FORMSEL.forEach(function(f){
    var b=document.createElement('button');
    b.type='button'; b.className='ff'; b.setAttribute('data-ff',f[0]);
    b.innerHTML=esc(f[1])+' <span class="n" data-n="'+f[0]+'">0</span>';
    b.onclick=function(){ _pickForm(f[0]); };
    sc.appendChild(b);
  });
  row.querySelector('.ff.all').onclick=function(){ _pickForm(''); };

  row.querySelector('.ff[data-ff="combo"]').onclick=function(){ _pickForm('combo'); };
  row.querySelector('.ff[data-ff="docgap"]').onclick=function(){ _pickForm('docgap'); };
  _paintFormFilters();
  setTimeout(function(){ try{ _paintFormFilters(); }catch(e){} try{ _wireLegendQ(); }catch(e){} },0);
}
/* the six sentences stay one click away: the ? is a real control (focusable,
   opens on click and on Enter/Space, closes on Escape) */
function _wireLegendQ(){
  var q=document.getElementById('lfQ'), full=document.getElementById('lfNote');
  if(!q||!full||q.getAttribute('data-wired')) return;
  q.setAttribute('data-wired','1');
  function set(open){
    full.hidden=!open;
    q.setAttribute('aria-expanded',open?'true':'false');
    q.setAttribute('aria-label',open?'Hide how these counts are counted':'How these counts are counted');
  }
  q.onclick=function(){ set(full.hidden); };
  q.onkeydown=function(e){
    if(e.key==='Enter'||e.key===' '){ e.preventDefault(); set(full.hidden); }
    if(e.key==='Escape'){ set(false); q.focus(); }
  };
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!full.hidden){ set(false); } });
  set(false);
}
/* the record's name is display text: when its source type is established, the
   name reads with that noun everywhere - rail, card title, strip, print - from
   one place, so the surfaces cannot disagree. Ids are the key and are never
   touched. */
function applySrcNames(){
  try{
    (window.DATA||[]).forEach(function(a){
      if(!a||a.user) return;
      var w=srcWord(a);
      if(w==='document') return;
      if(a.name&&/\bdocument\b/i.test(a.name)){
        var nn=srcSubText(a.name,w);
        if(nn!==a.name){ a.name=nn; if(a.label&&/\bdocument\b/i.test(a.label)) a.label=srcSubText(a.label,w); }
      }
    });
    if(typeof norm==='function'){
      (window.DATA||[]).forEach(function(a){
        if(!a||!a.aliases) return;
        a._n=norm(a.name+' '+a.aliases.join(' ')+' '+a.cls+' ');
      });
    }
  }catch(e){}
}
applySrcNames();
function _mdAuto(){
  try{
    _buildListCtl();
    _buildFormFilters();
    if(window.innerWidth>=1100&&!S.id){
      /* metformin, because it is the only record that carries a specification:
         the rail shows all six sections and a newcomer sees the whole shape */
      var m=byId['metformin']||DATA[0];
      if(m) select(m.id);
    }
  }catch(e){}
}
_mdAuto();
var _mdT=null;
window.addEventListener('resize',function(){ if(_mdT) clearTimeout(_mdT); _mdT=setTimeout(_mdAuto,150); });


/* ---- merged design: one sticky header, six tabs, expandable composition ----
   The structure comes from the design comp; every figure still comes from the
   record. Nothing is deleted and nothing is recomputed: the header is the
   card's own summary moved to the top, and each section is assigned to a tab
   by the words it already carries. A tab with no section is not drawn. */
/* the panel a tab opens has to be where the reader is looking: put its top
   just under the tab row, and only when it is not already there, so a click
   never moves the page when the content is already in view */
function _mdShowPanel(name){
  var pn=null, bar=document.querySelector('.secbar');
  Array.prototype.forEach.call(document.querySelectorAll('.mdpanel'),function(p){
    if(p.getAttribute('data-tab')===name) pn=p;
  });
  if(!pn||!bar) return;
  /* the tab row is pinned to the top of the reading area, so the panel belongs
     directly under it: the target is the row's own height plus the gap, measured
     from the top of whatever actually scrolls - the right pane on a wide screen,
     the page on a narrow one. A click that would not move the panel is left
     alone, so nothing jumps for nothing. */
  var rowH=Math.round(bar.getBoundingClientRect().height)||40;
  var pane=document.querySelector('.paneR'), cs=pane?getComputedStyle(pane):null;
  var paneScrolls=!!(pane&&cs&&(cs.overflowY==='auto'||cs.overflowY==='scroll')&&pane.scrollHeight>pane.clientHeight+2);
  var base=paneScrolls?pane.getBoundingClientRect().top:0;
  /* both rows are pinned above the panel, in one wrapper: clear the whole stack */
  var want=base+(stackH()||(stripH()+rowH))+8+10;
  var have=pn.getBoundingClientRect().top;
  var delta=have-want;
  if(Math.abs(delta)<6) return;
  if(paneScrolls) pane.scrollTop+=delta;
  else window.scrollTo(0,Math.max(0,window.scrollY+delta));
}
/* THE REFERENCE PRODUCT. The EDA-registered originator product for this API at this
   strength, when one exists. It is a different thing from the tool's own record:
   the applicant may be a local licensee, the licensor is the originator, and the
   excipient names come from the EDA-approved leaflet, which prints no amounts.
   No reference is a result: the block says so in one sentence rather than
   disappearing, and a record nobody has looked up yet says exactly that. */
/* THE REFERENCE PRODUCT. The registered originator product for this API at this
   strength, and what it actually contains: composition, physical description,
   strengths, packaging, shelf life, storage and dissolution, each with the source
   it came from and that source's retrieval date. A field nothing establishes says
   so with its reason rather than going blank, two sources that disagree are both
   printed, and no reference is a sentence rather than a gap. Collapsed to the
   product line by default: the block sits above the composition table and must not
   push it off the first screen. */
function rbSrc(k){
  var m=(typeof REFPROD!=='undefined'&&REFPROD.meta&&REFPROD.meta.sources)||{};
  return m[k]||null;
}
function rbSrcLine(k){
  var s=rbSrc(k);
  if(!s) return '';
  var t=(s.name||k)+(s.type?(' \u00b7 '+s.type):'')+(s.retrieved?(' \u00b7 retrieved '+s.retrieved):'');
  return '<span class="rbsrcnote">'+esc(t)+'</span>';
}
function rbText(v){
  if(v==null) return '';
  if(typeof v==='string'||typeof v==='number') return esc(String(v));
  if(Array.isArray(v)) return '<ul>'+v.map(function(x){ return '<li>'+rbText(x)+'</li>'; }).join('')+'</ul>';
  if(typeof v==='object'){
    if(v.text) {
      var extra=[];
      ['shape','colour','imprint','score','coat'].forEach(function(k){
        if(v[k]!=null&&v[k]!=='') extra.push('<span class="rbkv"><i>'+esc(k)+'</i> '+esc(String(v[k]))+'</span>');
      });
      return esc(String(v.text))+(extra.length?'<div class="rbkvs">'+extra.join('')+'</div>':'');
    }
    var parts=[];
    Object.keys(v).forEach(function(k){
      if(v[k]==null||v[k]==='') return;
      parts.push('<div class="rbkv2"><i>'+esc(k)+'</i> '+rbText(v[k])+'</div>');
    });
    return parts.join('');
  }
  return esc(String(v));
}
function rbField(label, f){
  if(!f) return '';
  var v=f.v;
  if(v==null||(Array.isArray(v)&&!v.length)){
    return '<div class="rbrow"><span class="rbk">'+esc(label)+'</span><span class="rbv"><span class="rbnull">Not established. '+esc(f.reason||'no source states it')+'</span></span></div>';
  }
  var body;
  if(Array.isArray(v)&&v.length&&v[0]&&typeof v[0]==='object'&&v[0].n){
    body='<ul class="rbcomp">'+v.map(function(x){
      return '<li><b>'+esc(x.n)+'</b>'+(x.f?(' <span class="rbfn">'+esc(x.f)+'</span>'):'')+
        (x.fr?(' <span class="rbnull">'+esc(x.fr)+'</span>'):'')+
        /* what a named blend is made of, when a source states it: the source's
           own words, and a line saying where they come from */
        (x.what?('<div class="rbwhat">'+esc(x.what)+(x.wsrc?rbSrcLine(x.wsrc):'')+'</div>'):'')+'</li>';
    }).join('')+'</ul>';
  } else body=rbText(v);
  /* where the source's own note divides the composition - tablet core against
     film coat - its sentence is set as the source wrote it, one part per line,
     because a formulator reads the coat apart from the core. The words are the
     note's own: nothing is regrouped and nothing is added. */
  var noteHtml='';
  if(f.note){
    var seg=String(f.note).split(/;\s*/).filter(function(t){ return t.length; });
    if(seg.length>1&&/core|coating|coat/i.test(f.note)){
      noteHtml='<div class="rbnote"><span class="rbk2">As the source divides it</span><ul class="rbsplit">'+
        seg.map(function(t){ return '<li>'+esc(t.replace(/\.$/,''))+'</li>'; }).join('')+'</ul></div>';
    } else noteHtml='<div class="rbnote">'+esc(f.note)+'</div>';
  }
  return '<div class="rbrow"><span class="rbk">'+esc(label)+'</span><span class="rbv">'+body+
    noteHtml+(f.src?rbSrcLine(f.src):'')+'</span></div>';
}
/* A reference product approved outside Egypt: named in full, with its regulator,
   its authorisation number and the regulator's own document, because it is not an
   Egyptian registration and the block must never read as one. */
function rbForeign(fr){
  if(!fr||!fr.product) return '';
  var p=fr.product||{};
  var h='<div class="rbsec rbext"><div class="rbk2">Reference product outside Egypt</div>';
  h+='<div class="rbrow"><span class="rbk">Product</span><span class="rbv"><b>'+esc(p.tradeName||'')+'</b>'+
    (p.strength?('<span class="rbsep">\u00b7</span>'+esc(p.strength)):'')+
    (p.form?('<span class="rbsep">\u00b7</span>'+esc(p.form)):'')+
    (p.activeIngredient?('<span class="rbsep">\u00b7</span>'+esc(p.activeIngredient)):'')+'</span></div>';
  h+='<div class="rbrow"><span class="rbk">Holder</span><span class="rbv">'+esc(p.holder||'not printed')+'</span></div>';
  h+='<div class="rbrow"><span class="rbk">Regulator</span><span class="rbv">'+esc(fr.regulator||'not printed')+
    (fr.jurisdiction?(' \u00b7 '+esc(fr.jurisdiction)):'')+'</span></div>';
  h+='<div class="rbrow"><span class="rbk">Authorisation</span><span class="rbv">'+esc(p.approvalNumber||'')+
    (p.approvalType?(' \u00b7 '+esc(p.approvalType)):'')+
    (p.approvalDate?(' \u00b7 '+esc(p.approvalDate)):'')+'</span></div>';
  if(p.status) h+='<div class="rbrow"><span class="rbk">Status</span><span class="rbv">'+esc(p.status)+'</span></div>';
  if(fr.registeredInEgypt===false) h+='<div class="rbrow"><span class="rbk">In Egypt</span><span class="rbv">not registered at this strength</span></div>';
  if(fr.whyThisProduct) h+='<div class="rbnote">'+esc(fr.whyThisProduct)+'</div>';
  if(fr.note) h+='<div class="rbnote">'+esc(fr.note)+'</div>';
  if(p.sourceUrl) h+='<div class="rbfoot"><a href="'+esc(p.sourceUrl)+'" target="_blank" rel="noopener">The regulator\u2019s document</a>'+
    (p.retrieved?(' \u00b7 retrieved '+esc(p.retrieved)):'')+'</div>';
  h+='</div>';
  return h;
}

/* A registered supplement, for the actives that have no approved reference product
   anywhere. The register publishes the composition; it is not an approved medicine
   and the block says so in its own words before it prints anything. */
function rbSupplement(sup, fields){
  if(!sup||!sup.product) return '';
  var p=sup.product||{};
  var h='<div class="rbsec rbext"><div class="rbk2">Registered supplement, not an approved medicine</div>';
  if(sup.warning) h+='<div class="rbmsg">'+esc(sup.warning)+'</div>';
  h+='<div class="rbrow"><span class="rbk">Product</span><span class="rbv"><b>'+esc(p.tradeName||'')+'</b>'+
    (p.dosageForm?('<span class="rbsep">\u00b7</span>'+esc(p.dosageForm)):'')+
    (p.route?('<span class="rbsep">\u00b7</span>'+esc(p.route)):'')+'</span></div>';
  h+='<div class="rbrow"><span class="rbk">Sponsor</span><span class="rbv">'+esc(p.sponsor||'not printed')+'</span></div>';
  h+='<div class="rbrow"><span class="rbk">Register</span><span class="rbv">'+esc(sup.register||'')+
    (p.registrationNumber?(' \u00b7 '+esc(p.registrationNumber)):'')+'</span></div>';
  if(p.status) h+='<div class="rbrow"><span class="rbk">Status</span><span class="rbv">'+esc(p.status)+(p.market?(' \u00b7 '+esc(p.market)):'')+'</span></div>';
  h+=rbField('Composition, as the register lists it', (fields||{}).supplementComposition);
  if(sup.note) h+='<div class="rbnote">'+esc(sup.note)+'</div>';
  h+='</div>';
  return h;
}

function refBlock(a){
  if(!a||typeof REFPROD==='undefined'||!REFPROD.byId) return '';
  var r=REFPROD.byId[a.id];
  var m=REFPROD.meta||{};
  if(!r){
    return '<div class="refblock" data-ref="unlooked"><div class="rbhead"><span class="rblab">Reference product</span>'+
      '<span class="rbsrc">'+(m.generated?('EDA register, retrieved '+esc(m.generated)):'EDA register')+'</span></div>'+
      '<div class="rbmsg">No reference lookup has been made for this API yet.</div></div>';
  }
  var ref=r.ref||{};
  var eda=ref.eda||{};
  var when=ref.retrieved||r.retrieved||m.generated||'';
  var h='<div class="refblock" data-ref="'+esc(r.state||eda.state||'found')+'">';
  h+='<div class="rbhead"><span class="rblab">Reference product</span><span class="rbsrc">EDA register'+(when?(', retrieved '+esc(when)):'')+'</span></div>';
  var state=r.state||eda.state||'found';
  if(state!=='found'){
    var finding=r.finding||eda.finding||'';
    var rr=r.ref||{};
    var fr=rr.foreignRef, sup=rr.supplementRef, ff=rr.fields||{};
    if(state==='foreign_reference'){
      h+='<div class="rbmsg">No originator product is registered in Egypt at this strength. The reference below is approved by a regulator outside Egypt and is marked as such: it is not an Egyptian registration.</div>';
    } else {
      h+='<div class="rbmsg">No reference product was found in Egypt or outside it, so this record has none to compare against.</div>';
    }
    if(finding) h+='<details class="rbdet"><summary class="rbsum">What the search returned</summary>'+
      '<div class="rbsec"><div class="rbtxt">'+esc(finding)+'</div>'+(eda.src?rbSrcLine(eda.src):'')+'</div></details>';
    if(fr) h+=rbForeign(fr);
    if(sup) h+=rbSupplement(sup, ff);
    if(fr||sup){
      h+='<details class="rbdet"><summary class="rbsum">What the reference states</summary><div class="rbsec">';
      h+=rbField('Composition',ff.qualitativeComposition);
      h+=rbField('Physical',ff.physical);
      h+=rbField('Form and route',ff.dosageFormRoute);
      h+=rbField('Strengths',ff.availableStrengths);
      h+=rbField('Packaging',ff.packaging);
      h+=rbField('Shelf life',ff.shelfLife);
      h+=rbField('Storage',ff.storage);
      h+=rbField('Dissolution',ff.dissolution);
      if(ff.labData&&ff.labData.v!=null) h+=rbField('Lab data',ff.labData);
      h+='</div></details>';
    }
    if(r.caution) h+='<div class="rbnote">'+esc(r.caution)+'</div>';
    if(r.excipNote) h+='<div class="rbnote">'+esc(r.excipNote)+'</div>';
    h+='</div>';
    return h;
  }
  var us=ref.usRld||{};
  var f=ref.fields||{};
  var comp=(f.qualitativeComposition&&f.qualitativeComposition.v)||null;
  var nExc=Array.isArray(comp)?comp.length:0;
  var st=(eda.mktStatus&&eda.mktStatus.length)?eda.mktStatus.join(' \u00b7 '):'';
  var line=(eda.trade?'<b>'+esc(eda.trade)+'</b>':'<b>'+esc(a.name||a.id)+'</b>')+
    (eda.strength?'<span class="rbsep">\u00b7</span>'+esc(eda.strength):'')+
    (eda.dosageForm?'<span class="rbsep">\u00b7</span>'+esc(eda.dosageForm):'')+
    (eda.route?'<span class="rbsep">\u00b7</span>'+esc(eda.route):'');
  h+='<details class="rbdet"><summary class="rbtop">'+line+
     (nExc?('<span class="rbsep">\u00b7</span><span class="rbmore">'+nExc+' excipients named</span>'):'')+
     '<span class="rbopen">What it contains</span></summary>';
  h+='<div class="rbsec">';
  h+=rbField('Composition',f.qualitativeComposition);
  h+=rbField('Physical',f.physical);
  h+=rbField('Form and route',f.dosageFormRoute);
  h+=rbField('Strengths',f.availableStrengths);
  h+=rbField('Packaging',f.packaging);
  h+=rbField('Shelf life',f.shelfLife);
  h+=rbField('Storage',f.storage);
  h+=rbField('Dissolution',f.dissolution);
  if(f.labData&&f.labData.v!=null) h+=rbField('Lab data',f.labData);
  h+='</div>';
  if(ref.conflicts&&ref.conflicts.length){
    h+='<div class="rbsec rbconf"><div class="rbk2">Two sources, both recorded</div><ul>'+
      ref.conflicts.map(function(c){ return '<li>'+esc(String(c))+'</li>'; }).join('')+'</ul></div>';
  }
  h+='<div class="rbsec"><div class="rbk2">Product</div>'+
     '<div class="rbrow"><span class="rbk">Applicant</span><span class="rbv">'+esc(eda.manufacturer||'not printed')+'</span></div>'+
     (eda.licensor&&eda.licensor.length?'<div class="rbrow"><span class="rbk">Licensor</span><span class="rbv">'+esc(eda.licensor.join('; '))+'</span></div>':'')+
     '<div class="rbrow"><span class="rbk">Registration</span><span class="rbv">'+esc(eda.reg||'')+(eda.regType?' \u00b7 '+esc(eda.regType):'')+(eda.country?' \u00b7 '+esc(eda.country):'')+'</span></div>'+
     (st?'<div class="rbrow"><span class="rbk">Status</span><span class="rbv">'+esc(st)+'</span></div>':'')+
     (us&&us.state==='found'?('<div class="rbrow"><span class="rbk">US RLD</span><span class="rbv">'+esc(us.trade||'')+(us.applNo?(' \u00b7 '+esc(us.applType||'')+esc(us.applNo)):'')+(us.rld?(' \u00b7 RLD '+esc(us.rld)):'')+(us.obStatus?(' \u00b7 '+esc(us.obStatus)):'')+rbSrcLine('ob')+'</span></div>'):'')+
     (eda.note?'<div class="rbnote">'+esc(eda.note)+'</div>':'')+
     '</div>';
  if(r.caution) h+='<div class="rbnote">'+esc(r.caution)+'</div>';
  if(r.excipNote) h+='<div class="rbnote">'+esc(r.excipNote)+'</div>';
  h+='<div class="rbfoot">'+(eda.leaflet?'<a href="'+esc(eda.leaflet)+'" target="_blank" rel="noopener">Leaflet PDF</a> \u00b7 ':'')+'retrieved '+esc(when)+'</div>';
  h+='</details></div>';
  return h;
}
function refStrength(r){
  var s=String(r.strength||'');
  var m=s.match(/^([0-9.]+)\s*mg$/);
  return m?(String(Number(m[1]))+' mg'):s;
}
/* one sentence, from what the EDA search actually returned */
function refSentence(r){
  var api=String(r.api||'').toLowerCase();
  if(/^no eda registration found/i.test(String(r.finding||'')))
    return 'No '+api+' product is registered in Egypt: the EDA register returns nothing for its trade name and nothing for its generic name.';
  if(/^not located/i.test(String(r.finding||'')))
    return 'No '+api+' product at this strength was located in the EDA register in this search, so this record has no reference product.';
  if(/^no innovator registered/i.test(String(r.finding||'')))
    return 'No innovator product is registered in Egypt for '+api+': '+refNoInnovatorTail(r);
  return String(r.finding||'No reference product is registered in Egypt for this API.').split(/(?<=\.)\s/)[0];
}
function refNoInnovatorTail(r){
  var api=String(r.api||'').toLowerCase();
  if(api==='ciprofloxacin') return 'the Cipro brand here belongs to Memphis, an Egyptian manufacturer.';
  if(api==='amoxicillin') return 'Amoxil, the originator brand, is not registered.';
  if(api==='omeprazole') return 'no single-ingredient 20 mg product is registered either.';
  return 'the products registered are local or imported generics, which are not the reference product.';
}
window.refBlock=refBlock;
function mergedUI(a){
  var host=document.querySelector('#card .card');
  if(!host) return;
  /* 1. the record band: identity on the left, four figure chips on the right */
  var h2=host.querySelector('h2'), sub=host.querySelector('.sub'),
      badges=host.querySelector('.badges'), sum=host.querySelector('.sum'),
      sumline=host.querySelector('.sumline');
  var head=host.querySelector('.rhead');
  if(!head){ head=document.createElement('div'); head.className='rhead'; host.insertBefore(head,host.firstChild); }
  var id=host.querySelector('.mdid');
  if(!id){ id=document.createElement('div'); id.className='mdid'; head.insertBefore(id,head.firstChild); }
  [h2,sub,badges].forEach(function(n){ if(n&&n.parentNode!==id) id.appendChild(n); });
  if(sum&&sum.parentNode!==head) head.appendChild(sum);
  /* the reference product sits directly under the four numbers */
  try{
    var _oldRb=host.querySelector('.refblock'); if(_oldRb&&_oldRb.parentNode) _oldRb.parentNode.removeChild(_oldRb);
    var _rb=refBlock(a);
    if(_rb){
      /* the reference product is not part of the pinned block: it scrolls with
         the card, directly under the section bar */
      var _tmp=document.createElement('div'); _tmp.innerHTML=_rb;
      var _wrap=host.querySelector('.refwrap');
      if(!_wrap){ _wrap=document.createElement('div'); _wrap.className='refwrap'; }
      /* into the Composition panel as its first child: the panel is built by the
         tab classifier after this runs, so an anchor inside the card would be
         unwrapped and re-sorted behind the table */
      var _comp=host.querySelector('.mdpanel[data-tab="Composition"]');
      if(_comp){ if(_wrap.parentNode!==_comp||_wrap!==_comp.firstElementChild) _comp.insertBefore(_wrap,_comp.firstChild); }
      else {
        var _bar=host.querySelector('.secbar');
        if(_bar&&_bar.parentNode===host) host.insertBefore(_wrap,_bar.nextSibling);
        else if(head&&head.parentNode) host.insertBefore(_wrap,head.nextSibling);
      }
      while(_tmp.firstChild) _wrap.appendChild(_tmp.firstChild);
    }
  }catch(e){}
  if(sumline){
    if(!sumline.classList.contains('mdsumline')){ sumline.className='mdsumline'; }
    /* the sentence that explains the basis is not part of the pinned block: it
       sits directly under the head and scrolls away with the card */
    if(sumline.parentNode!==host) host.insertBefore(sumline,head.nextSibling);
  }
  /* 2. the coverage block stays outside every tab, directly under the band */
  var cov=null;
  for(var i=0;i<host.children.length;i++){
    var c=host.children[i];
    if(c.classList&&c.classList.contains('msg')&&c.classList.contains('ok')&&!c.getAttribute('data-mdtrial')){ cov=c; break; }
  }
  var anchorEl=(sumline||head);
  if(cov&&cov.previousElementSibling!==anchorEl) host.insertBefore(cov,anchorEl.nextSibling);
  /* 3. unwrap the one wrapper the card's sections were built inside */
  var mb=host.querySelector(':scope > .mbline');
  if(mb){
    while(mb.firstChild){
      var n=mb.firstChild;
      /* a bare text node would fall outside every panel and read as an
         orphan under the tabs: wrap it so it travels with its section */
      if(n.nodeType===3&&n.nodeValue&&n.nodeValue.trim()){
        var w=document.createElement('span'); w.className='mdtxt';
        mb.replaceChild(w,n); w.appendChild(n); n=w;
      }
      host.insertBefore(n,mb);
    }
    host.removeChild(mb);
  }
  /* 4. every section goes to exactly one tab, by the words it already carries */
  function tabOf(el,prev){
    var t=el.tagName.toLowerCase(), cl=(el.className||'').toString();
    var txt=(el.textContent||'').replace(/\s+/g,' ').trim();
    if(cl.indexOf('wg')>-1) return 'Risk Assessment';
    if(cl.indexOf('formula-head')>-1) return 'Calculation & Traceability';
    if(cl.indexOf('mbstrip')>-1) return 'Calculation & Traceability';
    if(cl.indexOf('colkey')>-1) return 'Composition';
    /* a computed figure and its check are traceability, not composition */
    if(t==='b') return /^mass balance/i.test(txt)?'Calculation & Traceability':'Composition';
    if(t==='table') return 'Composition';
    if(cl.indexOf('refnumhead')>-1) return 'References & Source Records';
    if(t==='ol') return 'References & Source Records';
    /* a wrapper that holds the reference heading or the reference list is the
       reference block, whatever else it is called: it belongs with the sources */
    if(el.querySelector&&el.querySelector('.refnumhead,ol.reflist')) return 'References & Source Records';
    if(cl.indexOf('stack2')>-1) return 'Calculation & Traceability';
    /* the trial recording form is a trial, not record data: it goes with the
       trial plan, and it does not matter which renderer drew it */
    if(/(^|\s)(trial|trialentry)(\s|$)/.test(cl)) return 'Development Trials';
    if(cl.indexOf('bsbtnrow')>-1) return 'Development Trials';
    if(cl.indexOf('studiobar')>-1) return 'Development Trials';
    if(cl.indexOf('batchrow')>-1) return 'Development Trials';
    if(t==='h3') return 'Development Trials';
    if(t==='details'){
      var sm=((el.querySelector('summary')||{}).textContent||'').replace(/\s+/g,' ').trim();
      if(/^Specification/i.test(sm)) return 'Composition';
      /* the record's own data stays with the record; the regulatory listing and
         the dissolution method are source material and go with the references */
      if(/^Properties/i.test(sm)) return 'Composition';
      if(/^(Regulatory listing|Dissolution)/i.test(sm)) return 'References & Source Records';
      if(/^(Saved versions|In-house batch records)/i.test(sm)) return 'Development Trials';
      if(/^Process parameters/i.test(sm)) return 'Development Trials';
      if(/^(Calculation steps|How the numbers were calculated)/i.test(sm)) return 'Calculation & Traceability';
      if(/^(References|US regulatory|Chemical data)/i.test(sm)) return 'References & Source Records';
      if(/^Cautions/i.test(sm)) return 'Risk Assessment';
      return 'Composition';
    }
    if(t==='p'&&cl.indexOf('small')>-1){
      return (prev&&prev.tagName.toLowerCase()==='details'&&/^Process parameters/i.test(((prev.querySelector('summary')||{}).textContent||'')))?'Development Trials':'References & Source Records';
    }
    if(cl.indexOf('msg')>-1&&cl.indexOf('ok')>-1){ el.setAttribute('data-mdtrial','1'); return 'Development Trials'; }
    return 'Composition';
  }
  /* any bare text node left at the top level would sit outside every panel:
     wrap it so it travels with the section it belongs to */
  Array.prototype.slice.call(host.childNodes).forEach(function(n){
    if(n.nodeType===3&&n.nodeValue&&n.nodeValue.trim()){
      var w=document.createElement('span'); w.className='mdtxt';
      host.replaceChild(w,n); w.appendChild(n);
    }
  });
  var order=['Composition','Risk Assessment','Calculation & Traceability','Development Trials','References & Source Records'];
  var skipList=[head,sumline,cov,host.querySelector('.stickstack'),host.querySelector('.namestrip'),host.querySelector('.secbar'),host.querySelector('#mdPrintHead'),host.querySelector('#mdPrint')];
  var skip=function(n){ return skipList.indexOf(n)>-1; };
  var bar=host.querySelector('.secbar');
  /* A tab click re-renders the card, so this function runs on DOM it has
     already restructured. Unwrap the panels a previous render made before
     classifying anything: their contents go back to the top level and are
     classified again. Without this the old panels are themselves classified as
     sections, every one of them falls into Composition, and the strip collapses
     to a single button with the whole card nested inside the new panel. */
  Array.prototype.forEach.call(host.querySelectorAll('.mdpanel'),function(pn){
    while(pn.firstChild){
      var ch=pn.firstChild;
      /* the line a section says when a record has nothing for it is made by
         this function, not by the record: putting it back into the card would
         make a second one on every render */
      if(ch.classList&&ch.classList.contains('mdsaid')){ pn.removeChild(ch); continue; }
      host.insertBefore(ch,pn);
    }
    host.removeChild(pn);
  });
  var items=[], prev=null;
  Array.prototype.forEach.call(host.children,function(el){
    if(skip(el)) { if(el!==head&&el!==sumline) prev=el; return; }
    var t=tabOf(el,prev); prev=el; items.push([el,t]);
  });
  var present={};
  items.forEach(function(p){ present[p[1]]=true; });
  /* 5. panels, built once per render, in tab order */
  Array.prototype.forEach.call(host.querySelectorAll('.mdpanel'),function(pn){ host.removeChild(pn); });
  var active=host.getAttribute('data-mdtab')||(typeof S!=='undefined'&&S.mdtab)||'Composition';
  host.setAttribute('data-mdtab',active);
  if(typeof S!=='undefined') S.mdtab=active;
  /* every one of the five tabs is drawn now, so a tab with no section still
     opens and says so. Falling back to the first tab that has content is what
     made those buttons look dead: the click set the tab and this line put the
     reader back on Composition. */
  if(order.indexOf(active)<0) active='Composition';
  var panels={};
  order.forEach(function(name){
    var pn=document.createElement('div');
    pn.className='mdpanel'; pn.setAttribute('data-tab',name);
    if(name!==active) pn.setAttribute('hidden','hidden');
    /* every record gets the same five tabs. A record whose sections do not
       reach one of them says so in that tab rather than leaving the section
       loose at the bottom of the card, and rather than hiding the tab and
       leaving the reader to wonder what else the card is missing. */
    if(!present[name]){
      var em=document.createElement('p'); em.className='mdsaid';
      em.textContent='Nothing in this record belongs to this section.';
      pn.appendChild(em);
    }
    host.appendChild(pn); panels[name]=pn;
  });
  /* The reference product leads the composition section: it is what the
     registered product actually contains, and a reader who wants the tool's own
     reading can read on below it. Done here, in the classifier, so it holds on
     every render and for any block added later - the panel is rebuilt each time,
     so placement anywhere else is undone by this function. */
  try{
    var _rb=host.querySelector('.refwrap');
    if(_rb&&panels['Composition']&&_rb.parentNode!==panels['Composition'])
      panels['Composition'].insertBefore(_rb,panels['Composition'].firstChild);
  }catch(e){}
  items.forEach(function(p){ if(panels[p[1]]) panels[p[1]].appendChild(p[0]); });
  /* the composition table opens the tab, the way the comp reads */
  var compP=panels['Composition'];
  if(compP){
    var tb=compP.querySelector('table.mbt');
    if(tb&&compP.firstElementChild!==tb){
      /* the lines that belong to the table travel with it: the legend saying
         whose figures the columns are, and any key printed above it. Hoisting
         the table alone would leave its legend stranded below it. */
      var move=[], pv=tb.previousElementSibling;
      while(pv&&pv.classList&&pv.classList.contains('colkey')){ move.unshift(pv); pv=pv.previousElementSibling; }
      /* the reference block keeps the head of the section: the table opens the
         tab only where no block is there to say what the registered product
         contains */
      var _rbw=compP.querySelector('.refwrap');
      /* the block keeps the head of the section: the table goes after it, not
         before it, or a fresh load and a re-render disagree about which comes
         first */
      if(_rbw&&_rbw.parentNode===compP) compP.insertBefore(tb,_rbw.nextSibling);
      else compP.insertBefore(tb,compP.firstElementChild);
      move.forEach(function(k){ compP.insertBefore(k,tb); });
    }
  }
  /* the reference heading and its list can arrive inside a wrapper: re-home
     them so the References tab holds them and Composition does not */
  var refP=panels['References & Source Records'];
  try{
  if(refP){
    Array.prototype.forEach.call(host.querySelectorAll('.refnumhead'),function(h){
      var ol=h.nextElementSibling;
      if(refP.contains(h)) return;
      refP.appendChild(h);
      if(ol&&ol.tagName&&ol.tagName.toLowerCase()==='ol') refP.appendChild(ol);
    });
  }
  }catch(e){}
  /* 6. the tabs: pills, one selected */
  if(!bar){ bar=document.createElement('nav'); bar.className='secbar'; bar.setAttribute('aria-label','Sections of this card'); }
  bar.innerHTML='';
  order.forEach(function(name){
    var b=document.createElement('button');
    b.type='button'; b.className='secbtn'+(name===active?' on':'');
    b.textContent=name;
    b.onclick=function(ev){
      /* the click must not reach a handler on the card: on the records drawn by
         their own renderer that handler re-drew the card and reset the tab to
         Composition, which is why those buttons looked dead */
      if(ev&&ev.stopPropagation) ev.stopPropagation();
      if(ev&&ev.preventDefault) ev.preventDefault();
      S.mdtab=name; host.setAttribute('data-mdtab',name);
      mergedUI(a); _mdShowPanel(name);
      return false;
    };
    bar.appendChild(b);
  });
  mdRefHome(host);
  /* the tests a solid oral form takes sit next to the record's own specification,
     and only where the record has one for them to sit beside */
  try{
    if(!host.querySelector('.specform')&&typeof solidTestsBlock==='function'){
      var _sp=null;
      Array.prototype.forEach.call(host.querySelectorAll('details.spec'),function(d){
        var sm=(d.querySelector('summary')||{}).textContent||'';
        if(!_sp&&/^Specification/i.test(sm)) _sp=d;
      });
      if(_sp&&_sp.parentNode){
        var _wrap=document.createElement('div');
        _wrap.innerHTML=solidTestsBlock(a);
        if(_wrap.firstChild) _sp.parentNode.insertBefore(_wrap.firstChild,_sp.nextSibling);
      }
    }
  }catch(e){}
  if(cov&&cov.nextElementSibling!==bar) host.insertBefore(bar,cov.nextSibling);
  else if(!cov&&anchorEl.nextElementSibling!==bar) host.insertBefore(bar,anchorEl.nextSibling);
  /* a print control on every tab, and a print-only masthead carrying the mark,
     the record, the tab and the date, so a sheet on a bench can be traced back
     to a record and a moment. Neither prints the chrome around it. */
  if(!host.querySelector('#mdPrint')){
    var _pb=document.createElement('button');
    _pb.type='button'; _pb.id='mdPrint'; _pb.className='mdprint';
    _pb.textContent='Print this tab';
    _pb.onclick=function(){ try{ mdPrintHead(); mdPrintClean(true); mdPrintWrap(true); window.print(); }catch(e){} };
    if(bar&&bar.parentNode) bar.parentNode.insertBefore(_pb,bar.nextSibling); else host.appendChild(_pb);
  }
  if(!host.querySelector('#mdPrintHead')){
    var _ph=document.createElement('div');
    _ph.id='mdPrintHead';
    _ph.innerHTML='<div class="pm-row"><span class="pm-mark">'+((document.querySelector('header .brandmark')||{}).outerHTML||'')+'</span><span class="pm-brand">Veraform</span></div><div class="pm-line"><b class="pm-api"></b> &middot; <span class="pm-tab"></span></div>';
    host.insertBefore(_ph,host.firstChild);
  }
  /* a coverage notice nested inside the wrapper comes out here, after the bar
     exists, so it sits directly under the figures on every record */
  Array.prototype.forEach.call(host.querySelectorAll('.mdpanel .msg'),function(m){
    if(/^Coverage/i.test((m.textContent||'').replace(/\s+/g,' ').trim())) host.insertBefore(m,bar);
  });
  /* the Coating box is the last of the four, as he asked; its contents and the
     other three boxes' order are untouched */
  var ctl=document.querySelector('#controls');
  if(ctl){
    var coat=null;
    Array.prototype.forEach.call(ctl.children,function(c){
      var lab=c.querySelector?c.querySelector('.lab'):null;
      if(lab&&/^Coating/i.test((lab.textContent||'').replace(/\s+/g,' ').trim())) coat=c;
    });
    if(coat){
      var note=ctl.querySelector('.ctlrowNote');
      var fc=ctl.querySelector('.formctl');
      if(note) ctl.insertBefore(coat,note);
      else if(fc) ctl.insertBefore(coat,fc);
      else ctl.appendChild(coat);
    }
  }
  /* 7. composition rows open and close */
  Array.prototype.forEach.call(host.querySelectorAll('table.mbt tbody tr.main'),function(tr){
    if(tr.getAttribute('data-mdwired')) return;
    tr.setAttribute('data-mdwired','1');
    tr.addEventListener('click',function(ev){
      if(ev.target&&/^(A|BUTTON|INPUT|SELECT|SUMMARY|LABEL)$/.test(ev.target.tagName)) return;
      var open=!tr.classList.contains('rowopen');
      if(open) tr.classList.add('rowopen'); else tr.classList.remove('rowopen');
      var s=tr.nextElementSibling;
      while(s&&s.classList&&s.classList.contains('det')){ if(open) s.classList.add('detopen'); else s.classList.remove('detopen'); s=s.nextElementSibling; }
    });
  });
  try{
    buildNameStrip();
    /* the copy is rebuilt by this function and by the panels it opens, so the
       naming pass runs again at the end, after everything is in place */
    srcSubNodes(host,a);
    if(!window._stripWatch){
      window._stripWatch=1;
      window.addEventListener('resize',function(){ try{ syncPin(); }catch(e){} try{ syncPin(); }catch(e){} });
      window.addEventListener('orientationchange',function(){ try{ syncPin(); }catch(e){} try{ syncPin(); }catch(e){} });
      if(document.fonts&&document.fonts.ready&&document.fonts.ready.then){
        document.fonts.ready.then(function(){ try{ syncPin(); }catch(e){} });
      }
    }
  }catch(e){}
}
window.mergedUI=mergedUI;

;
/* ---------------------------------------------------------------------------
   CALCULATION TRACE
   The correction layer, shown as a chain rather than a number. Every factor is
   either applied with a stated basis or skipped with the reason it was skipped,
   and the ledger prints both, so a factor cannot be counted twice silently.
   --------------------------------------------------------------------------- */
(function(){
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function nf(x,d){ if(x==null||!isFinite(x)) return '—'; var p=Math.pow(10,d==null?4:d); return String(Math.round(x*p)/p); }
function rec(id){ return (window.SRCREC&&window.SRCREC.get)?window.SRCREC.get(id):null; }
function byId(id){ for(var i=0;i<DATA.length;i++) if(DATA[i].id===id) return DATA[i]; return null; }
function fkOf(a){
  var n=(a&&a.formula&&a.formula[0])?a.formula[0][0]:'';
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
    tabletWeight:v('trTw'), storedApiMg:a.formula[0][3],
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
      var sc=document.querySelector('.sheetIn');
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
document.addEventListener('DOMContentLoaded',function(){
  var b=document.getElementById('btnTrace');
  if(b) b.addEventListener('click',function(){ open(DATA[0].id); });
  document.addEventListener('click',function(e){
    var t=e.target;
    if(t&&t.classList&&t.classList.contains('trgo')){ open(t.getAttribute('data-trid')); }
    if(t&&t.classList&&t.classList.contains('rowtrace')){ open(t.getAttribute('data-trid'),t.getAttribute('data-tstep')); }
  });
});
})();

;
/* ---------------------------------------------------------------------------
   SOURCE RECORDS — one record per stored formula, badge derived, never typed.
   A source record is the object a claim points at. checks() lists what the
   record must carry before it may carry a given badge; derive() reads those
   checks and nothing else. No record in this file can render Published with a
   missing page, table or link, because the badge is computed from the fields.
   --------------------------------------------------------------------------- */
(function(){
var TODAY='2026-12-21';
var SRCREC=[{"id":"metformin","docConflicts":[{"what":"Croscarmellose sodium","table":"Table 1 adds 12.5 mg per tablet, which is 1.9% of the paper’s own 643.75 mg tablet.","text":"The paper’s text says 1% w/w.","effect":"Both figures are printed here. The row carries the table’s 12.5 mg, which is 1.92% of the 650 mg the text states, and says so."},{"what":"Magnesium stearate","table":"Table 1 adds 6.25 mg per tablet, which is 1.0% of the same 643.75 mg tablet.","text":"The paper’s text says 2% w/w.","effect":"Both figures are printed here. The row carries the table’s 6.25 mg, which is 0.96% of the 650 mg the text states, and says so."},{"what":"Tablet weight","table":"The paper’s Table 1 rows sum to 643.75 mg for a 500 mg tablet.","text":"The paper’s text calls the same tablets 650 mg.","effect":"Both are printed and neither replaces the other: the card is built at the 650 mg the text states, and the row column shows the 643.75 mg its own table adds to, 6.25 mg short, with the reason on the total row."}],"label":"Metformin hydrochloride 500 mg tablet","form":"Tablet, film coated — Wet granulation (aqueous) or roller compaction","sourceType":"published","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; HPMC film coat 2-3% (the reference product is film coated)","API":"Metformin hydrochloride, 500 mg per tablet","Excipient grade":"Povidone K30","Manufacturing process":"Wet granulation (aqueous) or roller compaction; direct compression only with a granulated DC grade"},"assumptions":["The rows are the paper’s Table 1, formulation F1, and the masses are the paper’s. The percentages are this tool’s arithmetic on those masses at the 650 mg the paper’s text states.","The paper’s Table 1 rows sum to 643.75 mg while its text calls the same tablets 650 mg. Both figures are printed as the document gives them; neither is moved to meet the other.","The paper states 1% croscarmellose and 2% magnesium stearate in its text against 12.5 mg and 6.25 mg in its table. The rows carry the table’s masses and say what share of 650 mg they work out to."],"values":[["Metformin hydrochloride (the 500 mg is the hydrochloride, not the base)","Active",76.92,500.0],["Maize starch","Binder",4.81,31.25],["Povidone K30","Binder",4.81,31.25],["Microcrystalline cellulose 101","Diluent / dry binder",9.62,62.5],["Croscarmellose sodium","Disintegrant",1.92,12.5],["Magnesium stearate","Lubricant",0.96,6.25]],"documents":[{"title":"Metformin 500 mg tablets by wet granulation (effect of binders)","publisher":"Revista de Ciências Farmacêuticas Básica e Aplicada","edition":"Vol. 30, no. 2, 2009, pp. 17-24","locator":"19","table":"Table 1 — Composition (mg/tablet), formulations F1-F4","doi":"","url":"https://docs.bvsalud.org/upload/S/1808-4532/2009/v30n2/a001.pdf","accessed":"2026-12-21"},{"title":"Glucophage 500 mg / 850 mg film-coated tablets — Summary of Product Characteristics","publisher":"electronic medicines compendium (UK)","edition":"as published on emc","locator":"§6.1 List of excipients","table":"","doi":"","url":"https://www.medicines.org.uk/emc/product/987/smpc","accessed":"2026-12-21"}],"basisNote":"The composition is a published formula: Table 1, formulation F1, of the paper named below.","document":{"title":"Effect of binders on 500mg metformin hydrochloride tablets produced by wet granulation","edition":"Revista de Ciencias Farmacêuticas Básica e Aplicada 30(2), 2009","locator":"Table 1, formulation F1; the tablet mass is stated in the text below the table","table":"Table 1","url":"https://docs.bvsalud.org/upload/S/1808-4532/2009/v30n2/a001.pdf"},"valuesNote":"The masses are the paper’s figures; the percentages are this tool’s arithmetic on them at the card’s 650 mg tablet weight, which is the weight the paper’s text states."},{"id":"ibuprofen","label":"Ibuprofen 200 mg tablet","form":"Tablet, uncoated (cosmetic film optional) — Direct compression with SMCC","sourceType":"published","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, uncoated (cosmetic film optional)","API":"Ibuprofen, 200 mg per tablet","Excipient grade":"Silicified MCC (SMCC 90)","Manufacturing process":"Direct compression with SMCC; wet granulation only for the 400-600 mg strengths"},"assumptions":["The five percentages are the document’s own Contribution [%] column for a 200 mg / 360 mg tablet: 55.5 / 41.2 / 1.6 / 1.1 / 0.6. The milligrams are the document’s too, and the tool recalculates them from the percentages.","The document reports one compression run on a Korsch EK 0 instrumented press with an 8 mm punch. It is not evidence that this blend runs at production speed or at a larger batch.","Ibuprofen is dosed here as the free acid, so no salt or hydrate factor applies. Applying one would be a double correction."],"values":[["Ibuprofen","Active",55.5,200.0],["Silicified MCC (SMCC 90)","Diluent / dry binder",41.2,148.0],["Sodium starch glycolate","Disintegrant",1.6,6.0],["Talc","Glidant",1.1,4.0],["Sodium stearyl fumarate","Lubricant",0.6,2.0]],"document":{"title":"Formulation Handbook #4282-013 — Ibuprofen, Direct Compression","publisher":"JRS Pharma","edition":"Formulation Handbook, example 4282-013 (as downloaded)","locator":"1","table":"Formulation table (Active content [mg] / mg per tablet / Contribution [%])","doi":"","url":"https://www.jrspharma.com/pharma-wAssets/docs/formulation-examples/fe-ibuprofen_013.pdf","accessed":"2026-12-21"}},{"id":"diclofenac","label":"Diclofenac sodium 50 mg tablet","form":"Tablet, gastro-resistant (enteric coated) — Direct compression of the core, then subcoat and enteric coat in a pan","sourceType":"published","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, gastro-resistant (enteric coated); Subcoat Opadry 4% + enteric acrylic copolymer 15% weight gain","API":"Diclofenac sodium, 50 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Direct compression of the core, then subcoat and enteric coat in a pan"},"assumptions":["The core percentages are Table 1 of the paper as printed: 21.74 / 45.16 / 30.1 / 2 / 1. The tool rounds the first two to one decimal place and recomputes the milligrams at the tablet weight you set.","The coating level in this tool comes from the same study: a 4% Opadry subcoat, then Acryl-EZE at 7, 10 and 15% weight gain. Its Table 6 gives acid uptake of 165.9% and 166.7% at 7% and 10% against 8.3% at 15%, and release in pH 6.8 buffer of 69% and 79% at 7% and 10% against 102% at 15%: only the 15% coat met the USP 'not less than 80%' criterion. No release was reported in the acid stage at any level. A coating number from another source would not carry this record.","The study is a laboratory batch. Acid-stage performance at production scale is not established by it.","This is an ahead-of-print PDF with no DOI, so the record carries the URL only."],"values":[["Diclofenac sodium (the 50 mg is the salt, not the acid)","Active",21.7,50.0],["MCC PH102","Diluent",45.2,103.9],["Pregelatinised starch","Diluent / binder",30.1,69.2],["Sodium starch glycolate","Disintegrant",2.0,4.6],["Magnesium stearate","Lubricant",1.0,2.3]],"document":{"title":"Muça et al., Formulation and Evaluation of Enteric Coated Tablets of Sodium Diclofenac Utilizing a Polymeric System","publisher":"Albanian Journal of Medical and Health Sciences (AJMHS)","edition":"Vol. 67, 2025 — online publication ahead of print","locator":"3","table":"Table 1 — Formulation of 50 mg Diclofenac Sodium Tablets","doi":"","url":"https://ajmhs.umed.edu.al/images/ahead-of-print/2025/67/6-muca-et-al.pdf","accessed":"2026-12-21"}},{"id":"metronidazole","label":"Metronidazole 400 mg tablet","form":"Tablet, film coated — Wet granulation","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; HPMC film coat 2-3% (bitter API)","API":"Metronidazole, 400 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Wet granulation"},"assumptions":["67.3 / 15.2 / 10.1 / 5.1 / 1.3 / 1.0 is this tool’s range. No document in this record states those numbers.","The label describes a 250 mg and a 500 mg tablet and a capsule; this record is a 400 mg tablet, a strength the label does not cover.","No quantitative composition is published for a 400 mg metronidazole tablet. The granulation study on this record makes 200 mg tablets — 40% metronidazole in a 500 mg tablet — so it is a source for the 200 mg strength and for maize starch as a binder, not for this 400 mg record, and no number in this record comes from it.","Metronidazole is bitter and the tablet is film coated in this tool. The coat is a taste decision and adds mass outside the percentages shown."],"values":[["Metronidazole","Active",67.3,400.0],["MCC PH102","Diluent",15.2,90.0],["Lactose monohydrate","Diluent",10.1,60.0],["Maize starch","Binder",5.1,30.0],["Croscarmellose sodium","Disintegrant",1.3,8.0],["Magnesium stearate","Lubricant",1.0,6.0]],"documents":[{"title":"Flagyl — 500 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2026-05-22","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a2883ca1-5a9a-4259-9d80-46ab67274384","accessed":"2026-12-21"},{"title":"Maize starch in metronidazole tablets","publisher":"Ars Pharmaceutica (Universidad de Granada)","edition":"article 9289 (as cited)","locator":"Table 1","table":"Table 1 - Formula for preparing metronidazole granules and tablets (batches I and II)","doi":"","url":"https://revistaseug.ugr.es/index.php/ars/en/article/download/9289/8843/30794","accessed":"2026-12-21"}],"basisNote":"The Flagyl label lists the inactive ingredients (corn starch, magnesium stearate and the coating and capsule-shell colours) and states no quantities. The Ars Pharmaceutica study was read for this record: its Table 1 makes 150 tablets of 500 mg, each 40% metronidazole — that is a 200 mg tablet, not this record’s 400 mg — from 40% metronidazole, 40% lactose (batch II) or maize starch (batch I), 10% maize starch as the binder paste, 5% maize starch (I) or acacia (II), 4% colloidal silicon dioxide and 1% sodium stearyl fumarate. The tool’s rows are not that formula: it uses MCC as the main diluent and croscarmellose and magnesium stearate as disintegrant and lubricant, and its percentages are the tool’s own starting range for a 400 mg tablet. What the study does support is maize starch as a binder."},{"id":"omeprazole","label":"Omeprazole 20 mg capsule","form":"Capsule, gastro-resistant (enteric-coated pellets) — Drug layering onto sugar spheres in a fluid bed, subcoat, then enteric coat","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Capsule, gastro-resistant; enteric-coated pellets, 225 mg fill for 20 mg omeprazole. The composition below is the pellet fill, not a tablet.","API":"Omeprazole, 20 mg per capsule","Excipient grade":"Sugar spheres (20/25 mesh); Hypromellose (subcoat)","Manufacturing process":"Drug layering onto sugar spheres in a fluid bed, subcoat, then enteric coat; filled into hard capsules (or pressed into tablets with care)"},"assumptions":["8.9 / 66.7 / 1.8 / 6.7 / 12.4 / 1.2 / 2.2 is this tool’s split of a 225 mg pellet fill. The 225 mg and the 20 mg are the patent’s.","The assessment report names all ten pellet ingredients with no amounts: sugar spheres, sodium starch glycolate, sodium laurilsulphate, povidone K-30, potassium oleate, hypromellose, methacrylic acid-ethyl acrylate copolymer, triethyl citrate, titanium dioxide and talc. Sodium starch glycolate and potassium oleate are named there, as the other eight are, and none of the ten carries an amount: every amount in this record is the tool's proposal.","Omeprazole is acid labile. The enteric coat is functional, not cosmetic: if the coat fails, the dose is destroyed in the stomach rather than released late."],"values":[["Omeprazole","Active",8.89,20.0],["Sugar spheres (20/25 mesh)","Pellet core",62.04,139.6],["Sodium starch glycolate","Disintegrant / stabiliser",1.78,4.0],["Sodium laurilsulphate","Wetting agent",0.27,0.6],["Povidone K-30","Binder (drug layering)",1.33,3.0],["Potassium oleate","Stabiliser / wetting agent",0.67,1.5],["Hypromellose","Binder (drug layering)",1.78,4.0],["Hypromellose (subcoat)","Separating layer",6.67,15.0],["Methacrylic acid-ethyl acrylate copolymer","Enteric polymer",12.44,28.0],["Triethyl citrate","Plasticiser",1.24,2.8],["Titanium dioxide","Opacifier / colourant",0.67,1.5],["Talc","Anti-tacking / glidant",2.22,5.0]],"documents":[{"title":"US 4,786,505 A — New pharmaceutical preparation for oral use (omeprazole enteric-coated pellets)","publisher":"Astra AB, via Google Patents","edition":"granted 1988-11-22","locator":"the capsule example that fills enteric-coated pellets at 225 mg per capsule, corresponding to 20 mg of omeprazole (Example 1 is the tablet-core study, Tables 1-2)","table":"the pellet layers (I)-(IV) of that capsule example; the table itself did not come through in the retrieved text","doi":"","url":"https://patents.google.com/patent/US4786505A/en","accessed":"2026-12-21"},{"title":"Omeprazole Bluefish 20 mg gastro-resistant capsules — public assessment report","publisher":"Health Products Regulatory Authority (Ireland)","edition":"12 March 2024, CRN00F5Y2","locator":"5","table":"§II.3 P1 Composition (qualitative)","doi":"","url":"https://assets.hpra.ie/products/Human/28150/Public_AR_PA1436-007-002_12032024142546.pdf","accessed":"2026-12-21"}],"basisNote":"The patent’s capsule example fills enteric-coated pellets into hard gelatin capsules at 225 mg, corresponding to 20 mg of omeprazole — the same total this record uses. That example’s own table of layer-by-layer quantities did not come through in the retrieved text, so the split between sugar spheres, drug layer, subcoat and enteric coat is the tool’s own. Example 1 of the same patent is a tablet-core study (Table 1: omeprazole 15 mg with lactose and hydroxypropyl cellulose) and is not the source of these pellets. The Irish assessment report (section II.3 P1, page 5) names the ten pellet ingredients with no quantities, so every amount in this formula is a proposal, not the product's. Five of the ten - sugar spheres, hypromellose, methacrylic acid-ethyl acrylate copolymer, triethyl citrate and talc - carry a level this tool sets from the 225 mg fill and the coating practice. The other five - sodium starch glycolate, sodium laurilsulphate, povidone K-30, potassium oleate and titanium dioxide - carry a level that is this tool's proposal alone; those rows say so, and none of them carries a document or a badge."},{"id":"atorvastatin","label":"Atorvastatin calcium 20 mg tablet","form":"Tablet, film coated — Wet granulation of the amorphous API","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain","API":"Atorvastatin calcium, 20 mg per tablet","Excipient grade":"MCC PH102; Opadry (HPMC)","Manufacturing process":"Wet granulation of the amorphous API; direct compression only with a micronised, stabilised grade"},"assumptions":["The percentages and the masses on this card are this tool’s range, not a document’s figures. The patent’s example and the label’s list are the only documents behind it, and neither states them.","The label’s list includes candelilla wax and Opadry White YS-1-7040; this tool uses a plain Opadry entry and no wax. The coat is not identical to the brand’s.","The patent’s own comparison backs the disintegrant note: atorvastatin lactone after wet granulation was 5.47% with croscarmellose sodium, against 0.41% with sodium starch glycolate and 0.20% with pregelatinised starch (its disintegrant table, examples 3-6)."],"values":[["Atorvastatin calcium (20.7 mg, this tool's arithmetic: the document's 82.9 mg divided by 4 for a 20 mg claim)","Active",10.52,20.7],["Calcium carbonate","Alkaliser",4.07,8.0],["MCC PH102","Diluent",48.3,95.0],["Lactose monohydrate","Diluent",27.96,55.0],["Sodium starch glycolate","Disintegrant",4.07,8.0],["Hydroxypropyl cellulose","Binder",2.03,4.0],["Magnesium stearate","Lubricant",1.02,2.0],["Opadry (HPMC)","Film coat",2.03,4.0]],"documents":[{"name":"US 7,790,197 B2 - Pharmaceutical compositions of atorvastatin, Table 2 (lactone formation by disintegrant)","url":"https://patents.google.com/patent/US7790197B2/en"},{"name":"FDA label, Lipitor (openFDA) - excipient names only","url":"https://api.fda.gov/drug/label.json?search=openfda.brand_name:%22Lipitor%22&limit=1"},{"name":"PBPK models of atorvastatin, Pharmaceutics 13(5):709 (2021)","url":"https://www.mdpi.com/1999-4923/13/5/709"}],"basisNote":"No document states a 20 mg atorvastatin tablet composition. The patent on this record (US 7,790,197 B2) has examples of about 9 mg tablets, so it is cited only for its Table 2 disintegrant comparison and is not a source for the 20 mg strength. The Lipitor label names the excipients and states no amounts. Every number on this card is this tool's starting range."},{"id":"losartan","label":"Losartan potassium 50 mg tablet","form":"Tablet, film coated — process not stated in the source","sourceType":"published","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Colour Erythrosin Pink SC-SP-2006, 4.000 mg per tablet (coating agent)","API":"Losartan potassium, 50 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Not stated in the source. The SmPC declares the composition and the coating solvents (isopropyl alcohol 32.00 mg, dichloromethane 48.00 mg); it does not state how the tablet is made."},"assumptions":["The quantitative declaration is 50.00 mg losartan potassium, 58.00 MCC (pH 102), 36.00 lactose monohydrate, 10.00 croscarmellose sodium, 3.000 magnesium stearate, 3.000 colloidal anhydrous silica and 4.000 of the pink colour as coating agent. The tool’s seven rows are those figures.","The SmPC also lists isopropyl alcohol (32.00) and dichloromethane (48.00). They are process solvents, not tablet mass, so they are excluded from the percentages; the declared masses therefore sum to 164 mg, not 244 mg.","The SmPC names no manufacturing process and no coating trade name: the coat is declared as Colour Erythrosin Pink SC-SP-2006, and the process line is not attributed to it.","The declaration is the manufacturer’s own and is not a pharmacopoeial formula. It describes that one product, and a change of manufacturer means a different record."],"values":[["Losartan potassium (the 50 mg is the salt, not the free acid)","Active",30.5,50.0],["MCC PH102","Diluent",35.4,58.0],["Lactose monohydrate","Diluent",22.0,36.0],["Croscarmellose sodium","Disintegrant",6.1,10.0],["Magnesium stearate","Lubricant",1.8,3.0],["Colloidal silicon dioxide","Glidant",1.8,3.0],["Colour Erythrosin Pink SC-SP-2006","Coating",2.44,4.0]],"document":{"title":"LOSA-50 Losartan Potassium Tablets USP 50 mg — Summary of Product Characteristics","publisher":"Rwanda Food and Drugs Authority (marketing authorisation file)","edition":"as published, 2023","locator":"Section 1.4.1.2.2 Quantitative declaration","table":"§1.4.1.2.2 Quantitative declaration (mg/tablet), items 01-07","doi":"","url":"https://rwandafda.gov.rw/wp-content/uploads/2023/05/LOSA-50-Losartan-Potassium-Tablets-USP-50-mg-SmPC.pdf","accessed":"2026-12-21"}},{"id":"hctz","label":"Hydrochlorothiazide 25 mg tablet","form":"Tablet, uncoated (cosmetic film optional) — Wet granulation or direct compression","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, uncoated (cosmetic film optional)","API":"Hydrochlorothiazide, 25 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Wet granulation or direct compression"},"assumptions":["20.8 / 55.5 / 16.7 / 5.0 / 1.0 / 1.0 is this tool’s range. No document here states those numbers.","The tool uses dibasic calcium phosphate as the second diluent precisely because the study documents a lactose/mannitol interaction in this product class.","Hydrochlorothiazide is a low-dose, poorly soluble API: blend uniformity, not compressibility, is the usual failure mode at 25 mg."],"values":[["Hydrochlorothiazide","Active",20.8,25.0],["MCC PH102","Diluent",55.5,66.6],["Dibasic calcium phosphate, anhydrous","Diluent",16.7,20.0],["Croscarmellose sodium","Disintegrant",5.0,6.0],["Colloidal silicon dioxide","Glidant",1.0,1.2],["Magnesium stearate","Lubricant",1.0,1.2]],"documents":[{"title":"Oliveira et al., Quality evaluation of hydrochlorothiazide formulations","publisher":"Molecules (via PubMed Central)","edition":"Vol. 19, 2014, 1682","locator":"not paginated in the retrieved copy","table":"Table 2 — laboratories, formulation and drug type","doi":"","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC6271651/","accessed":"2026-12-21"}],"basisNote":"The study compares marketed hydrochlorothiazide products on assay, dissolution and uniformity. It tabulates which product each laboratory made and its dosage form, and it does not publish a quantitative tablet formula. The lactose/mannitol incompatibility it documents is the reason this tool avoids both; the percentages are the tool’s own starting range for a 25 mg tablet."},{"id":"ciprofloxacin","label":"Ciprofloxacin hydrochloride 500 mg tablet","form":"Tablet, film coated — Wet granulation or roller compaction","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; HPMC film coat 2-3% weight gain","API":"Ciprofloxacin hydrochloride, 500 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Wet granulation or roller compaction"},"assumptions":["76.1 / 10.5 / 6.5 / 5.2 / 0.65 / 1.05 is this tool’s range. No document in this record states those numbers.","The label’s list contains no starch-free filler pair: this tool adds maize starch as a second diluent, which the label does not name.","The 582 mg figure is ciprofloxacin hydrochloride equivalent to 500 mg ciprofloxacin base. Entering 500 mg as the substance mass understates the tablet by 16%."],"values":[["Ciprofloxacin HCl (582 mg delivers 500 mg ciprofloxacin base)","Active",76.1,582.0],["MCC PH102","Diluent",10.5,80.0],["Maize starch","Diluent / binder",6.5,50.0],["Crospovidone","Disintegrant",5.2,40.0],["Colloidal silicon dioxide","Glidant",0.65,5.0],["Magnesium stearate","Lubricant",1.05,8.0]],"documents":[{"title":"Cipro — 500 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2026-03-02","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=888dc7f9-ad9c-4c00-8d50-8ddfd9bd27c0","accessed":"2026-12-21"},{"title":"Ciprofloxacin hydrochloride biowaiver monograph","publisher":"Journal of Pharmaceutical Sciences","edition":"as cited by the record","locator":"not read — publisher returned 403","table":"","doi":"","url":"https://jpharmsci.org/article/S0022-3549(15)32338-8/fulltext","accessed":"2026-12-21"}],"basisNote":"The Cipro label names cornstarch, crospovidone, hypromellose, magnesium stearate, microcrystalline cellulose, polyethylene glycol, silicon dioxide and titanium dioxide, with no quantities. The biowaiver monograph the record cites is paywalled: the publisher returns 403 to every route I tried, so it was not read. The percentages are the tool’s own starting range for a 500 mg (582 mg hydrochloride) tablet."},{"id":"amoxicillin","label":"Amoxicillin trihydrate 500 mg tablet","form":"Tablet, film coated — Wet granulation with a low-water end point, or direct compression with a DC grade","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; HPMC film coat 2-3% weight gain","API":"Amoxicillin trihydrate, 500 mg per tablet","Excipient grade":"MCC PH102; Povidone K30","Manufacturing process":"Wet granulation with a low-water end point, or direct compression with a DC grade; capsules are the common alternative"},"assumptions":["78.4 / 8.2 / 6.2 / 3.4 / 2.1 / 0.8 / 1.0 is this tool’s range for 500 mg, not the paper’s for 375 mg.","The journal is new and its review depth is not established. It is cited for the excipient system it used, not as authority for a formula.","573 mg of amoxicillin trihydrate carries 500 mg amoxicillin. The 14.7% difference is water of crystallisation, not excess drug."],"values":[["Amoxicillin trihydrate (573 mg delivers 500 mg amoxicillin base)","Active",78.4,573.0],["MCC PH102","Diluent",8.2,60.0],["Lactose monohydrate","Diluent",6.2,45.0],["Croscarmellose sodium","Disintegrant",3.4,25.0],["Povidone K30","Binder",2.1,15.0],["Talc","Glidant",0.8,6.0],["Magnesium stearate","Lubricant",1.0,7.0]],"documents":[{"title":"Formulation and development of immediate release amoxicillin tablets","publisher":"International Institute of Scientific and Technical Journal (IISTJ)","edition":"Vol. 02, issue 12, Dec 2026","locator":"10 (formulation table)","table":"Formulation table of amoxicillin IR tablets, F1-F9","doi":"10.5281/zenodo.24714977","url":"https://www.iistj.org/publishedpapers/122136_PAPER.pdf","accessed":"2026-12-21"},{"title":"WHO Biowaiver List, TRS 1044 Annex 11","publisher":"World Health Organization","edition":"2022","locator":"Annex 11 list entry","table":"","doi":"","url":"https://cdn.who.int/media/docs/default-source/medicines/norms-and-standards/trs1044-annex11-who-biowaiver-list.pdf","accessed":"2026-12-21"}],"basisNote":"The IISTJ paper tabulates nine 500 mg tablets of 375 mg amoxicillin with MCC, lactose, PVP K30, croscarmellose sodium, talc and magnesium stearate. This record is a 731 mg tablet carrying 500 mg amoxicillin as trihydrate, so it is a different tablet at a different strength; the paper’s percentages are not these. The biowaiver list places amoxicillin in the class where a biowaiver is available; it states no formula."},{"id":"azithromycin","label":"Azithromycin dihydrate 500 mg film-coated tablet","form":"Tablet, film coated — Wet granulation","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry film coat 3% weight gain","API":"Azithromycin dihydrate, 500 mg per film-coated tablet","Excipient grade":"Standard pharmacopoeial grades; the source names no proprietary grade","Manufacturing process":"Wet granulation"},"assumptions":["66.2 / 15.2 / 10.1 / 4.0 / 1.5 / 3.0 is this tool’s range. No document here states those numbers.","Azithromycin dihydrate carries 4.6% water: 524 mg is 500 mg of azithromycin.","The label’s tablet is film coated and the coat is part of the mass; the tool shows it as its own row at 3% weight gain."],"values":[["Azithromycin dihydrate (delivers the 500 mg azithromycin base)","Active",66.2,524.0],["Dibasic calcium phosphate, anhydrous","Diluent",15.2,120.0],["Pregelatinised starch","Diluent / binder",10.1,80.0],["Croscarmellose sodium","Disintegrant",4.0,32.0],["Magnesium stearate / SLS blend","Lubricant / wetting agent",1.5,12.0],["Opadry film coat","Coating",3.0,24.0]],"documents":[{"title":"Zithromax 500 mg tablets — approved professional information (composition section)","publisher":"Pfizer Laboratories (Pty) Ltd","edition":"Final approved PI, 09 July 2019","locator":"1","table":"","doi":"","url":"https://labeling.pfizer.com/ShowLabeling.aspx?id=1062","accessed":"2026-12-21"},{"title":"WHO Biowaiver List, TRS 1044 Annex 11","publisher":"World Health Organization","edition":"2022","locator":"Annex 11 list entry","table":"","doi":"","url":"https://cdn.who.int/media/docs/default-source/medicines/norms-and-standards/trs1044-annex11-who-biowaiver-list.pdf","accessed":"2026-12-21"}],"basisNote":"The Zithromax labelling names the tablet excipients qualitatively and gives no quantities. The PBPK paper the record cites is paywalled and was not read. The percentages are the tool’s own starting range for a 500 mg tablet (524 mg dihydrate)."},{"id":"azithromycin-250","label":"Azithromycin dihydrate 250 mg capsule","form":"Hard capsule, size 0 — dry granulation, powder fill","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Hard capsule, size 0, 470 mg fill; no coat","API":"Azithromycin dihydrate, 250 mg per capsule","Excipient grade":"Standard pharmacopoeial grades; the source names no proprietary grade","Manufacturing process":"Dry granulation, filled into size 0 opaque locking capsules"},"assumptions":["The capsule rows are the ones EP 0 679 400 A1 gives for its 250 mg capsule; the fill weight is 470 mg, as stated.","Azithromycin dihydrate carries 4.6% water: 262.05 mg is 250 mg of azithromycin.","The 500 mg film-coated tablet is a different product from a different document and is not part of this record."],"values":[["Azithromycin dihydrate","Active",55.8,262.05],["Lactose, anhydrous","Diluent",32.2,151.55],["Maize starch","Diluent / dry binder",10.0,47.0],["Magnesium stearate / sodium lauryl sulfate (90/10)","Lubricant / wetting agent",2.0,9.4]],"documents":[{"title":"EP 0 679 400 A1 (Pfizer) — azithromycin capsule formulations, Tables I-II","publisher":"European Patent Office","edition":"published 1995-12-27","locator":"Tables I-II","table":"Tables I-II","doi":"","url":"https://patents.google.com/patent/EP0679400A1/en","accessed":"2026-12-24"}],"basisNote":"EP 0 679 400 A1 gives a 250 mg azithromycin capsule with full amounts, filled into a size 0 capsule. The percentages on the record are the stored figures for that capsule; the 500 mg film-coated tablet is a separate record with its own entry."},{"id":"berberine","label":"Berberine hydrochloride 100 mg dispersible tablet","form":"Tablet, film coated — Wet granulation with 95% ethanol, dry at 65 C, size through 20 mesh, compress, then film coat","sourceType":"published","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-22","reviewPolicyDays":365,"document":{"title":"CN 1682720 A — Berberine hydrochloride dispersible tablet and its preparing method","publisher":"Chinese patent application, via Google Patents","edition":"published 2005-10-19","locator":"Experimental Example 1, Table 1, column 5 (formula 5), repeated in Embodiment 1","table":"Table 1 — six screening formulations, grams per batch","doi":"","url":"https://patents.google.com/patent/CN1682720A/en","accessed":"2026-12-22"},"applicability":{"Dosage form":"Dispersible tablet, film coated. Opadry 2.5% weight gain on the plain tablet, the patent's own chosen level (Experimental Example 2, Table 3).","API":"Berberine hydrochloride, 100 mg per tablet (the patent's 0.1 g unit)","Excipient grade":"MCC PH101; sodium carboxymethyl starch (CMS-Na); colloidal silicon dioxide; magnesium stearate; Opadry 03B62877","Manufacturing process":"Wet granulation with 95% ethanol, dry at 65 C, pass 20 mesh, add silica and magnesium stearate, compress, then film coat"},"assumptions":["Every row of this record is Table 1, column 5 of CN1682720A, read from the patent's own table: berberine hydrochloride 100 g, MCC PH101 26 g, sodium carboxymethyl starch 15 g, colloidal silicon dioxide 2.6 g, magnesium stearate 1.3 g. Embodiment 1 repeats the same quantities in words.","The table is printed in grams per batch of 100 g of berberine hydrochloride. The tool reads those numbers as milligrams per tablet at the 100 mg label claim, which is the same composition per unit: a 144.9 mg plain tablet.","The film coat is not a Table 1 row. It is the patent's own choice in Experimental Example 2, Table 3, where it screened 1.5 to 3.5% weight gain on the plain tablet and selected 2.5%. At 2.5% the coat is 3.62 mg on the 144.9 mg plain tablet, and the finished tablet is 148.52 mg.","The disintegrant range on this row is the patent's claim, not the tool's own starting range: sodium carboxymethyl starch 6-35% by weight, preferred 10-15%. The composition sits at 10.35% of the plain tablet and 10.10% of the finished tablet.","Crospovidone is not in this formula. The patent screens it in formulas 2 and 3 of the same table, at 10 g and 14 g, but the claimed and exemplified formula uses sodium carboxymethyl starch.","A coat is stated as a weight gain on the plain tablet and the tool checks it against the finished tablet's weight, so the range is converted before it is compared: 2.5-3.5% gain is 2.44-3.38% of the finished tablet.","One laboratory-scale example in a patent. No production data, no stability data, and the patent states no dissolution specification for this composition."],"values":[["Berberine HCl (the 100 mg is the salt, not the base)","Active",67.3,100.0],["MCC PH101","Diluent / disintegrant",17.5,26.0],["Sodium carboxymethyl starch (CMS-Na)","Disintegrant",10.1,15.0],["Colloidal silicon dioxide","Glidant",1.8,2.6],["Magnesium stearate","Lubricant",0.9,1.3],["Opadry film coat","Coating",2.44,3.62]],"documents":[{"title":"CN 1682720 A — Berberine hydrochloride dispersible tablet and its preparing method","publisher":"Chinese patent application, via Google Patents","edition":"published 2005-10-19","locator":"Experimental Example 1, Table 1, column 5; Experimental Example 2, Table 3 (coat level)","table":"Table 1 — six screening formulations, grams per batch; Table 3 — coating powder dosage","doi":"","url":"https://patents.google.com/patent/CN1682720A/en","accessed":"2026-12-22"},{"title":"Biopharmaceutics classification of berberine hydrochloride","publisher":"Chinese Journal of Pharmaceuticals","edition":"2024, article 13.007","locator":"not read in full","table":"","doi":"","url":"https://castjournals.cast.org.cn/joweb/zgyxzz/EN/10.11669/cpj.2024.13.007","accessed":"2026-12-21"}],"basisNote":"Table 1 of the patent is complete and readable: it gives six screening formulations in grams per batch, and formula 5 is the composition this record uses. The earlier note on this record said the disintegrant column did not survive the table conversion; that was wrong, and the row has been corrected against the table itself."},{"id":"vitamind3","label":"Cholecalciferol 1000 IU tablet","form":"Tablet, uncoated (cosmetic film optional) — Direct compression of a pre-diluted API with a co-processed excipient","sourceType":"published","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, uncoated (cosmetic film optional)","API":"Cholecalciferol, 1000 IU per tablet","Excipient grade":"Co-processed MCC excipient (MCC + silica + disintegrant + lubricant)","Manufacturing process":"Direct compression of a pre-diluted API with a co-processed excipient"},"assumptions":["The document’s table is 10 mg of a 100,000 IU/g vitamin D3 powder and 190 mg of the co-processed excipient, 200 mg total, 5% and 95%. The tool uses exactly those two rows.","The dose is set by the premix strength, not by the tablet weight: 10 mg of a 100,000 IU/g powder is 1,000 IU. A different premix strength changes the tablet at the same label claim.","The excipient is a single co-processed composite (MCC, silica, disintegrant, lubricant). The tool shows it as one row because the document does, and it cannot break it into its parts."],"values":[["Cholecalciferol 100,000 IU/g blend powder (10 mg of it = 1000 IU)","Active",5.0,10.0],["Co-processed MCC excipient (MCC + silica + disintegrant + lubricant)","Diluent, binder, disintegrant, lubricant",95.0,190.0]],"document":{"title":"Formulation Handbook #4282-068 — Vitamin D3, Direct Compression","publisher":"JRS Pharma","edition":"Formulation Handbook, example 4282-068 (as downloaded)","locator":"1 of 2","table":"Formulation table (Active content [mg] / mg per tablet / Contribution [%])","doi":"","url":"https://www.jrspharma.com/pharma-wAssets/docs/formulation-examples/fe-vitamin-d3.pdf","accessed":"2026-12-21"}},{"id":"amlodipine","label":"Amlodipine besylate 5 mg tablet","form":"Tablet, uncoated (cosmetic film optional) — Direct compression","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, uncoated (cosmetic film optional)","API":"Amlodipine besylate, 5 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Direct compression"},"assumptions":["5.8 / 54.6 / 33.6 / 5.0 / 1.0 is this tool’s range. The label states no numbers.","6.94 mg of amlodipine besylate carries 5 mg of amlodipine. The 28% difference is the besylate counter-ion.","The label product is uncoated; this tool offers an optional Opadry coat for light protection, which the label does not describe."],"values":[["Amlodipine besylate (6.94 mg delivers 5 mg amlodipine base)","Active",5.8,6.94],["MCC PH102","Diluent",54.6,65.0],["Dibasic calcium phosphate, anhydrous","Diluent",33.6,40.0],["Sodium starch glycolate","Disintegrant",5.0,6.0],["Magnesium stearate","Lubricant",1.0,1.2]],"documents":[{"title":"Norvasc — 5 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2023-02-15","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7367289c-b0b0-466a-83e2-558e2985c29f","accessed":"2026-12-21"}],"basisNote":"The Norvasc label names microcrystalline cellulose, dibasic calcium phosphate anhydrous, sodium starch glycolate and magnesium stearate, with no quantities. Those are the four excipients this record uses. The percentages are the tool’s own starting range for a 5 mg (6.94 mg besylate) tablet."},{"id":"cefixime","label":"Cefixime 200 mg tablet","form":"Tablet, film coated — Direct compression with MCC as the carrier","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain, mainly for taste and light","API":"Cefixime, 200 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Direct compression with MCC as the carrier; wet granulation only if flow fails, and dry below 50 C"},"assumptions":["64.6 / 15.9 / 7.2 / 3.5 / 0.9 / 0.9 is this tool’s range; the label describes a suspension, not a tablet.","Cefixime trihydrate at 224 mg carries 200 mg cefixime. The trihydrate is 12% water.","The label’s suspension uses sucrose and xanthan gum; a tablet formulation shares none of that. Do not read the label as a tablet excipient list."],"values":[["Cefixime trihydrate (224 mg delivers 200 mg cefixime, anhydrous)","Active",69.57,224.0],["Microcrystalline cellulose","Diluent / dry binder",17.08,55.0],["Calcium hydrogen phosphate dihydrate","Diluent",7.76,25.0],["Pregelatinised starch","Binder / disintegrant",4.66,15.0],["Magnesium stearate","Lubricant",0.93,3.0]],"documents":[{"title":"CEFIXIME — oral suspension and 400 mg capsule, US prescribing information (inactive ingredients of the suspension)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2026-08-05","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3194433c-c04e-442b-9668-fbeb0a15bac7","accessed":"2026-12-21"}],"basisNote":"The label in the reference list is for the powder for oral suspension (colloidal silicon dioxide, sodium benzoate, strawberry flavour, sucrose, xanthan gum). It does not describe the tablet, so it cannot support a tablet formula at all. The tablet percentages are the tool’s own starting range for a 200 mg tablet.","valuesNote":"The masses are this tool’s proposal; the SmPC section 6.1 lists the excipients and states no amounts."},{"id":"cefuroxime","label":"Cefuroxime axetil 250 mg tablet","form":"Tablet, film coated — Wet granulation or roller compaction, then film coat","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 3% weight gain: the coat is the taste barrier","API":"Cefuroxime axetil, 250 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Wet granulation or roller compaction, then film coat; keep the drying temperature at or below 50 C"},"assumptions":["69.5 / 23.2 / 4.2 / 1.0 / 1.0 / 1.0 is this tool’s range. The label states no numbers.","Cefuroxime axetil at 300 mg carries 250 mg cefuroxime. The axetil ester is 20% of the salt mass.","Cefuroxime axetil is bitter and the coat is a taste barrier here, not a cosmetic one."],"values":[["Cefuroxime axetil","Active",69.5,300.0],["MCC PH102","Diluent / dry binder",23.2,100.0],["Croscarmellose sodium","Disintegrant",4.2,18.0],["Sodium lauryl sulfate","Wetting agent",1.0,4.5],["Colloidal silicon dioxide","Glidant",1.0,4.5],["Magnesium stearate","Lubricant",1.0,4.5]],"documents":[{"title":"Cefuroxime Axetil — 250 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2025-10-08","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=119c4d09-2324-498f-9318-1f8db49ad4b6","accessed":"2026-12-21"}],"basisNote":"The label names colloidal silicon dioxide, croscarmellose sodium, hydrogenated vegetable oil, hypromellose, microcrystalline cellulose, polyethylene glycol, sodium lauryl sulfate and titanium dioxide, with no quantities. This record uses four of those and adds sodium lauryl sulfate as a wetting agent. The percentages are the tool’s own starting range for a 250 mg tablet."},{"id":"levofloxacin","label":"Levofloxacin 500 mg tablet","form":"Tablet, film coated — Direct compression or wet granulation","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain, pigmented for light protection","API":"Levofloxacin, 500 mg per tablet","Excipient grade":"Levofloxacin (as hemihydrate); MCC PH102; Povidone K30","Manufacturing process":"Direct compression or wet granulation; film coat for light protection"},"assumptions":["77.9 / 13.7 / 3.8 / 3.0 / 0.5 / 1.1 is this tool’s range. The label states no numbers.","512 mg of levofloxacin hemihydrate carries 500 mg levofloxacin.","The label lists polysorbate 80 and iron oxide, which this record does not use."],"values":[["Levofloxacin, as the hemihydrate (512 mg delivers 500 mg levofloxacin base)","Active",77.9,512.0],["MCC PH102","Diluent / dry binder",13.7,90.0],["Croscarmellose sodium","Disintegrant",3.8,25.0],["Povidone K30","Binder",3.0,20.0],["Colloidal silicon dioxide","Glidant",0.5,3.0],["Magnesium stearate","Lubricant",1.1,7.0]],"documents":[{"title":"Levofloxacin — 500 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2025-03-04","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05d179f5-b200-8597-e063-6394a90a10cc","accessed":"2026-12-21"}],"basisNote":"The label names croscarmellose sodium, hypromellose, iron oxide, magnesium stearate, microcrystalline cellulose, polyethylene glycol, polysorbate 80, povidone and titanium dioxide, with no quantities. The percentages are the tool’s own starting range for a 500 mg (512 mg hemihydrate) tablet."},{"id":"clarithromycin","label":"Clarithromycin 500 mg tablet","form":"Tablet, film coated — Wet granulation, then film coat","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain; functional for taste","API":"Clarithromycin, 500 mg per tablet","Excipient grade":"MCC PH102; Povidone K30","Manufacturing process":"Wet granulation, then film coat"},"assumptions":["71.7 / 17.2 / 5.0 / 3.6 / 1.0 / 0.4 / 1.0 is this tool’s range. The label states no numbers.","Clarithromycin is dosed as the base here; the label claim and the substance mass are the same number.","The EJPS dissolution/permeation paper the record cites is paywalled and was not read."],"values":[["Clarithromycin","Active",71.7,500.0],["MCC PH102","Diluent / dry binder",17.2,120.0],["Croscarmellose sodium","Disintegrant",5.0,35.0],["Povidone K30","Binder",3.6,25.0],["Talc","Glidant / antiadherent",1.0,7.0],["Colloidal silicon dioxide","Glidant",0.4,3.0],["Magnesium stearate","Lubricant",1.0,7.0]],"documents":[{"title":"Clarithromycin — 500 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2026-11-09","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0be243c6-de02-45dd-8210-cab1bbc8dfa7","accessed":"2026-12-21"}],"basisNote":"The label names croscarmellose sodium, hypromellose, magnesium stearate, microcrystalline cellulose, polyethylene glycol, polysorbate 80, povidone, talc and titanium dioxide, with no quantities. The percentages are the tool’s own starting range for a 500 mg tablet."},{"id":"doxycycline","label":"Doxycycline hyclate 100 mg capsule","form":"Tablet, film coated — Direct compression or dry granulation for tablets","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain for tablets; the capsule is not coated","API":"Doxycycline hyclate, 100 mg per capsule","Excipient grade":"MCC PH102","Manufacturing process":"Direct compression or dry granulation for tablets; capsule filling is the classic route"},"assumptions":["44.2 / 26.9 / 23.1 / 3.8 / 0.8 / 1.2 is this tool’s range. The label states no quantities.","115 mg of doxycycline hyclate carries 100 mg doxycycline. The hyclate is 13% water and ethanol by mass.","Doxycycline chelates calcium and iron. The excipient choice here avoids calcium salts for that reason."],"values":[["Doxycycline hyclate","Active",32.2,115.0],["Lactose anhydrous","Diluent",36.4,130.0],["MCC PH102","Diluent / dry binder",25.2,90.0],["Croscarmellose sodium","Disintegrant",4.2,15.0],["Colloidal silicon dioxide","Glidant",0.8,3.0],["Magnesium stearate","Lubricant",1.1,4.0]],"documents":[{"title":"Doxycycline Hyclate — 100 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2026-07-20","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0994d23a-f9e4-4c33-ba44-a1f4ae4a312c","accessed":"2026-12-21"}],"basisNote":"The label’s inactive-ingredient list covers the capsules (anhydrous lactose, croscarmellose sodium, gelatin, magnesium stearate, microcrystalline cellulose, titanium dioxide), and the copy I retrieved gives no separate tablet list. This record is a tablet, so the label supports its excipient system only in outline. The percentages are the tool’s own starting range for a 100 mg (115 mg hyclate) tablet."},{"id":"bisoprolol","label":"Bisoprolol fumarate 5 mg tablet","form":"Tablet, film coated — Direct compression with a validated geometric dilution of the API","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain; the reference coat is PVA-based","API":"Bisoprolol fumarate, 5 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Direct compression with a validated geometric dilution of the API"},"assumptions":["4.1 / 36.5 / 48.7 / 4.9 / 4.1 / 0.8 / 1.0 is this tool’s range. The label states no quantities.","Bisoprolol fumarate is dosed as the salt here: 5 mg of the salt is the label claim.","The biowaiver monograph the record cites is paywalled and was not read."],"values":[["Bisoprolol fumarate (the 5 mg claim is the salt, not the free base)","Active",4.1,5.0],["MCC PH102","Diluent / dry binder",36.5,45.0],["Dibasic calcium phosphate, anhydrous","Diluent",52.76,65.0],["Crospovidone","Disintegrant",4.9,6.0],["Colloidal silicon dioxide","Glidant",0.8,1.0],["Magnesium stearate","Lubricant",1.0,1.2]],"documents":[{"title":"Bisoprolol fumarate — 5 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2023-06-26","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=084308e4-3b8b-40d6-acbf-d775772a8a73","accessed":"2026-12-21"}],"basisNote":"The label names colloidal silicon dioxide, crospovidone, dicalcium phosphate anhydrous, magnesium stearate, mannitol, microcrystalline cellulose and pregelatinised starch, with no quantities. This record uses six of those. The percentages are the tool’s own starting range for a 5 mg tablet."},{"id":"carvedilol","label":"Carvedilol 25 mg tablet","form":"Tablet, film coated — Wet granulation or direct compression","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain","API":"Carvedilol, 25 mg per tablet","Excipient grade":"MCC PH102; Povidone K30","Manufacturing process":"Wet granulation or direct compression"},"assumptions":["10.0 / 48.0 / 32.0 / 6.0 / 2.4 / 0.8 / 0.8 is this tool’s range. The label states no quantities.","Carvedilol is a weakly basic BCS class II drug; dissolution falls as pH rises, which is why the disintegrant level is generous here.","The PMC paper the record cites studies pH-dependent solubility; it publishes no tablet formula."],"values":[["Carvedilol","Active",10.0,25.0],["Lactose monohydrate","Diluent",48.0,120.0],["MCC PH102","Diluent / dry binder",32.0,80.0],["Crospovidone","Disintegrant",6.0,15.0],["Povidone K30","Binder",2.4,6.0],["Colloidal silicon dioxide","Glidant",0.8,2.0],["Magnesium stearate","Lubricant",0.8,2.0]],"documents":[{"title":"Carvedilol — 25 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2026-05-11","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=010290af-81f4-0037-e063-6394a90a4638","accessed":"2026-12-21"}],"basisNote":"The label names colloidal silicon dioxide, crospovidone, hypromellose, lactose monohydrate, magnesium stearate, polyethylene glycol, povidone, talc and titanium dioxide, with no quantities. The percentages are the tool’s own starting range for a 25 mg tablet."},{"id":"enalapril","label":"Enalapril maleate 10 mg tablet","form":"Tablet, uncoated (cosmetic film optional) — Direct compression, or dry granulation if flow needs it","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, uncoated (cosmetic film optional)","API":"Enalapril maleate, 10 mg per tablet","Excipient grade":"Standard pharmacopoeial grades; the source names no proprietary grade","Manufacturing process":"Direct compression, or dry granulation if flow needs it; no aqueous granulation"},"assumptions":["6.7 / 60.0 / 26.7 / 5.3 / 1.3 is this tool’s range. The label states no quantities.","Enalapril maleate is dosed as the salt: 10 mg of the maleate is the label claim.","Enalapril hydrolyses to the active diacid; sodium bicarbonate is there to hold the tablet away from acid excipients."],"values":[["Enalapril maleate (the 10 mg claim is the salt, not the free base)","Active",6.7,10.0],["Lactose monohydrate","Diluent",60.0,90.0],["Pregelatinised starch","Diluent / binder",26.7,40.0],["Sodium bicarbonate","Alkaliniser / stabiliser",5.3,8.0],["Magnesium stearate","Lubricant",1.3,2.0]],"documents":[{"title":"Enalapril Maleate — 10 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2026-07-28","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=074fe718-88d8-365c-e063-6394a90a299d","accessed":"2026-12-21"}],"basisNote":"The label names lactose monohydrate, magnesium stearate, pregelatinised starch and sodium bicarbonate, with no quantities. Those are the four excipients this record uses, plus none. The percentages are the tool’s own starting range for a 10 mg tablet."},{"id":"valsartan","label":"Valsartan 80 mg tablet","form":"Tablet, film coated — Wet granulation or roller compaction","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain","API":"Valsartan, 80 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Wet granulation or roller compaction; direct compression only with a granulated DC grade"},"assumptions":["37.7 / 47.17 / 11.8 / 1.9 / 1.4 is this tool’s proposed composition for an 80 mg dose in a 212 mg tablet. The label states no quantities, so no range is recorded for the MCC row: it is held at the single value this tool proposes, and the three ranges beside the other rows are this tool’s typical ranges, not the label’s.","Valsartan is dosed as the free acid here; the label claim and the substance mass are the same number.","The compatibility paper the record cites studies bisoprolol with valsartan, not a valsartan tablet formula."],"values":[["Valsartan","Active",37.7,80.0],["MCC PH102","Diluent / dry binder",54.95,116.5],["Crospovidone","Disintegrant",4.01,8.5],["Colloidal silicon dioxide","Glidant",1.9,4.0],["Magnesium stearate","Lubricant",1.4,3.0]],"documents":[{"title":"Diovan — 80 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2026-08-11","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5ddba454-f3e6-43c2-a7a6-58365d297213","accessed":"2026-12-21"}],"basisNote":"The label names colloidal silicon dioxide, crospovidone, hydroxypropyl methylcellulose, iron oxides, magnesium stearate, microcrystalline cellulose, polyethylene glycol 8000 and titanium dioxide, with no quantities. The amounts are the tool’s own proposed composition for an 80 mg dose in a 212 mg tablet, and no range is invented for the MCC row."},{"id":"glimepiride","label":"Glimepiride 2 mg tablet","form":"Tablet, film coated — Direct compression","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain; the colour identifies the strength","API":"Glimepiride, 2 mg per tablet","Excipient grade":"MCC PH102; Povidone K30","Manufacturing process":"Direct compression; micronise the API and use a validated geometric dilution"},"assumptions":["1.7 / 51.1 / 34.0 / 6.8 / 4.3 / 0.9 / 1.3 is this tool’s range. The label states no quantities.","At 2 mg the API is 1.7% of the tablet. Blend uniformity is the real problem at this load, not compression.","Glimepiride is a BCS class II drug; the disintegrant and the lactose/MCC pair are what carry dissolution."],"values":[["Glimepiride","Active",1.7,2.0],["Lactose monohydrate","Diluent",51.1,60.0],["MCC PH102","Diluent / dry binder",34.0,40.0],["Sodium starch glycolate","Disintegrant",6.8,8.0],["Povidone K30","Binder",4.3,5.0],["Colloidal silicon dioxide","Glidant",0.9,1.0],["Magnesium stearate","Lubricant",1.3,1.5]],"documents":[{"title":"Glimepiride — 2 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2024-11-13","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0003458f-352a-46fa-9d99-230daa76ae29","accessed":"2026-12-21"}],"basisNote":"The label names lactose monohydrate, magnesium stearate, microcrystalline cellulose, povidone and sodium starch glycolate, with no quantities. The percentages are the tool’s own starting range for a 2 mg tablet."},{"id":"sitagliptin","label":"Sitagliptin phosphate monohydrate 100 mg tablet","form":"Tablet, film coated — Direct compression, or roller compaction if the blend flows badly","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain, pigmented","API":"Sitagliptin phosphate monohydrate, 100 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Direct compression, or roller compaction if the blend flows badly"},"assumptions":["32.2 / 37.6 / 20.1 / 5.0 / 3.0 / 1.3 / 0.8 is this tool’s range. The label states no quantities.","128.5 mg of sitagliptin phosphate monohydrate carries 100 mg sitagliptin.","The biowaiver monograph the record cites is paywalled and was not read."],"values":[["Sitagliptin phosphate monohydrate (128.5 mg delivers 100 mg sitagliptin base)","Active",32.2,128.5],["Dibasic calcium phosphate, anhydrous","Diluent",37.6,150.0],["MCC PH102","Diluent / dry binder",20.1,80.0],["Low-substituted hydroxypropyl cellulose","Disintegrant",5.0,20.0],["Croscarmellose sodium","Disintegrant",3.0,12.0],["Sodium stearyl fumarate","Lubricant",1.3,5.0],["Colloidal silicon dioxide","Glidant",0.8,3.0]],"documents":[{"title":"Sitagliptin Phosphate — 100 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2026-05-10","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cebc8388-c9db-4e27-8d6b-0d9bdc9d766d","accessed":"2026-12-21"}],"basisNote":"The label names anhydrous dibasic calcium phosphate, croscarmellose sodium, colloidal silicon dioxide, low-substituted hydroxypropyl cellulose, magnesium stearate, microcrystalline cellulose and sodium stearyl fumarate, with no quantities. The percentages are the tool’s own starting range for a 100 mg tablet."},{"id":"empagliflozin","label":"Empagliflozin 10 mg tablet","form":"Tablet, film coated — Direct compression","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain, yellow","API":"Empagliflozin, 10 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Direct compression"},"assumptions":["6.9 / 45.1 / 38.2 / 4.2 / 3.5 / 1.0 / 1.0 is this tool’s range. The label states no quantities.","Empagliflozin is dosed as the free base here; the label claim and the substance mass are the same number.","The biowaiver monograph the record cites is paywalled; the EMA assessment report for the fixed-dose combination names excipients but gives no quantities for this strength."],"values":[["Empagliflozin","Active",6.9,10.0],["Lactose monohydrate","Diluent",45.1,65.0],["MCC PH102","Diluent / dry binder",38.2,55.0],["Hydroxypropyl cellulose","Binder",4.2,6.0],["Croscarmellose sodium","Disintegrant",3.5,5.0],["Colloidal silicon dioxide","Glidant",1.0,1.5],["Magnesium stearate","Lubricant",1.0,1.5]],"documents":[{"title":"JARDIANCE — 10 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2023-05-03","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1782b947-4a72-4feb-a488-1469d9af82bd","accessed":"2026-12-21"}],"basisNote":"The label names lactose monohydrate, microcrystalline cellulose, hydroxypropyl cellulose, croscarmellose sodium, colloidal silicon dioxide and magnesium stearate, with no quantities. The percentages are the tool’s own starting range for a 10 mg tablet."},{"id":"ketoprofen","label":"Ketoprofen 100 mg tablet","form":"Tablet, film coated — Direct compression with a dense filler, or wet granulation for the 100 mg strength","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain, pigmented for light protection","API":"Ketoprofen, 100 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Direct compression with a dense filler, or wet granulation for the 100 mg strength; film coat for light protection"},"assumptions":["40.4 / 32.3 / 20.2 / 4.8 / 1.2 / 1.0 is this tool’s range. The label describes a capsule, not a tablet.","Ketoprofen is photosensitive; the tool offers a pigmented Opadry coat for that reason, which the label’s capsule does not describe.","Ketoprofen is a BCS class II acid. Dissolution at intestinal pH, not tablet strength, is the limiting step."],"values":[["Ketoprofen","Active",40.4,100.0],["MCC PH102","Diluent / dry binder",32.3,80.0],["Lactose monohydrate","Diluent",20.2,50.0],["Croscarmellose sodium","Disintegrant",4.8,12.0],["Colloidal silicon dioxide","Glidant",1.2,3.0],["Magnesium stearate","Lubricant",1.0,2.5]],"documents":[{"title":"Ketoprofen — capsule, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2024-07-15","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=198a4140-f4c0-4478-9157-ee1d68d0bb96","accessed":"2026-12-21"}],"basisNote":"The label in the reference list describes a capsule and its coat (ammonium hydroxide, iron oxide, colloidal silica, dibutyl sebacate, ethylcellulose), not a tablet. It cannot support a tablet formula. The percentages are the tool’s own starting range for a 100 mg tablet."},{"id":"celecoxib","label":"Celecoxib 200 mg capsule","form":"Tablet, film coated — Wet granulation with SLS in the granulating liquid, or direct compression with a surfactant in the blend","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain for tablets; the capsule is not coated","API":"Celecoxib, 200 mg per capsule","Excipient grade":"MCC PH102; Povidone K30","Manufacturing process":"Wet granulation with SLS in the granulating liquid, or direct compression with a surfactant in the blend"},"assumptions":["47.6 / 21.4 / 19.0 / 6.0 / 3.6 / 1.2 / 1.2 is this tool’s range for a 200 mg capsule fill of 420 mg. The label states no quantities.","Celecoxib is practically insoluble in water. The SLS in this fill is a wetting agent, not a lubricant; without it the fill wets too slowly to dissolve.","The MDPI paper the record cites studies nanoformulations, a different technology from this powder fill."],"values":[["Celecoxib","Active",44.4,200.0],["Lactose monohydrate","Diluent",40.0,180.0],["Croscarmellose sodium","Disintegrant",6.7,30.0],["Povidone K30","Binder",5.6,25.0],["Sodium lauryl sulfate","Wetting agent",2.2,10.0],["Magnesium stearate","Lubricant",1.1,5.0]],"documents":[{"title":"CELECOXIB — 200 mg capsule, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2023-08-24","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00e67d5e-df6f-4dfd-8c2d-a001c8a99af0","accessed":"2026-12-21"}],"basisNote":"The label describes celecoxib capsules: croscarmellose sodium, lactose monohydrate, magnesium stearate, povidone and sodium lauryl sulfate, with no quantities. The composition stored here is the tablet; the capsule fill lives in the capsule module with its own numbers. The percentages are the tool’s own starting range for the tablet."},{"id":"esomeprazole","label":"Esomeprazole magnesium trihydrate 20 mg capsule","form":"Tablet, gastro-resistant (enteric coated) — Drug layering onto sugar spheres in a fluid bed, subcoat, enteric coat, then fill into hard capsules","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, gastro-resistant (enteric coated); HPMC subcoat then methacrylic acid-ethyl acrylate copolymer (pellets coated, not the capsule)","API":"Esomeprazole magnesium trihydrate, 20 mg per capsule","Excipient grade":"Sugar spheres (20/25 mesh)","Manufacturing process":"Drug layering onto sugar spheres in a fluid bed, subcoat, enteric coat, then fill into hard capsules"},"assumptions":["10.4 / 65.3 / 1.9 / 3.7 / 13.1 / 1.4 / 2.8 / 1.4 is this tool’s range. The label states no quantities.","22.4 mg of esomeprazole magnesium trihydrate carries 20 mg esomeprazole.","The enteric coat is functional. If it fails in the stomach the dose is destroyed, not merely released early."],"values":[["Esomeprazole magnesium trihydrate (22.4 mg delivers 20 mg esomeprazole base)","Active",10.4,22.4],["Sugar spheres (20/25 mesh)","Pellet core",65.3,140.0],["Hypromellose","Binder (drug layering)",1.9,4.0],["Magnesium carbonate","Alkaliniser",3.7,8.0],["Methacrylic acid-ethyl acrylate copolymer","Enteric polymer",13.1,28.0],["Triethyl citrate","Plasticiser",1.4,3.0],["Talc","Anti-tacking",2.8,6.0],["Mono- and diglycerides","Glidant / anti-tacking",1.4,3.0]],"documents":[{"title":"Esomeprazole Magnesium — 20 mg capsule, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2024-07-09","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=009794ae-8199-4176-9dc6-4c5e752d845c","accessed":"2026-12-21"}],"basisNote":"The label names colloidal silicon dioxide, hydroxypropyl cellulose, hypromellose, magnesium carbonate, magnesium oxide, methacrylic acid and ethyl acrylate copolymer, mono and di glycerides, polysorbate 80 and sugar spheres, with no quantities. The percentages are the tool’s own starting range for a 20 mg capsule of 214 mg pellets."},{"id":"pantoprazole","label":"Pantoprazole sodium sesquihydrate 40 mg tablet","form":"Tablet, gastro-resistant (enteric coated) — Wet granulation of the alkaline core, compression, then enteric coating","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, gastro-resistant (enteric coated); Methacrylic acid-ethyl acrylate copolymer (enteric), about 8-12% weight gain, optionally over a subcoat","API":"Pantoprazole sodium sesquihydrate, 40 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Wet granulation of the alkaline core, compression, then enteric coating"},"assumptions":["17.9 / 39.7 / 23.8 / 7.9 / 5.9 / 3.2 / 1.6 is this tool’s range. The label states no quantities.","45.2 mg of pantoprazole sodium sesquihydrate carries 40 mg pantoprazole.","Sodium carbonate is the alkaliniser that protects the drug in the tablet core; removing it is not a cosmetic change."],"values":[["Pantoprazole sodium sesquihydrate (45.2 mg delivers 40 mg pantoprazole base)","Active",17.9,45.2],["Mannitol","Diluent",39.7,100.0],["MCC PH102","Diluent / dry binder",23.8,60.0],["Crospovidone","Disintegrant",7.9,20.0],["Sodium carbonate","Alkaliniser",5.9,15.0],["Talc","Glidant / anti-tacking",3.2,8.0],["Calcium stearate","Lubricant",1.6,4.0]],"documents":[{"title":"Pantoprazole sodium delayed-release — 40 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2025-09-08","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0502f935-af7a-4f1e-8c3e-29e20647c885","accessed":"2026-12-21"}],"basisNote":"The label names calcium stearate, crospovidone, hypromellose, iron oxides, mannitol, methacrylic acid-ethyl acrylate copolymer, polyethylene glycol, silicon dioxide, sodium carbonate, sucrose, talc and triethyl citrate, with no quantities. The percentages are the tool’s own starting range for a 40 mg gastro-resistant tablet."},{"id":"rosuvastatin","label":"Rosuvastatin calcium 10 mg tablet","form":"Tablet, film coated — Direct compression","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain, pigmented for light protection","API":"Rosuvastatin calcium, 10 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Direct compression"},"assumptions":["6.1 / 40.7 / 29.1 / 17.5 / 4.7 / 1.0 / 1.0 is this tool’s range. The label states no quantities.","10.4 mg of rosuvastatin calcium carries 10 mg rosuvastatin.","The AJPCR paper the record cites studies solid lipid nanoparticles, not a tablet. It cannot support these percentages."],"values":[["Rosuvastatin calcium (10.4 mg delivers 10 mg rosuvastatin base)","Active",6.1,10.4],["Lactose monohydrate","Diluent",40.7,70.0],["MCC PH102","Diluent / dry binder",29.1,50.0],["Dibasic calcium phosphate, dihydrate","Diluent",17.5,30.0],["Crospovidone","Disintegrant",4.7,8.0],["Colloidal silicon dioxide","Glidant",1.0,1.7],["Magnesium stearate","Lubricant",1.0,1.7]],"documents":[{"title":"Rosuvastatin calcium — 10 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2026-07-17","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=033d8c8f-bbe9-96b5-fd53-cb0ef929857a","accessed":"2026-12-21"}],"basisNote":"The label names crospovidone, dibasic calcium phosphate dihydrate, iron oxides, hypromellose, lactose monohydrate, magnesium stearate, microcrystalline cellulose, titanium dioxide and triacetin, with no quantities. The percentages are the tool’s own starting range for a 10 mg tablet."},{"id":"simvastatin","label":"Simvastatin 20 mg tablet","form":"Tablet, film coated — Wet granulation or direct compression, with the antioxidant in the granulating liquid","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain","API":"Simvastatin, 20 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Wet granulation or direct compression, with the antioxidant in the granulating liquid"},"assumptions":["8.1 / 36.3 / 24.2 / 24.2 / 3.2 / 2.0 / 0.8 / 0.1 / 1.0 is this tool’s range. The label states no quantities.","Simvastatin oxidises; the ascorbic acid, citric acid and BHA in this record are there for that, and the label lists the first two but not BHA.","Simvastatin is a lactone prodrug. Alkaline excipients open the ring and destroy it, which is why none appear here."],"values":[["Simvastatin","Active",8.1,20.0],["Lactose monohydrate","Diluent",36.3,90.0],["MCC PH102","Diluent / dry binder",24.2,60.0],["Pregelatinised starch","Diluent / binder",24.2,60.0],["Hydroxypropyl cellulose","Binder",3.2,8.0],["Ascorbic acid","Antioxidant",2.0,5.0],["Citric acid","Antioxidant synergist / pH control",0.8,2.0],["Butylated hydroxyanisole","Antioxidant",0.1,0.2],["Magnesium stearate","Lubricant",1.0,2.5]],"documents":[{"title":"SIMVASTATIN — 20 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2026-02-26","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00896fff-081d-4553-be8c-1999a8a73dda","accessed":"2026-12-21"}],"basisNote":"The label names ascorbic acid, citric acid, hydroxypropyl cellulose, hypromellose, iron oxides, lactose monohydrate, magnesium stearate, microcrystalline cellulose, pregelatinised starch, talc and titanium dioxide, with no quantities. The percentages are the tool’s own starting range for a 20 mg tablet."},{"id":"cetirizine","label":"Cetirizine hydrochloride 10 mg tablet","form":"Tablet, film coated — Direct compression","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain","API":"Cetirizine hydrochloride, 10 mg per tablet","Excipient grade":"MCC PH102; Povidone K30","Manufacturing process":"Direct compression"},"assumptions":["7.7 / 61.9 / 15.5 / 11.6 / 2.3 / 1.0 is this tool’s range. The label states no quantities.","Cetirizine is dosed as the hydrochloride here: 10 mg of the salt is the label claim.","The label product is a film-coated tablet; the coat is not in the percentages shown."],"values":[["Cetirizine hydrochloride (the 10 mg claim is the salt, not the free base)","Active",7.7,10.0],["Lactose monohydrate","Diluent",61.9,80.0],["Maize starch","Diluent / disintegrant",15.5,20.0],["MCC PH102","Diluent / dry binder",11.6,15.0],["Povidone K30","Binder",2.3,3.0],["Magnesium stearate","Lubricant",1.0,1.3]],"documents":[{"title":"All Day Allergy Relief — 10 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2023-12-15","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0643ea78-9709-8526-e063-6394a90a227b","accessed":"2026-12-21"}],"basisNote":"The label names corn starch, hypromellose, lactose monohydrate, magnesium stearate, polyethylene glycol, povidone and titanium dioxide, with no quantities. The percentages are the tool’s own starting range for a 10 mg tablet."},{"id":"desloratadine","label":"Desloratadine 5 mg tablet","form":"Tablet, film coated — Direct compression","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-21","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, film coated; Opadry (HPMC) 2-3% weight gain, blue","API":"Desloratadine, 5 mg per tablet","Excipient grade":"MCC PH102","Manufacturing process":"Direct compression"},"assumptions":["3.1 / 55.9 / 31.1 / 5.0 / 2.5 / 1.2 / 1.2 is this tool’s range. No document here states those numbers, and the label does list its excipients — microcrystalline cellulose, pregelatinized starch, croscarmellose sodium, talc, zinc stearate and FD&C Blue #2 — and states no quantities.","At 5 mg the API is 3.1% of the tablet; blend uniformity, not compression, is the failure mode to watch.","The Acta Pharmaceutica paper the record cites is paywalled (403) and was not read."],"values":[["Desloratadine","Active",3.14,5.0],["MCC PH102","Diluent / dry binder",56.6,90.0],["Pregelatinised starch","Diluent / binder",31.45,50.0],["Croscarmellose sodium","Disintegrant",5.03,8.0],["Talc","Glidant / antiadherent",2.52,4.0],["Zinc stearate","Lubricant",1.26,2.0]],"documents":[{"title":"Desloratadine — 5 mg tablet, US prescribing information (inactive ingredients)","publisher":"U.S. Food and Drug Administration, DailyMed label via openFDA","edition":"Label effective 2025-07-10","locator":"§11 Description — inactive ingredients (electronic label, no page numbers)","table":"","doi":"","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0fe374d0-c14b-4102-b568-eb79165fc7ef","accessed":"2026-12-21"}],"basisNote":"The label copy I retrieved carries no inactive-ingredient list for the tablet, so the record rests on the label as a dose-form reference only and states nothing about excipients. The percentages are the tool’s own starting range for a 5 mg tablet."},{"id":"telmisartan","label":"Telmisartan 20 mg mouth dissolving tablet","form":"Tablet, mouth dissolving — dry granulation, uncoated","sourceType":"published","verification":"self-checked","reviewedBy":"agent extraction, table checked by the user","lastReviewed":"2026-12-22","reviewPolicyDays":365,"applicability":{"Dosage form":"Mouth dissolving tablet, 200 mg, uncoated","API":"Telmisartan, 20 mg per tablet","Excipient grade":"Avicel PH 102 microcrystalline cellulose","Manufacturing process":"Dry granulation (the paper's method A); direct compression also described"},"assumptions":["The paper's Table 5 prints nine formulations, T1-T9, as milligrams per tablet. This record is column T1 only: 20 / 149 / 5 / 5 / 3 / 2 / 10 / 2 / 4 mg, which sums to the stated 200 mg.","The table heads its amount column 'Ingredients(mg/ml)'. That cannot be right for a tablet; every figure is read as milligrams per tablet, which is what the total closes on.","The paper does not name its optimised batch on this page. The abstract reports 98.20% release in 15 minutes from 'the optimized formulation' without saying which column, and the full text is not reachable from this network (Zenodo returns 403). This record does not claim to be the optimised batch.","Each row's band is the span the paper's own nine formulations use for that ingredient, not a guideline band."],"document":{"title":"Formulation and Evaluation of Mouth Dissolving Tablet of Telmisartan","publisher":"World Journal of Pharmaceutical Research","edition":"Vol. 15, Issue 1, 2026 (published 16 January 2026)","locator":"p.1272 (page 8 of 20 in the PDF)","table":"Table 5: Composition of Formulation for Telmisartan Fast Dissolving Tablet","doi":"10.5281/zenodo.18267405","url":"https://doi.org/10.5281/zenodo.18267405","accessed":"2026-12-22"},"values":[["Telmisartan","Active",10.0,20.0],["Microcrystalline cellulose USP-NF (Avicel PH 102)","Diluent",74.5,149.0],["Crospovidone","Disintegrant",2.5,5.0],["Arginine","Alkaliniser",2.5,5.0],["Sodium lauryl sulphate","Wetting agent",1.5,3.0],["Menthol","Taste mask / flavouring",1.0,2.0],["Sodium saccharin","Sweetener",5.0,10.0],["Talc","Glidant",1.0,2.0],["Magnesium stearate USP-NF","Lubricant",2.0,4.0]]},{"id":"lacosamide-gr","label":"Lacosamide 100 mg gastro-retentive floating tablet","form":"Tablet, floating — direct compression, uncoated","sourceType":"published","verification":"self-checked","reviewedBy":"agent extraction, table checked by the user","lastReviewed":"2026-12-22","reviewPolicyDays":365,"applicability":{"Dosage form":"Floating (gastro-retentive) tablet, 350 mg, uncoated","API":"Lacosamide, 100 mg per tablet","Excipient grade":"HPMC K15M; Kollidon SR","Manufacturing process":"Direct compression; wet granulation with PVP K-30 in isopropyl alcohol where flow was poor"},"assumptions":["The paper's Table 1 prints nine formulations, LGT1-LGT9, as milligrams per tablet. This record is column LGT8: 100 / 75 / 15 / 50 / 55 / 45 / 5 / 5 mg, which sums to the stated 350 mg.","The paper names LGT8 as its optimised batch: 99.34% release at 12 hours, 8-second floating lag time.","The table prints the API as 'Locosamide'. The record carries Lacosamide and the row notes the source's spelling.","Each row's band is the span the paper's own nine formulations use for that ingredient, not a guideline band."],"document":{"title":"Formulation and Evaluation of Lacosamide Loaded Gastro-Retentive Drug Delivery System","publisher":"International Journal of Pharmacy and Analytical Research (IJPAR)","edition":"Vol. 15, Issue 1, 2026, 211-220 (published 21 February 2026)","locator":"p.213 (page 3 of the PDF)","table":"Table No: 1 Formulation table for Lacosamide Floating Tablet","doi":"10.61096/ijpar.v15i1.1074","url":"https://doi.org/10.61096/ijpar.v15i1.1074","accessed":"2026-12-22"},"values":[["Lacosamide","Active",28.57,100.0],["Microcrystalline cellulose","Diluent",21.43,75.0],["Povidone K-30","Binder",4.29,15.0],["Hypromellose K15M","Release-controlling polymer",14.29,50.0],["Kollidon SR","Release-controlling polymer",15.71,55.0],["Sodium bicarbonate","Alkaliniser / gas former",12.86,45.0],["Citric acid","Acidifier",1.43,5.0],["Magnesium stearate","Lubricant",1.43,5.0]]},{"id":"lacosamide-sr","label":"Lacosamide 100 mg sustained-release tablet","form":"Tablet, film coated — wet granulation","sourceType":"published","verification":"self-checked","reviewedBy":"agent extraction, table checked by the user","lastReviewed":"2026-12-22","reviewPolicyDays":365,"applicability":{"Dosage form":"Sustained-release tablet, 204 mg, film coated","API":"Lacosamide, 100 mg per tablet","Excipient grade":"Ethylcellulose std 7 FP; spray-dried lactose","Manufacturing process":"Wet granulation, compression, film coat"},"assumptions":["The paper's Table 1 prints four formulations as milligrams per tablet. This record is column 1: 100 / 40 / 18 / absent / 35 / 3 / 2 / 6 mg, which sums to the stated 204 mg.","Ethylcellulose std 7 is absent in column 1 and the table shows it as a dash, not a zero. The record carries an 'absent' row rather than a 0 mg weighed amount.","Each row's band is the span the paper's own four formulations use for that ingredient, not a guideline band."],"document":{"title":"Preparation of Lacosamide Sustained-release Tablets and Their Pharmacokinetics in Beagles and Mini-pigs","publisher":"Bulletin of the Korean Chemical Society","edition":"Vol. 35, No. 2, 2014, 557-561","locator":"p.558 (page 2 of 5 in the PDF)","table":"Table 1. Lacosamide sustained release tablet formulations","doi":"10.5012/bkcs.2014.35.2.557","url":"https://doi.org/10.5012/bkcs.2014.35.2.557","accessed":"2026-12-22"},"values":[["Lacosamide","Active",49.02,100.0],["Spray-dried lactose","Diluent",19.61,40.0],["Povidone K30","Binder",8.82,18.0],["Ethylcellulose std 7","Rate-controlling polymer",0.0,0.0],["Ethylcellulose std 7 FP","Rate-controlling polymer",17.16,35.0],["Colloidal silicon dioxide","Glidant",1.47,3.0],["Magnesium stearate","Lubricant",0.98,2.0],["Opadry 03B52165","Coating",2.94,6.0]]},{"id":"aescin-deas-gel","label":"Aescin with diethylamine salicylate gel","form":"Topical gel, aqueous, uncoated","sourceType":"starting-range","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-22","reviewPolicyDays":365,"applicability":{"Dosage form":"Topical aqueous gel, 100 g batch, target pH 7.0","API":"Aescin 1.0% w/w with diethylamine salicylate 5.0% w/w","Excipient grade":"Carbopol 980 NF; polysorbate 80","Manufacturing process":"Hydrate and neutralise the carbomer, then disperse the APIs in the glycol and alcohol phase"},"assumptions":["No published quantitative formula for this product was found, so every percentage except the carbomer's is this tool's starting proposal and each row says so. The carbomer's 0.80% sits inside two cited bands for its use: 0.5-2.0% as a gelling agent (Handbook of Pharmaceutical Excipients, 6th ed., p.111 Table I) and 0.5-3.0% for topical gels from the polymer's manufacturer (Lubrizol, document 20-237402, Table 1). No other number in the composition is a document's number.","The checks are arithmetic on those levels plus three cited facts: the manufacturer's statement that electrolytes reduce viscosity and clarity in carbomer systems, the measured critical micelle concentration of aescin (0.32-0.38 mM), and the pKa of salicylic acid (2.97).","The tool does not convert the aescin percentage to a molar concentration, because that needs the molecular weight of the aescin grade and aescin is a mixture of saponins.","The tool predicts no viscosity, no clarity, no shelf life and no degradation rate, and says so on the card."],"basisNote":"No published quantitative formula for this product was found: the percentages are this tool's starting proposal except the carbomer's 0.80%, which sits inside two cited bands for a topical gelling agent. No document states this composition as a formula.","documents":[{"name":"Lubrizol Life Science Health, Excipient Formulation and Processing Guide for Oral Liquid and Topical Dosage Forms, 20-237402, (c) 2020","url":"https://media.lubrizol.com/-/media/project/lubrizol-corporation/lubrizol/master-site/health/documents/literature/excipients-for-liquid-and-semisolid-dosage-forms.pdf"},{"name":"Self-Assembly of the Bio-Surfactant Aescin in Solution, Colloids and Interfaces 2019, 3(2), 47","doi":"10.3390/colloids3020047","url":"https://www.mdpi.com/2504-5377/3/2/47"},{"name":"Eastman Chemical Company, technical data sheet, diethylamine","url":"https://productcatalog.eastman.com/tds/ProdDatasheet.aspx?pn=diethylamine"}],"values":[["Aescin","Active",1.0,1.0],["Diethylamine salicylate","Active",5.0,5.0],["Carbomer (Carbopol 980 NF)","Thickener",0.8,0.8],["Propylene glycol","Co-solvent / humectant",5.0,5.0],["Ethanol (96% grade)","Solvent / preservative aid",10.0,10.0],["Polysorbate 80","Solubiliser / surfactant",0.5,0.5],["Sodium hydroxide","pH adjuster",0.4,0.4],["Purified water","Vehicle (remainder)",77.3,77.3]]},{"id":"berberine-500","label":"Berberine 500 mg film-coated tablet (salt form not stated by the document)","form":"Tablet, film coated - Dry granulation by roller compaction, 19 x 9 mm oblong","sourceType":"published","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-23","reviewPolicyDays":365,"document":{"title":"WO 2019/024949 A1 / EP 3661508 B1 - Manufacturing method of oral dosage form containing berberine","publisher":"ProMedCs Praha a.s.; WO published 2019-02-07, EP granted 2024-05-22, via Google Patents and the EPO publication server","edition":"WO 2019/024949 A1","locator":"Example 1, Table 1 (EP [0042]-[0043])","table":"Table 1 - composition per tablet, milligrams","doi":"","url":"https://patents.google.com/patent/WO2019024949A1/en","accessed":"2026-12-23"},"applicability":{"Dosage form":"Film-coated tablet, 19 x 9 mm oblong, 936 mg coated","API":"'Berberine', 500 mg per tablet. The document does not say whether this is free base or a salt, and this record does not decide it.","Excipient grade":"SMCC 90; colloidal anhydrous silica (Aerosil); croscarmellose sodium; magnesium stearate; Opadry II 57220037 yellow","Manufacturing process":"Roller compaction at 30 bar, roller gap 1.6 mm, sieves 1.6 and 0.8 mm, compression, film coat from a 15% suspension"},"assumptions":["Every row is Table 1 of the patent, printed in milligrams per tablet and used as printed.","The core weight the table prints is 900.0 mg and the coated weight 936.0 mg; both are the document's figures and the rows add up to them.","The active is printed as 'Berberine'. The claims allow the free base or any pharmaceutically acceptable salt; the example does not choose between them."],"values":[["Berberine","Active",53.42,500.0],["Silicified microcrystalline cellulose (SMCC 90)","Filler",35.52,332.5],["Colloidal anhydrous silica (Aerosil)","Glidant",2.88,27.0],["Croscarmellose sodium","Disintegrant",2.0,18.0],["Magnesium stearate","Lubricant",2.4,22.5],["Opadry II 57220037 yellow","Coating",3.85,36.0]],"basisNote":"Table 1 of the patent is read directly and its rows are complete. The one place the document does not hold together is the disintegrant: Table 1 prints 18.00 mg, which is what its own core weight sums to, while the description and the Example 5 comparative table print 9 mg. Both figures are shown on the card.","docConflicts":[{"what":"Croscarmellose sodium","a_label":"Table 1","a":"18.00 mg per tablet, the figure its own 900.0 mg core adds up to","b_label":"Example 5, Table 11 (comparative)","b":"9.00 mg per tablet, in a comparative example the patent itself says is not part of the invention","effect":"The record's row carries Table 1's 18.00 mg. Both figures are printed here."},{"what":"Disintegrant percentage","a_label":"Table 1 prints","a":"2.0%","b_label":"at the table's own denominator","b":"1.92% - 18 mg of the 936 mg coated tablet, which is how every other row in the table is calculated","effect":"The record’s row carries the table’s printed 2.0% and the table’s printed 18.00 mg, and the total line on the card shows what the printed column adds up to. Neither figure is rescaled."}],"docConflictHead":"The document's own figures, and which is which","docConflictTail":"Both figures are printed; nothing is averaged and neither is picked."},{"id":"berberine-100-marketed","label":"Berberine hydrochloride 100 mg tablet (marketed, China)","form":"Tablet, uncoated - process not stated on the label","sourceType":"published","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-23","reviewPolicyDays":365,"document":{"title":"盐酸小檗碱片 - berberine hydrochloride tablets, approved label, 国药准字 H44021349","publisher":"Shenzhen Gaozhuo Pharmaceutical Co., Ltd.; label revised 2010-09-30; standard ChP 2010 edition part II","edition":"Label revised 2010-09-30","locator":"成份 (composition) line","table":"Composition line - three ingredients and their amounts","doi":"","url":"http://www.gaozhuo.com/display-6.html","accessed":"2026-12-23"},"applicability":{"Dosage form":"Uncoated tablet; the label lists no coating","API":"Berberine hydrochloride, 100 mg per tablet","Excipient grade":"Starch; magnesium stearate","Manufacturing process":"Not stated on the label. This record does not guess one."},"assumptions":["The label prints three ingredients and three amounts: berberine hydrochloride 100 mg, starch 47.5 mg, magnesium stearate 1.4 mg.","It prints no tablet weight and lists no coating, so the 148.9 mg tablet weight is this tool's arithmetic on those three rows.","No process is stated, and none is claimed here."],"values":[["Berberine hydrochloride (the 100 mg is the salt, not the base)","Active",67.16,100.0],["Starch","Filler",31.9,47.5],["Magnesium stearate","Lubricant",0.94,1.4]],"basisNote":"The label is complete as printed: three ingredients, three amounts, no weight and no process. The tablet weight on this record is arithmetic, and the card says so."},{"id":"berberine-300","label":"Berberine hydrochloride 300 mg film-coated tablet","form":"Tablet, film coated - Wet granulation, aqueous film coat","sourceType":"published","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-23","reviewPolicyDays":365,"document":{"title":"CN 103301084 B - Berberine hydrochloride tablet and preparation method thereof","publisher":"Northeast Pharmaceutical Group Shenyang No.1 Pharmaceutical Co., Ltd.; granted 2015-03-18, application 2013-05-30","edition":"Granted patent CN103301084B","locator":"Examples 1 to 4, batch compositions in grams per 300 g berberine hydrochloride","table":"Examples 1-4 composition tables","doi":"","url":"https://patents.google.com/patent/CN103301084B/en","accessed":"2026-12-23"},"applicability":{"Dosage form":"Film-coated tablet","API":"Berberine hydrochloride, 300 mg per tablet","Excipient grade":"Starch; microcrystalline cellulose; crospovidone (PVPP); polysorbate 80; magnesium stearate; hypromellose (2% solution); Opadry; triethyl citrate; glyceryl monostearate","Manufacturing process":"Wet granulation, dry 50-90 C, granulate, blend with extra-granular disintegrant and lubricant, compress, aqueous film coat"},"assumptions":["Every quantified row is Example 1 of the patent, printed in grams per batch of 1000 tablets and read here as milligrams per tablet.","The binder is a 2% hypromellose solution in an amount the patent does not state. It therefore has no row with a mass, and the quantified rows do not add up to the tablet weight.","The patent says the core was designed at 315 to 380 mg; the quantified rows add to 364.8 mg before binder solids."],"values":[["Berberine hydrochloride","Active",77.96,300.0],["Starch","Filler",5.2,20.0],["Microcrystalline cellulose","Filler",6.5,25.0],["Crospovidone (PVPP)","Disintegrant",3.9,15.0],["Polysorbate 80","Surfactant",0.21,0.8],["Magnesium stearate","Lubricant",1.04,4.0],["Opadry","Coating",4.68,18.0],["Triethyl citrate","Plasticiser",0.39,1.5],["Glyceryl monostearate","Anti-tacking agent",0.08,0.3],["Polysorbate 80 (coating)","Coating additive",0.05,0.2]],"basisNote":"Example 1 is read directly. The record prints the patent's own gap: the binder is a 2% hypromellose solution in an unquantified amount, so the row sum is not the tablet weight and no tablet weight is claimed.","docConflicts":[{"what":"Hypromellose binder","a_label":"Example 1 prints","a":"a 2% hypromellose solution, in an appropriate amount","b_label":"Quantified","b":"nowhere in the patent - no mass, no volume, no solids figure","effect":"The tablet weight is therefore unknown. The percentages on this record are shares of the quantified rows only, and the record says so on every row."},{"what":"The other three examples","a_label":"Example 2","a":"berberine hydrochloride 300, lactose 10, pregelatinised starch 25, CMS-Na 24, polysorbate 80 1, colloidal silica 5, Opadry 18.7, triethyl citrate 1, glyceryl monostearate 0.2, polysorbate 80 (coating) 0.1 mg; core 365 mg, coated 385 mg","b_label":"Examples 3 and 4","b":"Example 3: berberine 300, pregelatinised starch 35, PVPP 20, polysorbate 80 0.8, talc 9, Opadry 20 mg (core 364.8, coated 384.8). Example 4: berberine 300, starch 15, MCC 20, CMS-Na 24, magnesium stearate 5, polysorbate 80 1, Opadry 20 mg (core 365, coated 385).","effect":"Listed as alternates on this record, not built as three more records."}],"docConflictHead":"What the document prints, and what it leaves open","docConflictTail":"Every figure below is the document's; the gap is the document's too."},{"id":"berberine-combo","label":"Berberine combination tablet, four actives (EP 3117825 A1, Example 1)","form":"Tablet - process not stated in the example","sourceType":"published","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-23","reviewPolicyDays":365,"document":{"title":"EP 3117825 A1 - Oral formulation comprising berberine and Morus alba extract","publisher":"European Patent Office; published 2017-01-18, application later withdrawn","edition":"EP 3117825 A1","locator":"Example 1, tablets for oral use","table":"Example 1 composition, milligrams per tablet","doi":"","url":"https://data.epo.org/publication-server/rest/v1.2/publication-dates/20170118/patents/EP3117825NWA1/document.html","accessed":"2026-12-23"},"applicability":{"Dosage form":"Tablet","API":"Four actives: berberine chloride 320 mg, Morus alba extract 300 mg, red yeast rice 30 mg, policosanol 5.5 mg","Excipient grade":"Microcrystalline cellulose; carboxymethylcellulose; crospovidone; silicon dioxide; magnesium stearate","Manufacturing process":"Not stated in the example"},"assumptions":["Every row is Example 1 as printed, in milligrams per tablet.","The example prints a 900 mg tablet; its rows add to 899.5 mg. Both figures are on the card.","Claim 1 requires folic acid as an active principle; Example 1 contains none.","The application was withdrawn and no product was marketed."],"values":[["Berberine chloride","Active",35.56,320.0],["Red yeast rice","Active",3.33,30.0],["Morus alba extract","Active",33.33,300.0],["Policosanol","Active",0.61,5.5],["Microcrystalline cellulose","Diluent",19.44,175.0],["Carboxymethylcellulose","Binder",2.78,25.0],["Crospovidone","Disintegrant",3.33,30.0],["Silicon dioxide","Glidant",0.89,8.0],["Magnesium stearate","Lubricant",0.67,6.0]],"basisNote":"Example 1 is read directly. The document does not hold together in two places - the printed weight against its own rows, and claim 1 against the example - and the card prints both sides of each.","docConflicts":[{"what":"Tablet weight","a_label":"Example 1 prints","a":"900 mg","b_label":"Its own rows add to","b":"899.5 mg (arithmetic)","effect":"Both are printed; neither is corrected to the other."},{"what":"Folic acid","a_label":"Claim 1 requires","a":"folic acid as one of the active principles, making a five-active formulation","b_label":"Example 1 contains","b":"four actives and no folic acid","effect":"The card describes the example as a four-active tablet, and does not add a fifth active the document does not print."}],"docConflictHead":"What the document states, and where it does not hold together","docConflictTail":"Both sides of each are printed; nothing is averaged and neither is picked."},{"id":"paracetamol","label":"Paracetamol 500 mg tablet, direct compression (BASF formula No. 1)","form":"Tablet, uncoated - direct compression, 12 mm, 25-30 kN","sourceType":"published","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-23","reviewPolicyDays":365,"document":{"title":"Generic Drug Formulations - Paracetamol Tablets (500 mg), formula No. 1","publisher":"BASF, via the formulation collection hosted at phexcom.cn","edition":"Generic Drug Formulations, paracetamol 500 mg tablets, No. 1","locator":"Paracetamol Tablets (500 mg), formula No. 1, with its properties table","table":"Formula No. 1 - composition per tablet, milligrams; properties table (diameter, hardness, disintegration, friability, dissolution)","doi":"","url":"http://www.phexcom.cn/UploadFiles/200811393325184.pdf","accessed":"2026-12-23"},"applicability":{"Dosage form":"Uncoated 12 mm tablet, direct compression at 25-30 kN","API":"Paracetamol, crystalline, 500 mg per tablet - the document's own strength","Excipient grade":"Avicel PH102; Kollidon VA 64; Kollidon CL; magnesium stearate sieved at 200 micrometre; Aerosil 200","Manufacturing process":"Direct compression: lubricant through a 200 micrometre sieve, everything else through 0.8 mm, 25-30 kN"},"assumptions":["Every row is formula No. 1 of the document, printed in milligrams per tablet and used as printed.","The document prints the tablet weight as 699 mg. Its rows add to 700 mg. Both are shown and neither is corrected.","The formula table on this card adds up to 700 mg because that is the sum of the printed rows; the 699 mg is the document's own weight for the tablet it made.","Dissolution, hardness, disintegration and friability are the document's measured values for its own trial batch."],"values":[["Paracetamol, crystalline","Active",71.43,500.0],["Microcrystalline cellulose (Avicel PH102)","Diluent",19.57,137.0],["Copovidone (Kollidon VA 64)","Dry binder",5.0,35.0],["Crospovidone (Kollidon CL)","Disintegrant",3.0,21.0],["Magnesium stearate","Lubricant",0.43,3.0],["Colloidal silicon dioxide (Aerosil 200)","Glidant",0.57,4.0]],"basisNote":"Formula No. 1 is read directly and completely: six rows, all quantified, at the document's own 500 mg strength. The only figure that does not agree with itself is the tablet weight, printed 699 mg against a 700 mg row sum.","docConflicts":[{"what":"Tablet weight","a_label":"The document prints","a":"699 mg","b_label":"Its own rows add to","b":"700 mg (arithmetic)","effect":"699 mg is the document's figure for the tablet it made; 700 mg is what its recipe adds up to. Both are printed here and neither replaces the other."},{"what":"No. 1 against No. 2 of the same document","a_label":"No. 1 (this record)","a":"copovidone 35 mg, crospovidone 21 mg, no PEG; dissolution 84% at 10 minutes, 98% at 30, hardness 60 N, disintegration 6 min, friability 0.7%","b_label":"No. 2","b":"copovidone 20 mg, crospovidone 15 mg, PEG 6000 15 mg; dissolution 73% at 10 minutes, 86% at 30, hardness 87 N, disintegration 1 min, friability 0.4%","effect":"The two differ in binder and disintegrant levels and in the PEG; No. 2 is harder, disintegrates faster and releases more slowly at ten minutes. Both are the document's own figures."}],"docConflictHead":"The document's own figures, and which is which","docConflictTail":"Both figures are printed; nothing is averaged and neither is picked."},{"id":"letrozole","label":"Letrozole 2.5 mg tablet, silicified microcrystalline cellulose direct compression","form":"Tablet, film coated - direct compression","sourceType":"published","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-23","reviewPolicyDays":365,"document":{"title":"CN 107737112 B - Letrozole tablet and preparation method thereof","publisher":"Chinese granted patent, via Google Patents","edition":"CN 107737112 B (granted)","locator":"Example 1, prescription table (percent by weight)","table":"Example 1 composition table, % by weight","doi":"","url":"https://patents.google.com/patent/CN107737112B/en","accessed":"2026-12-23"},"applicability":{"Dosage form":"Film-coated tablet, direct compression, 2 to 6% weight gain coat","API":"Letrozole, 1.0% w/w - the 2.5 mg label claim is the marketed strength and the arithmetic that follows from it","Excipient grade":"Silicified microcrystalline cellulose; lactose monohydrate; pregelatinised starch; sodium carboxymethyl starch (CMS-Na); magnesium stearate","Manufacturing process":"Drug micronised to D(v,0.9) not more than 60 micrometre; 80 mesh sieves; dry blend 30 min; magnesium stearate 15 min; direct compression; film coat"},"assumptions":["Every row is Example 1 of the patent, printed as percentages by weight and used as printed.","The patent prints no tablet weight and no strength. 250 mg is this tool's arithmetic from the 2.5 mg dose at 1.0% w/w, and every mass on the record follows from it.","Example 1's disintegrant sits at 2.0% while the patent's description gives 2 to 8% with 6% preferred. Both are shown."],"values":[["Letrozole","Active",1.0,2.5],["Silicified microcrystalline cellulose (SMCC)","Diluent / carrier",20.0,50.0],["Lactose monohydrate","Filler",70.0,175.0],["Pregelatinised starch","Binder",5.0,12.5],["Sodium carboxymethyl starch (CMS-Na)","Disintegrant",2.0,5.0],["Magnesium stearate","Lubricant",2.0,5.0]],"basisNote":"Example 1 is read directly and completely: six rows, all as percentages. No mass and no tablet weight is printed, so every milligram on the card is this tool's arithmetic and the card says so.","massesFromTool":true,"docConflicts":[{"what":"Disintegrant level","a_label":"Example 1 prints","a":"2.0% w/w","b_label":"The patent's description gives","b":"2 to 8% w/w, 6% preferred","effect":"The example sits at the bottom of the patent's own range. Both are printed; the record uses the example."}],"docConflictHead":"What the document states, and where the example sits","docConflictTail":"Both are printed; nothing is averaged and neither is picked."},{"id":"metronidazole-200","label":"Metronidazole 200 mg tablet, reference batch formula (500 mg tablet)","form":"Tablet, uncoated - wet granulation","sourceType":"published","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-23","reviewPolicyDays":365,"document":{"title":"Performance Evaluation of Maize Starch as a Multifunctional Excipient in Metronidazole Tablet Formulation","publisher":"Ars Pharmaceutica, University of Granada","edition":"Ars Pharmaceutica (revistaseug.ugr.es), article 9289","locator":"Table 1, batch II (reference formula)","table":"Table 1 - batch compositions and tablet weights","doi":"","url":"https://revistaseug.ugr.es/index.php/ars/en/article/download/9289/8843/30794","accessed":"2026-12-23"},"applicability":{"Dosage form":"Uncoated 500 mg tablet","API":"Metronidazole, 200 mg per tablet","Excipient grade":"Lactose; maize starch; acacia; colloidal silicon dioxide; sodium stearyl fumarate","Manufacturing process":"Wet granulation with acacia as binder, maize starch as disintegrant"},"assumptions":["Every row is Table 1, batch II of the paper, printed as milligrams per tablet.","The document prints a 500 mg tablet weight and its rows add up to 500 mg exactly.","Batch II is used because the paper calls it the reference formula."],"values":[["Metronidazole","Active",40.0,200.0],["Lactose","Diluent",40.0,200.0],["Maize starch","Disintegrant",10.0,50.0],["Acacia","Binder",5.0,25.0],["Colloidal silicon dioxide","Glidant",4.0,20.0],["Sodium stearyl fumarate","Lubricant",1.0,5.0]],"basisNote":"Table 1 batch II is read directly and completely: six rows, all quantified, and they sum to the printed 500 mg tablet weight. Nothing on this card is this tool's arithmetic except the percentages.","docConflicts":[{"what":"The same 200 mg strength in a second document","a_label":"This record (Ars Pharmaceutica, Table 1 batch II)","a":"metronidazole 200, lactose 200, maize starch 50, acacia 25, colloidal silicon dioxide 20, sodium stearyl fumarate 5 mg; 500 mg tablet, all figures printed","b_label":"CN 112007002 A Example 1","b":"metronidazole 200, sucrose 36, dextrin 10, hypromellose 0.48 (from a 2% solution), sodium starch glycolate 2.4, magnesium stearate 0.8 mg; about 249.7 mg per tablet - and the patent prints kilograms per batch, so every milligram there is arithmetic","effect":"Two different 200 mg products from two documents. The patent's formula is listed here as an alternate rather than built as a second record, and its milligram figures are this tool's arithmetic from the batch table."}],"docConflictHead":"What the documents give for this strength","docConflictTail":"Neither is an average of the other and neither replaces the other."},{"id":"atorvastatin-80","label":"Atorvastatin calcium 80 mg tablet, Eudragit solid dispersion (formulation I)","form":"Tablet, uncoated - dry blend with Eudragit, roller compaction","sourceType":"published","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-23","reviewPolicyDays":365,"document":{"title":"US 2009/0226515 A1 - Statin compositions","publisher":"US patent application, via Google Patents","edition":"US 2009/0226515 A1","locator":"Example 1, formulation I (four formulations, I to IV)","table":"Example 1 composition table, mg per tablet, with dissolution at pH 2.2","doi":"","url":"https://patents.google.com/patent/US20090226515A1/en","accessed":"2026-12-23"},"applicability":{"Dosage form":"Uncoated tablet","API":"Atorvastatin calcium 82.9 mg per tablet, the salt carrying an 80 mg atorvastatin claim","Excipient grade":"Eudragit E100; croscarmellose sodium; lactose monohydrate; glyceryl behenate; colloidal silicon dioxide","Manufacturing process":"Dry blend with Eudragit E100, roller compact, crush to granules, blend with glyceryl behenate and silica, compress"},"assumptions":["Every row is Example 1, formulation I, printed in milligrams per tablet.","The column sums exactly to the printed 392.9 mg.","82.9 mg of atorvastatin calcium carries 80.0 mg of atorvastatin at 96.5% acid by mass; the label claim is the acid."],"values":[["Atorvastatin calcium (82.9 mg delivers the 80 mg atorvastatin claim)","Active",21.1,82.9],["Eudragit E100","Solubility enhancer",30.54,120.0],["Croscarmellose sodium","Disintegrant",7.64,30.0],["Lactose monohydrate","Filler",38.18,150.0],["Glyceryl behenate","Lubricant",2.04,8.0],["Colloidal silicon dioxide","Glidant",0.51,2.0]],"basisNote":"Formulation I is read directly and completely: six rows, all printed, summing exactly to the document's 392.9 mg. The three other formulations and the comparative failure are printed beside it.","docConflicts":[{"what":"The four formulations of the same example","a_label":"Formulation I (this record)","a":"Eudragit E100 120.0, croscarmellose 30.0, lactose 150.0, glyceryl behenate 8.0, silica 2.0 mg; 392.9 mg; dissolution at pH 2.2 81% at 10 min, 91% at 60","b_label":"Formulations II, III and IV","b":"II: Eudragit 80.0, croscarmellose 40.0, lactose 120.0, glyceryl behenate 8.1; 333.0 mg; 59% at 10 min. III: Eudragit 160.0, croscarmellose 100.0, lactose 160.0, glyceryl behenate 10.0; 514.9 mg; 81% at 10 min. IV: no Eudragit, croscarmellose 60.0, lactose 280.0, glyceryl behenate 10.0; 434.9 mg; 17% at 10 min","effect":"All four columns sum exactly to their printed totals. IV is the comparative failure the patent draws: with no Eudragit the tablet releases 17% in ten minutes against 81% for I. It is printed as the comparison and is not this record's formula."}],"docConflictHead":"What the document prints, and how the variants compare","docConflictTail":"All four are printed; one is this record and the rest are the comparison."},{"id":"losartan-100","label":"Losartan potassium 100 mg film-coated tablet (compacted core)","form":"Tablet, film coated - compaction then blending","sourceType":"published","verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-23","reviewPolicyDays":365,"document":{"title":"US 2009/0215756 A1 - Losartan potassium tablet","publisher":"US patent application, via Google Patents","edition":"US 2009/0215756 A1","locator":"Table 1 (composition, core and coating) and Table 2 (compaction and blending split)","table":"Table 1 - mg per tablet, core 300.00 and coated 309.05; Table 2 - the same formula split by process step","doi":"","url":"https://patents.google.com/patent/US20090215756A1/en","accessed":"2026-12-23"},"applicability":{"Dosage form":"Film-coated tablet, 300.00 mg core and 309.05 mg coated","API":"Losartan potassium 100.00 mg per tablet - the label claim is the salt","Excipient grade":"Lactose monohydrate; pregelatinised starch; microcrystalline cellulose; magnesium stearate; hypromellose; hydroxypropylcellulose; titanium dioxide; micronised carnauba wax","Manufacturing process":"Compaction step then blending step, as Table 2 splits it, compressed to a 300.00 mg core and coated to 309.05 mg"},"assumptions":["Every row is Table 1 as printed: the core sums exactly to 300.00 mg and the coating adds exactly 9.05 mg.","Table 1 also prints 111 mg of deionised water. It is process water and is excluded from the tablet mass.","Table 2 splits the identical formula between a compaction step and a blending step, and that split is printed on the card.","100 mg of losartan potassium is 91.7 mg of losartan, as the product's SmPC states."],"values":[["Losartan potassium (the 100 mg is the salt, not the free acid)","Active",32.36,100.0],["Microcrystalline cellulose","Diluent",33.98,105.0],["Lactose monohydrate","Diluent",16.5,51.0],["Pregelatinised starch","Binder",13.56,41.9],["Magnesium stearate","Lubricant",0.68,2.1],["Hypromellose","Coating",1.16,3.6],["Hydroxypropylcellulose","Coating",1.16,3.6],["Titanium dioxide","Coating",0.58,1.8],["Micronised carnauba wax","Coating",0.02,0.05]],"basisNote":"Table 1 is read directly and completely, and its two totals close exactly. The water is the only figure on the table that is not tablet mass, and the card says so.","docConflicts":[{"what":"Deionised water","a_label":"Table 1 prints","a":"111.00 mg of deionised water","b_label":"Tablet mass","b":"309.05 mg coated, which excludes it - otherwise the total would read 420.05 mg","effect":"The water is process water and is not part of the tablet."},{"what":"The intra/extragranular split (Table 2)","a_label":"Compaction step","a":"losartan potassium 100.00, microcrystalline cellulose 80.00, pregelatinised starch 31.50, magnesium stearate 0.20 mg","b_label":"Blending step","b":"microcrystalline cellulose 25.00, pregelatinised starch 10.40, magnesium stearate 1.90, lactose monohydrate 51.00 mg","effect":"About 76% of the MCC, 75% of the starch and 10% of the magnesium stearate go into the compaction step. The split is the document's, not an assumption."}],"docConflictHead":"What the document prints, and how the process splits it","docConflictTail":"Both tables are printed; nothing is inferred."},{"id":"valsartan-hctz","label":"Valsartan + hydrochlorothiazide 80/12.5 mg tablet","form":"Tablet, roller compacted","sourceType":"published","document":{"title":"US 6,485,745 B1, Solid oral dosage forms of valsartan (Novartis)","edition":"Granted 26 November 2002; application 09/920,159 filed 1 August 2001","locator":"Example 1, composition table","table":"Example 1","url":"https://patents.google.com/patent/US6485745B1/en","accessed":"2026-12-23"},"verification":"self-checked","reviewedBy":"tool author","lastReviewed":"2026-12-23","reviewPolicyDays":365,"applicability":{"Dosage form":"Tablet, roller compacted, 150.0 mg","API":"Valsartan 80.0 mg with hydrochlorothiazide 12.5 mg per tablet","Excipient grade":"Colloidal anhydrous silica (Aerosil), microcrystalline cellulose (Avicel), crospovidone, magnesium stearate","Manufacturing process":"Roller compaction at 25-65 kN and 1.3-7.5 rpm, then compression at 150 mg"},"assumptions":["The amounts are the patent's Example 1 exactly: 80.0, 12.5, 1.5, 31.5, 20.0 and 4.5 mg, which add to 150.0 mg.","The printed percentages are the patent's own and add to 99.9% because each is rounded to one decimal; the amounts, not the percentages, are the document's statement of the composition.","The excipient bands on the rows are the patent's class ranges for glidant, filler, disintegrant and lubricant, not ranges for this composition."],"basisNote":"","values":[["Valsartan","Active",53.3,80.0],["Hydrochlorothiazide","Active",8.3,12.5],["Colloidal anhydrous silica (Aerosil)","Glidant",1.0,1.5],["Microcrystalline cellulose (Avicel)","Diluent",21.0,31.5],["Crospovidone (polyvinylpyrrolidone)","Disintegrant",13.3,20.0],["Magnesium stearate","Lubricant",3.0,4.5]]}];

var VTEXT={'not-reviewed':'Not reviewed','self-checked':'Self-checked','independently-verified':'Independently verified'};
var STEXT={'published':'published formula','proposed':'proposed formula','starting-range':'starting range','in-house':'in-house'};

function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

function get(id){ for(var i=0;i<SRCREC.length;i++) if(SRCREC[i].id===id) return SRCREC[i]; return null; }

/* what a record must carry before it may carry a given badge */
function checks(rec){
  var out=[];
  if(rec.sourceType==='published'){
    var d=rec.document||{};
    out.push({ok:!!d.title, label:'Document title', got:d.title});
    out.push({ok:!!d.edition, label:'Edition or version', got:d.edition});
    out.push({ok:!!d.locator, label:'Page number', got:d.locator});
    out.push({ok:!!(d.table||d.figure), label:'Table or figure', got:d.table||d.figure});
    out.push({ok:!!(d.doi||d.url), label:'DOI or URL', got:d.doi||d.url});
  } else if(rec.sourceType==='starting-range'){
    var docs=rec.documents||[];
    var unlinked=docs.filter(function(x){return !(x.doi||x.url);});
    out.push({ok:docs.length>0, label:'At least one document named', got:docs.length+' document(s)'});
    out.push({ok:docs.length>0 && unlinked.length===0, label:'Every document has a DOI or URL', got:unlinked.length?unlinked.length+' without':'all linked'});
    out.push({ok:!!rec.basisNote, label:'A statement that no document states these numbers as a formula', got:rec.basisNote?'present':''});
  } else {
    out.push({ok:!!rec.batchRef, label:'Batch reference', got:rec.batchRef});
    out.push({ok:!!rec.madeOn, label:'Date made', got:rec.madeOn});
    out.push({ok:!!rec.madeBy, label:'Made by', got:rec.madeBy});
  }
  return out;
}
function derive(rec){
  var c=checks(rec), ok=c.every(function(x){return x.ok;});
  var badge = ok ? (rec.sourceType==='published'?'Published':(rec.sourceType==='proposed'?'Proposed':(rec.sourceType==='starting-range'?'Starting range':'In-house'))) : 'Citation incomplete';
  var cls   = ok ? (rec.sourceType==='published'?'pub':(rec.sourceType==='proposed'?'start':(rec.sourceType==='starting-range'?'start':'house'))) : 'inc';
  return {badge:badge, cls:cls, checks:c, ok:ok};
}
function badgeFor(id){ var r=get(id); return r?derive(r):null; }

function reviewState(rec){
  if(!rec.lastReviewed) return {cls:'bad', text:'No review date on the record'};
  var days=Math.round((new Date(TODAY)-new Date(rec.lastReviewed))/86400000);
  if(days>rec.reviewPolicyDays) return {cls:'bad', text:'Last reviewed '+rec.lastReviewed+' — '+(days-rec.reviewPolicyDays)+' days past the '+rec.reviewPolicyDays+'-day review policy'};
  return {cls:'ok', text:'Last reviewed '+rec.lastReviewed+' — inside the '+rec.reviewPolicyDays+'-day review policy'};
}

function docBlock(d){
  var rows=[];
  rows.push(['Document', d.title?esc(d.title):'']);
  if(d.publisher) rows.push(['Publisher', esc(d.publisher)]);
  rows.push(['Edition / version', d.edition?esc(d.edition):'']);
  rows.push(['Page / locator', d.locator?esc(d.locator):'']);
  rows.push(['Table / figure', (d.table||d.figure)?esc(d.table||d.figure):'']);
  rows.push(['DOI', d.doi?esc(d.doi):(d.url?'— (not used: a URL is on record)':'—')]);
  rows.push(['URL', d.url?('<a href="'+esc(d.url)+'" target="_blank" rel="noopener">'+esc(d.url)+'</a>'):'—']);
  if(d.accessed) rows.push(['Accessed', esc(d.accessed)]);
  return '<table class="sdtab">'+rows.map(function(r){
    var bad = (r[1]===''||r[1]==='—');
    return '<tr><th>'+r[0]+'</th><td'+(bad?' class="miss"':'')+'>'+r[1]+'</td></tr>';
  }).join('')+'</table>';
}

var dropPage=false, filt='all', find='';

function recCard(rec, idx){
  var rr=rec;
  if(dropPage && rec.id==='diclofenac'){ rr=JSON.parse(JSON.stringify(rec)); rr.document.locator=''; }
  var d=derive(rr), rv=reviewState(rr);
  var h='<div class="srec" id="srec-'+esc(rr.id)+'">';
  h+='<div class="srecHead"><div class="srhL"><b>'+esc(rr.label)+'</b><div class="small">'+esc(rr.form)+'</div></div>'
    +'<div class="srhR"><span class="sbadge '+d.cls+'">'+esc(d.badge)+'</span>'
    +'<span class="schip">Source type: '+esc(STEXT[rr.sourceType]||rr.sourceType)+'</span>'
    +'<span class="schip v-'+(rr.verification==='not-reviewed'?'no':'yes')+'">Verification: '+esc(VTEXT[rr.verification]||rr.verification)+'</span></div></div>';
  h+='<div class="swhy"><div class="swhyT">Why this badge — computed from the record, not typed</div><ul>';
  d.checks.forEach(function(c){
    h+='<li class="'+(c.ok?'ok':'bad')+'">'+(c.ok?'&#10003;':'&#10007;')+' '+esc(c.label)+(c.ok&&c.got?': <span class="got">'+esc(String(c.got).slice(0,150))+'</span>':'')+'</li>';
  });
  h+='</ul>';
  if(!d.ok) h+='<div class="swhyN">This record cannot call itself '+esc(rr.sourceType==='published'?'Published':'complete')+' while a required field is empty. The badge falls to <b>'+esc(d.badge)+'</b> and the value keeps its own row below.</div>';
  h+='</div>';
  if(rr.sourceType==='starting-range'){
    var docs=rr.documents||[];
    h+='<div class="ssub">'+(docs.length>1?'Documents it was written around':'Document it was written around')+'</div>';
    docs.forEach(function(dd,i){ h+='<div class="sdocwrap">'+(docs.length>1?'<div class="sdocn">Document '+(i+1)+'</div>':'')+docBlock(dd)+'</div>'; });
    h+='<div class="snote">'+esc(rr.basisNote||'')+'</div>';
  } else {
    h+='<div class="ssub">Source document</div>'+docBlock(rr.document||{});
  }
  h+='<div class="ssub">Applicability — the conditions this value is stated for</div><table class="sdtab">';
  Object.keys(rr.applicability).forEach(function(k){ h+='<tr><th>'+esc(k)+'</th><td>'+esc(rr.applicability[k])+'</td></tr>'; });
  h+='</table>';
  h+='<div class="ssub">Assumptions and limitations of the calculation this value feeds</div><ul class="sasm">'+rr.assumptions.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>';
  h+='<div class="ssub">Values this record backs</div><table class="sdtab svals"><tr><th>Component</th><th>Role</th><th class="num">% w/w</th><th class="num">mg</th><th>Badge on the value</th></tr>';
  rr.values.forEach(function(v){
    h+='<tr><td>'+esc(v[0])+'</td><td>'+esc(v[1])+'</td><td class="num">'+v[2].toFixed(1)+'</td><td class="num">'+v[3].toFixed(1)+'</td><td><span class="sbadge sm '+d.cls+'">'+esc(d.badge)+'</span></td></tr>';
  });
  h+='</table>';
  if(rr.valuesNote) h+='<div class="snote" data-valuesnote="1">'+esc(rr.valuesNote)+'</div>';
  h+='<div class="srev '+rv.cls+'">'+esc(rv.text)+(rr.reviewedBy?' · reviewed by '+esc(rr.reviewedBy):'')+'</div>';
  if(rr.id==='diclofenac'){
    h+='<label class="sdemo"><input type="checkbox" id="srDropPage"'+(dropPage?' checked':'')+'> Remove the page number from this record and watch the badge</label>'
      +'<div class="sdemoN">Nothing else changes: same document, same table, same five values. Only the page field is emptied, and the badge can no longer say Published.</div>';
  }
  h+='</div>';
  return h;
}

function counts(){
  var c={pub:0,start:0,inc:0};
  SRCREC.forEach(function(r){
    var rr=r;
    if(dropPage && r.id==='diclofenac'){ rr=JSON.parse(JSON.stringify(r)); rr.document.locator=''; }
    var b=derive(rr).badge;
    if(b==='Published')c.pub++; else if(b==='Starting range')c.start++; else c.inc++;
  });
  return c;
}

function render(focus){
  var c=counts();
  var h='<div class="srlead">Every stored formula in this tool now points at a source record. The badge beside each value is computed from the record, so a record missing a page, a table or a link cannot render as Published. Where a document could not be opened, the record says so instead of filling the field.</div>';
  h+='<div class="srsum"><b>'+SRCREC.length+'</b> records · <b>'+c.pub+'</b> Published · <b>'+c.start+'</b> Starting range · <b>'+c.inc+'</b> Citation incomplete</div>';
  h+='<div class="srlegend"><div><b>Two separate axes.</b> Source type says where the numbers come from (published formula, starting range, in-house). Verification says what has been done about them (not reviewed, self-checked, independently verified). One does not imply the other.</div>'
    +'<div class="small">Published means a named document with an edition, a page, a table and a link, and the values below were matched to it. Starting range means the tool wrote the numbers around documents that do not state them as a formula, and the note says which document says what. <b>Self-checked</b> means the person who built the record opened the document and confirmed the page and the table. <b>Independently verified</b> is a status the field accepts and that nothing in this tool currently earns.</div></div>';
  h+='<div class="srfind"><input id="srFind" type="search" placeholder="Filter by API, document or badge" autocomplete="off" value="'+esc(find)+'">'
    +'<button type="button" class="lf'+(filt==='all'?' on':'')+'" data-sf="all">All '+SRCREC.length+'</button>'
    +'<button type="button" class="lf'+(filt==='pub'?' on':'')+'" data-sf="pub">Published '+c.pub+'</button>'
    +'<button type="button" class="lf'+(filt==='start'?' on':'')+'" data-sf="start">Starting range '+c.start+'</button></div>';
  var n=0;
  SRCREC.forEach(function(r,i){
    var d=derive(r);
    var hay=(r.label+' '+(r.basisNote||'')+' '+JSON.stringify(r.documents||r.document||'')).toLowerCase();
    if(find && hay.indexOf(find.toLowerCase())<0) return;
    if(filt==='pub' && d.badge!=='Published') return;
    if(filt==='start' && d.badge!=='Starting range') return;
    n++; h+=recCard(r,i);
  });
  if(!n) h+='<div class="srend">Nothing matches that filter.</div>';
  h+='<div class="srend">Every record was built from the document itself: opened, searched for the table, and the page and the table label taken from what is printed. Where a publisher blocked the file, the record says which document could not be read rather than filling a field to look finished.</div>';
  openSheet('Source records', h);
  var cb=document.getElementById('srDropPage');
  if(cb) cb.addEventListener('change',function(){ dropPage=cb.checked; render(focus); });
  var fb=document.getElementById('srFind');
  if(fb) fb.addEventListener('input',function(){ find=fb.value; var y=window.scrollY; render(focus); });
  Array.prototype.forEach.call(document.querySelectorAll('[data-sf]'),function(b){
    b.addEventListener('click',function(){ filt=b.getAttribute('data-sf'); render(focus); });
  });
  if(focus){ var el=document.getElementById('srec-'+focus); if(el){ el.style.scrollMarginTop='64px'; el.scrollIntoView({block:'start'}); } }
}
window.SRCREC={list:SRCREC,get:get,derive:derive,badgeFor:badgeFor,open:function(id){ filt='all'; find=''; dropPage=false; render(id); }};
document.addEventListener('DOMContentLoaded',function(){
  var b=document.getElementById('btnSrcRec');
  if(b) b.addEventListener('click',function(){ render(null); });
  /* app.js paints its list filter during parse, before this file exists, so the
     published count is one paint stale. Repaint it from the derived badges. */
  try{ if(window.renderChips && window.DATA) window.renderChips(window.DATA); }catch(e){}
});
})();

;
/* ================= drafts =================
   A draft is what the lookup found: a real paper, a real page, and no numbers
   read out of it yet. It is not one of the 35 records, it is not counted
   anywhere, and no calculation reads it. The only way a draft becomes a record
   is a person approving it outside this file, after which it is rebuilt in as
   a record with its source.

   The rule this file enforces: a draft carries status "draft" and
   counts_as_published false. Anything else is refused, not displayed. */

var DRAFTS=[];
var DRAFTS_REFUSED=0;
(function(){
  var el=document.getElementById('drafts');
  if(!el) return;
  var raw=[];
  try{ raw=JSON.parse(el.textContent||'[]'); }catch(e){ raw=[]; }
  if(!Array.isArray(raw)) raw=[];
  raw.forEach(function(d){
    if(!d || d.status!=='draft' || d.counts_as_published!==false){ DRAFTS_REFUSED++; return; }
    DRAFTS.push(d);
  });
})();

function draftSlugSafe(s){ return String(s==null?'':s); }

function draftSourceRows(d){
  var s=d.source||{}, p=d.page||{};
  var rows=[
    ['Document', s.title],
    ['Journal', s.journal],
    ['Publisher', s.publisher],
    ['Year', s.year],
    ['DOI', s.doi],
    ['Open-access status', s.oa_status],
    ['Licence', s.license ? s.license : 'not stated by the open-access record'],
    ['Found via', (s.found_via||[]).join(', ')],
    ['Page', p.number ? ('page '+p.number+' of '+p.of_pages) : null],
    ['Table on that page', p.table_caption]
  ];
  var h='<table class="provt"><tbody>';
  rows.forEach(function(r){
    if(r[1]==null || r[1]==='') return;
    h+='<tr><th>'+esc(String(r[0]))+'</th><td>'+esc(String(r[1]))+'</td></tr>';
  });
  h+='</tbody></table>';
  return h;
}

function draftHtml(d){
  var s=d.source||{}, p=d.page||{}, x=d.extraction||{}, e=d.evidence||{};
  var h='<div class="draftrec">';
  h+='<div><b style="font-size:15px">'+esc(draftSlugSafe(d.api))+'</b> <i class="pmk draft">Draft</i></div>';
  h+='<div class="draftbanner"><b>This is not a record.</b> No person has approved it, it is not one of the 35, it is not counted as published anywhere in this tool, and no calculation reads it. It becomes a record only when the paper on this page is checked and the numbers are read out of it.</div>';
  if(s.title) h+='<div class="iidp" style="margin-top:6px"><b>'+esc(s.title)+'</b></div>';
  h+='<div class="sec">Source</div>'+draftSourceRows(d);
  if(p.image_data){
    h+='<div class="sec">The page it rests on</div>';
    if(p.why_this_page && p.why_this_page.length) h+='<div class="iidp">Chosen because it carries: '+esc(p.why_this_page.join(', '))+'.</div>';
    h+='<img class="draftimg" alt="Page '+esc(String(p.number))+' of the source document" src="'+p.image_data+'">';
    h+='<div class="iidp" style="font-size:11.5px;color:var(--muted)">Page '+esc(String(p.number))+' of '+esc(String(p.of_pages))+' from the open-access PDF'+(s.doi?', '+esc(s.doi):'')+'. The image is the paper\u2019s own page, not a reconstruction.</div>';
  } else if(p.image){
    h+='<div class="sec">The page it rests on</div><div class="iidp">Page '+esc(String(p.number))+' of '+esc(String(p.of_pages))+'. The image is stored with the draft as '+esc(p.image)+'.</div>';
  } else {
    h+='<div class="sec">The page it rests on</div>';
    h+='<div class="draftbanner">'+(p.image_withheld_reason ? esc(String(p.image_withheld_reason)) : 'Page '+esc(String(p.number))+' of '+esc(String(p.of_pages))+'. No image is kept for this draft.')+'</div>';
  }
  h+='<div class="sec">What was read</div>';
  if(x.state==='pending-model'){
    h+='<div class="msg warn" style="border-color:#f0dca6;background:#fffaef;color:#6b4c00"><b>No numbers were read from this page yet.</b> Reading the table needs a model call and a key. Until then this draft holds the paper, the page and the passage below, and nothing else.</div>';
  } else if(x.state==='extracted'){
    h+='<div class="iidp">The table on this page was read, and every number in it carries a quote. It is still a draft: a person has to check it against the page above before it can become a record.</div>';
  } else {
    h+='<div class="iidp">Extraction state: '+esc(String(x.state||'unknown'))+'.</div>';
  }
  if(e.excerpt){
    h+='<div class="sec">The passage around the API name</div>';
    h+='<div class="iidp" style="white-space:pre-wrap;font-size:12px;background:#faf9f8;border:1px solid var(--line);border-radius:8px;padding:8px 10px">'+esc(e.excerpt)+'</div>';
  }
  h+='<div class="iidp" style="margin-top:8px;font-size:11.5px;color:var(--muted)">Found '+esc(String(d.generated_at||''))+' by the lookup, from an open-access document only. Licence above is what the open-access record states; if it says not stated, check the document before anything of it is published.</div>';
  h+='</div>';
  return h;
}

/* Drafts and the searches that found nothing are two outcomes of the same
   lookup, so they are two views of one sheet rather than two rows in the Tools
   list. */
function openDrafts(view){
  view=view||'drafts';
  var tabs='<div class="seg" id="draftTabs" style="margin:0 0 10px">'+
    '<button type="button" class="sbtn'+(view==='drafts'?' on':'')+'" data-dv="drafts">Drafts</button>'+
    '<button type="button" class="sbtn'+(view==='searches'?' on':'')+'" data-dv="searches">Searches that found nothing</button></div>';
  if(view==='searches'){
    var list=demandRanked(), h2='';
    h2+='<div class="iidp">Searches on this device that found nothing, most searched first. A name is written here only when you press Enter on it, never while you type. Only the words and a timestamp are kept, on this device alone. Any row can be deleted.</div>';
    if(!list.length) h2+='<div class="iidp">Nothing recorded yet.</div>';
    else {
      h2+='<div class="verbar"><button type="button" class="btn ghost" data-demclear="1">Clear all</button></div>';
      h2+='<table class="mbt fmt"><thead><tr><th>Search</th><th class="num">Times</th><th>Last</th><th></th></tr></thead><tbody>';
      list.forEach(function(x){ h2+='<tr><td class="nm">'+esc(x.q)+'</td><td class="num">'+esc(x.n||1)+'</td><td>'+esc(String(x.last||'').slice(0,16).replace('T',' '))+'</td><td class="num"><button type="button" class="btn ghost" data-demdel="'+esc(x.k)+'">Delete</button></td></tr>'; });
      h2+='</tbody></table>';
    }
    var asks=asksAll();
    h2+='<h3 style="margin-top:14px">Questions sent to the owner</h3>';
    if(!asks.length) h2+='<div class="iidp">None yet.</div>';
    else asks.slice().reverse().forEach(function(a){
      h2+='<div class="refsub" style="margin-top:6px"><b>'+esc(a.text)+'</b><div class="tcite">'+esc(a.at||'')+
        (a.contact?(' &middot; contact left: '+esc(a.contact)):' &middot; no contact left')+
        (a.sent?' &middot; sent':(' &middot; '+(a.queued?'queued, will retry':'kept on this device')))+'</div></div>';
    });
    openSheet('Drafts \u2014 not published', tabs+h2);
    var tb2=document.getElementById('draftTabs');
    if(tb2) tb2.onclick=function(e){ var b=e.target.closest?e.target.closest('[data-dv]'):null; if(b) openDrafts(b.getAttribute('data-dv')); };
    Array.prototype.forEach.call(document.querySelectorAll('[data-demdel]'),function(b){
      b.onclick=function(){ demandDelete(b.getAttribute('data-demdel')); openDrafts('searches'); };
    });
    var c=document.querySelector('[data-demclear]');
    if(c) c.onclick=function(){ demandClear(); openDrafts('searches'); };
    return;
  }
  var h=tabs;
  if(!DRAFTS.length){
    h+='<div class="iidp">No drafts. A draft appears here when the lookup finds an open-access paper about an API that is not in the 35.</div>';
  } else {
    h+='<div class="iidp">'+DRAFTS.length+' draft'+(DRAFTS.length===1?'':'s')+' waiting. A draft is what the lookup found, not what the tool knows: it is not in the 35, it is not counted as published, and no calculation reads it.</div>';
    DRAFTS.forEach(function(d){ h+=draftHtml(d); });
  }
  if(DRAFTS_REFUSED) h+='<div class="msg" style="border-color:#ed313e;color:#8a1017">'+DRAFTS_REFUSED+' draft file(s) were refused: a draft that claims to count as published is not shown at all.</div>';
  openSheet('Drafts \u2014 not published', h);
}

(function(){
  var b=document.getElementById('btnDrafts');
  if(!b) return;
  var n=document.getElementById('draftsN');
  if(n) n.textContent=String(DRAFTS.length);
  b.hidden = DRAFTS.length===0;
  b.onclick=function(){ openDrafts('drafts'); };
})();

