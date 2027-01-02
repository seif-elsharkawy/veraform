
var DATA=JSON.parse(document.getElementById('data').textContent);
/* A citation that prints a chapter's page range and then says no page number is
   claimed reads as a contradiction on its face: the range is the publisher's,
   and it is the section's own page that was never read. Thirteen citations
   carried the same sentence, so the page states the one sentence it needs to
   state, and the record keeps its own words. Nothing else in a citation is
   touched. */
(function(){
  var FROM='No page number is claimed: the section numbering was read from the publisher\u2019s preview, which carries no page markers.';
  var FROM2="No page number is claimed: the section numbering was read from the publisher's preview, which carries no page markers.";
  var TO="No page number is claimed for this section: the section numbering was read from the publisher's preview, which carries no page markers.";
  function say(v){
    if(typeof v==='string'){
      if(v.indexOf(FROM2)>=0) return v.split(FROM2).join(TO);
      if(v.indexOf(FROM)>=0) return v.split(FROM).join(TO);
      return v;
    }
    if(Array.isArray(v)){ for(var i=0;i<v.length;i++) v[i]=say(v[i]); return v; }
    if(v&&typeof v==='object'){ for(var k in v) if(Object.prototype.hasOwnProperty.call(v,k)) v[k]=say(v[k]); return v; }
    return v;
  }
  say(DATA);
})();
var COAT=JSON.parse(document.getElementById('coat').textContent);
/* ONE TABLE OF SOURCES, KEYED BY ID.
   <script id="src"> holds {id, title, url} in registry order. A pointer to a
   source is its id, s-xxxxxxxxxx. The order of this array is what the Sources
   screen and the title matching inside numberReferences iterate over; it is
   never what a citation means. A record stored before the migration still
   carries positions, so srcById() reads one as a position for as long as any
   record does, and refsForms() reports which form each record used until none
   is left. */
var SRC=JSON.parse(document.getElementById('src').textContent);
var SRC_BY_ID={};
SRC.forEach(function(s){ if(s&&s.id) SRC_BY_ID[s.id]=s; });
var REF_MISSING={};
function srcById(ref){
  if(ref==null) return null;
  if(typeof ref==='string'){
    /* a position stored as a string is still a position */
    if(/^\s*\d+\s*$/.test(ref)) return SRC[parseInt(ref,10)]||null;
    return SRC_BY_ID[ref]||null;
  }
  if(typeof ref==='number') return SRC[ref]||null;   /* a stored position, until the records are migrated */
  return null;
}
/* a source's position in the registry: the number a sentence prints is that
   position, and a record's own sentence must print its own document's number */
function srcPos(id){ for(var i=0;i<SRC.length;i++) if(SRC[i]&&SRC[i].id===id) return i; return -1; }
var COLORCON_ID='s-qeco64mbe7';
function entericRefNums(a){
  var out={others:[],colorcon:-1};
  try{
    var blk=COAT&&COAT.enteric&&COAT.enteric[a&&a.id];
    if(!blk) return out;
    (blk.refs||[]).forEach(function(id){
      var p=srcPos(id); if(p<0) return;
      if(id===COLORCON_ID) out.colorcon=p; else out.others.push(p);
    });
  }catch(e){}
  return out;
}
function refMissing(ref){
  var k=String(ref);
  if(REF_MISSING[k]) return;
  REF_MISSING[k]=1;
  try{ console.warn('[veraform] a citation points at a source this build does not hold: '+k); }catch(e){}
}
/* which form each record's pointers are in, so the migration can be watched
   finishing: id, position, mixed, or none */
function refFormOf(r){
  if(typeof r==='number') return 'position';
  if(typeof r==='string') return /^\s*\d+\s*$/.test(r)?'position':'id';
  return 'other';
}
function refsForms(){
  var byId=0,byPos=0,other=0,per={};
  DATA.forEach(function(a){
    var f='none';
    (a.refs||[]).forEach(function(r){
      /* a pointer that is a string of digits is a position, not an id: it would
         resolve to nothing and read as migrated if the form came from the type
         alone */
      var k=refFormOf(r);
      if(k==='id'){ byId++; f=(f==='position'||f==='mixed')?'mixed':'id'; }
      else if(k==='position'){ byPos++; f=(f==='id'||f==='mixed')?'mixed':'position'; }
      else { other++; f='other'; }
    });
    per[a.id]=f;
  });
  window.__vfRefForms={byId:byId,byPosition:byPos,other:other,records:per};
  try{ document.body.setAttribute('data-refs-forms','id:'+byId+',position:'+byPos+',other:'+other); }catch(e){}
  try{ console.info('[veraform] reference pointers: '+byId+' by id, '+byPos+' by position'+(other?', '+other+' unreadable':'')); }catch(e){}
  return window.__vfRefForms;
}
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
try{ refsForms(); }catch(e){}
function isModelled(a){ return !!(a&&a.modelled); }
function modelledCount(){ return DATA.filter(isModelled).length; }
/* One number for one fact. The record count and the published count are each
   computed here once, and every surface that prints them reads these two, so
   the pills, the note, the empty pane, the empty-search line and the Drafts
   copy cannot drift apart again. */
function recordTotal(){ return DATA.length; }
function publishedTotal(){ return DATA.filter(isPublished).length; }
/* THE LIVE RECORDS ARRIVE AFTER THE FIRST PAINT.
   The page draws the copy it shipped with straight away, and when the database
   answers (it takes 3 to 4.5 seconds cold, well past the two-second budget the
   first paint is allowed) the real records replace them here. Everything that
   was computed from DATA is recomputed in this one place: the search index,
   byId, the two grouping maps, the list, the pills, the counts and the card
   that is open. Nothing may keep a number computed from the other source. */
window.__vfSwapRecords=function(recs){
  try{
    if(!Array.isArray(recs)||!recs.length) return false;
    /* a record the reader added in this browser is theirs, not the database's:
       it stays on the list across the swap */
    var mine=DATA.filter(function(a){ return a.user; });
    /* the name of the open record, kept before the list is replaced: if the live
       data does not carry it, the reader is told which record went */
    var _openName=(S&&S.id&&byId[S.id])?byId[S.id].name:null;
    DATA.length=0;
    recs.forEach(function(r){ if(r&&r.id) DATA.push(r); });
    /* the test is against the data that has just arrived: byId is the pre-swap
       map and still holds every record, so testing it re-added none of them */
    mine.forEach(function(u){ if(!DATA.some(function(x){ return x.id===u.id; })) DATA.push(u); });
    DATA.forEach(function(a){ a.modelled=(a.kind!=='docgap'); });
    byId={};
    DATA.forEach(function(a){ byId[a.id]=a; });
    try{ refsForms(); }catch(e){}
    DATA.forEach(function(a){
      var extra=[];
      Object.keys(a.brands||{}).forEach(function(k){ (a.brands[k]||[]).forEach(function(b){ extra.push(b[0]); }); });
      a._n=norm(String(a.name||'')+' '+(a.aliases||[]).join(' ')+' '+a.cls+' '+extra.join(' '));
    });
    _apiOf=null; _subOf=null; _idxTags={};
    try{ if(window.SRCREC&&window.SRCREC.list){} }catch(e){}
    try{ renderChips(DATA); }catch(e){}
      try{ updateMineCount(); }catch(e){}
    if(S&&S.id&&byId[S.id]){ try{ renderControls(); renderCard(); }catch(e){} }
    else if(S&&S.id){
      /* the open record is not in the live data: the card is closed rather than
         left showing the built-in copy beside the live list, and the sentence
         says which record went and why */
      var _gone=_openName||'the record you had open';
      S.id=null; S.api2=null; S.api3=null;
      try{ history.replaceState(null,'',location.pathname+location.search); }catch(e){}
      var _c=document.getElementById('card');
      if(_c) _c.innerHTML='<div class="empty">'+esc(_gone)+' is not in the live records this page just read, so it has been closed rather than shown from the copy built into the page. Choose another record from the list.</div>';
      var _ctl=document.getElementById('controls'); if(_ctl) _ctl.innerHTML='';
      try{ renderChips(DATA); }catch(e){}
    }
    return true;
  }catch(e){ return false; }
};
/* The substances are counted the way a reader means them: one per API, however
   many forms or strengths the tool holds. This is a separate map from apiMap(),
   which now keeps one group per form, so the two numbers answer two questions
   and neither is made to stand for the other. */
var _subOf=null;
function substanceMap(){
  if(_subOf) return _subOf;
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
  _subOf={};
  DATA.forEach(function(a){ _subOf[a.id]=root(a.id); });
  return _subOf;
}
function substanceCount(){
  var k={}; DATA.forEach(function(x){ k[substanceMap()[x.id]||x.id]=1; });
  return Object.keys(k).length;
}
function rowCount(){ return apiRowsOf(DATA).length; }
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

function others(){
  var out=[];
  [['api2','dose2'],['api3','dose3']].forEach(function(k){
    var id=S[k[0]]; if(!id||!byId[id]) return;
    var x=byId[id], d=S[k[1]]||x.refDose;
    var _nm=(x.formula&&x.formula[0]&&x.formula[0][0])?x.formula[0][0]:x.name;
    out.push({id:x.id,name:_nm,label:short(x),dose:d,unit:x.doseUnit,mg:d*(Number(x.factor)||1),api:x});
  });
  return out;
}
function calcTablet(a,dose,list,over){
  /* list is an array of linked APIs or nothing: an empty object here reached
     engTabletInput as a list and threw on its forEach */
  var res=ENG.tablet(engTabletInput(a,dose,list||[],over||{}));
  res.apiName=(a.formula&&a.formula[0])?a.formula[0][0]:a.name;
  /* The engine works the API out first, so it lists every active row before the
     excipients. A document prints its composition in its own order, and a
     layered tablet prints its active once per layer: the same rows, in different
     places. Zipping the two lists by position put the upper layer's 60 mg
     pregabalin row in the middle layer and paired a 2 mg row with a 1 mg note,
     which then printed a layer total of 137 mg where the paper's layer holds
     106. The rows are put back in the record's order here, matched on the
     component and on its own mass, because the mass is what tells three rows of
     one API apart. */
  if(a&&a.formula&&res&&res.rows&&res.rows.length===a.formula.length){
    var used=[], out=[], miss=false;
    a.formula.forEach(function(fr){
      if(miss) return;
      var nm=String((fr&&fr[0])||''), mg=Number(fr&&fr[3]);
      var best=-1, bestd=Infinity;
      res.rows.forEach(function(r,i){
        if(used[i]) return;
        if(String((r&&r.name)||'').indexOf(nm)<0) return;
        var d=Math.abs(Number(r.mg)-mg);
        if(d<bestd){ bestd=d; best=i; }
      });
      if(best<0){ miss=true; return; }
      used[best]=1; out.push(res.rows[best]);
    });
    if(!miss&&out.length===res.rows.length) res.rows=out;
  }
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
/* the mass the dose puts in the tablet: the label claim times the salt factor
   the engine uses, summed over every API in play. Every drug-load figure in
   this bar is this one number over a weight; when two places on the panel
   disagreed, one of them had built the mass a different way. */
function apiMassAtDose(a){
  var m=0, any=false;
  [['dose',null],['dose2','api2'],['dose3','api3']].forEach(function(p){
    if(p[1]&&!(window.S&&S[p[1]])) return;
    var v=Number(window.S?S[p[0]]:null); if(!isFinite(v)||!(v>0)) return;
    var rec=(p[1]&&window.byId&&byId[S[p[1]]])?byId[S[p[1]]]:a;
    var f=Number(rec&&rec.factor); if(!isFinite(f)||f<=0) f=1;
    m+=v*f; any=true;
  });
  /* a record that states more than one active is a fixed-dose combination: the
     dose field moves the first API and the others stay at the mass the record
     states, which is what the engine now does too */
  if(!(window.S&&(S.api2||S.api3))){
    ((a&&a.formula)||[]).filter(function(r){ return /^active$/i.test(String((r&&r[1])||'')); }).slice(1).forEach(function(r){
      var mg=Number(r&&r[3]); if(isFinite(mg)&&mg>0){ m+=mg; any=true; }
    });
  }
  return any?m:null;
}
/* the weight field answers one question - what would the drug load be at a
   tablet this heavy - and it says what the card is doing with the number. The
   card is the record's own figures until a weight is entered; from then on
   every figure in this bar is this tool's, on one basis: the mass the dose
   sets, over the weight typed. */
function twReadout(a){
  var rec=Number(a&&a.tw);
  var typed=(window.S&&S.tw!=null)?Number(S.tw):null;
  var _doseMoved=!storedFiguresApply(a);
  /* the tablet weight is the record's, but the dose may not be: the sentence
     that says nothing has been recomputed is false the moment the dose moves,
     because the composition below is then the tool's */
  var _doseLine=function(){
    try{
      var d=Number(window.S&&S.dose);
      var own=Number((typeof formDefaultDose==='function')?formDefaultDose(a,(window.S&&S.form)||'tablet'):a.refDose);
      if(!isFinite(d)||!isFinite(own)) return '';
      return ' The dose on screen is <b>'+fmt(d)+' '+esc(a.doseUnit||'mg')+'</b>, not the record\u2019s '+fmt(own)+' '+esc(a.doseUnit||'mg')+', so the composition below is this tool\u2019s at your dose.';
    }catch(e){ return ''; }
  };
  if(typed==null||!isFinite(typed)||!(typed>0)) return 'The record\u2019s own tablet weight: <b>'+fmt(rec)+' mg</b>. '+(_doseMoved?('The dose on screen is not the record\u2019s, so the composition below is this tool\u2019s at that dose; the record\u2019s own figures stay as printed on the record.'):'This card is the record\u2019s own figures; nothing has been recomputed.');
  var api=apiMassAtDose(a);
  var load=(api!=null&&typed>0)?(api/typed*100):null;
  var recLoad=(function(){ var sum=null; (a.formula||[]).forEach(function(r){ if(!/^active$/i.test(String(r[1]||''))) return; var v=Number(r[2]); if(isFinite(v)) sum=(sum==null?0:sum)+v; }); return sum; })();
  if(Math.abs(typed-rec)<=0.05){
    if(_doseMoved) return 'The record\u2019s own tablet weight: <b>'+fmt(rec)+' mg</b>.'+_doseLine();
    return 'Same as the record: <b>'+fmt(rec)+' mg</b>, so every figure on this card is the record\u2019s own and nothing has been recomputed.';
  }
  return 'The record\u2019s own tablet is <b>'+fmt(rec)+' mg</b>'+(recLoad!=null?(', and the record prints its drug load as <b>'+f2(recLoad)+'%</b> at that weight'):'')+'. '+
    'At the <b>'+fmt(typed)+' mg</b> you typed the drug load is '+(load!=null?('<b>'+f2(load)+'%</b>'):'<b>-</b>')+
    ', which is the figure the table below prints for the active.';
}
function twMgTable(a){
  try{
    var rec=Number(a&&a.tw);
    var typed=(window.S&&S.tw!=null)?Number(S.tw):null;
    if(typed==null||!isFinite(typed)||typed<=0||Math.abs(typed-rec)<=0.05) return '';
    var rows=(a&&a.formula)||[];
    if(!rows.length) return '';
    /* a heavier tablet is more excipient, not more drug. The active's mass is
       set by the dose, so it is held, and the record's other rows are taken to
       fill the weight that is left in the record's own proportions. Scaling
       every row with the weight put 8.7 mg of amlodipine besylate into a 150 mg
       tablet whose dose carries 6.94 mg. */
    var apiMass=apiMassAtDose(a);
    var apiRows=rows.filter(function(r){ return /^active$/i.test(String((r&&r[1])||'')); });
    if(apiMass==null){
      apiMass=0;
      apiRows.forEach(function(r){ var p=Number(r&&r[2]); if(isFinite(p)&&p>0&&isFinite(rec)) apiMass+=p*rec/100; });
    }
    var excSum=0;
    rows.forEach(function(r){ if(/^active$/i.test(String((r&&r[1])||''))) return; var p=Number(r&&r[2]); if(isFinite(p)&&p>0) excSum+=p; });
    var fill=typed-apiMass;
    var scale=(excSum>0&&fill>0)?(fill/excSum):null;
    var mgTxt=function(m){ if(m==null||!isFinite(m)) return '\u2013'; return String(Math.round(m*100)/100); };
    var out='<table class="twmg"><thead><tr><th>Row</th><th class="n">The record\u2019s own share</th><th class="n">mg at '+fmt(typed)+' mg (computed here)</th></tr></thead><tbody>';
    var any=false;
    rows.forEach(function(r){
      var nm=String((r&&r[0])||'').trim(); if(!nm) return;
      var role=String((r&&r[1])||'').trim();
      var pct=Number(r&&r[2]);
      var isApi=/^active$/i.test(role);
      out+='<tr><td>'+esc(nm)+(role?' <span class="nopct">\u00b7 '+esc(role)+'</span>':'')+'</td>';
      if(isFinite(pct)&&pct>0){
        any=true;
        var mg=isApi?(apiRows.length===1?apiMass:(pct*rec/100)):(scale!=null?pct*scale:null);
        out+='<td class="n">'+f2(pct)+'%</td><td class="n">'+(mg!=null?mgTxt(mg)+' mg':'\u2013')+(isApi?' <span class="nopct">\u00b7 held at the dose</span>':'')+'</td></tr>';
      } else {
        out+='<td class="n nopct">\u2013</td><td class="n nopct">no printed share, so no mg</td></tr>';
      }
    });
    out+='</tbody></table>';
    if(!any) return '';
    var apiNote=(apiMass>0&&typed>0)?(' The active is not scaled with the weight: the dose sets its mass, '+mgTxt(apiMass)+' mg, which is '+f2(apiMass/typed*100)+'% of the '+fmt(typed)+' mg you typed.'):'';
    return out+'<div class="nopct" style="margin-top:6px">The share column is the record\u2019s own printed percentage for that row and does not change with the weight. The right-hand column is this tool\u2019s arithmetic: the record\u2019s other rows are taken to fill the weight that is left, in the record\u2019s own proportions.'+apiNote+' Nothing the record prints has been rewritten.</div>';
  }catch(e){ return ''; }
}
window.twMgTable=twMgTable;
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
    if(a) note.innerHTML=twReadout(a)+((typeof twMgTable==='function')?twMgTable(a):'');
    var _inp=document.getElementById('tw');
    if(_inp&&a){
      var _rec=Number(a.tw), _t=Number(_inp.value);
      var _same=(_inp.value===''||!isFinite(_t)||Math.abs(_t-_rec)<=0.05);
      if(_same){ if(_inp.className!=='same') _inp.className='same'; }
      else if(_inp.className) _inp.className='';
      if(!_inp.__mgHooked){ _inp.__mgHooked=1; _inp.addEventListener('input',function(){ try{ window.refreshTwNote(); }catch(e){} }); }
    }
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
    var list=(isTabletForm(S.form))?others():[];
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
    /* the record's own figure for the load, read from the record's rows: it is
       what the sentences below name, and after the table follows another dose it
       is no longer the figure this readout prints */
    var _recPct=(function(){
      var rows=((S.form==='capsule'&&a.capsule&&a.capsule.formula)?a.capsule.formula:(a.formula||[]));
      var sum=null;
      rows.forEach(function(r){ if(/^active$/i.test(String((r&&r[1])||''))&&r[2]!=null&&isFinite(Number(r[2]))){ sum=(sum==null?0:sum)+Number(r[2]); } });
      return sum;
    })();
    var _ownDose=Number((typeof formDefaultDose==='function')?formDefaultDose(a,S.form):(a.refDose!=null?a.refDose:a.dose));
    var _doseMoved=!storedFiguresApply(a);
    if(note) note.textContent=(f.n>1?('Drug load, '+f.n+' actives. '):'')+(_doseMoved&&_recPct!=null
      ?('This tool\u2019s figure at the '+fmt(S.dose)+' mg you typed. The record prints '+f2(_recPct)+'% at its own '+fmt(_ownDose)+' mg.')
      :'Same as the record\u2019s own figure for this dose, at the record\u2019s own tablet weight.');
    /* the tile sits beside the weight field, so it cannot keep printing the
       record's own load once the weight has been changed: it would contradict
       the line and the table underneath it */
    var _twT=(window.S&&S.tw!=null)?Number(S.tw):null;
    if(_twT!=null&&isFinite(_twT)&&_twT>0&&Math.abs(_twT-Number(a.tw))>0.05){
      /* the same mass the readout and the table above use: the label claim
         times the salt factor. Dividing the bare claim gave amlodipine 3.33%
         where the readout two lines away gave 4.63% for the same weight */
      var _m=apiMassAtDose(a);
      var _load=(_m!=null&&isFinite(_m))?(_m/_twT*100):null;
      var _recFig=((_recPct!=null)?_recPct:f.pct);
      if(_load!=null){
        el.textContent=f2(_load)+'%';
        if(note) note.textContent='This tool\u2019s figure at the '+fmt(_twT)+' mg you typed. The record prints '+f2(_recFig)+'% at its own '+fmt(a.tw)+' mg.';
      } else if(note){
        note.textContent='The record prints '+f2(_recFig)+'% at its own '+fmt(a.tw)+' mg; the weight you typed is not carried into this figure.';
      }
      return;
    }
  }catch(e){ el.textContent='\u2013'; }
}
/* The two tools the reviewer named - the strength strip and the weight bar with
   its caveat - sit above the record's name because they are drawn in the shell's
   control row, which is a sibling above the card. They move into a band in the
   record head, so the name comes first and those two come under it.
   The dose and coating editors stay where they are: they are the panel the weight
   bar opens, and on the refusal view there is no head to move anything into, so
   moving them would take them off the page exactly when a reader needs them. */
function ctlBandMove(){
  try{
    var host=document.getElementById('controls');
    var rh=document.querySelector('#card .card .rhead');
    if(!host||!rh) return;
    var band=rh.querySelector('.ctlband');
    if(!band){ band=document.createElement('div'); band.className='ctlband'; rh.appendChild(band); }
    Array.prototype.slice.call(host.children).forEach(function(el){
      if(/\bsstrip\b|\btwbar\b/.test(el.className||'')) band.appendChild(el);
    });
  }catch(e){}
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
  /* The four cells, in the order he confirmed: the two things a formulator
     changes and the two figures he reads. Dose, then the drug load at another
     tablet weight, then the drug load at this dose, then the coating last at the
     right edge - coating is a fact about the product and that is where he looks
     for it. The merged "Change the dose or the tablet weight" box is gone: two
     controls doing one job is the duplication he objects to everywhere else, and
     its caption is the row note under the four cells. */
  var otherFormCtl=(!isTabletForm(S.form)&&S.form!=='capsule');
  if(!otherFormCtl){
  h+='<div class="ctl edit"><div class="lab">Dose</div><div class="doserow">';
  var noCapFormula=(S.form==='capsule'&&c.state!=='full');
  h+='<input id="dose" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="'+esc(S.dose==null?'':String(S.dose))+'"'+((a.doseMode==='fixed'||noCapFormula)?' disabled':'')+'>';
  h+='<span class="unit">'+esc(a.doseUnit)+'</span>';
  h+='</div><div class="small" style="margin-top:6px">Active dose: <b id="activeDose">'+fmt(S.dose)+' '+esc(a.doseUnit)+'</b></div>';
  if(noCapFormula) h+='<div class="small" style="margin-top:6px">No quantitative capsule formula for this API, so there is nothing to recalculate from a dose.</div>';
  if(a.doseMode==='fixed') h+='<div class="small" style="margin-top:6px">Dose is fixed for this row: the drug is a 100,000 IU/g premix, so a different dose means a different premix strength, not a different tablet weight.</div>';
  h+='</div>';
  /* the target tablet weight, which the refusal messages point at. The record's
     own weight is the default; a weight the person types is theirs, and the
     composition is then this tool's refit at that weight. */
  if(isTabletForm(S.form)&&a.tw!=null&&a.doseMode!=='fixed'){
    h+='<div class="ctl edit"><div class="lab">Drug load at another tablet weight</div><div class="doserow">';
    var _twSame=(S.tw==null||Math.abs(Number(S.tw)-Number(a.tw))<=0.05);
    h+='<input id="tw" type="text" inputmode="decimal" autocomplete="off" dir="ltr"'+(_twSame?' class="same"':'')+' value="'+esc((function(v){var n=Number(v);return isFinite(n)?String(Math.round(n*10)/10):String(v);})(S.tw!=null?S.tw:a.tw))+'"><span class="unit">mg</span></div>';
    h+='<div class="small" id="twCap">Record\u2019s own tablet weight: <b>'+fmt(a.tw)+' mg</b></div>';
    h+='</div>';
  }
  if(isTabletForm(S.form)&&a.tw!=null&&a.doseMode!=='fixed'){
    h+='<div class="ctl read dlcell"><div class="lab">Drug load at this dose</div>'+
       '<div class="dlread"><b id="dlRead">\u2013</b></div>'+
       '<div class="small" id="dlNote">The card prints this for this dose.</div></div>';
  }
  /* coating last, at the right edge: the standing instruction, raised again
     tonight to check it had not been lost */
  if(isTabletForm(S.form)){
    h+='<div class="ctl edit"><div class="lab">Coating</div>'+
       '<div class="seg" id="segcoat">'+segBtn('ready',S.coat,'Ready-mix','',false)+segBtn('inhouse',S.coat,'In-house','',false)+'</div>'+
       '<div class="small">'+(S.coat==='inhouse'?'In-house coat, made on the line.':'Ready-mix coat, bought as a powder.')+'</div></div>';
  }
  }
  /* the row note under all four: the caption the merged box used to carry, then
     the readout's own note and the way back to the record's weight */
  if(isTabletForm(S.form)&&a.tw!=null&&a.doseMode!=='fixed'){
    h+='<div class="ctlrowNote" style="grid-column:1/-1;min-width:0;max-width:100%;white-space:normal;overflow-wrap:anywhere;word-break:break-word">';
    h+='<div class="small" style="white-space:normal;overflow-wrap:anywhere">'+(isPublished(a)?'This record prints the composition a document states, at that document\u2019s own dose. Another tablet weight is this tool\u2019s arithmetic on it; another dose is refused, because there is no document to print at a dose this one was not written for.':'Change the dose or the tablet weight and this tool recomputes the formula. The record\u2019s own figures stay as printed.')+'</div>';
    h+='<div class="small" id="twNote" style="margin-top:6px">'+twReadout(a)+twMgTable(a)+'</div>';
    /* the way back appears only once a weight has actually been changed: at the
       record's own weight there is nothing to go back from */
    var _twChanged=(S.tw!=null&&Math.abs(Number(S.tw)-Number(a.tw))>0.05);
    h+='<div class="small" style="margin-top:6px;'+(_twChanged?'':'display:none')+'" id="twResetWrap"><button type="button" class="mini" id="twReset">Back to the record\u2019s weight</button></div>';
    h+='</div>';
  }
  var nforms=FORMSEL.filter(function(f){return formAvailable(a,f[0]);}).length;
  /* The picker holds the forms this record actually has, and nothing else. Seif,
     27 December: he does not want to click something that does not exist, and a
     card offering fourteen forms it has no composition for was offering
     information it should not. The refusal those buttons led to is still
     reachable by URL, but nothing on the page leads to it now.
     A record with one form has no choice to make, so it states the form and
     drops the control. */
  var _okForms=[];
  FORMSEL.forEach(function(f){ if(formAvailable(a,f[0])) _okForms.push(f); });
  if(nforms<=1){
    h+='<div class="ctl formctl formone" id="formCtl"><span class="lab" style="margin:0">Form</span> <b>'+esc(statedFormLine(a))+'</b>'+
      (statedForm(a)?'':(' <span class="small">this tool computes '+esc(formLabel(S.form))+'</span>'))+'</div>';
  } else {
    h+='<details class="ctl formctl" id="formCtl"><summary><span class="lab" style="margin:0">Form</span> <b>'+esc(statedFormLine(a))+'</b>'+
      (statedForm(a)?'':(' <span class="small">this tool computes '+esc(formLabel(S.form))+'</span>'))+'</summary><div class="body" style="padding-top:10px">';
    /* a form that carries the label's ingredient list has no published
       composition, so counting every available form as one with a composition
       told the reader the opposite of what the card then shows */
    var _nComp=_okForms.filter(function(f){ var d=(FORMS[a.id]||{})[f[0]]; return !(d&&d.ings&&d.ings.length); }).length;
    var _pickLine;
    if(_nComp===nforms) _pickLine=nforms+' forms with a composition for this record.';
    /* the count and its verb have to agree: it read "2 of 5 forms carries a
       published composition" on every record with more than one form left */
    else if(_nComp>0) _pickLine=_nComp+' of '+nforms+' forms '+(_nComp===1?'carries':'carry')+' a published composition; the other '+(nforms-_nComp===1?'one carries':'ones carry')+' the label\u2019s ingredient list only.';
    else _pickLine='No form on this record carries a published composition; each carries the label\u2019s ingredient list.';
    h+='<div class="small" style="margin:0 0 8px">'+_pickLine+'</div>';
    h+='<div class="formgrid" id="formGrid">';
    _okForms.forEach(function(f){
      h+='<button type="button" class="fbtn'+(S.form===f[0]?' on':'')+'" data-v="'+f[0]+'">'+esc(f[1])+'</button>';
    });
    h+='</div></div></details>';
  }
  /* The second-API control is gone. It assembled a design for APIs that have no
     published formula together, and on metformin with paracetamol it printed
     paracetamol's own published record under metformin's head figures: two
     records in one card, neither of them described by the banner above it. It
     was agreed on 23 December that a combination nobody has made is not
     something this tool should propose, so the control, its picker, its
     replace/remove/add-third buttons and their handlers are removed here.
     S.api2 and S.api3 stay in the state object, unset, because the card's
     renderer still asks whether a combination is open; nothing can now set
     them from the page. */
  ctl.innerHTML=h;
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
    if(note) note.innerHTML=twReadout(a)+((typeof twMgTable==='function')?twMgTable(a):'');
    if(_twEl){ var _sameW=(S.tw==null); if(_sameW){ if(_twEl.className!=='same') _twEl.className='same'; } else if(_twEl.className) _twEl.className=''; }
    var wrap=document.getElementById('twResetWrap'); if(wrap) wrap.style.display=(S.tw!=null?'':'none');
    try{ if(typeof _updateDl==='function') _updateDl(a); }catch(e){}
    renderCard();
    try{ if(typeof renderChips==='function') renderChips(DATA); }catch(e){}
  },null,{});
  var _twTog=document.getElementById('twToggle');
  if(_twTog) _twTog.onclick=function(){ window.VF_TWOPEN=!window.VF_TWOPEN; if(!window.VF_TWOPEN) S.tw=null; renderControls(); renderCard(); };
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
  /* Every form button in the pane, whichever grid it sits in. This used to bind
     by container id, and when the forms without data moved into a second grid
     that grid had no id, so those buttons silently stopped responding: a
     working refusal became a dead button. The binding is on the class now, so a
     third grid could not break it either. */
  Array.prototype.forEach.call(ctl.querySelectorAll('.fbtn[data-v]'),function(b){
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
    cite=badPair.map(function(p){ var v=pairVerdict(p); return v&&v.e&&v.e.src?v.e.src.map(function(ref){ var s=srcById(ref); return s?esc(s.title):''; }).filter(Boolean).join('; '):''; }).filter(Boolean).join('; ');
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
/* THE LOCATOR, WHERE THE READER CLICKS.
   The list below is the one a reader follows: the document's name and its link.
   A document is not a place, so the entry also prints where in it the record's
   figure sits - the page, table or section - when that place was seen in the
   document itself. build/refloc.js holds those places, keyed by record and by
   source, and holds them only where they were read; a document it does not
   name prints its title and its link exactly as before. Nothing here is
   inferred: an absent locator is absent, and the file that would hold it says
   in REFLOC_MISSING why it is not there. */
function refLocatorFor(rec,ref){
  try{
    if(typeof REFLOC==='undefined'||!rec) return '';
    var byRec=REFLOC[String(rec)]; if(!byRec) return '';
    var e=byRec[String(ref)]; if(!e) return '';
    return String(e.loc||'').trim();
  }catch(e){ return ''; }
}
function srcList(ids,rec){
  var h='<ol class="refs">';
  ids.forEach(function(ref){
    var s=srcById(ref);
    /* a citation that cannot resolve is printed, not dropped: a shorter list
       would read as a complete one, which is the failure this change exists
       to stop */
    if(!s){ refMissing(ref); h+='<li class="refmissing" style="color:#b00020">reference not in this build: '+esc(String(ref))+'</li>'; return; }
    var loc=refLocatorFor(rec,ref);
    h+='<li>'+esc(s.title)+(loc?' <span class="refloc" title="where in this document the record\u2019s figures were read">'+esc(loc)+'</span>':'')+(s.url?'<br><a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.url)+'</a>'+(s.urlNote?' <span class="refurlnote">'+esc(s.urlNote)+'</span>':''):'')+'</li>';
  });
  return h+'</ol>';
}
/* the numbers in this block's sentences ("(ref 36)", "(ref 37)") are registry
   positions printed to the reader. build/printed-refs.json binds each one to the
   id that position holds, and build/sources.py check fails the build if a
   position stops holding it. The words are not changed here: naming the document
   instead of the number is a reader-facing change that needs the owner's word. */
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
    h+='<details><summary>Coating parameters<span></span></summary><div class="body"><table><tbody>';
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
    h+='<details><summary>Coating parameters<span></span></summary><div class="body"><table><tbody>';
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
  h+='<details><summary>Coating parameters<span></span></summary><div class="body"><table><tbody>';
  ih.process.forEach(function(p){ h+='<tr><td class="nm">'+esc(p[0])+'</td><td>'+esc(p[1])+'</td></tr>'; });
  h+='</tbody></table><p class="small">Starting ranges from the film-coating study (ref 37) and the Colorcon sheet (ref 36). Set them on your own pan.</p></div></details>';
  return h;
}
var EDA_REG_URL='https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx';
function brandsBlock(a,form,opts){
  opts=opts||{};
  /* the market list is filed by dosage form, and a delayed-release, sustained-
     release or floating tablet is a tablet in it: the record's own tablet list
     is the list these products are in, and asking for a key the data has no
     list under printed "no brand for this form" over a list that exists */
  var _bk=form;
  if(!(a.brands&&a.brands[form])&&isTabletForm(form)) _bk='tablet';
  var list=(a.brands&&a.brands[_bk])||[];
  var h='';
  /* The capsule-state warning says why this record's capsule form is not a
     full formula. That belongs on a card that builds one; in a brands block it
     answers a question nobody asked there, and on a documented composition it
     pushed out the sentence that says whether any brand is recorded at all. A
     caller that only wants the list passes noStateNote and gets the list or the
     honest line. */
  if(!opts.noStateNote&&form==='capsule'&&a.capsule&&a.capsule.state!=='full'&&a.capsule.state!=='qualitative'&&a.capsule.state!=='brands_only'){
    h+='<div class="msg warn">'+esc(a.capsule.reason||'')+'</div>';
    var alt=((a.brands&&a.brands.capsule&&a.brands.capsule.length)?a.brands.capsule:((a.brands&&a.brands.softgel)||[]));
    if(alt.length){ h+='<p class="small">Capsules that do exist in Egypt for this API:</p>'; list=alt; }
    else return h;
  }
  if(!list.length) return h+(a.user?'<p class="small">Your own entry: no brand table was recorded. Add the products you know if you have them.</p>':'<p class="small">No brand for this form appears in this tool\u2019s Egyptian market snapshot.</p>');
  /* THE FORM EACH PRODUCT IS, FROM THE LIST IT SITS IN.
     His 27 Dec spec, §10, asks each brand row to name its dosage form. The record
     does not carry a form field per product: the form is the key the list is
     filed under (tablet, capsule, softgel, gel), which is the record's own
     statement about every product in that list. A form the record does not name
     prints nothing rather than a guess, and the record's own note still carries
     the cases where a list mixes release types (metformin's does, and says so). */
  var FORMWORD={tablet:'Tablet',tablet_er:'Tablet, extended release',tablet_ec:'Tablet, enteric-coated (delayed release)',tablet_sr:'Tablet, sustained release',tablet_gr:'Tablet, gastro-retentive (floating)',capsule:'Capsule',softgel:'Softgel',
    sachet:'Sachet / granules',suspension:'Oral suspension',syrup:'Syrup / oral solution',gel:'Gel',
    cream:'Cream',ointment:'Ointment',suppository:'Suppository',injection:'Injection'};
  /* the word comes from the list the product is filed under, not from the form
     the card is set to: diclofenac's tablet list holds dispersible tablets and
     one enteric product, so labelling every row with the card's release form
     would say something about a marketed product that nothing supports */
  var formWord=FORMWORD[_bk]||'';
  h+='<div class="stack">';
  list.forEach(function(b){ h+='<div class="sitem"><div class="sname">'+esc(b[0])+'</div>'
    +'<div class="sline"><span class="slab">Strength</span><span class="sval">'+esc(b[1]||'-')+'</span></div>'
    +(formWord?('<div class="sline"><span class="slab">Form</span><span class="sval">'+esc(formWord)+'</span></div>'):'')
    +'<div class="sline"><span class="slab">Manufacturer</span><span class="sval">'+esc(b[2])+'</span></div>'
    +(b[3]?('<div class="sline"><span class="slab">Registration</span><span class="sval">EDA '+esc(b[3])+'</span></div>'):'')
    +(b[4]?('<div class="sline"><span class="slab">Status</span><span class="sval">'+esc(b[4])+'</span></div>'):'')
    /* HIS §10, THE THREE FIELDS THE LIST DID NOT CARRY: the pack, the source each
       row was read from, and the day it was read. They print only where the
       brand's own register record states them - nothing here is inferred from
       the strength, from a leaflet or from another brand - and a row without
       them prints nothing for them rather than a blank that reads as "checked
       and absent". */
    +(b[5]?('<div class="sline"><span class="slab">Pack size</span><span class="sval">'+esc(b[5])+'</span></div>'):'')
    +(b[6]?('<div class="sline"><span class="slab">Source</span><span class="sval"><a href="'+EDA_REG_URL+'" target="_blank" rel="noopener">Egyptian Drug Authority register</a>, registration '+esc(b[3]||'')+', read '+esc(vfLongDate(b[6]))+'</span></div>'):'')
    /* A ROW THE REGISTER DID NOT RETURN SAYS SO, WITH THE SEARCHES THAT WERE RUN.
       A row with no pack and no register entry looks the same whether nobody
       looked or the register has nothing under that name, and deleting a product
       that may exist under another name loses what he cannot get back. */
    +(b[7]?('<div class="sline"><span class="slab">Register check</span><span class="sval">'+esc(b[7])+'</span></div>'):'')
    +'</div>'; });
  h+='</div>';
  if(a.brandNote) h+='<p class="small" style="margin-top:8px">'+esc(a.brandNote)+'</p>';
  /* the line under the list names the source the list actually has.
     It said the EDA register records these products, which no record supports:
     the lists come from the Egyptian Drug Database (CC0, adwya.iegy.net, market
     snapshot June 2026), the source build/risk-notes.js attributes, and a record
     whose list was read off the EDA register says so in its own note - so the
     sentence carries that case rather than claiming a register entry for every
     record. The caution stays: the snapshot is not a regulatory reference. */
  h+='<p class="small">Market snapshot: the Egyptian products the Egyptian Drug Database (CC0, adwya.iegy.net, June 2026) lists for this active; where this record\u2019s own note says its list was read from the EDA register, it came from there instead. Availability and strengths change, and this is not a regulatory reference: check the product on the EDA database before you quote it.</p>';
  /* WHAT THIS LIST RECORDS, AND WHAT IT DOES NOT.
     The rest of his §10 list - pack size, registration status, last verification
     date - is not held for most products here, and a blank beside a brand reads
     as "checked and absent" rather than "not recorded". So the fields that exist
     are counted, the field that does not exist says so once for the whole list,
     and the last verification date is the one the record itself states: the day
     its list was read off the EDA register, or the snapshot's own date. */
  var _dated=String(a.brandNote||'').match(/\b\d{1,2}\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4}\b/);
  var _regs=list.filter(function(b){ return b&&b[4]; }).length;
  /* the counts under the list are counted from the rows, so a list where every
     row was read and a list where none was cannot print the same sentence */
  var _packs=list.filter(function(b){ return b&&b[5]; }).length;
  var _read=list.filter(function(b){ return b&&b[6]; }).length;
  h+='<div class="brandmeta">';
  h+='<div class="sline"><span class="slab">Registration status</span><span class="sval">'+
     (_regs?(esc(String(_regs))+' of '+esc(String(list.length))+' products in this list carry it'+(list.length>_regs?'; the rest are recorded by name, strength and applicant only':'')):'searched and absent: the register lists name, strength and applicant only, and no product in this list carries it')+'</span></div>';
  h+='<div class="sline"><span class="slab">Pack size</span><span class="sval">'+(_packs?(esc(String(_packs))+' of '+esc(String(list.length))+' products in this list carry the pack their own register record states'+(list.length>_packs?'; the rest carry none, and none is inferred':'')):'searched and absent: the register this list was read from carries no pack size for any product')+'</span></div>';
  h+='<div class="sline"><span class="slab">Last verification</span><span class="sval">'+
     (_read?('each row carries the day its own register record was read'+(list.length>_read?(', on '+esc(String(_read))+' of the '+esc(String(list.length))+' products in this list'):'')):(_dated?('the record\u2019s own reading of the register, '+esc(_dated[0])):'the snapshot\u2019s own date, June 2026; no per-product reading is recorded for this list'))+'</span></div>';
  h+='</div>';
  h+='<p class="small">This list is names, strengths and applicants. No quantitative formulation is published for these products, and this tool holds none for them: a registered product\u2019s complete composition is not public, so nothing here is offered as one.</p>';
  return h;
}

/* ---------- v7: dosage forms, US regulatory ---------- */
var FORMSEL=[
 ['tablet','Tablet, immediate release'],
 /* the three release forms the picker had no name for. Each one is a tablet and
    each is computed from the record's own tablet composition: what the form
    changes is the name the record carries and the tests the form takes, never
    the arithmetic. */
 ['tablet_ec','Tablet, enteric-coated (delayed release)'],
 ['tablet_sr','Tablet, sustained release'],
 ['tablet_gr','Tablet, gastro-retentive (floating)'],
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
/* ---- the record's own release form --------------------------------------
   A record whose product is enteric-coated, sustained-release or
   gastro-retentive was described and computed as a plain immediate-release
   tablet: the picker had no name for those forms, so the card said "Tablet,
   immediate release" over a delayed-release composition and gave it the six
   tests of an immediate-release tablet. The four records that state such a form
   are named here, and the card opens on it.

   Two places, on purpose. `formKey` is the record's own field, written into the
   data so the statement travels with the record. The map below is the same
   statement kept in the code, because the live page reads its records from
   Firestore: a field that has not been written to the database yet would leave
   the record described as an immediate-release tablet again. The record's own
   field wins where it is present.
   ------------------------------------------------------------------------ */
var TABFORMS={tablet:1,tablet_ec:1,tablet_sr:1,tablet_gr:1};
/* is this form a tablet, for the purposes of the tablet card and its controls */
function isTabletForm(k){ return !!TABFORMS[String(k||'')]; }
/* Each entry is what the record itself says, not a form assigned to it: the
   name reads "(delayed release)" and the coat is filed as enteric on the two
   that are enteric-coated, the name reads "(sustained release)" on the one that
   is, and the name reads "(gastro-retentive)" on the floating tablet whose own
   challenge is that it has to rise and stay up. */
var RECFORM={'diclofenac':'tablet_ec','pantoprazole':'tablet_ec',
             'lacosamide-sr':'tablet_sr','lacosamide-gr':'tablet_gr'};
function formKeyOf(a){
  if(!a) return '';
  var k=String(a.formKey||RECFORM[a.id]||'');
  return TABFORMS[k]?k:'';
}
/* the form a record opens on: its own stated release form, else the form its
   composition is in */
function ownForm(a){
  var k=formKeyOf(a);
  if(k) return k;
  if(a&&a.gel) return 'gel';
  var c=(a&&a.capsule)||{};
  return (c.primary||c.state==='full')?'capsule':'tablet';
}
function formAvailable(a,k){
  if(a.gel) return (k==='gel');
  /* a record that states its own release form is offered that form and not the
     plain tablet this tool would otherwise compute it as: an enteric-coated
     tablet is not an immediate-release one, and a button that renamed it back
     would restore the label this change exists to remove */
  var _own=formKeyOf(a);
  if(_own&&_own!=='tablet'){
    if(k===_own) return true;
    if(k==='tablet') return false;
  }
  /* a tablet form is offered only where the record actually holds a tablet
     composition: a capsule record whose tablet half was removed has no tablet
     to show, and a button that opens an empty card is not a form */
  if(k==='tablet') return !!((a.formula&&a.formula.length)||a.tw!=null);
  if(k==='capsule'){ var c=a.capsule||{state:'none'}; return (c.state==='full'||c.state==='qualitative'||c.state==='brands_only'||c.state==='softgel'||c.state==='sr_pellets'); }
  if(k==='gel'&&a.gel) return true;
  return !!(FORMS[a.id]&&FORMS[a.id][k]);
}
function formLabel(k){ for(var i=0;i<FORMSEL.length;i++){ if(FORMSEL[i][0]===k) return FORMSEL[i][1]; } return k; }
/* What the RECORD says its form is, as against what this tool is set to compute.
   A record that states no form gets no form invented for it: the control used to
   print the tool's own selection ("Tablet, immediate release") as if the record
   said it, which put an immediate-release label on a published controlled-release
   trilayer tablet. */
function statedForm(a){
  var f=(a&&a.form!=null)?String(a.form).trim():'';
  /* a record that states its release form by key states it just as plainly as
     one that states it in words: the badge and the Form line print the name the
     key resolves to, and neither prints "form not stated" over a record that
     has said which form it is */
  if(!f){ var k=formKeyOf(a); if(k&&k!=='tablet') f=formLabel(k); }
  return f;
}
function statedFormLine(a){
  var f=statedForm(a);
  return f?f:'no form stated by the record';
}
function noDataReason(a,k){
  if(k==='tablet') return 'No tablet composition is held for this API: its composition is a capsule fill, and no tablet source is recorded for it.';
  if(k==='nasal') return 'None of the APIs in this tool has a nasal product in the US listing set used for this snapshot, so there is no sourced nasal composition to show.';
  if(k==='drops_ear') return 'No single-ingredient ear drop of this API is in the US listing set: the ear products that exist are combinations (ciprofloxacin with dexamethasone or hydrocortisone).';
  return 'No single-ingredient '+esc(short(a))+' product in this form with a label composition was found in the US listing set (openFDA, snapshot '+esc(SNAPD.dl)+').';
}
/* The label's ingredient strings are written for the product the label belongs
   to. Two things in them are wrong once the card shows another form: one row can
   name two ingredients, and a function can be true of a suspension and false of a
   tablet. Both are corrected here, at render time, and only for solid oral forms;
   the label's own words are kept everywhere else. */
var _SOLID_FN={
  'xanthan gum':'Release-controlling matrix polymer',
  'hypromellose':'Release-controlling matrix polymer',
  'sodium carbonate':'Alkaliser / pH adjuster',
  'talc':'Glidant / antiadherent',
  'colloidal silicon dioxide':'Glidant',
  'magnesium stearate':'Lubricant',
  'povidone':'Binder'
};
var _KNOWN_EXC=['colloidal silicon dioxide','magnesium stearate','xanthan gum','hypromellose','povidone','sodium carbonate','talc','titanium dioxide','polysorbate 80','microcrystalline cellulose','croscarmellose sodium','sodium starch glycolate'];
function splitIngs(name){
  var n=String(name||'').trim();
  var m=n.split(/\s+and\s+/i);
  if(m.length===2&&_KNOWN_EXC.indexOf(m[1].toLowerCase())>=0&&_KNOWN_EXC.indexOf(m[0].toLowerCase())>=0) return [m[0].trim(),m[1].trim()];
  return [n];
}
function fnForForm(name,labelFn,solid){
  if(!solid) return labelFn;
  var k=String(name||'').toLowerCase().trim();
  return _SOLID_FN[k]||labelFn;
}
/* a group with a heading and nothing under it promises something and delivers
   nothing: the refusal state left two of them on the card */
/* His §5 material for every excipient is printed inside the Cautions
   disclosure, and a shut section is a door with no writing on it: a reader who
   opened the Risk tab saw a summary line and nothing else. It is not opened
   here - opening it would push the tab down on every card, which is the
   crowding he objects to - it is labelled: the door says what is behind it, and
   the tab carries one line naming it. Every section keeps the state it had. */
function markExcintSection(root){
  try{
    var r=root||document;
    Array.prototype.forEach.call(r.querySelectorAll('[data-excint]'),function(el){
      var total=el.getAttribute('data-exc-total'), lim=el.getAttribute('data-exc-lim');
      if(total==null||lim==null) return;
      var words=total+' excipient'+(total==='1'?'':'s')+', '+lim+' with a limitation stated in this record\u2019s sources';
      var d=el.closest?el.closest('details'):null;
      var sum=d?d.querySelector('summary'):null;
      if(sum&&!sum.querySelector('[data-excsum]')){
        var sp=document.createElement('span');
        sp.setAttribute('data-excsum','1');
        sp.className='excsum';
        sp.textContent=' \u2014 Compatibility, per excipient: '+words;
        sum.appendChild(sp);
      }
    });
  }catch(e){}
}
window.markExcintSection=markExcintSection;
function sweepEmptyGroups(root){
  try{ markExcintSection(root); }catch(e){}
  try{ dropEmptyGroups(root); }catch(e){}
  try{ setTimeout(function(){ dropEmptyGroups(root); },0); }catch(e){}
  try{ setTimeout(function(){ dropEmptyGroups(root); },450); }catch(e){}
}
function dropEmptyGroups(root){
  try{
    /* structural emptiness only: a body with no child elements at all is a
       heading with nothing under it. A body whose children are collapsed is not
       empty, and must not be swept away by a text test that cannot see inside a
       closed details. */
    Array.prototype.forEach.call(root.querySelectorAll('.csect'),function(d){
      var b=d.querySelector('.csectbody');
      if(b&&!b.children.length&&!String(b.textContent||'').trim()) d.parentNode&&d.parentNode.removeChild(d);
    });
    Array.prototype.forEach.call(root.querySelectorAll('details'),function(d){
      if(d.classList.contains('csect')) return;
      /* a disclosure whose body is a bare text node has no element children and
         was being removed text and all: 44 explanations across the site went that
         way. Emptiness is about text, not about elements, so the test reads the
         disclosure's own text with the summary taken out. */
      var kids=Array.prototype.filter.call(d.children,function(c){ return c.tagName!=='SUMMARY'; });
      if(kids.length) return;
      var txt='';
      Array.prototype.forEach.call(d.childNodes,function(n){ if(n.nodeType===3) txt+=n.textContent; });
      if(!String(txt).trim()) d.parentNode&&d.parentNode.removeChild(d);
    });
  }catch(e){}
}
/* ---- the tool's proposal ------------------------------------------------
   Some forms carry the label's ingredient list and no published formula. The
   card has nothing to calculate from, so the tool proposes a level for each
   excipient. Every level sits inside a range the tool already holds from a
   named document, and the range and that document are printed beside it. A row
   with no range says so and says what must be measured. None of it is a
   recommendation: the badge and the sentence say whose proposal it is. */
var _BANDIDX=null;
/* a range is only usable for the job the excipient does in this form: binder,
   matrix former, coating, glidant, lubricant and disintegrant ranges are
   different numbers for the same material, and taking the first the record
   holds is how a proposal ends up technically sourced and practically wrong */
function bandKind(role,cite,name){
  var t=(String(role||'')+' '+String(cite||'')+' '+String(name||'')).toLowerCase();
  if(/release-controlling|matrix|sustained.?release|extended.?release/.test(t)) return 'matrix';
  if(/disintegrant/.test(t)) return 'disintegrant';
  if(/glidant|antiadherent/.test(t)) return 'glidant';
  if(/lubricant/.test(t)) return 'lubricant';
  /* binder before coating: a monograph line reads "tablet binder, tablet
     diluent or coating agent", and the first noun there is the job */
  if(/binder|granulat/.test(t)) return 'binder';
  if(/coating/.test(t)) return 'coating';
  if(/diluent|filler/.test(t)) return 'diluent';
  if(/alkali|ph adjust/.test(t)) return 'alkaliser';
  return 'unspecified';
}
var _FNKIND={'release-controlling matrix polymer':'matrix','binder':'binder','glidant':'glidant',
  'glidant / antiadherent':'glidant','lubricant':'lubricant','disintegrant':'disintegrant',
  'coating':'coating','diluent':'diluent','alkaliser / ph adjuster':'alkaliser'};
var _KINDWORD={matrix:'release-controlling matrix',binder:'binder',glidant:'glidant',lubricant:'lubricant',
  coating:'coating',disintegrant:'disintegrant',diluent:'diluent',alkaliser:'alkaliser'};
/* a name is not a substance. The same material arrives as "hydroxypropyl
   methylcellulose" on one label and "Hypromellose K15M" in one monograph, and as
   "citric acid", "citric acid monohydrate" and "anhydrous citric acid" across
   three records; matching the string reported a range as absent while the tool
   held it under another name. */
var _SUBST=[
  [/hydroxypropyl ?methyl ?cellulose|\bhpmc\b/, 'hypromellose'],
  [/\bpvp\b|polyvinyl ?pyrrolidone/, 'povidone'],
  [/colloidal (anhydrous )?silica|aerosil|silicon dioxide/, 'colloidal silicon dioxide'],
  [/sodium lauryl ?sulpha?te|sodium laurilsulphate/, 'sodium lauryl sulfate'],
  [/croscarmellose/, 'croscarmellose sodium'],
  [/sodium starch glycolate|carboxymethyl starch/, 'sodium starch glycolate'],
  [/citric acid/, 'citric acid'],
  [/magnesium stearate/, 'magnesium stearate'],
  [/microcrystalline cellulose/, 'microcrystalline cellulose'],
  [/titanium dioxide/, 'titanium dioxide'],
  [/polysorbate/, 'polysorbate'],
  [/xanthan/, 'xanthan gum'],
  [/talc/, 'talc'],
  [/sodium carbonate/, 'sodium carbonate'],
  [/sodium bicarbonate/, 'sodium bicarbonate']
];
function substanceKey(name){
  var n=String(name||'').toLowerCase().replace(/\([^)]*\)/g,' ').replace(/\s+/g,' ').trim();
  for(var i=0;i<_SUBST.length;i++){ if(_SUBST[i][0].test(n)) return _SUBST[i][1]; }
  return n;
}
function bandIndex(){
  if(_BANDIDX) return _BANDIDX;
  var ix=[];
  try{
    var recs=(typeof DATA!=='undefined'&&DATA)?DATA:((REG&&REG.records)||[]);
    recs.forEach(function(r){
      (r.formula||[]).forEach(function(row){
        if(!row||row.length<9) return;
        var lo=row[5], hi=row[6];
        if(lo==null||hi==null) return;
        var cite=String(row[8]||'');
        /* a band with no named document behind it supports no proposal */
        if(/no guideline basis|not taken from a named published source/i.test(cite)) return;
        var nm=String(row[0]||'').trim();
        /* the unit is whatever the document states. A milligram band is not a
           percentage: turning one into the other needs the tablet weight of the
           formulation the band was stated for, and the record holds it. */
        var unit=/%/.test(cite)?'%':(/(\d+(?:\.\d+)?)\s*[-\u2013]\s*(\d+(?:\.\d+)?)\s*mg/i.test(cite)?'mg':'%');
        var l2=+lo, h2=+hi, conv=null;
        if(unit==='mg'){
          var tw=+r.tw;
          if(!(tw>0)) return;
          conv={lo:+lo,hi:+hi,tw:tw};
          l2=+(+lo/tw*100).toFixed(2); h2=+(+hi/tw*100).toFixed(2);
        }
        ix.push({name:nm,key:substanceKey(nm),lo:l2,hi:h2,unit:unit,conv:conv,cite:cite,
                 rec:r.id,kind:bandKind(row[1],cite,nm),role:String(row[1]||'')});
      });
    });
  }catch(e){}
  _BANDIDX=ix; return ix;
}
function bandFor(name,fn){
  var ix=bandIndex(), k=substanceKey(name);
  var want=_FNKIND[String(fn||'').toLowerCase().trim()]||null;
  var cands=ix.filter(function(b){ return b.key===k||b.key.indexOf(k)===0||k.indexOf(b.key)===0; });
  if(want){
    var m=cands.filter(function(b){ return b.kind===want; });
    if(m.length){
      /* the best band for the job, in this order: one a monograph states for
         the use (a use-level range), then one that is actually a range rather
         than a single formulation's figure, then the one whose name carries the
         grade, because a matrix polymer is named by its grade */
      var mono=function(c){ return /^Handbook of Pharmaceutical Excipients|monograph/i.test(String(c||''))?1:0; };
      m.sort(function(a,b){
        if(mono(b.cite)!==mono(a.cite)) return mono(b.cite)-mono(a.cite);
        var ra=(+b.hi>+b.lo)?1:0, rb=(+a.hi>+a.lo)?1:0;
        if(ra!==rb) return ra-rb;
        return b.name.length-a.name.length;
      });
      return m[0];
    }
  }
  return {none:true,want:want,have:cands.map(function(b){ return b.kind; }),name:name};
}
function proposedLevel(b){
  if(!b||b.none) return null;
  var lo=+b.lo, hi=+b.hi;
  if(!(hi>lo)) return lo;
  /* a matrix polymer at the bottom of its range: the label claim is most of
     this tablet, and a matrix former is the row that eats the room left */
  if(b.kind==='matrix') return +lo.toFixed(2);
  var mid=(lo+hi)/2;
  var step=(hi-lo)>8?1:((hi-lo)>2?0.5:0.25);
  var v=Math.round(mid/step)*step;
  if(v<lo) v=lo;
  if(v>hi) v=hi;
  return +v.toFixed(2);
}
/* what to measure follows the job the excipient does: a viscosity test on an
   alkaliser measures nothing. A function this tool cannot name a test for says
   the level needs a source instead of inventing one. */
var _MEASURE={
  matrix:'a viscosity or swelling test on the polymer in this blend, and the release profile it gives at the chosen level',
  alkaliser:'the microenvironmental pH inside the blend, and the pH and stability of the finished form',
  glidant:'the flow of the blend, as flow time or angle of repose, and whether the die fills evenly at the press speed you run',
  lubricant:'the ejection force it needs, and how sensitive the blend is to over-lubrication',
  disintegrant:'the disintegration time, and the wetting the tablet shows at that level',
  binder:'the strength of the granule, and the particle-size distribution it gives the granulate',
  coating:'the film thickness, and the barrier it gives, measured on the finished unit',
  diluent:'the fill weight, and the tablet weight the blend gives at that level'
};
/* "a binder and a binder and a release-controlling matrix" is what a bare join
   prints; the count is the thing worth saying */
function kindList(arr){
  var c={};
  arr.forEach(function(k){ var w=_KINDWORD[k]||k; c[w]=(c[w]||0)+1; });
  var words={2:'two',3:'three',4:'four'};
  return Object.keys(c).map(function(w){ return (c[w]>1?(words[c[w]]||String(c[w])):'a')+' '+w; }).join(' and ');
}
function noBandWhy(b,name){
  var want=(b&&b.want)?b.want:null;
  var have=(b&&b.have&&b.have.length)?b.have.map(function(k){ return _KINDWORD[k]||k; }):null;
  var meas=want?(_MEASURE[want]||null):null;
  var head='';
  if(want&&have&&have.length){
    head='This tool holds a range for '+name+', but not for what it does in this form: it holds '+kindList(have)+' range'+(have.length>1?'s':'')+', and this row needs a '+(_KINDWORD[want]||want)+' range. No level is drawn from the range that is here. ';
  }else if(want){
    head='This tool holds no '+(_KINDWORD[want]||want)+' range for '+name+', so no level is drawn. ';
  }else if(have&&have.length){
    /* a range is held, just not one for what this form makes the excipient do:
       saying no range is held here contradicted the range column beside it */
    head='This tool holds '+kindList(have)+' range'+(have.length>1?'s':'')+' for '+name+', and none of them is for the function this form gives it, so no level is drawn from them. ';
  }else{
    head='This tool holds no documented use-level range for '+name+', so no level is drawn. ';
  }
  if(meas) return head+'The level has to come from a measurement on this form: '+meas+', before a level is fixed.';
  return head+'No test can be named for this function here, so the level needs a source rather than a test this tool invents.';
}
function proposalBlock(a,k,f){
  if(!f||!f.ings||!f.ings.length) return '';
  /* a liquid-filled capsule is a shell around a liquid: its excipient levels are
     shares of the fill, not of a tablet, so it is not a solid oral form here */
  var solid=/^(tablet|capsule)/i.test(String(f.df||''))&&!/liquid.?fill/i.test(String(f.df||''));
  /* A level in this block is a share of a tablet. That is the right object for a
     tablet or a capsule and the wrong one for a syrup, a suspension, drops, a
     gel, a cream, an ointment, an injection or a suppository, where a level is a
     concentration in the vehicle or a share of the fill. Proposing tablet
     percentages there would be a sourced-looking answer to a different question,
     so the block is withheld and says why. */
  if(!solid){
    return '<div class="fproposal withheld" data-proposal-withheld="1">'+
      '<div class="fphead"><b>No proposed composition for this form</b></div>'+
      '<p class="small" style="margin:6px 0 0">This is '+esc(String(f.df||'a form').toLowerCase())+'. A proposed level in this tool is a share of a tablet\u2019s weight, and a form dosed by volume or by fill is not composed that way: its levels are concentrations in the vehicle, not percentages of a tablet. The label\u2019s ingredient list above is what this record holds for it, and no proposal is made on that basis.</p></div>';
  }
  var rows=[], sum=0, unresolved=[];
  f.ings.forEach(function(x){
    splitIngs(x.n).forEach(function(nm){
      var fn=fnForForm(nm,x.f,solid);
      /* a label that names three jobs at once - "Polymer / binder / film" - does
         not say which one this form uses. On a modified-release form the polymer
         is the release-controlling one, and that is the kind of range the row
         needs; the band itself is not widened, only the kind asked for. */
      if(/_(er|sr|xr)$/i.test(String(k||''))&&/polymer/i.test(fn)) fn='Release-controlling matrix polymer';
      var b=bandFor(nm,fn), lv=proposedLevel(b);
      if(lv==null) unresolved.push(nm); else sum+=lv;
      rows.push({name:nm,fn:fn,band:b,level:lv});
    });
  });
  if(!rows.length) return '';
  /* the strength, as a number: a.dose is the label's dosing sentence, not a
     figure, and reading it as one printed a tablet weight of NaN */
  var dose=null;
  try{
    var _s=String((f&&f.str)||'').match(/(\d+(?:\.\d+)?)/);
    if(_s) dose=+_s[1];
    else if(a&&a.refDose!=null&&!isNaN(+a.refDose)) dose=+a.refDose;
  }catch(e){}
  var w=(dose!=null&&sum>0&&sum<95)?+(dose/(1-sum/100)).toFixed(1):null;
  var h='<div class="fproposal" data-proposal="1">';
  h+='<div class="fphead"><span class="fpbadge">The tool\u2019s proposal</span><b>Proposed composition for this form</b></div>';
  h+='<p class="small" style="margin:6px 0 8px">This form carries the label\u2019s ingredient list and no published formula for it, so nothing here is a documented composition. Each level below is a level this tool proposes, chosen inside a range that a named document states for that excipient\u2019s use; the range and the document are printed beside it, so a level can be checked against the range rather than trusted because it is printed. A row the tool holds no range for says so and says what must be measured before it can be fixed. Change any level and the batch figures below change with it.</p>';
  /* Rows are a grid, not a <table>. The composition pipeline wraps every table
     in the card in its own sideways-scrolling wrapper and re-classifies it on a
     tab click, which lifts a table out of the block that explains it; the block
     then reads as a heading over nothing. A grid of rows cannot be taken away
     from its own block, and it still carries table roles for a reader that
     needs them. */
  h+='<div class="fpt" data-proposal-table="1" role="table">';
  h+='<div class="fptrow fpthead" role="row"><span role="columnheader">Ingredient</span><span role="columnheader">Function</span><span role="columnheader">Range the document states</span><span role="columnheader">The tool\u2019s level</span><span role="columnheader">Where the range comes from</span></div>';
  rows.forEach(function(r){
    var band=r.band&&!r.band.none?r.band:null;
    /* the basis is the document's, not ours: where its column is headed
       Concentration (%) and does not restate a w/w basis, the row prints a
       percentage in that column and does not claim w/w */
    var _basis=(band&&/does not restate the w\/w basis/i.test(band.cite))?'% in the document\u2019s concentration column':'% w/w';
    var range=band?(esc(band.lo)+'\u2013'+esc(band.hi)+_basis+(band.conv?('<br><span class="muted">'+esc(band.conv.lo)+'\u2013'+esc(band.conv.hi)+' mg per tablet on a '+esc(band.conv.tw)+' mg tablet</span>'):'')+(band.kind==='matrix'?'<br><span class="muted">'+esc(band.name)+'</span>':'')):(r.band&&r.band.have&&r.band.have.length?'<span class="muted">range held, wrong kind</span>':'<span class="muted">no range held</span>');
    var level=r.level!=null?(esc(r.level)+'% w/w'):'<span class="muted">must be measured</span>';
    var cite=band?('<span class="cite" data-cite="'+esc(band.cite)+'">'+esc(citeLabel(band.cite))+'</span>'+((!/^Handbook of Pharmaceutical Excipients|monograph/i.test(band.cite))?' <span class="muted">That is one formulation\u2019s range from the study, not a monograph\u2019s use level: it is what that formulation used, and it is printed as such.</span>':'')):('<span class="muted">'+esc(noBandWhy(r.band,r.name,r.fn))+'</span>');
    h+='<div class="fptrow" role="row"><span class="nm" role="cell">'+esc(r.name)+'</span><span role="cell">'+esc(r.fn)+'</span><span role="cell">'+range+'</span><span role="cell"><b>'+level+'</b></span><span class="fpsrc" role="cell">'+cite+'</span></div>';
  });
  h+='</div>';
  var tail='<p class="small" style="margin:8px 0 0">';
  if(w!=null){
    tail+='The levels with a range add to <b>'+esc(+sum.toFixed(2))+'% w/w</b>. On a '+esc(dose)+' mg label claim that puts the tablet at about <b>'+esc(w)+' mg</b>, which is the label claim plus the excipients this block can fix, not a published tablet weight. ';
  }else{
    tail+='The levels with a range add to <b>'+esc(+sum.toFixed(2))+'% w/w</b>; no tablet weight is derived while a row is unresolved. ';
  }
  if(unresolved.length) tail+='<b>'+esc(unresolved.length)+' row'+(unresolved.length>1?'s':'')+' unresolved</b> ('+esc(unresolved.join(', '))+'), so both figures move once '+(unresolved.length>1?'those rows are':'that row is')+' measured.';
  tail+='</p>';
  h+=tail+'</div>';
  return h;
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
  /* the head figures block belongs at the top of the card, and this branch is
     the one that paints a form with no quantities: the slot the other states use
     is not in this path, so it is emitted here */
  /* the head cell and the sentence under it promise a proposal, so they are
     written from the block that was actually built rather than from a guess
     about it: a card that says "the tool's proposal, below" and carries no
     proposal is the worst of both */
  var _propHtml='';
  try{ _propHtml=proposalBlock(a,k,f); }
  catch(e){ _propHtml='<div class="fproposal withheld" data-proposal-withheld="1"><div class="fphead"><b>No proposed composition for this form</b></div><p class="small" style="margin:6px 0 0">The tool could not build a proposal for this form, so none is shown. The label\u2019s ingredient list above is what this record holds for it.</p></div>'; }
  var _propHasLevels=!!_propHtml&&_propHtml.indexOf('data-proposal-withheld')<0;
  try{ if(!(a&&a.gel)) h+=cardSummaryEmpty(a,/^capsule/i.test(String(f.df||'')),_propHasLevels); }catch(e){}
  h+='<div class="fblock"><div class="fname">'+esc(f.brand||'')+' &middot; '+esc(f.str||'')+'</div>';
  h+='<div class="fmeta">'+esc(f.df||'')+(f.route?' &middot; '+esc(f.route):'')+' &middot; '+esc(f.lab||'')+(f.cat?' &middot; '+esc(f.cat):'')+(f.appno?' &middot; '+esc(f.appno):'')+(f.ndc?' &middot; NDC '+esc(f.ndc):'')+'</div></div>';
  h+='<h3>Composition stated on the label</h3>';
  h+='<table><thead><tr><th>Ingredient</th><th>Function</th></tr></thead><tbody>';
  var _solid=/^(tablet|capsule)/i.test(String(f.df||''));
  (f.ings||[]).forEach(function(x){
    splitIngs(x.n).forEach(function(nm){
      h+='<tr><td class="nm">'+esc(nm)+'</td><td>'+esc(fnForForm(nm,x.f,_solid))+'</td></tr>';
    });
  });
  h+='</tbody></table>';
  h+='<p class="formnote">The label lists these ingredients without quantities, so no percentage is shown for this form and none has been calculated. '+
     ((f.ings&&f.ings.length)
        ? (_propHasLevels
            ? 'For the forms that carry a published formula the tool does calculate one; this form carries none, so what follows is the tool\u2019s own proposal, marked as a proposal, not a composition taken from a document.'
            : 'For the forms that carry a published formula the tool does calculate one; this form carries none, and the tool does not build a proposal for it, so the label\u2019s ingredient list above is what this record holds.')
        : 'For the tablet and capsule forms the tool does calculate a formula.')+'</p>';
  /* the monograph this record holds is written for the immediate-release
     article, and its limits are printed further down this card. On a form that
     monograph does not describe, that has to be said here, in the open, right
     after the sentence about the label: inside the collapsed specification
     section it was a footnote to a table a reader might never open. */
  if(/_(er|sr|xr)$/i.test(String(k||''))&&a.spec&&a.spec.rows&&a.spec.rows.length){
    h+='<div class="formwarn" data-specform="1"><b>This monograph is not this form\u2019s.</b> The only monograph this record holds is written for the immediate-release article. This tool holds no extended-release monograph for this API, so the limits under Performance Testing Considerations are not this form\u2019s: they are printed for reference, and none of them is a limit to meet on a batch of this form.</div>';
  }
  h+=_propHtml;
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
  /* What the Orange Book holds is the ingredient's listing, not necessarily this
     record's product: a 650 mg extended-release tablet stood at the top of a
     500 mg immediate-release record as its "Reference listed drug". The listing
     is compared with the record's own strength, release type and form first, and
     where it does not match it is headed as what it is, in words. */
  var fit=usFit(a,u);
  h+='<div class="kv">';
  if(fit.ok!==true){
    h+='<div class="rbwarn" data-usmismatch="1"><b>This is not this record\u2019s reference product.</b> The Orange Book holds '+esc(u.brand)+' as '+esc(prettyDF(u.df))+(fit.strengths.length?(' at '+esc(fit.strengths.join(', '))):'')+', which is '+esc(usMismatchWords(fit))+'. It is printed because it is what the file holds for the ingredient; nothing in this section is this record\u2019s reference product, its TE code or its patent position.</div>';
  }
  h+='<div><b>'+(fit.ok===true?'Reference listed drug':'Orange Book entry for this ingredient, not this record\u2019s reference')+'</b>'+esc(u.brand)+' &middot; '+esc(u.appfull||u.app)+'</div>';
  h+='<div><b>Dosage form and route</b>'+esc(prettyDF(u.df))+'</div>';
  h+='<div><b>Application</b>'+esc(u.appno)+(u.appdate?' &middot; '+esc(prettyDate(u.appdate)):'')+'</div>';
  h+='<div><b>Marketing status</b>'+esc(u.type==='DISCN'?'DISCN - discontinued in the Orange Book':(u.type==='RX'?'RX - prescription':(u.type==='OTC'?'OTC - over the counter':u.type)))+'</div>';
  h+='<div><b>Orange Book reference standard flag</b>'+esc(u.rs==='Yes'?'Yes':'No')+'</div>';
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
/* the spread, said once under the values it belongs to: where two named sources
   disagree, a reader is owed the range and not only the first number */
function _spread(t){
  return t?('<div class="src spread">'+esc(t)+'</div>'):'';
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
function chemSlug(n){ return String(n||'').toLowerCase().replace(/\([^)]*\)/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,''); }
/* A row names the salt or hydrate that is weighed (atorvastatin calcium, berberine
   hydrochloride, losartan potassium) while the chemical record is held for the
   substance. The lookup therefore tries the whole name, then drops trailing words
   one at a time until it reaches an entry, so a salt-named row finds the substance
   it is a salt of. A whole-name match always wins, so a mixture or an ester that has
   its own entry is never reduced to one of its parts. */
/* The index is built once from both sides of the same normalisation: an entry's
   key and the entry's own name. A substance stored under an abbreviation is
   therefore found from a record that spells it out - hydrochlorothiazide reaches
   the entry keyed "hctz" because that entry's name is "hydrochlorothiazide" -
   without a rule per record and without a patch for the one card that showed
   the fault. */
var _chemIdx=null;
function chemIndex(){
  if(_chemIdx) return _chemIdx;
  _chemIdx={};
  Object.keys(CHEM.apis||{}).forEach(function(k){
    var e=CHEM.apis[k]; if(!e) return;
    _chemIdx[chemSlug(k)]=e;
    if(e.name) _chemIdx[chemSlug(e.name)]=e;
    (e.aliases||e.syn||[]).forEach(function(s){ var n=chemSlug(s); if(n&&!_chemIdx[n]) _chemIdx[n]=e; });
  });
  return _chemIdx;
}
function chemLookup(key){
  if(!key) return null;
  var idx=chemIndex();
  if(idx[key]) return idx[key];
  var parts=String(key).split('-');
  for(var i=parts.length-1;i>0;i--){
    var k=parts.slice(0,i).join('-');
    if(idx[k]) return idx[k];
  }
  return null;
}
function chemSubstance(a){
  var rows=(a.formula||[]).filter(function(r){ return /^active/i.test(String(r[1]||"")); });
  var keys=rows.map(function(r){ return chemSlug(r[0]); });
  if(!keys.length){
    var nm0=String(a.name||"");
    keys.push(chemSlug(nm0.split(/\s+(?:\d|\()/)[0]));
    (a.aliases||[]).forEach(function(al){ keys.push(chemSlug(al)); });
  }
  var found=[];
  /* one entry per substance: the title and an alias can name the same entry, and
     a sentence that says the substance twice reads as two substances */
  keys.forEach(function(k){
    var e=CHEM.apis[k];
    if(!e) return;
    var dup=found.some(function(x){ return String(x.cid)===String(e.cid); });
    if(!dup) found.push(e);
  });
  if(!found.length&&CHEM.apis[a.id]) found.push(CHEM.apis[a.id]);
  return found;
}
window.chemSubstance=chemSubstance;
/* ---------- one property, more than one figure ----------
   The record's own solubility sentence and the chemical data block can print
   different figures for the same property. This does not choose between them
   and does not invent a form or a condition: it names each figure with the
   source it comes from, says what is knowable about the form, and leaves the
   reader able to see why more than one figure can be right. */
var SOL_UNITS={'mg/ml':1,'g/l':1,'mg/l':0.001,'\u00b5g/ml':0.001,'\u03bcg/ml':0.001,'ug/ml':0.001};
function solFigures(text){
  var out=[]; if(!text) return out;
  var NUM='\\d+(?:\\.\\d+)?(?:e[+-]?\\d+)?';
  var re=new RegExp('([<>]?\\s*'+NUM+'(?:\\s*(?:-|\\u2013|to)\\s*'+NUM+')?)\\s*(mg\\s*\\/\\s*m[lL]|g\\s*\\/\\s*[lL]|\\u00b5g\\s*\\/\\s*m[lL]|\\u03bcg\\s*\\/\\s*m[lL]|ug\\s*\\/\\s*m[lL]|mg\\s*\\/\\s*[lL])','g');
  var m;
  while((m=re.exec(String(text)))){
    var raw=m[1].replace(/\s/g,''), unit=m[2].toLowerCase().replace(/\s/g,'');
    var f=SOL_UNITS[unit]; if(!f) continue;
    var nums=(raw.match(new RegExp(NUM,'g'))||[]).map(Number).filter(function(x){ return isFinite(x); });
    if(!nums.length) continue;
    var lo,hi;
    if(nums.length===1){ lo=hi=nums[0]; } else { lo=Math.min.apply(null,nums); hi=Math.max.apply(null,nums); }
    lo*=f; hi*=f;
    if(raw.charAt(0)==='<') lo=0;
    if(raw.charAt(0)==='>') hi=Infinity;
    var dup=out.some(function(o){ return Math.abs(o.lo-lo)<1e-12&&(o.hi===hi||Math.abs(o.hi-hi)<1e-12); });
    if(!dup) out.push({lo:lo,hi:hi,raw:m[0].replace(/\s+/g,' ').trim()});
  }
  return out;
}
/* how far apart two figures are, as a factor; 1 when the ranges overlap */
function solGap(a,b){
  if(a.hi<b.lo) return b.lo/Math.max(a.hi,1e-12);
  if(b.hi<a.lo) return a.lo/Math.max(b.hi,1e-12);
  return 1;
}
var SOL_FORMS=['free acid','calcium salt','potassium','sodium','hydrochloride','hydrobromide','maleate','fumarate','succinate','tartrate','mesylate','besylate','trihydrate','dihydrate','monohydrate','sesquihydrate','amorphous','crystalline','base'];
function solFormsIn(s){ s=String(s||'').toLowerCase(); return SOL_FORMS.filter(function(w){ return s.indexOf(w)>=0; }); }
function solConflictRows(a){
  if(!a) return null;
  var chem=(typeof chemSubstance==='function')?chemSubstance(a):null;
  if(!chem||!chem.length) return null;
  var rec=solFigures(a.sol); if(!rec.length) return null;
  var rows=[];
  (chem[0].sol||[]).forEach(function(e){
    solFigures(e.v).forEach(function(bp){
      var best=Infinity;
      rec.forEach(function(r){ var g=solGap(r,bp); if(g<best) best=g; });
      if(best>2) rows.push({block:bp.raw,src:(e.s||[]).join(', '),cited:String((e.d||[])[0]||''),ratio:best});
    });
  });
  if(!rows.length) return null;
  /* a source this record's own basis already argues about is not repeated here:
     the block says the basis explains it, rather than making the argument twice */
  var explained=rows.some(function(r){
    var toks=[String(r.src)];
    var m=/\(([^)]+)\)/.exec(String(r.src)); if(m) toks.push(m[1]);
    toks.push(String(r.src).split(' (')[0]);
    var basis=String(a.basis||'');
    return toks.some(function(t){ return t&&basis.indexOf(t)>=0; });
  });
  return {rec:rec,rows:rows,chemName:String(chem[0].name||''),explained:explained};
}
function solConflictBlock(a){
  var c=solConflictRows(a); if(!c) return '';
  var n=c.rows.length+1;
  var numWord=(n===2)?'Two figures':(n===3?'Three figures':(n+' figures'));
  var srcTxt=c.rows.map(function(r){
    var f=(r.ratio<10)?(r.ratio.toFixed(1)+'x'):(Math.round(r.ratio)+'x');
    return '<b>'+esc(r.src||'an unnamed database')+'</b> &ldquo;'+esc(r.block)+'&rdquo; ('+f+' apart)';
  });
  var own=solFormsIn(a&&a.name).filter(function(w){ return solFormsIn(c.chemName).indexOf(w)<0; });
  var cited='';
  for(var i=0;i<c.rows.length;i++){ if(c.rows[i].cited){ cited=c.rows[i].cited; break; } }
  var citedDiffers=cited&&String(a.name||'').trim()&&cited.toLowerCase()!==String(a.name||'').trim().toLowerCase();
  var know;
  if(citedDiffers){
    know='The database entries are cited under '+esc(cited)+' and this record is '+esc(String(a.name||''))+'; neither states which form or which conditions it measured, so the figures can all be right for what each one measured.';
  } else if(own.length){
    know='This record is '+esc(String(a.name||''))+'; the database entries are filed under '+esc(c.chemName)+', and neither states which form or which conditions it measured: the figures can all be right for what each one measured.';
  } else {
    know='Neither this record\u2019s sentence nor the database entries state the form or the conditions each figure was measured in: the figures can all be right for what each one measured.';
  }
  if(c.explained) know+=' The record\u2019s own basis says why the figure it does not use is not used here.';
  var h='<div class="msg warn" data-solconflict="1" data-solconflict-count="'+c.rows.length+'">';
  h+='<b>Aqueous solubility: '+esc(numWord.toLowerCase())+', and this card does not choose between them.</b> ';
  h+='This record prints \u201c'+esc(String((a&&a.sol)||'').replace(/\.\s*$/,''))+'\u201d. The chemical data block prints, for the same property: '+srcTxt.join(' and ')+'. ';
  h+='<span class="small">'+know+'</span></div>';
  return h;
}
function chemBlock(a){
  /* the block is keyed on the substance, not on the record: a record with two
     actives prints both, and a substance shared by several records carries one
     entry rather than a copy per record */
  /* a capsule carries its rows under capsule.formula, and a record with no
     table at all names its substance in its own title; all three have to reach
     the panel or a capsule card loses its structure without saying so */
  var _rows0=(a.formula&&a.formula.length)?a.formula:((a.capsule&&a.capsule.formula)||[]);
  var rows=_rows0.filter(function(r){ return /^active/i.test(String(r[1]||'')); });
  var keys=rows.map(function(r){ return chemSlug(r[0]); });
  /* a record with no formula table still names its substance in its own title:
     Metronidazole 50 mg ... is the metronidazole entry, not a substance of its
     own, so the block follows the name before it gives up */
  if(!keys.length){
    var nm0=String(a.name||'');
    keys.push(chemSlug(nm0.split(/\s+(?:\d|\()/)[0]));
    (a.aliases||[]).forEach(function(al){ keys.push(chemSlug(al)); });
  }
  /* Every active row is either matched to an entry or named as a gap. A
     combination that resolves one of its four actives must not read as though
     the other three were covered: the panel's whole stance is to name a gap
     rather than leave one, so the ones with no record are named beside the ones
     with a record. Nothing is invented for them. */
  var found=[], missing=[];
  if(rows.length){
    rows.forEach(function(r,i){
      var e=chemLookup(keys[i]);
      if(e){ if(!found.some(function(x){ return String(x.cid)===String(e.cid); })) found.push(e); }
      else missing.push(String(r[0]).replace(/\s*\(.*\)\s*$/,''));
    });
  } else {
    /* no table: the name and the aliases are all there is, and none of them is
       a row that can be named as a gap */
    keys.forEach(function(k){
      var e=chemLookup(k);
      if(e&&!found.some(function(x){ return String(x.cid)===String(e.cid); })) found.push(e);
    });
  }
  /* One substance named once. A three-layer tablet carries an active row per
     layer - pregabalin has three - and this list is built per row, so the gap
     sentence read "Pregabalin and Pregabalin and Pregabalin". The list says
     which substances this build holds no record for, not which rows it could
     not match, and the same substance in three layers is one substance. */
  missing=missing.filter(function(n,i){
    return missing.findIndex(function(m){ return String(m).toLowerCase()===String(n).toLowerCase(); })===i;
  });
  if(!found.length&&CHEM.apis[a.id]){ found=[CHEM.apis[a.id]]; missing=[]; }
  if(!found.length){
    var who=missing.length?missing.join(' and '):String(a.name||a.id);
    return '<p class="small"><b>No chemical record is held for '+esc(who)+' in this build.</b> That is a gap in this tool, not a statement that none exists: no structure, SMILES or InChIKey has been recorded for '+esc(who)+', and none is implied.</p>';
  }
  var c=found[0];
  if(found.length>1) c=Object.assign({},found[0],{list:found});
  var h='';
  /* A record can carry more than one active. Each one gets its own structure and
     its own identifiers, and each says what PubChem's record is: one component
     of a mixture, or a salt whose formula is the sum of its ions. */
  var items=(c.list&&c.list.length)?c.list:[c];
  items.forEach(function(it){
    h+='<div class="structbox">';
    if(it.png) h+='<img class="struct" alt="Structure of '+esc(it.name)+'" src="data:image/png;base64,'+it.png+'">';
    h+='<div class="structmeta"><b>'+esc(it.name)+'</b>';
    h+='<div class="small">2D structure from PubChem CID '+esc(String(it.cid))+(it.basecid?' Drawn for the salt/hydrate as marketed; the parent substance is CID '+esc(String(it.basecid))+'.':'')+(it.pulled?' \u00b7 pulled '+esc(it.pulled):'')+'.</div>';
    if(it.smiles) h+='<div class="small" style="margin-top:5px">SMILES</div><div class="code">'+esc(it.smiles)+'</div>';
    if(it.inchikey) h+='<div class="small" style="margin-top:5px">InChIKey</div><div class="code">'+esc(it.inchikey)+'</div>';
    if(it.note) h+='<div class="small" style="margin-top:6px">'+esc(it.note)+'</div>';
    h+='</div></div>';
  });
  if(missing.length){
    var _mwho=missing.length>1?(missing.slice(0,-1).join(', ')+' and '+missing[missing.length-1]):missing[0];
    h+='<p class="small" data-chemgap="1" style="margin-top:8px"><b>No chemical record is held for '+esc(_mwho)+' in this build.</b> That is a gap in this tool, not a statement that none exists: no structure, SMILES or InChIKey has been recorded for '+esc(missing.length>1?'them':'it')+', and none is implied. This record carries '+rows.length+' active'+(rows.length===1?'':'s')+'; the panel above covers '+items.length+' of them.</p>';
  }
  /* The factor shown is the factor the calculation applies, read from the same
     field the engine reads. It is never recomputed here: a second method on the
     same screen produced a competing number, and for a salt that carries two
     base molecules per formula unit it was wrong by a factor of two. The two
     molecular weights are shown as a check on the record, never as the factor. */
  var applied=null;
  try{ applied=apiFactor(a); }catch(e){ applied=null; }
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
  var mwRows='';
  items.forEach(function(it){
    mwRows+='<div class="val">'+esc(it.name)+': '+esc(it.formula||'-')+' \u00b7 '+esc(it.mw||'-')+' g/mol</div><div class="src">PubChem CID '+esc(String(it.cid))+', computed formula and molecular weight</div>';
  });
  h+=_row('Molecular formula and weight',mwRows);
  /* a factor of 1 is not a conversion: printing it on a salt whose 1 mg holds 0.654 mg
     of the acid reads as one */
  if(applied!=null&&Math.abs(Number(applied)-1)>0.0005) h+=_row('Salt / hydrate factor',fac);
  h+=_row('pKa',_val(c.pka)+_spread(c.pkaSpread));
  /* a substance whose entry carries no ionisation record must leave a named
     gap, not throw and take the whole self-check sheet with it */
  h+=_row('Ionisation across the GI pH range',(c.ion&&c.ion.txt)?('<div class="val">'+esc(c.ion.txt)+'</div>'):'<div class="val na">No ionisation record is held for this substance in this build.</div>');
  h+=_row('logP',_val(c.logp)+_spread(c.logpSpread));
  /* XLogP3 is a computed value and prints as one: it never stands in for a
     measured log P, so it gets its own row and says what computed it */
  if(c.xlogp3) h+=_row('XLogP3 (computed)',('<div class="val">'+esc(c.xlogp3.v)+'</div><div class="src">'+esc((c.xlogp3.s||[])[0]||'computed')+' \u2014 the version number in that source is the model\u2019s version, not a second value.</div>'));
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
  /* this line is about the substance, not the product: the product's own storage and
     shelf life are in the reference-product block, from the same SPC */
  h+=_row('Storage of the substance, as stated by the source',_val(c.storage));
  h+=_row('Incompatibilities',_val(c.incompat));
  if(c.lab&&c.lab.lines&&c.lab.lines.length){
    var L='';
    c.lab.lines.slice(0,6).forEach(function(t){ L+='<div class="val">'+esc(t)+'</div>'; });
    L+='<div class="src">openFDA label for '+esc(c.lab.brand||'')+' ('+esc(c.lab.mfr||'')+'), set '+esc(c.lab.set||'')+', effective '+esc(c.lab.eff||'')+'</div>';
    h+=_row('Statements on the US label',L);
  }
  h+='<p class="small" style="margin-top:8px">Every value above is quoted from the named source, and where a source gives several values they are all shown rather than averaged. Values marked "(for the base)" come from the record of the parent substance, because the salt record carries no experimental data. Values were pulled on '+esc(c.pulled||(CHEM.snap&&CHEM.snap.pv?CHEM.snap.pv:'21 December 2026'))+'.</p>';
  return h;
}
window.chemBlock=chemBlock;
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
  h+='<h3>'+esc(d.name)+'</h3>';
  h+='<p class="sub">'+esc((d.fn||[]).join(' \u00b7 ')||'Function not stated in the tool data')+(d.cid?' \u00b7 PubChem CID '+d.cid:'')+'</p>';
  if(d.fnsrc) h+='<p class="sub">Where the function comes from: '+esc(d.fnsrc)+'</p>';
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
  /* On the app it opens the view in a sheet. On the built excipients page there is
     no view to open - that page is static HTML captured at build time - so the
     control is a link to the one renderer, carrying the excipient to open on.
     One renderer, one source of truth: two copies of these rows would be two
     things that can disagree. */
  var _isDoc=!document.getElementById('data');
  h+='<div class="askbtns" style="margin:0 0 10px">'+(_isDoc
    ? '<a class="btn" id="exToRecs" href="index.html#exc='+encodeURIComponent('magnesium stearate')+'">Records that use an excipient</a>'
    : '<button type="button" class="btn" id="exToRecs">Records that use an excipient</button>')+'</div>';
  h+='<input class="exq" id="exq" type="search" placeholder="Filter excipients \u00b7 hypromellose, stearate, surfactant">';
  h+='<div class="small" id="exqnote" style="margin:-4px 0 8px">This box filters this excipient list. The record search on the main page does not look at excipients: typing one there finds nothing.</div>';
  /* the page went h1 straight to 88 entry headings with nothing between, so its
     outline was a flat list to a screen reader and a heading menu. The entries
     are grouped under a letter heading, and each entry is one level under that. */
  h+='<div id="exlist">';
  var _exLetter='';
  EXCREF.list.slice().sort(function(x,y){ return String(x.name||'').localeCompare(String(y.name||'')); }).forEach(function(d){
    var _L=String(d.name||'').trim().charAt(0).toUpperCase()||'#';
    if(_L!==_exLetter){ _exLetter=_L; h+='<h2 class="exgrp" data-exgroup="'+esc(_L)+'">'+esc(_L)+'</h2>'; }
    h+=exItem(d);
  });
  h+='</div>';
  /* one door: the menu opens this sheet and the sheet is the whole list. The
     standalone excipients.html page is gone, so nothing here points at a second
     copy of these rows. */
  openSheet('Excipients ('+EXCREF.list.length+')',h);
  var _exr=document.getElementById('exToRecs');
  /* A swallowed exception turns a broken control into a control that appears to
     do nothing, and it is how this shipped: on the built excipients page the
     function was not there, the call threw, and the catch ate it. So the control
     is only drawn where the view exists, and a failure is said out loud in the
     sheet rather than hidden. */
  if(_exr&&_exr.tagName==='BUTTON'){
    if(typeof openExcToRecords==='function'){
      _exr.onclick=function(){
        try{ openExcToRecords(); }
        catch(e){
          try{ console.error('[excipients] the records view failed to open:', e); }catch(_e){}
          var _m=document.getElementById('exErr');
          if(!_m){ _m=document.createElement('div'); _m.id='exErr'; _m.className='msg bad';
            _m.style.margin='0 0 10px'; _exr.parentNode.insertBefore(_m,_exr.nextSibling); }
          _m.textContent='The records view could not open: '+(e&&e.message?e.message:String(e))+'.';
        }
      };
    } else {
      _exr.style.display='none';
    }
  }
  var q=document.getElementById('exq');
  q.addEventListener('input',function(){
    var v=q.value.toLowerCase().trim();
    Array.prototype.forEach.call(document.querySelectorAll('#exlist .exitem'),function(el){
      var n=el.getAttribute('data-n')||'';
      el.style.display=(!v||n.indexOf(v)>=0)?'':'none';
    });
  });
}



/* ---------- one excipient, and the records that carry it ----------
   The reference list answers "what is this excipient"; this answers "where does
   this tool use it, and at what level". Both come from the same stored formulas,
   so a level here is the level on the card, and the badge here is the card's own
   badge - taken from the same derive() the card calls, never re-derived here, so
   the two cannot drift apart. The band column is the band that record holds for
   that row, with that row's own source: a lubricant's range on a binder row would
   be worse than no range at all. Nothing is clamped or hidden: a level and its
   band print side by side and the reader draws the conclusion. */
function _excKey(n){ return String(n==null?'':n).toLowerCase().replace(/\s+/g,' ').trim(); }
function _excRecs(){
  var out=[];
  (window.DATA||[]).forEach(function(a){
    if(a.user) return;
    (a.formula||[]).forEach(function(r){
      var k=_excKey(r[0]);
      if(!k) return;
      /* the band is printed in the unit the record holds it in: several records
         hold their bands in milligrams per tablet, taken from a table across the
         paper's formulations, and printing those as a percentage would invent a
         unit the record never claimed */
      var bu=(a.bandUnits&&a.bandUnits[r[0]])?String(a.bandUnits[r[0]]):'%';
      out.push({k:k,name:String(r[0]),rec:a,role:String(r[1]==null?'':r[1]),pct:(r[2]==null?null:Number(r[2])),
                lo:(r[5]==null?null:Number(r[5])),hi:(r[6]==null?null:Number(r[6])),cite:String(r[8]==null?'':r[8]),unit:bu});
    });
  });
  return out;
}
function _excBadge(a){
  /* the card's own badge, from the same function the card uses */
  try{ if(window.SRCREC&&window.SRCREC.badgeFor){ var b=window.SRCREC.badgeFor(a.id); if(b&&b.badge) return b.badge; } }catch(e){}
  if(a.kind==='docgap') return 'Documented, gap';
  return '';
}
function openExcToRecords(selKey){
  var rows=_excRecs();
  var counts={},names={};
  rows.forEach(function(x){ counts[x.k]=(counts[x.k]||0)+1; names[x.k]=names[x.k]||x.name; });
  var keys=Object.keys(counts).sort(function(x,y){ return (counts[y]-counts[x])||names[x].localeCompare(names[y]); });
  var sel=selKey&&counts[selKey]?selKey:(keys[0]||'');
  var total=(window.DATA||[]).filter(function(a){ return !a.user; }).length;
  var built=(window.DATA||[]).filter(function(a){ return !a.user&&!a.docgap; }).length;
  var dg=total-built;
  var h='';
  h+='<div class="iidp">Every stored formula that carries an excipient, with the function it is given in that record, the level that record carries, and the band that record holds for that use with its own source. The level and the badge are the record\u2019s, not a second reading of it.</div>';
  h+='<input class="exq" id="exrq" type="search" placeholder="Find an excipient">';
  h+='<div id="exrGrid" style="display:grid;grid-template-columns:minmax(0,230px) minmax(0,1fr);gap:14px;align-items:start">';
  h+='<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden;max-height:56vh;overflow-y:auto"><div id="exrList">';
  keys.forEach(function(k){
    h+='<button type="button" class="exrbtn'+(k===sel?' on':'')+'" data-exk="'+esc(k)+'" style="display:flex;justify-content:space-between;gap:8px;width:100%;text-align:left;background:'+(k===sel?'#e8f2ef':'none')+';border:0;border-bottom:1px solid var(--line);padding:8px 10px;font:inherit;cursor:pointer">'+
       '<span>'+esc(names[k])+'</span><span class="small" style="color:#5b6b76">'+counts[k]+'</span></button>';
  });
  h+='</div></div>';
  h+='<div id="exrPane"></div>';
  h+='</div>';
  openSheet('Excipients to records',h,true);
  function paint(k){
    var list=rows.filter(function(x){ return x.k===k; });
    /* highest level first; a row with no level sorts last rather than at zero */
    list.sort(function(x,y){ var a=(x.pct==null?-1:x.pct),b=(y.pct==null?-1:y.pct); return b-a; });
    var p=document.getElementById('exrPane');
    if(!p) return;
    var t='';
    t+='<div style="padding:0 0 8px"><b style="font-size:15px">'+esc(names[k]||k)+'</b> <span class="small">\u00b7 '+list.length+' of '+total+' records carry it \u00b7 '+built+' records in this tool have a built composition \u00b7 '+dg+' '+(dg===1?'is a documented composition':'are documented compositions')+' this tool does not build</span></div>';
    /* the table scrolls inside its own box on a phone rather than squeezing six
       columns into 180px or pushing the page sideways */
    t+='<div style="overflow-x:auto"><table class="mbt" style="width:100%;min-width:560px"><thead><tr><th>Record</th><th>Function here</th><th class="num">Level (of tablet weight)</th><th>Band for that use</th><th>Source of the band</th><th>Badge</th></tr></thead><tbody>';
    list.forEach(function(x){
      /* a band with no width is one published figure, not a range: it prints as
         that one figure, with the unit the record holds */
      var band;
      if(x.lo==null||x.hi==null) band='<span class="muted">no range held</span>';
      else if(Number(x.lo)===Number(x.hi)) band=bandEnd(x.lo,x.cite,x.lo,x.hi)+(x.unit==='%'?'%':' '+esc(x.unit))+' (one figure)';
      else band=bandEnd(x.lo,x.cite,x.lo,x.hi)+'\u2013'+bandEnd(x.hi,x.cite,x.lo,x.hi)+(x.unit==='%'?'%':' '+esc(x.unit));
      var src=x.cite?x.cite.split(':')[0]:'';
      if(src.length>90) src=src.slice(0,90)+'\u2026';
      t+='<tr><td><a href="#api='+esc(x.rec.id)+'" data-exopen="'+esc(x.rec.id)+'">'+esc(x.rec.name||x.rec.id)+'</a></td>'+
         '<td>'+esc(x.role)+'</td>'+
         '<td class="num">'+(x.pct==null?'\u2014':fmt(x.pct)+'% w/w')+'</td>'+
         '<td>'+band+'</td>'+
         '<td class="small">'+esc(src||'\u2014')+'</td>'+
         '<td class="small">'+esc(_excBadge(x.rec))+'</td></tr>';
    });
    t+='</tbody></table></div>';
    t+='<div class="small" style="margin:8px 0 0">This list covers only excipients that appear in a stored formula here: an excipient a document names but no record uses does not appear. A record\u2019s level is the level that record carries, not a recommendation, and a level is printed against the band that record holds for that use, in that record\u2019s own unit \u2014 where a record holds its band in milligrams per tablet, the band prints in milligrams and the level stays the percentage of tablet weight, so the two are not the same unit and the row does not pretend they are. Nothing is moved to fit: a level outside its band would print as it stands.</div>';
    p.innerHTML=t;
  }
  paint(sel);
  var q=document.getElementById('exrq');
  if(q) q.addEventListener('input',function(){
    var v=q.value.toLowerCase().trim();
    Array.prototype.forEach.call(document.querySelectorAll('#exrList .exrbtn'),function(b){
      var k=b.getAttribute('data-exk')||'';
      b.style.display=(!v||k.indexOf(v)>=0)?'':'none';
    });
  });
  document.getElementById('exrList').addEventListener('click',function(ev){
    var b=ev.target&&ev.target.closest?ev.target.closest('.exrbtn'):null;
    if(!b) return;
    Array.prototype.forEach.call(document.querySelectorAll('#exrList .exrbtn'),function(x){
      x.classList.remove('on'); x.style.background='none';
    });
    b.classList.add('on'); b.style.background='#e8f2ef';
    paint(b.getAttribute('data-exk'));
  });
  document.getElementById('exrPane').addEventListener('click',function(ev){
    var a=ev.target&&ev.target.closest?ev.target.closest('[data-exopen]'):null;
    if(!a) return;
    ev.preventDefault();
    var id=a.getAttribute('data-exopen');
    try{ closeSheet(); }catch(e){}
    if(id){ location.hash='#api='+id; }
  });
}

/* ---------- v8: verified in-house records ---------- */
var VER_KEY='apiform.v8.verified';
var VER=[];
/* One notion of "my trials": the trial versions saved in this browser, which
   is the same set the card's own trial section lists. The header button, the
   filter pill and the count beside it all read this one function, so the pill
   can never say one and the list under it show none. In-house batch records
   (apiform.v8.verified) are a separate thing with their own section. */
function myTrialsAll(){ try{ var k=(typeof TRIAL_KEY!=='undefined')?TRIAL_KEY:'veraform.trials.v1';
  var v=JSON.parse(localStorage.getItem(k)||'{}'); return (v&&typeof v==='object')?v:{}; }catch(e){ return {}; } }
function hasMyTrial(id){ var a=myTrialsAll(); return !!(Array.isArray(a[id])&&a[id].length); }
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
/* ---- formula comparison ---------------------------------------------------
   Two records side by side, because that is what a formulator does by hand: a
   published formula against a proposed one. Nothing here averages, converts or
   reconciles the two. Every figure keeps the label it carries on its own card,
   a row that appears in one record and not the other is shown as that, and the
   difference is left as a difference. There is no score, no similarity figure
   and no recommendation, on purpose. */
function cmpRowsOf(a){
  var rows=(a&&a.formula&&a.formula.length)?a.formula:((a&&a.capsule&&a.capsule.formula)||[]);
  /* the label is the word the badge on the card shows, read from the same
     function that draws it: DOCUMENT is only the marker's fallback, and a record
     whose source is a paper, a label, a patent or a leaflet shows that word.
     Where the word cannot be read, the panel says so instead of defaulting. */
  var word='';
  try{ word=(typeof srcChipWord==='function')?String(srcChipWord(a)||''):''; }catch(e){ word=''; }
  /* some cards draw no per-row badge at all (the gel card's table is its own
     renderer). There the panel must not invent a label the card never shows, so
     it says that instead. */
  var noBadges=!!(a&&a.gel);
  return rows.map(function(r){
    var t=''; try{ t=rowStateTag(r,a)||''; }catch(e){ t=''; }
    var lab=t;
    if(t==='DOCUMENT') lab=word||'source word not recorded';
    if(!lab) lab='source word not recorded';
    if(noBadges) lab='no row label on that card';
    return {name:String(r[0]||''), role:String(r[1]||''), pct:(r[2]==null||r[2]==='')?null:Number(r[2]), mg:(r[3]==null||r[3]==='')?null:Number(r[3]), tag:lab};
  });
}
function cmpFmt(x,d){
  if(x==null||!isFinite(x)) return '\u2014';
  var p=Math.pow(10,d);
  return (Math.round(x*p)/p).toFixed(d);
}
function cmpKey(n){ return String(n||'').replace(/\s+/g,' ').trim().toLowerCase(); }
function cmpEnsureStyle(){
  if(document.getElementById('cmpStyle')) return;
  var st=document.createElement('style'); st.id='cmpStyle';
  st.textContent=
    '.cmpbar{margin:0 0 10px}'+
    '.cmpbtn{font:inherit;font-size:13px;font-weight:600;color:#0d2b45;background:#fff;border:1.5px solid #0d2b45;border-radius:999px;padding:7px 14px;cursor:pointer}'+
    '.cmpbtn:hover{background:#eef4f9}'+
    '#cmpWrap{position:fixed;inset:0;background:rgba(8,24,40,.45);z-index:9000;display:flex;align-items:flex-start;justify-content:center;padding:24px 12px;overflow:auto}'+
    '#cmpWrap .cmpbox{background:#fff;border-radius:14px;max-width:1100px;width:100%;box-shadow:0 18px 50px rgba(8,24,40,.28);overflow:hidden}'+
    '#cmpWrap .cmphd{background:#0d2b45;color:#fff;padding:14px 18px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}'+
    '#cmpWrap .cmphd b{font-size:15px}'+
    '#cmpWrap .cmphd .sp{flex:1}'+
    '#cmpWrap .cmpclose{font:inherit;background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.7);border-radius:999px;padding:5px 12px;cursor:pointer}'+
    '#cmpWrap .cmpbody{padding:14px 18px 18px}'+
    '#cmpWrap .cmppick{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 12px}'+
    '#cmpWrap select{font:inherit;padding:7px 10px;border:1px solid #cfd8e3;border-radius:8px;max-width:100%}'+
    '#cmpWrap table{width:100%;border-collapse:collapse;font-size:13px}'+
    '#cmpWrap th,#cmpWrap td{border-bottom:1px solid #e6ecf2;padding:7px 8px;text-align:left;vertical-align:top}'+
    '#cmpWrap th{font-size:11px;letter-spacing:.04em;text-transform:uppercase;color:#5b6b7c;background:#f5f8fb}'+
    '#cmpWrap td.num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}'+
    '#cmpWrap tr.only td{background:#fff8e8}'+
    '#cmpWrap .miss{color:#8a6d3b;font-size:12px}'+
    '#cmpWrap .cmpnote{margin:12px 0 0;font-size:12px;color:#4a5a6a;line-height:1.5}'+
    '#cmpWrap th .unit{display:block;font-weight:400;text-transform:none;letter-spacing:0}'+
    '@media (max-width:760px){#cmpWrap table{font-size:12px}#cmpWrap th,#cmpWrap td{padding:6px 5px}#cmpWrap th{text-transform:none}}'+
    /* the comparison is a screen view, not a report: printing it would lay a
       fixed panel over the card it is comparing and hide the page underneath */
    '@media print{#cmpWrap{display:none!important}}#card .csect[data-emptysect]{display:none!important}';
  document.head.appendChild(st);
}
function cmpOpen(otherId){
  cmpEnsureStyle();
  var id=(window.S&&window.S.id)||null;
  var A=id?((window.byId&&window.byId[id])||((window.DATA||[]).filter(function(x){return x.id===id;})[0])):null;
  if(!A) return;
  var B=(window.byId&&window.byId[otherId])||((window.DATA||[]).filter(function(x){return x.id===otherId;})[0])||null;
  if(!B){ B=(window.DATA||[]).filter(function(x){return x.id!==A.id;})[0]||null; }
  var ra=cmpRowsOf(A), rb=cmpRowsOf(B||{});
  var mapB={}; rb.forEach(function(r){ mapB[cmpKey(r.name)]=r; });
  var used={};
  var lines=ra.map(function(r){
    var m=mapB[cmpKey(r.name)]||null;
    if(m) used[cmpKey(r.name)]=1;
    return {a:r,b:m};
  });
  rb.forEach(function(r){ if(!used[cmpKey(r.name)]) lines.push({a:null,b:r}); });
  var h='';
  h+='<div class="cmphd"><b>Two compositions, side by side</b><span class="sp"></span><button type="button" class="cmpclose" data-cmpclose="1">Close</button></div>';
  h+='<div class="cmpbody">';
  h+='<div class="cmppick"><label for="cmpPick">Compare this record with</label><select id="cmpPick">'+
     (window.DATA||[]).filter(function(x){return x.id!==A.id;}).map(function(x){
       return '<option value="'+esc(x.id)+'"'+(B&&x.id===B.id?' selected':'')+'>'+esc(x.name||x.id)+'</option>';
     }).join('')+'</select></div>';
  h+='<table><thead><tr><th>Component</th>'+
     '<th class="num">'+esc(A.name||A.id)+'<span class="unit">% w/w</span></th><th class="num">mg</th><th>Label on that card</th>'+
     '<th class="num">'+esc((B&&(B.name||B.id))||'\u2014')+'<span class="unit">% w/w</span></th><th class="num">mg</th><th>Label on that card</th></tr></thead><tbody>';
  lines.forEach(function(L){
    var only=!L.a||!L.b;
    var an=L.a?esc(L.a.name):'<span class="miss">not in this record</span>';
    var bn=L.b?esc(L.b.name):'<span class="miss">not in this record</span>';
    h+='<tr'+(only?' class="only"':'')+'>';
    h+='<td>'+(L.a?an:bn)+((L.a&&L.b&&cmpKey(L.a.role)!==cmpKey(L.b.role))?'<div class="miss">role: '+esc(L.a.role)+' here, '+esc(L.b.role)+' there</div>':'')+'</td>';
    h+='<td class="num">'+(L.a?cmpFmt(L.a.pct,2):'\u2014')+'</td>';
    h+='<td class="num">'+(L.a?cmpFmt(L.a.mg,2):'\u2014')+'</td>';
    h+='<td>'+(L.a&&L.a.tag?esc(L.a.tag):'\u2014')+'</td>';
    h+='<td class="num">'+(L.b?cmpFmt(L.b.pct,2):'\u2014')+'</td>';
    h+='<td class="num">'+(L.b?cmpFmt(L.b.mg,2):'\u2014')+'</td>';
    h+='<td>'+(L.b&&L.b.tag?esc(L.b.tag):'\u2014')+'</td>';
    h+='</tr>';
  });
  h+='</tbody></table>';
  var onlyA=lines.filter(function(L){return L.a&&!L.b;}).length, onlyB=lines.filter(function(L){return !L.a&&L.b;}).length;
  h+='<p class="cmpnote">Every figure keeps the label it carries on its own card, and the two are not averaged, converted or reconciled: a row in one record and not the other is marked in place, not filled in. '+
     onlyA+' row'+(onlyA===1?'':'s')+' appear only in the first record and '+onlyB+' only in the second. '+
     'This view does not score the two against each other or say which is better; that judgement is the reader\u2019s, and the sources behind each row are on the two cards.</p>';
  h+='</div>';
  var wrap=document.getElementById('cmpWrap');
  if(!wrap){ wrap=document.createElement('div'); wrap.id='cmpWrap'; document.body.appendChild(wrap); }
  wrap.innerHTML='<div class="cmpbox">'+h+'</div>';
  var sel=document.getElementById('cmpPick');
  if(sel) sel.onchange=function(){ cmpOpen(sel.value); };
  return true;
}
function cmpClose(){ var w=document.getElementById('cmpWrap'); if(w&&w.parentNode) w.parentNode.removeChild(w); }
document.addEventListener('click',function(e){
  var t=e.target; if(!t||!t.closest) return;
  if(t.closest('[data-cmpclose]')){ cmpClose(); return; }
  var cb=t.closest('[data-cmpopen]');
  if(cb){ e.preventDefault(); e.stopPropagation(); cmpOpen(null); }
},true);
window.cmpOpen=cmpOpen;

/* ---- the two controls that now go somewhere -------------------------------
   Both used to call a sheet that returned without drawing anything, so a reader
   clicked a primary button and nothing happened. They are navigation now: the
   tab, the step, and the scroll. Nothing new is drawn and no figure changes. */
function mdGoTab(name){
  try{
    var host=document.querySelector('#card .card'); if(!host) return null;
    var id=(window.S&&window.S.id)||null;
    var a=id?((window.byId&&window.byId[id])||((window.DATA||[]).filter(function(x){return x.id===id;})[0])):null;
    if(!a) return null;
    try{ S.mdtab=name; }catch(e){}
    host.setAttribute('data-mdtab',name);
    try{ mergedUI(a); }catch(e){}
    try{ _mdShowPanel(name); }catch(e){}
    try{ mdPrintLabel(name); }catch(e){}
    try{
      Array.prototype.forEach.call(host.querySelectorAll('.secbtn'),function(b){
        var on=(b.textContent||'').trim()===(TABLABEL[name]||name);
        b.className='secbtn'+(on?' on':'');
      });
    }catch(e){}
    return host;
  }catch(e){ return null; }
}
function mdGoTo(el){
  if(!el) return;
  try{
    var y=el.getBoundingClientRect().top+(window.scrollY||0)-130;
    window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
    el.classList.add('flash');
    setTimeout(function(){ el.classList.remove('flash'); },2600);
  }catch(e){}
}
document.addEventListener('click',function(e){
  var t=e.target;
  if(!t||!t.closest) return;
  var rt=t.closest('.rowtrace');
  if(rt){
    e.preventDefault(); e.stopPropagation();
    var key=rt.getAttribute('data-tstep')||'';
    if(!mdGoTab('Calculation & Traceability')) return;
    setTimeout(function(){
      var p=document.querySelector('.mdpanel[data-tab="Calculation & Traceability"]');
      if(!p) return;
      var sec=p.querySelector('.csect[data-csect="Mass balance"]');
      var step=key?p.querySelector('[data-tstep="'+key+'"]:not(.rowtrace)'):null;
      if(step){ var sc=step.closest('.csect'); if(sc) sc.setAttribute('open',''); mdGoTo(step); return; }
      if(sec){ sec.setAttribute('open',''); mdGoTo(sec); }
    },170);
    return;
  }
  var nb=t.closest('[data-new]');
  if(nb){
    e.preventDefault(); e.stopPropagation();
    if(!mdGoTab('Development Trials')) return;
    setTimeout(function(){
      var p=document.querySelector('.mdpanel[data-tab="Development Trials"]');
      if(!p) return;
      var sec=p.querySelector('.csect[data-csect="Trial record"]');
      if(sec) sec.setAttribute('open','');
      var first=sec?sec.querySelector('input:not([type=checkbox]), select, textarea'):null;
      if(first){ try{ first.focus({preventScroll:true}); }catch(e){} mdGoTo(first); }
      else if(sec) mdGoTo(sec);
    },170);
    return;
  }
},true);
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
    /* a record with no basis sentence of its own (the aescin gel carries none)
       still has a document: the one its active rows cite. That is what "the
       document" means on such a card, and it is why the gel said "the document"
       where the reader needed "the SPC". */
    var _ak={};
    ((a&&a.formula)||[]).forEach(function(r){
      if(!r||!/^active$/i.test(String(r[1]||''))) return;
      var k=srcKindOf(String(r[8]||'')); if(k) _ak[k]=1;
    });
    var _akeys=Object.keys(_ak);
    if(_akeys.length===1) return _akeys[0];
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
  /* the word the copy prints is the noun for the kind (SPC, patent, paper), not
     the internal kind name */
  var w=(typeof srcNoun==='function')?srcNoun(srcWord(a)):srcWord(a);
  window.__srcWord=w;
  if(w==='document'){ window.__srcCount=0; return 0; }
  var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false), nodes=[], n;
  while((n=walker.nextNode())) nodes.push(n);
  var c=0;
  nodes.forEach(function(t){
    /* the record's name is its identifier: it reads the same in the rail and on
       the card, so it is not renamed here */
    var p=t.parentNode, skip=false;
    /* the proposed-composition block words its own rows: the noun for the
       record's kind of source ("paper") is wrong inside a sentence about a
       document that states a use-level range, so nothing here is renamed */
    if(t.parentNode&&t.parentNode.closest&&t.parentNode.closest('[data-proposal]')) return;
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
  var w=(typeof srcNoun==='function')?srcNoun(srcWord(a)):srcWord(a);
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
function propsChemRows(a,opts){
  return propsChemRowsOf(a,opts).html;
}
/* THE SAME ROWS, AND WHAT THEY COVERED. The gel card prints them as they come.
   The tablet card prints them too, and it must not then print its own "not
   recorded in this record" line for a property the rows above it have just
   stated - so the builder also reports which properties it filled, and the
   caller decides the gaps it still has to name. */
function propsChemRowsOf(a,opts){
  opts=opts||{};
  var out='';
  var got={mw:false,pka:false,logp:false,salt:false,incomp:false};
  try{
    var rows0=(a.formula&&a.formula.length)?a.formula:((a.capsule&&a.capsule.formula)||[]);
    var act=rows0.filter(function(r){ return /^active/i.test(String(r[1]||'')); });
    var keys=act.map(function(r){ return chemSlug(r[0]); });
    if(!keys.length) keys.push(chemSlug(String(a.name||'').split(/\s+(?:\d|\()/)[0]));
    var seen={};
    keys.forEach(function(k,i){
      var e=(typeof chemLookup==='function')?chemLookup(k):null;
      if(!e) return;
      var key=String(e.cid||e.name||k);
      if(seen[key]) return; seen[key]=1;
      var nm=String(e.name||(act[i]?act[i][0]:k));
      out+='<div><b>Molecular weight, '+esc(nm)+'</b>'+
           ((e.formula||e.mw)?('<div class="val">'+esc((e.formula||'-')+' \u00b7 '+(e.mw||'-')+' g/mol')+'</div><div class="src">PubChem CID '+esc(String(e.cid||'-'))+', computed formula and molecular weight</div>'):'<div class="na">Not stated in the sources consulted.</div>')+'</div>';
      if(e.formula||e.mw) got.mw=true;
      /* A pKa PRINTED UNDER THE WRONG SUBSTANCE'S NAME IS A NUMBER SOMEBODY ACTS
         ON. The aescin entry carries salicylic acid's pKa with a note that says
         PubChem holds none for aescin; printed in one row, a skimmer reads 2.97
         as aescin's. So a value that names another substance is split: the
         active's row says there is none and quotes the note, and the other
         substance gets its own row with its own label.

         THE SPLIT IS DECIDED BY WHAT THE VALUE SAYS, NOT BY ITS PUNCTUATION.
         It used to trigger on any semicolon, which is not the same thing: a
         substance's own pKa1 and pKa2 are written with a semicolon too
         ("pKa1 = 9.27 (secondary amine); pKa2 = 14.09 (alcohol)"), and on those
         the old test printed "Not stated in the sources consulted. pKa2 = 14.09"
         and lost the first value. A value is another substance's only when the
         second clause says the source holds no value for this one, and a value
         that opens with pKa1 or pKa2 is a pair of this substance's own values
         and never splits. */
      var pkaOut='', pkaOther='';
      (e.pka||[]).forEach(function(it){
        var v=String(it.v||'');
        var _semi=v.indexOf(';');
        var _left=(_semi>0)?v.slice(0,_semi):'';
        var _tail=(_semi>0)?v.slice(_semi+1).trim():'';
        var _pair=/^\s*pka\s*\d/i.test(_left);
        var _namesOther=(_semi>0&&!_pair&&/\bno\s+pka\b|records no|holds no|states no|carries no/i.test(_tail));
        if(_namesOther){
          var note=_tail;
          var cut=_left.lastIndexOf(', ');
          var val=(cut>0)?_left.slice(0,cut):_left, sub=(cut>0)?_left.slice(cut+2):'';
          pkaOut+='<div class="val">Not stated in the sources consulted. '+esc(note)+'</div>';
          if(sub) pkaOther+='<div class="val">'+esc(val)+'</div><div class="src">'+esc(sub)+(it.s&&it.s[0]?(', '+esc(it.s[0])):'')+'</div>';
        } else {
          pkaOut+='<div class="val">'+esc(v)+'</div><div class="src">'+esc(_src(it))+'</div>';
          got.pka=true;
        }
      });
      out+='<div><b>pKa, '+esc(nm)+'</b>'+(pkaOut||'<div class="na">Not stated in the sources consulted.</div>')+'</div>';
      if(pkaOther) out+='<div><b>pKa, the acid this record\u2019s counter-ion comes from</b>'+pkaOther+'</div>';
      out+='<div><b>logP, '+esc(nm)+'</b>'+(_val(e.logp)||'<div class="na">Not stated in the sources consulted.</div>')+
           ((e.xlogp3&&e.xlogp3.v)?('<div class="val">XLogP3 (computed) '+esc(e.xlogp3.v)+'</div><div class="src">'+esc((e.xlogp3.s||[])[0]||'computed')+' \u2014 the version number in that source is the model\u2019s version, not a second value.</div>'):'')+'</div>';
      if(_val(e.logp)||(e.xlogp3&&e.xlogp3.v)) got.logp=true;
      out+='<div><b>Melting point, '+esc(nm)+'</b>'+(_val(e.mp)||'<div class="na">Not stated in the sources consulted.</div>')+'</div>';
      out+='<div><b>Polymorphic forms, '+esc(nm)+'</b>'+(_val(e.poly)||'<div class="na">Not stated in the sources consulted.</div>')+'</div>';
    });
    /* the salt is a property of the row this record carries, not of the
       substance: it prints as the row names it, with the row as its source */
    if(act.length&&!opts.skipSalt){
      var salt='';
      act.forEach(function(r){
        salt+='<div class="val">'+esc(String(r[0]))+'</div><div class="src">The active as this record\u2019s own composition row names it.</div>';
      });
      out+='<div><b>Salt or form carried</b>'+salt+'</div>';
      got.salt=true;
    }
    /* incompatibilities are not a property of the substance alone: they are what
       this record\u2019s sources say about it in this formula, and they are written
       out in Risk assessment. The count is read from the record, not typed. */
    var nca=0;
    try{ nca=(a.cautions||[]).length; }catch(e){ nca=0; }
    if(!opts.skipIncompat){
      out+='<div><b>Incompatibilities</b><div class="val">'+
        (nca?('This record carries '+nca+' caution'+(nca===1?'':'s')+' about the excipients and the vehicle; the per-excipient compatibility block is inside Cautions on the Risk assessment tab.')
            :'This record carries no cautions, so nothing here is claimed either way.')+
        '</div><div class="src">Read from this record\u2019s own cautions, not from a compatibility study: this tool holds no measured interaction data for this record.</div></div>';
      got.incomp=true;
    }
  }catch(err){}
  return {html:out, mw:got.mw, pka:got.pka, logp:got.logp, salt:got.salt, incomp:got.incomp};
}
try{window.propsChemRowsOf=propsChemRowsOf;window.chemLookupDbg=chemLookup;}catch(e){}

function renderCard(){
  var a=byId[S.id]; if(!a){card.innerHTML='';return;}
  if(a.kind==='docgap'){
    /* A record this tool does not build gets the same shell as every other
       card: one .card, its head, and the section classifier run over it. The
       card's own renderer opens that .card, so this branch adds no second one;
       what it adds is everything the composition path puts inside it, in the
       same order, and the classifier call that turns those blocks into tabs.

       The sentence that says there is no formula here is written as a direct
       child of the card, right under the name, and it is held out of the panels
       by the classifier's own skipList, which already names .stubline: it reads
       on the face above the tabs, on every record, however many rows it has.

       The six finished-product tests are not drawn here. They are the sixth
       tab's content, and the tab builder fills that tab on every record,
       including this one, which never reaches the composition renderer. Drawn
       here as well, they printed twice: once in the tab, and once loose at card
       level, where every render put them back and no panel claimed them. */
    var _stub='This record has no formula on this tool. It is a documented composition: the amounts the document states are recorded, and the tool does not build a formula from them. What follows is what the record holds and where it came from. There is nothing here to measure until a formula is entered.';
    /* everything the composition path puts inside its card, in the same order.
       docGapCard closes the card div itself, so these are handed to it rather
       than concatenated after it: a block outside the card is a block no tab
       can claim, which is how this card lost its coverage panel, its trial form
       and the two blocks that say what the record does not settle. */
    var _extra=(typeof coverageBlock==='function'?coverageBlock(a):'')+
      (typeof dissolutionCite==='function'?dissolutionCite(a):'')+
      ((window.trialForm)?window.trialForm(a):'')+
      ((window.unknownsBlock)?window.unknownsBlock(a):'')+
      ((window.riskNotesBlock)?window.riskNotesBlock(a):'')+
      /* the per-excipient block was never drawn on this card: it is built by
         the formula renderer, and a documented composition draws its own body.
         Its rows come from the docgap table (see excipientCompatBlock), so the
         limitation and alternative lines now print here too. */
      ((typeof excipientCompatBlock==='function')?excipientCompatBlock(a):'');
    card.innerHTML=((typeof docGapCard==='function')?docGapCard(a,{stub:_stub,extra:_extra}):('<div class="card docgap"><h2>'+esc(a.name)+'</h2><p class="stubline" data-stubline="1">'+esc(_stub)+'</p>'+_extra+'</div>'));
    try{ if(typeof numberReferences==='function') numberReferences(card); }catch(e){}
    try{ mergedUI(a); }catch(e){}
    /* the section classifier runs inside mergedUI and again a beat later; a
       group whose body ends up empty is dropped after both, so a heading never
       outlives its content */
    try{ dropEmptyGroups(card); }catch(e){}
    try{ setTimeout(function(){ dropEmptyGroups(card); },0); setTimeout(function(){ dropEmptyGroups(card); },400); }catch(e){}
    try{ history.replaceState(null,'','#api='+a.id); }catch(e){}
    return;
  }
  var res=null, tw=null, isCap=(S.form==='capsule'), cap=a.capsule||{state:'none'};
  /* A published record's table is the document's own figures. At another dose
     the badge and the basis line would say the figures had been refitted while
     the table still printed the document's, so the card refuses the dose the way
     the capsule path refuses a fill weight below the API it must contain.
     The test is on the record's own class, basisInfo().rawCls, not on the badge
     class: a dose that is not the record's own is precisely what turns the badge
     from 'published' into 'adapted', so a gate on cls==='published' is false at
     every dose it was written to refuse and never fired. */
  try{
    var _bi0=basisInfo(a)||{};
    var _rawCls=_bi0.rawCls||_bi0.cls;
    var _ownDose=Number((typeof formDefaultDose==='function')?formDefaultDose(a,S.form):(a.refDose!=null?a.refDose:a.dose));
    if(!isCap&&a.doseMode!=='fixed'&&_rawCls==='published'&&isFinite(_ownDose)&&_ownDose>0&&S.dose!=null&&Math.abs(Number(S.dose)-_ownDose)>0.001){
      card.innerHTML='<div class="card"><h2>'+esc(a.name)+'</h2>'+
        '<div class="msg warn" data-doserefused="1"><b>This card prints the document\u2019s composition at '+fmt(_ownDose)+' mg.</b> '+
        'You asked for '+fmt(Number(S.dose))+' mg. At another dose the excipient figures would be this tool\u2019s refit, sitting above a table that is still the document\u2019s own figures, so the card does not print one at another dose. '+
        'Set the dose back to '+fmt(_ownDose)+' mg, or open the Formula studio to explore another dose as a proposal.</div></div>';
      try{ mergedUI(a); }catch(e){}
  /* the section classifier runs inside mergedUI and again a beat later; a group
     whose body ends up empty is dropped after both, so a heading never outlives
     its content */
  try{ dropEmptyGroups(card); }catch(e){}
  try{ setTimeout(function(){ dropEmptyGroups(card); },0); setTimeout(function(){ dropEmptyGroups(card); },400); }catch(e){}
      return;
    }
  }catch(e){}
  var otherForm=(!isTabletForm(S.form)&&S.form!=='capsule');
  var list=(isTabletForm(S.form))?others():[];
  /* a linked API is a proposal, never an ingredient: this record's own formula
     and its own figures are computed on their own, and the other API is shown
     as its own formula beside it. Adding two formulas together would be
     inventing a formulation no document has made. */
  var _linked=list.slice();
  if(_linked.length) list=[];
  var h='';
  h+=vfCardHead(a,{
    extraClass:(verFor(a.id).length?'vercard':''),
    own:!!a.user,
    plus:(list.length?' <span class="plus">+ '+list.map(function(o){return esc(o.label);}).join(' + ')+'</span>':''),
    subExtra:(list.map(function(o){return ' + '+esc(o.api.cls);}).join('')+(a.strength?(' &middot; <b>'+esc(a.strength)+'</b>'):''))
  });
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
  h+='<div class="badges">'+'<span class="b st '+_stCls(a)+'">'+esc(idxStatus(a))+'</span>'+(S.form==='gel'?'':'<span class="b">'+esc(bcsChip(a.bcs))+'</span>')+'<span class="b grey" title="'+esc(String(a.process||'').replace(/\s+/g,' ').trim())+'">'+esc(_procLabel(a.process))+'</span><span class="b grey">'+esc(statedForm(a)?statedForm(a):'form not stated')+'</span>'+(verFor(a.id).length?'<span class="b ver">Your in-house record</span>':'')+'</div>';
  /* a BCS class with nothing behind it is a bare claim: the note names the row
     or the report the class rests on, and where the sources disagree it prints
     both rather than choosing for the reader */
  if(a.bcsNote) h+='<p class="small" data-bcsnote="1">BCS: '+esc(a.bcsNote)+'</p>';
  /* the evidence layer, counted. One line above the tabs, so a reader knows the
     card's sentences are classified and where the classes sit; the classes
     themselves are printed on the sentences, not here. The counts come from the
     same entries the tags do and only from statements whose text still matches
     the record, so this line cannot outlive the tags it counts. */
  try{
    var _evc=(typeof evCounts==='function')?evCounts(a):null;
    if(_evc){
      /* the convention, said once, where the card starts. A convention a
         reader has to infer is one half of them will get wrong, and with the
         labels thinned out to four the two unlabelled states need naming. */
      h+='<p class="evc" data-evlegend="1">How to read these lines: a reference number means a document on this card states it; a grey label means it is this tool\u2019s reasoning, a proposal, a test still to be run, or an absence the record is stating; with neither, it is established chemistry, or the card describing its own numbers.</p>';
    }
  }catch(e){}

  if(otherForm){
    h+=formCard(a,S.form);
    /* A form this record has no data for is a refusal and nothing else: the card
       used to carry on and render the brand, the reference product and the market
       section underneath it, so a refused form showed another form's brand and
       its regulator's number. The refusal says why there is nothing to print; the
       market facts belong to the form that has the data.
       The refusal is painted here and the rest of this branch is skipped. It must
       be painted: returning early skipped card.innerHTML=h and left the previous
       record on screen, which is worse than the leak. */
    if(!formAvailable(a,S.form)){
      h+='</div>';
      card.innerHTML=h;
  sweepEmptyGroups(card);
    sweepEmptyGroups(card);
      try{ srcWatch(a); }catch(e){}
      return;
    }
    /* the rule the section is built on, said once at the top of it */
    h+='<p class="small" data-gatherrule="1"><b>How to read this section.</b> A data-gathering checklist is only useful if every line tells you either where to get the thing or why the thing does not exist for your case. Every field below holds a value, or says which kind of empty it is.</p>';
  /* the unknowns block is already at the top of this card (gelCard), so it is not
     added a second time here: the same four sentences appeared twice in one tab */
    h+='<details><summary>Properties</summary><div class="body"><div class="kv">';
    /* three states a field can be in, and they are not interchangeable: it holds
       a value; it exists but is empty and says which kind of empty; or it does
       not apply to this dosage form and is not rendered at all. BCS is an oral
       solid's classification, so a gel does not show the field. */
/* ---- his point nine: the active's own properties, in Properties ----------
   The chemical record already exists on this card - formula, molecular weight,
   pKa, logP, XLogP3, melting point, polymorphic forms, solubility - and it prints
   in the chemical-properties block on the Sources tab. The Properties tab showed
   the dose, the solubility in words, the pH, the challenge and the process, and
   none of the numbers, which is exactly the complaint his point nine makes. These
   rows are read from the same record with the same source strings, not retyped:
   a value that disagrees with the Sources block would be a second version of the
   same fact, and this card already has one of those too many. */
    var _props=[['Usual dose',a.dose],['Solubility',a.sol],[S.form==='gel'?'pH target':'pH stability',(S.form==='gel'&&typeof window.phTargetSentence==='function')?(window.phTargetSentence(a)||a.ph):a.ph],['Main challenge',a.challenge],[(S.form==='gel'?'Process for the gel form':(S.form==='capsule'?'Process for the capsule form':'Process for the tablet form')),a.process]];
    if(S.form!=='gel') _props.unshift(['BCS class',a.bcs]);
    _props.forEach(function(x){
      /* an empty field says which kind of empty it is: this tool has not
         recorded it, it does not apply, or no such data exists. A blank is not
         an allowed state. */
      var _val=x[1];
      if(_val==null||String(_val).trim()===''){
        /* the state is the record's own where it says one, and "not searched
           yet" otherwise: a field nobody has looked for is not the same thing
           as a field the sources were searched for and do not carry */
        _val=emptyWhy((a.fieldStates||{})[x[0]]);
      }
      var _isPH=(x[0]==='pH target'||x[0]==='pH stability');
      h+='<div><b>'+esc(x[0])+'</b>'+((_isPH&&window.phSentenceHtml)?window.phSentenceHtml(a,_val):esc(_val))+'</div>';
    });
    h+=propsChemRows(a);
    h+='</div></div></details>';
    /* A FORM WITH NO FORMULA STILL HAS A MARKET LIST.
       The softgel tab rendered no Brands in Egypt block at all, so a reader who
       opened only that tab could not see the rows the register had been read
       for. This is the same block the tablet and capsule paths draw, drawn only
       where the record actually holds a list for this form. */
    if(a.brands&&a.brands[S.form]&&a.brands[S.form].length){
      h+='<details><summary>Brands in Egypt</summary><div class="body">'+brandsBlock(a,S.form)+'</div></details>';
    }
    /* the gel card prints these same cautions, open, a few blocks above in this
       tab: the record whose own card carries them does not get a second copy
       here, and a record whose card does not still gets this one */
    if(h.indexOf('data-cautions')<0){
    h+='<details><summary>Cautions for this formula ('+((a.cautionsHTML&&a.cautionsHTML.length)||(a.cautions||[]).length)+')</summary><div class="body"><ul class="cau">';
    /* a caution that cites a document cites by pointer, so the number is the
       card's own and not a number typed by hand into the data */
    /* cautionsHTML carries a <span class="cite"> pointer in its sentences, the
       same way possibleHTML does; escaping it printed the markup as visible
       text. The risk tab has always rendered this field unescaped. */
    h+=vfCautionsItems(a,{cite:true});
    h+='</ul></div></details>';
    }
      if(S.form==='gel'){
        /* the Orange Book does not apply to a topical gel, so the field is not
           shown at all; what is shown is the register entry this record holds,
           the way the Orange Book row on a tablet shows the actual listing */
        h+='<details><summary>Regulatory listing</summary><div class="body">'+
           '<div class="kv"><div><b>Held here</b>'+esc(a.id==='aescin-deas-gel'?'Reparil Gel N (10 mg + 50 mg)/g gel, summary of product characteristics, Polish register of medicinal products (Rejestr Produktów Leczniczych), section 2.':'No register entry is held for this record.')+'</div></div>'+
           '</div></details>'+
           '<details><summary>Brands in Egypt</summary><div class="body">'+brandsBlock(a,S.form)+'</div></details>';
      } else {
        h+='<details><summary>US regulatory (Orange Book)</summary><div class="body">'+usRegBlock(a)+'</div></details>';
      }
    h+='<details><summary>Chemical data</summary><div class="body">'+chemBlock(a)+'</div></details>';
    /* a gel is not a tablet or a capsule, so no engine section renders one: the
       methods section still appears, and says what the databases hold or do not */
    /* the performance tests and the specification both live in the
       finished-product tests tab now, on every form: a gel says there what the
       tests are for and what stands in their place, which is what these two
       calls used to do here, twice */
  h+=verSection(a);
    var rid=a.refs.slice();
    h+='<details><summary>References</summary><div class="body">'+(a.user&&a.source?'<p class="small"><b>Your source:</b> '+esc(a.source)+'</p>':'')+srcList(rid,a.id)+'</div></details>';
    /* THE TWO BLOCKS EVERY CARD OWES. They were appended only on the tablet and
       the capsule paths, which are the two branches that carry on past this one.
       Every other form painted its own body here and returned, so a suspension, a
       syrup, a sachet, an injection or a gel showed a Risk assessment tab holding
       the generic material and none of the record's own entries - while the face
       of the same card listed those entries under "Open on this record". The tab
       and the face read the same data (RISKNOTES); only the face was reaching it.
       Placed inside the card, before it closes, so the section classifier files
       them into the tab exactly as it does on a tablet. */
    if(window.unknownsBlock) h+=window.unknownsBlock(a);
    if(window.riskNotesBlock) h+=window.riskNotesBlock(a);
    h+='</div>';
    card.innerHTML=h;
  sweepEmptyGroups(card);
    sweepEmptyGroups(card);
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
  /* the record's own open questions sit with the generic ones: both are about
     what this card does not settle, and the tab is where a reader looks for it */
  if(window.riskNotesBlock) h+=window.riskNotesBlock(a);
  h+='<details><summary>Properties</summary><div class="body"><div class="kv">';
  [['BCS class','bcs',a.bcs],['Usual dose','dose',a.dose],['Solubility','sol',a.sol],['pH stability','ph',a.ph],['Main challenge','challenge',a.challenge],['Process'+(isCap&&cap.process?' (capsule)':' (tablet)'),'process',(isCap&&cap.process)?cap.process:a.process]].forEach(function(x){
    /* the field keeps its sentence and gains the kind of claim it is; a field
       that is not classified, or whose text moved since it was, prints exactly
       what it printed before */
    var _v=null; try{ _v=(typeof evHtml==='function')?evHtml(a,x[1],x[2]):null; }catch(e){ _v=null; }
    if(x[1]==='ph'&&window.phSentenceHtml){ h+='<div><b>'+esc(x[0])+'</b>'+window.phSentenceHtml(a,_v||esc(x[2]))+'</div>'; return; }
    h+='<div><b>'+esc(x[0])+'</b>'+(_v||esc(x[2]))+'</div>';
  });
  /* THE FIELDS HIS §9 LIST ASKS FOR, EACH SAID WHERE IT IS OR SAID TO BE A GAP.
     His list is solubility, pKa, molecular weight, log P, stability, salt form and
     relevant incompatibilities, each with its own attribution. Four of the seven
     already print above with their sources. The other three are not held as
     properties in this record, and this tool does not infer a property: a value no
     source states is left as a gap, so the block names the gap rather than filling
     it. Nothing is duplicated - the salt form and the identifiers are pointed at
     where they already print, and incompatibilities at the block that now carries
     them. API properties stay in this section; the finished-product tests are in
     their own tab, and this block does not mix the two. */
  var _salt=(a.saltBasis&&String(a.saltBasis).trim())||'';
  var _converts=(a.factor&&Math.abs(Number(a.factor)-1)>0.0005);
  /* HIS §9 ON A TABLET, NOT ONLY ON THE GEL. The chemical record was read into
     the Properties tab on the gel card and nowhere else, so every tablet said
     "pKa and log P - not recorded as a property of this API in this record"
     while the real values sat one tab away in Chemical data. The rows below are
     the same builder the gel uses, read from the same record with the same
     source strings, so the tab and the Sources block cannot print two versions
     of one fact. The salt and incompatibility sentences stay the tablet's own:
     they are about this record's basis sentence and this record's cautions. */
  var _chem={html:'',mw:false,pka:false,logp:false,salt:false,incomp:false};
  try{ _chem=propsChemRowsOf(a,{skipSalt:true,skipIncompat:true}); }catch(e){}
  h+='<div class="propmeta">';
  /* A SALT IS ONLY CALLED A SALT WHERE THE RECORD SAYS SO.
     A conversion factor is not evidence of a salt: amoxicillin trihydrate is a
     hydrate and cefuroxime axetil an ester, and calling either of them a salt
     would be this card making a chemical claim no source made. Where the record
     states a salt basis the row says salt; where the mass only converts, it says
     that and leaves the chemical form to the row that states it. */
  h+='<div><b>Salt form</b>'+(_salt?'the active on this card is the salt. The composition row\u2019s own basis sentence says which salt it is and how the claim converts to it, and that sentence carries its source.'
    :(_converts?'the active on this card is not the same mass as the claim. The composition row\u2019s own basis sentence says what the form is and how the claim converts to it; this record does not state a salt form as such, and none is assumed here.'
    :'the record states no salt form for this active, and this tool does not assume one.'))+'</div>';
  if(!_chem.mw) h+='<div><b>Molecular weight, formula and structure</b>print in Chemical data on the Sources tab where the record holds them. Nothing is copied here, so the two cannot disagree.</div>';
  if(!_chem.pka) h+='<div><b>pKa and log P</b>not recorded as a property of this API in this record. This tool does not infer either, so both are left as gaps rather than filled from a nearby value.</div>';
  h+='<div><b>Relevant incompatibilities</b>Compatibility, per excipient, on the Risk assessment tab: which excipients this record\u2019s own cautions name, and which ones nothing is recorded for.</div>';
  h+='</div>';
  h+=_chem.html;
  h+='</div></div></details>';
  h+=solConflictBlock(a);

  list.forEach(function(o){
    h+='<details><summary>'+esc(o.label)+' properties</summary><div class="body"><div class="kv">';
    [['BCS class',o.api.bcs],['Usual dose',o.api.dose],['Solubility',o.api.sol],['pH stability',o.api.ph],['Main challenge',o.api.challenge],['Process (tablet)',o.api.process]].forEach(function(x){
      h+='<div><b>'+esc(x[0])+'</b>'+((x[0]==='pH stability'&&window.phSentenceHtml)?window.phSentenceHtml(o.api,x[1]):esc(x[1]))+'</div>';
    });
    h+='</div></div></details>';
  });

  h+='<details><summary>Why each excipient</summary><div class="body"><ul class="why">';
  var wl=(isCap&&cap.formula)?cap.formula:a.formula;
  /* one sentence said once: a row that is the marketed product's excipient at a
     level this tool proposes already carries the THIS TOOL'S PROPOSAL badge, and
     six rows repeating the sentence under it say nothing the badge did not */
  var _propRows=0;
  var _propNote=/One of the marketed product[\u2019']s own excipients; the level is this tool[\u2019']s proposal\.?/;
  wl.forEach(function(f){
    /* these sentences describe the record's own figures ("524 mg of dihydrate
       delivers 500 mg"), so at another dose, where the rows above are the
       tool's recomputation, they are not printed beside a figure they no longer
       describe */
    var note=storedFiguresApply(a)?String(f[4]||''):'';
    if(_propNote.test(note)){ _propRows++; note=note.replace(_propNote,'').replace(/\s+/g,' ').trim(); }
    h+='<li><b>'+esc(f[0])+'</b>'+(note?' \u2014 '+esc(note):'')+'</li>';
  });
  h+='</ul>';
  if(_propRows) h+='<p class="small">'+_propRows+' of these are the marketed product\u2019s own excipients, at levels this tool proposes: those rows carry the THIS TOOL\u2019S PROPOSAL badge in the table.</p>';
  h+='</div></details>';

  h+='<details><summary>Cautions</summary><div class="body">';
  h+='<ul class="cau">';
  a.cautions.forEach(function(c,i){
    var _c=null; try{ _c=(typeof evCautionHtml==='function')?evCautionHtml(a,i,c):null; }catch(e){ _c=null; }
    h+='<li>'+(_c||esc(c))+'</li>';
  });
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
  if(isTabletForm(S.form)){
  var _bi=basisInfo(a);
  var _title=a.user?'The formula you entered':(_bi.cls==='starting'?'Stored composition':'Published formula');
  /* a combination states every active's strength: printing the record's own
     reference dose put "Published formula (80 mg)" on an 80/12.5 mg tablet */
  var _aRows=((S.form==='capsule'&&(a.capsule||{}).formula)?a.capsule.formula:(a.formula||[])).filter(function(r){ return /^active$/i.test(String(r&&r[1]||'')); });
  /* the substances, not the rows: one active printed once per layer is one
     strength, and its figure is the record's reference dose */
  var _aSubs={}, _aFirst=[];
  _aRows.forEach(function(r){
    var k=String((r&&r[0])||'').toLowerCase().replace(/[^a-z0-9]+/g,'');
    if(!k||_aSubs[k]) return;
    _aSubs[k]=1; _aFirst.push(r);
  });
  var _aStr=(_aFirst.length>1)?(_aFirst.map(function(r){ return fmt(Number(r[3])); }).join('/')+' '+esc(a.doseUnit||'mg')):(fmt(a.refDose)+' '+esc(a.doseUnit));
  h+='<details><summary>'+_title+' ('+_aStr+')'+(a.user?'':' - for comparison')+'</summary><div class="body">';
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
  /* this paragraph states the weights, and it used to append the whole basis
     sentence after them: the same sentence the basis box above already prints in
     the record's own words, and the provenance table prints again beside its
     citation. A reader met one sentence three times before the first figure. The
     weights stay here; the sentence stays where it is the record's own words. */
  h+='</div><p class="small">'+(_coatOut(a)?('Reference core weight: '+fmt(a.tw)+' mg; the coat adds '+fmt(_filmGain(a))
      +'% on the core, so the finished tablet is about '+fmt(Math.round(a.tw*(1+_filmGain(a)/100)*100)/100)+' mg.')
      :('Reference tablet weight: '+fmt(a.tw)+' mg.'))+'</p></div></details>';
  }

  var refIds=a.refs.slice();
  list.forEach(function(o){ refIds=refIds.concat(o.api.refs); });
  h+='<details><summary>References</summary><div class="body">'+(a.user&&a.source?'<p class="small"><b>Your source:</b> '+esc(a.source)+'</p>':'')+srcList(refIds,a.id)+'</div></details>';

  if(a.user) h+='<div class="myrow" style="margin-top:10px"><div><div class="nm">Your entry</div><div class="meta">'+esc(a.source||'')+'</div></div><div style="display:flex;gap:6px"><button type="button" class="mini" id="editMe">Edit</button><button type="button" class="mini danger" id="delMe">Delete</button></div></div>';
  h+='<details><summary>How the numbers were calculated</summary><div class="body">';
  h+='<p class="small">The dose is converted to the weight of the API substance (for a salt, a hydrate or a premix this is not the same number as the label claim). The tablet weight is the one you or the row sets as a target, and it is checked against every constraint: the excipient minimums and maximums, and any drug loading floor or ceiling. If the target cannot satisfy them, no formula is printed. The excipients share the remaining mass in proportion to their reference percentages, held inside their own minimum and maximum, and the whole composition is then re-added and checked against the tablet weight.</p>';
  h+='<p class="small">The reference product&rsquo;s drug loading is shown for comparison and is never carried over to a different dose or a different API. The calculation steps above show every equation with its numbers.</p>';
  h+='<p class="small">Capsule sizing uses the measured bulk and tapped density of your blend against the published capsule volumes, and reports the two published volume sets separately where they disagree. Without a measured density no size is estimated.</p>';
  h+='<p class="small">Digits: numbers are shown and calculated in Latin digits. Arabic-Indic digits typed or pasted into a number field are converted on entry.</p></div></details>';
  /* the trial entry, on every record this tool builds: the promise that a saved
     trial is final is printed on every record, so the form that records one has
     to be there too. The gel record draws its own, from gelCard. */
  try{ if(window.trialForm&&!(a&&a.gel)) h+=window.trialForm(a); }catch(e){}
  h+='</div>';
  h=h.replace('<!--SUMSLOT-->',(res&&res.ok)?cardSummary(a,res,isCap):(labelOnlyForm(a,S.form)?cardSummaryEmpty(a,isCap):''));
  card.innerHTML=h;
  sweepEmptyGroups(card);
  try{ srcWatch(a); }catch(e){}
  try{ mergedUI(a); }catch(e){}
  try{ if(typeof numberReferences==='function') numberReferences(card); }catch(e){}
  try{ mdRefHome(card); }catch(e){}
  try{ mdComboState(a); }catch(e){}
  try{ if(typeof mdEnsurePrint==='function') mdEnsurePrint(); }catch(e){}
  /* the readout beside the dose is drawn with the controls, and typing a dose
     redraws the card and not the controls: without this the cell kept the figure
     it was drawn with while the table under it moved */
  try{ _updateDl(a); }catch(e){}
  /* the same for the line under the weight field: it says whose figures the card
     carries, which the dose changes as surely as the weight does */
  try{ if(typeof window.refreshTwNote==='function') window.refreshTwNote(); }catch(e){}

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
  /* Two records are one substance only when they share a name AND are built in
     the same dosage form. Unioning on the alias alone collapsed a capsule and a
     tablet of the same API into one row whose label came from one record and
     whose id followed whichever was open, which left the other form with no way
     in from the list. A substance held in more than one form now appears under
     each of its forms, which is what this map was always meant to say. */
  var par={}, byAliasForm={};
  DATA.forEach(function(a){ par[a.id]=a.id; });
  function root(x){ while(par[x]!==x){ par[x]=par[par[x]]; x=par[x]; } return x; }
  DATA.forEach(function(a){
    var f=recForm(a);
    /* a combination product is not the same substance as the single API, so it
       never shares a row with one: a row that says "1 of 2 published" across
       valsartan and valsartan + HCTZ is a claim about two different products */
    var cb=isCombo(a)?'combo':'single';
    (a.aliases||[]).forEach(function(al){
      var k=String(al||'').trim().toLowerCase(); if(!k) return;
      var kk=k+'\u0001'+f+'\u0001'+cb;
      if(byAliasForm[kk]){ var r1=root(byAliasForm[kk]), r2=root(a.id); if(r1!==r2) par[r1]=r2; }
      else byAliasForm[kk]=a.id;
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
/* every record of the same substance in any form: the list itself keeps one row
   per form, but a sentence about "the lookup we do have" has to be able to name
   a sibling in another form */
function apiSiblingsAnyForm(a){
  var mine={}; (a.aliases||[]).forEach(function(al){ var t=String(al||'').trim().toLowerCase(); if(t) mine[t]=1; });
  if(!Object.keys(mine).length) return [a];
  return DATA.filter(function(x){
    if(x.id===a.id) return true;
    return (x.aliases||[]).some(function(al){ return mine[String(al||'').trim().toLowerCase()]; });
  });
}
/* a row's state has to be true of every record it stands for: "published
   formula" on a substance whose other strengths are the tool's proposal asserts
   provenance for the strength that is open and, by proximity, for the rest. */
/* which of the status words the index uses is this record's, and how loudly it
   should say it. One function, so the chip in the head and the word in the
   library row can never disagree. */
function _stCls(a){
  var t=idxStatus(a);
  if(/^published/.test(t)) return 'st-pub';
  if(/proposal|no published|arithmetic only|no formula rows/.test(t)) return 'st-prop';
  if(/adapted/.test(t)) return 'st-ad';
  return 'st-grey';
}
/* The process chip is a label, not a paragraph. The process field is a sentence
   on some records and five hundred characters on others, so splitting it on ';'
   and hoping put a wall of prose in a chip on the gel card. This reads the route
   the record itself names - never invents one - and otherwise shows the opening
   of the process, cut at a word, with the whole text on the chip's title and in
   the process line further down the card. */
function _procLabel(p){
  var t=String(p==null?'':p).replace(/\s+/g,' ').trim();
  if(!t) return 'not stated';
  if(/^not stated/i.test(t)) return 'not stated';
  if(t.length<=58) return t;
  var hits=[];
  if(/wet granulation/i.test(t)) hits.push('wet granulation');
  if(/dry granulation/i.test(t)) hits.push('dry granulation');
  if(/roller compaction/i.test(t)) hits.push('roller compaction');
  if(/direct compression/i.test(t)) hits.push('direct compression');
  if(/fluid bed|drug layering/i.test(t)) hits.push('fluid bed');
  if(/slug/i.test(t)&&!hits.length) hits.push('slugging');
  if(hits.length){
    var s2=hits.slice(0,2).join(' or ');
    return s2.charAt(0).toUpperCase()+s2.slice(1);
  }
  var first=t.split(/[;.]/)[0].trim();
  if(first.length<=58) return first;
  var cut=first.slice(0,44);
  var sp=cut.lastIndexOf(' ');
  if(sp>24) cut=cut.slice(0,sp);
  return cut.replace(/[,;:.\s]+$/,'')+'\u2026';
}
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
/* One row per record. A row that stands for several records has to choose which
   one it opens and leave the others with no way in from the list, which is how
   the 250 mg capsule became reachable only by deep link. The substance is a
   heading above its rows instead, so nothing is hidden and there is no grouping
   rule left to get wrong when a record is added. */
function apiRowsOf(list){
  var out=[];
  ['tablet','capsule','gel','docgap'].forEach(function(g){
    list.filter(function(a){ return recForm(a)===g; }).forEach(function(a){
      out.push({key:a.id,group:g,recs:[a],sub:(substanceMap()[a.id]||a.id)});
    });
  });
  out.forEach(function(r){
    var a=r.recs[0];
    r.sortKey=(String(subName(r.sub)).toLowerCase()+' '+String(idxStrength(a)||'').toLowerCase()).trim();
  });
  out.sort(function(x,y){ return x.sortKey.localeCompare(y.sortKey,'en',{sensitivity:'base'}); });
  return out;
}
/* the heading a substance's rows sit under: the name of the first record the
   tool holds for it, without the parenthetical strength */
function subName(k){
  var s=null;
  try{ s=DATA.filter(function(x){ return (substanceMap()[x.id]||x.id)===k; })[0]||null; }catch(e){ s=null; }
  /* the heading names the substance, not a strength or a form: "Celecoxib
     200 mg capsule" as a heading over a capsule and a tablet names one form for
     a group that holds two */
  return s?String(s.name||s.id).replace(/\s*\(.*\)$/,'').replace(/\s+\d.*$/,''):String(k||'');
}
function formWord(a){
  var f=recForm(a);
  /* a documented composition is a finished thing, not unfinished work: the
     record prints the document's own composition, and the tool simply does not
     build a formula for that form */
  if(f==='docgap') return 'documented composition';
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
/* How many substances the active rows are, as against how many rows they are. A
   layered tablet prints its one active once per layer, and the strength is the
   record's own reference dose, not a row's mass: reading the rows as strengths
   put "60/30/60 mg" in the library list and in the line under the card for a
   150 mg tablet. */
function activeSubstances(rows){
  var seen={}, n=0;
  (rows||[]).forEach(function(r){
    if(!/active/i.test(String((r&&r[1])||''))) return;
    var k=String((r&&r[0])||'').toLowerCase().replace(/[^a-z0-9]+/g,'');
    if(!k||seen[k]) return;
    seen[k]=1; n++;
  });
  return n;
}

function strengthLabel(a){
  /* a topical or per-gram product states its strength per gram or per 100 g,
     and a milligram figure would be the batch, not the strength */
  if(a&&a.strength) return String(a.strength);
  var unit=(/\biu\b/i.test(String(a.dose||''))&&!/\bmg\b/i.test(String(a.dose||'')))?' IU':' mg';
  var rows=(a.formula||[]).filter(function(r){ return /active/i.test(String(r&&r[1]||'')); });
  /* a combination states the substances it carries, in the document's order. One
     substance printed over several layers is not a combination: its strength is
     the record's reference dose, below. */
  var nSub=activeSubstances(rows);
  if(nSub>1){
    if(nSub>2) return nSub+' actives';
    var seen={}, firsts=[];
    rows.forEach(function(r){
      var k=String((r&&r[0])||'').toLowerCase().replace(/[^a-z0-9]+/g,'');
      if(!k||seen[k]) return;
      seen[k]=1; firsts.push(r);
    });
    return firsts.map(function(r){ return fmt(Number(r[3])); }).join('/')+' mg';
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
    /* the record's own strength is already in its name, above this strip: a lit
       button repeating it says the same thing twice, so the strip offers only
       the strengths the reader can switch to */
    if(x.id===S.id) return;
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
  if(a.kind==='docgap') return 'documented composition';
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
  /* the unit is the record's own basis, not a fixed mg: a gel written at 100 g
     was badged 100 mg, a thousand times off, while its rows were w/w */
  var _u=String(a.doseUnit||'mg');
  var iu=(/\biu\b/i.test(txt)&&!/\bmg\b/i.test(txt))?' IU':(' '+_u);
  /* a combination's strength is every active's, in the form the product is named:
     printing only the first active read "80 mg" for an 80/12.5 mg tablet */
  var _rows=(f==='capsule'&&(a.capsule||{}).formula)?a.capsule.formula:(a.formula||[]);
  var _acts=(_rows||[]).filter(function(r){ return /^active$/i.test(String(r[1]||'')); });
  /* substances, not rows: a layered tablet prints its one active once per layer,
     and the index read those three rows as three strengths - "Pregabalin
     60/30/60 mg" for a 150 mg tablet */
  if(activeSubstances(_acts)>1){
    var _seen={}, _first=[];
    _acts.forEach(function(r){
      var k=String((r&&r[0])||'').toLowerCase().replace(/[^a-z0-9]+/g,'');
      if(!k||_seen[k]) return;
      _seen[k]=1; _first.push(r);
    });
    return _first.map(function(r){ return fmt(r[3]); }).join('/')+' '+_u;
  }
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
  /* the table's row i is the record's row i (calcTablet restores that order), so
     the record's own figure for a row is read by position. Three rows of a
     layered record are named Pregabalin, and a lookup by name gave all three the
     last one's figures: the summary then read 33.96% of actives where the tablet
     carries 28.30%. */
  var _fr=(function(){
    var cap=(window.S&&S.form)?S.form==='capsule':false;
    return ((cap&&a&&a.capsule&&a.capsule.formula)?a.capsule.formula:((a&&a.formula)||[]));
  })();
  var apiPct=null, apiMg=null, nAct=0, usedStored=false;
  ((res&&res.rows)||[]).forEach(function(r,i){
    var st=storedPairAt(a,_fr,i);
    var dp=(st&&st[0]!=null)?st[0]:(r.dispPct!=null?r.dispPct:r.pct);
    var dm=(st&&st[1]!=null)?st[1]:(r.dispMg!=null?r.dispMg:r.mg);
    if(r.kind==='api'){
      nAct++;
      if(st&&st[0]!=null) usedStored=true;
      apiMg=(apiMg==null?dm:(apiMg+(dm||0)));
      apiPct=(apiPct==null?dp:(apiPct+(dp||0)));
    }
  });
  return {pct:apiPct,mg:apiMg,n:nAct,stored:usedStored};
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
/* the Q a trial has to meet, worded so the sentence never picks a test the
   label has not picked: a monograph with three tests carries three Qs, and one
   number printed alone would be the wrong one for most products */
function _qTxt(t){
  if(!t) return '';
  var q=t.q_percent;
  var qt=(q===null||q===undefined||q==='')?'':(typeof q==='number'?((Math.round(q)===q?String(Math.round(q)):String(q))+'%'):String(q));
  var tm=(t.time_min!=null?String(t.time_min)+' minutes':'');
  if(qt&&tm) return qt+' at '+tm;
  return qt||tm||'';
}
function _faceTrial(a,isCap){
  try{
    var cls=''; try{ cls=(basisInfo(a)||{}).cls||''; }catch(e){ cls=''; }
    var rows=(a&&a.formula)||[];
    if(!rows.length) return '';
    if(cls!=='published'){
      /* nothing on a proposal has been measured yet, and the two measurements
         the rest of the card depends on are the same two on every proposal */
      return ' Two things have to be measured before the formula means anything: the powder\u2019s bulk density, and its flow (angle of repose, Carr index, Hausner ratio).';
    }
    var e=(typeof uspEntry==='function')?uspEntry(a):null;
    var tests=(e&&e.tests)||[];
    var qc='';
    if(tests.length>1&&tests[0]){
      qc='releases to the monograph\u2019s Q for the test the product\u2019s label selects (Test 1 is '+_qTxt(tests[0])+')';
    } else if(tests.length===1&&tests[0]){
      qc='releases to the monograph\u2019s Q ('+_qTxt(tests[0])+')';
    } else {
      qc='releases to the specification you set for it';
    }
    var w=isCap?((a.fill!=null)?a.fill:null):((a.tw!=null)?a.tw:null);
    var first=isCap
      ? ('that the blend fills at '+(w!=null?fmt(w)+' mg':'its stated fill weight')+' and holds its weight uniformity')
      : ('that the blend compresses at '+(w!=null?fmt(w)+' mg':'its stated tablet weight')+' without capping or sticking');
    return ' A trial at these figures has to show two things: '+first+', and that it '+qc+'.';
  }catch(e){ return ''; }
}
/* A record whose coat is not one of its rows stores the core weight in tw: the
   finished tablet is the core plus the coat's weight gain. The weight tile and
   the composition footer say which of the two they are printing. */
function _coatOut(a){
  if(!a||!a.coatName||a.coatType==='none'||/^none/i.test(a.coatName)) return false;
  var f=[].concat((a.capsule&&a.capsule.formula)||[],a.formula||[]);
  for(var i=0;i<f.length;i++){ if(f[i]&&f[i][7]) return false; }
  return true;
}
function _filmGain(a){
  try{ var cp=bsCoatPlan(a,0,0); return (cp&&cp.wg>0)?cp.wg:0; }catch(e){ return 0; }
}
/* a form that carries the label's list and no published formula has nothing to
   total. The block is drawn anyway, with the same four labels, each saying what
   it would need: a reader who has seen it on every other record must not find it
   silently missing here, and a missing block reads as a page that failed. */
function labelOnlyForm(a,k){
  try{ var d=(FORMS[a.id]||{})[k]; return !!(d&&d.ings&&d.ings.length); }catch(e){ return false; }
}
function cardSummaryEmpty(a,isCap,hasProp){
  var cell=vfSumCell;
  var h='<div class="sum sumnone" data-summary="1" data-sum="1">';
  h+=cell('&mdash;','BATCH BASIS &middot; no batch is computed on this form');
  h+=cell('&mdash;','TOTAL ACTIVES &middot; the label gives no quantities for it');
  h+=cell('&mdash;','ROWS ADD UP TO &middot; there are no rows to add');
  /* every cell's value slot carries a dash: the word that says where the levels
     are belongs in the caption, and one cell printing a word where the other
     three print a dash makes the row read as if that figure existed */
  h+=cell('&mdash;',hasProp?'EXCIPIENT LEVELS &middot; the tool\u2019s proposal, below':'EXCIPIENT LEVELS &middot; none held for this form');
  /* the sentence rides inside the block: a sibling under it was not painted on
     this state, and a block with four labels and no sentence says nothing about
     why it carries no figures */
  h+='<div class="sumwhynot">This form carries the label\u2019s ingredient list and no published formula for it, so there is nothing here to total. '+
     (hasProp?'The levels below are the tool\u2019s own proposal, each inside a range a named source states, and the batch figures follow once a level is fixed for every row.':'No composition is held for this form.')+'</div>';
  h+='</div>';
  return h;
}
function cardSummary(a,res,isCap){
  if(!res||!res.ok) return '';
  var _fr=(isCap&&a&&a.capsule&&a.capsule.formula)?a.capsule.formula:((a&&a.formula)||[]);
  var sp=0, apiMg=null, apiPct=null, m=0, nAct=0;
  (res.rows||[]).forEach(function(r,i){
    /* the record's own figure for this row, or nothing where this request prints
       the allocation instead: one rule, asked of the one function that holds it */
    var s=storedPairAt(a,_fr,i);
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
  /* how many substances the active rows are, not how many rows: a layered tablet
     prints its one active once per layer, and "3 actives" would read as a
     fixed-dose combination */
  var nSub=(function(){
    var seen={};
    (res.rows||[]).forEach(function(r){
      if(r.kind!=='api') return;
      var k=String(r.name||'').toLowerCase().replace(/[^a-z0-9]+/g,'');
      if(k) seen[k]=1;
    });
    return Object.keys(seen).length||nAct;
  })();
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
  line+=_faceTrial(a,isCap);
  var w=isCap?((res.fill!=null)?res.fill:null):((a.tw!=null)?a.tw:res.tw);
  var cell=vfSumCell;
  /* the drug load cell follows the column beside it: when the table is printing
     the server's figures, the header prints the same figure and its label says
     which basis it is on, so the two cannot disagree on one screen */
  /* the label names the basis, always: a bare "drug load" beside a calculation
     step that prints a different number is the one shape a reader cannot
     resolve, and the sweep found it on 30 cards */
  var _dlPct=apiPct;
  var _dlRec=!!_af.stored;
  /* the suffix only: the cell prints its own wording ("total actives") and
     takes the basis from here. The full phrase was built and never read, so when
     the guard below replaced the number with the tool's own figure the cell went
     on calling it the record's - which is how one screen carried 66.16% under
     "the record's own figure". */
  var _dlLab=(_dlRec?' (the record\u2019s own figure)':' (computed here)');
  try{
    /* the drug-load figure follows the column the table prints: on a record
       whose column this tool builds, the table's active percentage is the
       allocated one, so the chip beside it has to be that same figure and not
       the stored one it was built from. The two were a hundredth apart on the
       doxycycline capsule, which is the kind of disagreement a reader finds
       before they trust anything else on the card. */
    /* The tile's figure is the record's own at the record's own dose, whatever
       the column beside it does. The column is this tool's arithmetic and closes
       on 100.00 by allocation; the headline number is the record's, because the
       record's figures stay as printed. On azithromycin the allocation of the
       record's own masses gives 66.16 where the record prints 66.20, a 0.04-point
       rounding gap that was shown as two numbers for one quantity. At another
       dose the record's figure does not apply, so the tile takes the tool's. */
    if(window.VF_CALC && typeof recordCalcInputs==='function' && typeof basisInfo==='function' && basisInfo(a).cls==='starting'
       && !(typeof compFiguresAreDocumented==='function' && compFiguresAreDocumented(a))
       && !storedFiguresApply(a)){
      var _ci=recordCalcInputs(a,(window.S&&S.form)?S.form:null,res,null,null);
      if(_ci && calcIdx>=0){
        var _ps=window.VF_CALC.percents(_ci.tw,_ci.masses);
        if(_ps && _ps[calcIdx]!=null){
          _dlPct=_ps[calcIdx];
          _dlLab=(Math.abs(_ps[calcIdx]-(apiPct==null?0:apiPct))>0.005)
            ?' (computed here)'
            :_dlLab;
        }else if(window.VF_CALC.state(_ci.tw,_ci.masses)!=='ok'){
          _dlLab=' (the record\u2019s own figure)';
        }
      }
    }
  }catch(e){}
  /* the total tile and the printed column can differ: the tile adds the rows'
     masses, the column adds the rows' printed percentages, and each row is
     rounded. Where they differ the card says both rather than printing one and
     leaving the reader to divide */
  try{
    /* the printed column is the record's own: its stored percentages, not the
       engine's recomputation, which is what made this line claim 100.00% for a
       record whose six printed figures add to 99.04% */
    var _spP=0,_spPN=0;
    var _spRows=((!storedFiguresApply(a)&&res&&res.rows&&res.rows.length)?res.rows:((a&&a.formula)||[]));
    _spRows.forEach(function(r){
      /* the record's rows hold their percentage in [2]; the engine's rows are
         read through the same helper the table prints, so the cell adds the
         column the reader sees */
      var v=(_spRows===res.rows)?(r.dispPct!=null?r.dispPct:r.pct):(r&&r[2]);
      if(v!=null&&isFinite(Number(v))){ _spP+=Number(v); _spPN++; }
    });
    var _tileV=(typeof window.toolAllocTotal==='function')?window.toolAllocTotal(a,(window.S&&S.form)?S.form:null):null;
    /* A published record's column is the document's own and the tool does not
       allocate it, so toolAllocTotal declines it and the tile used to fall back
       to the sum of the printed percentages. That made an honest record read
       99.99% because six rounded figures lost a hundredth between them. The
       tile prints what the masses weigh against the tablet weight, and the line
       under it says what the printed column adds to. */
    if(_tileV==null){
      try{
        var _tR=(a&&a.capsule&&a.capsule.formula&&a.capsule.formula.length)?a.capsule.formula:((a&&a.formula)||[]);
        /* the masses the tile weighs are the ones the table prints */
        var _tM=(!storedFiguresApply(a)&&res&&res.rows&&res.rows.length===_tR.length)
          ?res.rows.map(function(r){ return Number(r.mg); })
          :_tR.map(function(r){ return Number(r[3]); });
        var _tW=(typeof window.recordPctWeight==='function')?window.recordPctWeight(a,(window.S&&S.form)?S.form:null):null;
        if(_tM.length&&_tM.every(function(m){ return isFinite(m)&&m>0; })&&_tW>0){
          _tileV=Math.round((_tM.reduce(function(x,m){ return x+m; },0)/_tW*100)*100)/100;
        }
      }catch(e){}
    }
    if(_tileV==null) _tileV=sp;
    /* the weight tile adds the rows; where the document prints a different
       weight for the tablet, the card says both rather than letting the tile
       contradict the prose underneath it */
    if(!isCap&&a&&a.twDoc!=null&&w!=null&&Math.abs(Number(a.twDoc)-Number(w))>=0.5){
      line+=' The tablet weighs '+fmt(w)+' mg, the sum of the document\u2019s rows; the document prints '+fmt(Number(a.twDoc))+' mg for the tablet, and neither is corrected to the other.';
    }
    /* the rounding is explained once, in the total row under the table, where a
       reader meets the figures it is about. Restating it here, and again in the
       note under the cells, gave one record three explanations of one thing. */
  }catch(e){}
  if(!isCap&&_coatOut(a)&&w!=null){ var _fg=_filmGain(a); if(_fg>0) line+=' The coat is not one of the rows: it adds '
    +fmt(_fg)+'% on the core, so the finished tablet is about '+fmt(Math.round(w*(1+_fg/100)*100)/100)+' mg.'; }
  /* the weight and the active mass are not cells any more: they print in the
     sentence under the cells, and only when the record holds them */
  /* the active row weighs the substance the record names, not the bare claim:
     300 mg of cefuroxime axetil is its 250 mg dose at the record's own 1.2
     factor. Without the clause a reader meets 300 and 250 on one card and cannot
     tell which of them is wrong. Only where both figures are in mg - the vitamin
     D record's factor turns IU into a blend mass, which is a different sentence
     and is not claimed here. */
  var _fac=(a&&a.factor!=null&&isFinite(Number(a.factor))&&Number(a.factor)>0)?Number(a.factor):1;
  var _rd=(a&&a.refDose!=null&&isFinite(Number(a.refDose)))?Number(a.refDose):null;
  var _facNote='';
  /* ...and only where the printed active mass really is the dose times that
     factor. A document's own figure can sit above the exact equivalent - the
     levofloxacin paper prints 530.5 mg of the hemihydrate for a 500 mg tablet,
     about 3.5% over the 512.4 mg the factor gives - and the clause would then
     state an arithmetic that is not the card's. The row's own note carries the
     explanation there, so nothing is added here. */
  if(_fac!==1&&_rd!=null&&apiMg!=null&&((a&&a.doseUnit)||'mg')==='mg'&&Math.abs(Number(apiMg)-_rd)>=0.05
     &&Math.abs(Number(apiMg)-_rd*_fac)<=Math.max(0.05,_rd*_fac*0.005)){
    _facNote=', which is the record\u2019s '+fmt(_rd)+' mg dose at its own '+String(Math.round(_fac*1000)/1000)+' salt/hydrate factor';
  }
  if(w!=null) line+=' The tablet weighs '+fmt(w)+' mg'+(apiMg!=null?' and carries '+fmt(apiMg)+' mg of active'+_facNote:'')+'.';
  else if(apiMg!=null) line+=' The active mass is '+fmt(apiMg)+' mg'+_facNote+'.';
  return '<div class="sum" data-summary="1">'+
    /* the drug load cell prints the figure the table prints: for a combination
       that is the sum of the actives' printed percentages, and the label says
       so, because the masses divided give 61.67% and a reader who divides must
       not be left to think one of the two is wrong */
    /* four cells: the batch the table is computed on, the actives' share of it,
       the column's own total, and how many excipient levels are proposals. The
       tablet weight and the active mass are not lost with their tiles: the line
       under these cells prints both in words. */
    (function(){
      var _ta=(typeof window.toolAllocTotal==='function')?window.toolAllocTotal(a,(window.S&&S.form)?S.form:null):null;
      /* the tile prints what the masses weigh, the same figure the table's total
         row prints; the sum of the rounded printed percentages is what the table's
         note explains, and the two must never disagree on the same screen */
      var _v=(_ta!=null?_ta:(_tileV!=null?_tileV:sp));
      window.__vfTotalSrc=(_ta!=null?'tool':'record');
      var _excN=0,_excProp=0;
      frows.forEach(function(r,i){
        if(/^active$/i.test(String(r[1]||''))) return;
        _excN++;
        if(tags[i]!=='DOCUMENT') _excProp++;
      });
      var _excV;
      if(!_excN) _excV='-';
      /* the tile said '9, none proposed', which cannot be read without opening
         Why each excipient. It says the thing in words: how many levels, and how
         many of them are this tool's proposal rather than the document's. */
      /* 'none a proposal' is not English. 'document' below is replaced at render
         by the record's own source word, so a patent record reads 'all from the
         patent', a paper record 'all from the paper'. */
      else _excV=String(_excN)+(_excProp===_excN?(', all this tool\u2019s'):(_excProp?(', '+_excProp+' this tool\u2019s'):', all from the document'));
      var _bs=((typeof S!=='undefined'&&S&&S.batch!=null)?S.batch:100);
      return cell(fmt(_bs)+' g','batch basis')+
        cell((_dlPct!=null?f2(_dlPct):'-')+'%',(nSub>1?(nSub+' actives'):(nAct>1?('one active, in '+nAct+' rows'):'total actives'))+_dlLab)+
        /* the cell prints the column's own total, which is what the note under
           it explains. Printing the mass-based figure here gave a card two
           figures for one quantity: 100.00 in the cell and 100.01 in the note */
        cell(f2(_spPN?_spP:_v)+'%','rows add up to')+
        cell(_excV,'excipient levels');
    })()+
    '<div class="sumline">'+esc(line)+'</div>'+
    ((a&&a.transcribed)?('<div class="srctrans">'+esc(a.transcribed)+'</div>'):'')+
    regBlock(a)+
    uspBlock(a)+
    /* the note that used to sit here repeated the rounding statement the total
       row already makes, in the same words. The total row keeps it. */
    '</div>';
}
/* ---- regulatory status ------------------------------------------------------
   One line per country. The rule this block exists to keep: "not registered"
   is only ever printed when a register was actually searched and came back
   empty. A country nobody has looked at says "not checked", because an
   unchecked country must never read as a country with no product.
   Everything here is derived from what the record already holds - the Egyptian
   brand list, an FDA label citation, an approval number quoted in the text. No
   new research was done to fill it, and nothing is inferred about a country
   from another country's status. */
function regRows(a){
  var rows=[];
  try{
    var brands=(a&&a.brands)||null;
    var forms=brands?Object.keys(brands).filter(function(k){ return (brands[k]||[]).length; }):[];
    /* the EDA layer, when this record has an entry: a registration number, its
       type, the applicant and the register's own status words. That is a fact
       from the register, not from a brand list, so it outranks the weaker
       "brand list on file" line below. */
    var eda=null;
    try{ eda=refEntry(a.id); }catch(e){ eda=null; }
    if(eda&&eda.reg){
      var stt=(eda.status&&eda.status.length)?eda.status.join(' \u00b7 '):(eda.mkt||'');
      rows.push({country:'Egypt', authority:'EDA (Egyptian Drug Authority)',
        form:eda.form||(forms.length?forms.map(function(k){ return formLabel(k); }).join(', '):'\u2013'),
        number:String(eda.reg),
        status:'registered'+(eda.regType?(' \u00b7 '+eda.regType):'')+(stt?(' \u00b7 '+stt):''),
        note:(eda.trade?eda.trade+'. ':'')+(eda.applicant?('Applicant: '+eda.applicant+'. '):'')+
             'From the EDA register'+(eda.retrieved?(', retrieved '+eda.retrieved):'')+'.',
        tone:'ok'});
    } else if(forms.length){
      var n=0; forms.forEach(function(k){ n+=(brands[k]||[]).length; });
      rows.push({country:'Egypt', authority:'EDA (Egyptian Drug Authority)',
        form:forms.map(function(k){ return formLabel(k); }).join(', '),
        number:'not searched yet: no EDA register entry has been read for it',
        status:'marketed in Egypt, brand list on file',
        note:n+' marketed product'+(n===1?'':'s')+' on this record\u2019s Egyptian brand list; no EDA register entry has been read for it',
        tone:'part'});
    }
    var all=JSON.stringify(a||{});
    var m=all.match(/\u56fd\u836f\u51c6\u5b57\s*[A-Z]?\d+/);
    if(m){
      var holder=(all.match(/approved label of ([^\"]{3,60}?)[\u2019']s berberine/)||[])[1]||'';
      rows.push({country:'China', authority:'NMPA', form:(window.S&&S.form)?formLabel(S.form):'tablet',
        number:m[0], status:'approved',
        note:'held by '+(holder||'the holder named on this record')+'; the approval number is quoted on this record', tone:'ok'});
    }
    try{
      var rp=(typeof REFPROD!=='undefined'&&REFPROD.byId)?REFPROD.byId[a.id]:null;
      /* the reference block nests its facts one level down, under ref: the
         supplement entry lives at byId[id].ref.supplementRef */
      var sup=(rp&&rp.supplementRef)||(rp&&rp.ref&&rp.ref.supplementRef);
      if(sup&&sup.product){
        var pr=sup.product;
        rows.push({country:'Australia', authority:'TGA (ARTG)',
          form:pr.dosageForm||'\u2013',
          number:pr.registrationNumber||'searched and absent: the ARTG record read carries no number',
          status:'listed medicine (registered supplement)',
          note:(pr.tradeName?pr.tradeName+', ':'')+(pr.sponsor||'')+'. Not an approved medicine.',
          tone:'part'});
      }
    }catch(e){}
    /* a register that was actually read outranks the blanket "not checked"
       row below: a record whose reference was looked for in the United States
       says what the FDA holds, not that nobody looked */
    try{
      var _rr=(typeof refEntry==='function')?refEntry(a.id):null;
      var _us=_rr&&_rr.ref&&_rr.ref.usRld;
      if(_us&&(_us.finding||_us.state)){
        var _fit=(typeof usFit==='function')?usFit(a,_us):{ok:null};
        var _ok=_fit.ok===true;
        rows.push({country:'United States', authority:'FDA',
          form:(_ok?(formOfText(_us.dfRoute)||'\u2013'):'\u2013'),
          number:_us.applNo?String(_us.applNo):'searched and absent: the Orange Book entry read carries no application number',
          status:(_ok?'product at this record\u2019s strength':(_fit.ok===false?'no product at this record\u2019s strength':'strength not compared')),
          /* a listing that does not match this record is not named in this row:
             naming it here is what let a 650 mg extended-release tablet read as
             the reference for a 500 mg immediate-release record */
          note:(_ok?String(_us.finding||''):(_fit.ok===false
            ?'The Orange Book holds no product at this record\u2019s strength, release type and dosage form for this ingredient; its nearest entry is a different product and is not this record\u2019s reference.'
            :'This record states no single strength, so the listing is not compared with it.')),
          tone:(_ok?'part':'none')});
      }
    }catch(e){}
    if(/openFDA|FDA label|US label/i.test(all)){
      rows.push({country:'United States', authority:'FDA', form:(window.S&&S.form)?formLabel(S.form):'\u2013',
        number:'searched and absent: a label carries no registration number', status:'label on file',
        note:'this record cites the FDA label; a label is not a registration number', tone:'part'});
    }
    rows.push({country:'Every other country', authority:'\u2013', form:'\u2013', number:'\u2013',
      status:'not checked', note:'no other register has been searched for this record', tone:'none'});
  }catch(e){}
  return rows;
}
function regBlock(a){
  var rows=regRows(a);
  if(!rows.length) return '';
  var h='<div class="regbox"><div class="reghead">Regulatory status</div>'+
    '<table class="regt"><thead><tr><th>Country</th><th>Authority</th><th>Dosage form</th><th>Number</th><th>Status</th></tr></thead><tbody>';
  rows.forEach(function(r){
    h+='<tr class="reg-'+r.tone+'"><td><b>'+esc(r.country)+'</b></td><td>'+esc(r.authority)+'</td><td>'+esc(r.form)+'</td><td>'+esc(r.number)+'</td><td>'+esc(r.status)+
      (r.note?'<div class="regnote">'+esc(r.note)+'</div>':'')+'</td></tr>';
  });
  h+='</tbody></table>'+
    '<div class="regfoot">A blank country is not a country without a product. \u201cNot checked\u201d means no register has been searched for it; \u201cnot registered\u201d is printed only where a search came back empty, and no record on this page says that yet.</div></div>';
  return h;
}
window.regRows=regRows; window.regBlock=regBlock;
/* ---- USP dissolution --------------------------------------------------------
   One line per named test, never one Q per API: a monograph can carry several
   tests (metformin three, atorvastatin six, doxycycline five) and a single Q
   would be wrong for most products. Q is printed exactly as the compilation
   holds it, string or number, because metformin's Test 2 is a sentence about
   strengths rather than a figure.
   Where the entry has no tests, the reason is printed in words from the entry's
   own monograph and flags - no dissolution test, no monograph for this dosage
   form, and no monograph at all are three different facts. */
function uspEntry(a){
  try{
    if(typeof USPDISS==='undefined'||!USPDISS.apis) return null;
    var apis=USPDISS.apis, k, v;
    /* 1. the entry that names this record */
    for(k in apis){ if(!Object.prototype.hasOwnProperty.call(apis,k)) continue;
      v=apis[k]; if(v&&v.veraform_records&&v.veraform_records.indexOf(a.id)>=0){ v.__exact=true; return v; } }
    /* 2. No second pass. An entry speaks only for the record ids it names, and
          a record that merely shares an API name with an entry gets nothing:
          metronidazole-50ec is an enteric-coated pellet capsule and the
          metronidazole monograph's Q is a tablet's, so inheriting it by prefix
          printed a limit for a product the monograph does not describe. A wrong
          number is worse than no block, and the caller says in words why the
          block is absent. */
  }catch(e){}
  return null;
}
/* usp-dissolution v3: criterion_status */
/* ---- USP dissolution block --------------------------------------------------
   One line per named test, never one Q per API: a monograph can carry several
   tests (metformin three, atorvastatin six, doxycycline five) and a single Q
   would be wrong for most products. Q is printed exactly as the compilation
   holds it, string or number, because metformin's Test 2 is a sentence about
   strengths rather than a figure.

   An entry that has no criterion says why, in its own words, and the reason is
   one of several different facts rather than one blank:
     q_from_monograph              tests[] carries the Q, inside its named test
     profile_only                  profile[] carries time points, no single Q
     no_dissolution_test_in_monograph   the form is covered, the test is absent
     no_monograph_for_form         the substance is covered, this form is not
     no_monograph                  there is no monograph at all
     no_criterion_for_form         a monograph exists for another form of the drug
     not_applicable_dosage_form    dissolution is the wrong test for this form
     not_yet_read                  the record exists, no monograph read for it yet
   The status is printed, not just used: a reader must be able to tell a
   deliberate absence from a field nobody filled in. */
function uspQ(q){
  if(q===null||q===undefined||q==='') return '\u2013';
  if(typeof q==='number') return (Math.round(q)===q?String(Math.round(q)):String(q))+'%';
  return String(q);
}
/* A profile is not a Q with a hole in it: the monograph sets a limit at each
   time point, so the table has a Limit column and no Q column at all. */
function uspProfileTable(profile){
  var h='<table class="uspt"><thead><tr><th>Test</th><th>Medium</th><th>Apparatus</th><th>Time</th><th>Limit</th></tr></thead><tbody>';
  profile.forEach(function(p){
    var pts=p.time_points||[], lim=[];
    pts.forEach(function(x){ lim.push(esc(String(x.min))+' min: '+esc(x.limit||'')); });
    h+='<tr><td><b>'+esc(p.test||'')+'</b>'+(p.note?('<div class="uspnote">'+esc(p.note)+'</div>'):'')+'</td>'+
       '<td>'+esc(p.medium||'\u2013')+'</td><td>'+esc(p.apparatus||'\u2013')+'</td>'+
       '<td>'+(p.time_min!=null?esc(String(p.time_min))+' min':esc(String(p.times||'\u2013')))+'</td>'+
       '<td class="uspq">'+(lim.length?lim.join('<br>'):esc(p.limit||'\u2013'))+'</td></tr>';
  });
  return h+'</tbody></table>';
}
function uspBlock(a){
  var e=uspEntry(a); if(!e) return '';
  /* a block that holds nothing but the absence of a monograph is one more line
     saying what the tests row already says: it prints only where the entry
     carries something (a Q, a profile, or a monograph it names) */
  var _m=String(e.monograph||'');
  var _has=((e.tests||[]).length>0)||((e.profile||[]).length>0)||(_m&&!/^none/i.test(_m));
  if(!_has) return '';
  var src=(typeof USPDISS!=='undefined'&&USPDISS.source)||{};
  var h='<div class="uspbox"><div class="usphead">USP dissolution</div>';
  var mon=(e.monograph||'');
  /* The entry's monograph string was written for the form it was collected
     for. When this record's own form is not that one, the qualifier is a stale
     fact about a different record - "none for the capsule" on a tablet page
     reads as a mix-up - so the qualifier is dropped and the line below carries
     the explanation instead. Where the entry names this record, the string is
     printed exactly as the compilation holds it. */
  if(e.__exact===false){
    mon=mon.replace(/\s+for\s+(the\s+)?[a-z][^()]*?(?=\s*\(|$)/i,'');
  }
  var off=(e.monograph_official_as_of&&e.monograph_official_as_of!=='-')?e.monograph_official_as_of:'';
  /* the state line below says the same thing in words when there is no
     monograph: printing "USP monograph: none" and then "No USP monograph." put
     one fact on the card twice in a row. The heading above already names the
     database, so the absence is stated once, by whichever line has more to say. */
  var _monNone=(!mon||/^none/i.test(String(mon)));
  var _line=(e.display_line||'');
  if(!(_monNone&&/no usp monograph/i.test(String(_line)))){
    h+='<div class="uspmon">'+(mon&&!/^none/i.test(mon)?('Monograph: <b>'+esc(mon)+'</b>'+(off?(/^\d{4}-\d{2}-\d{2}$/.test(String(off))?(' \u00b7 official as of '+esc(off)):(' \u00b7 official '+esc(off))):'')):('USP monograph: <b>'+esc(mon||'none')+'</b>'))+'</div>';
  }
  if(e.__exact===false){
    h+='<div class="uspflag">This record\u2019s own dosage form is not named in the USP entry. The entry was read for '+
       esc(e.api||'this API')+' and is printed below as it stands, so the reason is visible rather than the block being left out.</div>';
  }
  var st=e.criterion_status||'q_from_monograph';
  var tests=e.tests||[];
  if(tests.length){
    /* A card prints the tests that apply to the form and the strength it
       describes, and says plainly what it does not print. What a row applies to
       is read from the row itself - the words in its own name and in its note,
       "chewable 200 and 400 mg", "for products labelled 80 mg" - and never
       inferred from the monograph: a row that names no form and no strength
       applies to every product the monograph covers, which is why metformin's
       and losartan's strength bands still print together with the strengths
       named in the cell. Six rows in the whole compilation name a form or a
       strength, so this decides three cards and leaves the other fifty-one
       exactly as they were. */
    var _rf=((window.S&&S&&S.id===a.id&&S.form)?S.form:recForm(a));
    var _rfFam=(_rf==='softgel')?'capsule':((_rf==='tablet_er'||isTabletForm(_rf))?'tablet':_rf);
    var _rfName=({tablet:'tablet',tablet_er:'extended-release tablet',tablet_ec:'enteric-coated tablet',tablet_sr:'sustained-release tablet',tablet_gr:'gastro-retentive tablet',capsule:'capsule',softgel:'softgel',gel:'gel',docgap:'documented composition'})[_rf]||_rf;
    var _rstr=null;
    try{ var _rd=Number(formDefaultDose(a,_rf)); if(isFinite(_rd)&&_rd>0) _rstr=_rd; }catch(_rde){}
    var _rowForm=function(t){
      var w=String((t.test||'')+' '+(t.note||'')).toLowerCase();
      if(/chewable/.test(w)) return 'chewable';
      if(/capsule/.test(w)) return 'capsule';
      if(/tablet/.test(w)) return 'tablet';
      return '';
    };
    var _rowStrength=function(t){
      var w=String((t.test||'')+' '+(t.note||'')), out=[], mm, re=/(\d+(?:\.\d+)?)\s*mg/gi;
      while((mm=re.exec(w))){ var v=Number(mm[1]); if(out.indexOf(v)<0) out.push(v); }
      return out;
    };
    var _why=[], _rows='', _skipped=[];
    tests.forEach(function(t){
      var rf2=_rowForm(t), rs2=_rowStrength(t);
      var badForm=(rf2==='chewable'&&_rfFam!=='chewable')||(rf2==='capsule'&&_rfFam!=='capsule')||(rf2==='tablet'&&_rfFam!=='tablet');
      var badStr=(rs2.length>0&&_rstr!=null&&rs2.indexOf(_rstr)<0);
      if(badForm||badStr){
        _skipped.push(t);
        if(badForm){
          var _w=(rf2==='chewable')?'a chewable tablet':((rf2==='capsule')?'a capsule':'a tablet');
          if(_why.indexOf(_w)<0) _why.push(_w);
        }
        /* the strengths inside a row that is already set for another form are
           part of that form's own test, not a second reason: the chewable rows
           carry their strengths in their names */
        if(badStr&&!badForm){
          var _w2='products labelled '+rs2.join(' and ')+' mg';
          if(_why.indexOf(_w2)<0) _why.push(_w2);
        }
        return;
      }
      _rows+='<tr><td><b>'+esc(t.test||'')+'</b>'+(t.note?('<div class="uspnote">'+esc(t.note)+'</div>'):'')+'</td>'+
         '<td>'+esc(t.medium||'\u2013')+'</td><td>'+esc(t.apparatus||'\u2013')+'</td>'+
         '<td>'+(t.time_min!=null?esc(String(t.time_min))+' min':'\u2013')+'</td>'+
         '<td class="uspq">'+esc(uspQ(t.q_percent))+'</td></tr>';
    });
    if(_rows) h+='<table class="uspt"><thead><tr><th>Test</th><th>Medium</th><th>Apparatus</th><th>Time</th><th>Q</th></tr></thead><tbody>'+_rows+'</tbody></table>';
    /* a test the monograph sets for another form or another strength is named
       rather than dropped in silence: a reader can see the monograph holds more
       than this card prints, and why it is not here. The Q travels with the
       name, so a row is legible even where it is not printed. */
    if(_skipped.length){
      var _hasFormWhy=false, _hasStrWhy=false;
      for(var _wi=0;_wi<_why.length;_wi++){
        if(/^a /.test(_why[_wi])) _hasFormWhy=true;
        if(/^products /.test(_why[_wi])) _hasStrWhy=true;
      }
      var _art=(/^[aeiou]/i.test(String(_rfName))?'an ':'a ');
      var _what=(_hasFormWhy&&_hasStrWhy)?(_art+_rfName+' at '+_rstr+' mg'):(_hasFormWhy?(_art+_rfName):((_hasStrWhy)?(_rstr+' mg'):''));
      h+='<div class="uspflag uspnotprinted" data-uspnotprinted="1">Not printed on this card: '+_skipped.map(function(t){
        return '<b>'+esc(t.test||'')+'</b> (Q '+esc(uspQ(t.q_percent))+')';
      }).join(', ')+'.'+
      (_why.length?(' The monograph sets '+((_skipped.length>1)?'these':'it')+' for '+_why.join(' and ')+(_what?('; this record is '+_what):'')+'.'):'')+
      '</div>';
    }
  } else if(st==='profile_only'&&(e.profile||[]).length){
    h+=uspProfileTable(e.profile);
  }
  if(st!=='q_from_monograph'){
    var line=e.display_line||'No dissolution criterion is recorded for this record.';
    h+='<div class="uspflag uspstate" data-uspstatus="'+esc(st)+'">'+esc(line)+'</div>';
  }
  (e.flags||[]).forEach(function(f){ h+='<div class="uspflag">'+esc(f)+'</div>'; });
  h+='<div class="uspsrc">Q from the monograph, not from <711>; <711> sets the stages around it. Transcribed from '+esc(src.compilation||'USPNF')+
     (src.retrieved?(', retrieved '+esc(src.retrieved)):'')+'. The product\u2019s label selects which test applies.</div></div>';
  return h;
}
window.uspEntry=uspEntry; window.uspBlock=uspBlock; window.uspQ=uspQ;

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
    ['Risk Assessment',function(c){ return c.querySelector('.mbline')||c.querySelector('.wg.q'); }],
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
/* the pinned block is the title row (the name, its strength and the sources
   line), not the whole head: the head pinned whole and ate most of a 720px
   window, leaving a strip for the table. Falls back to the head if the row is
   not there yet. */
function headH(){
  var host=document.querySelector('#card .card');
  var id=host?host.querySelector('.rhead .mdid'):null;
  if(id){ var h0=Math.ceil(id.getBoundingClientRect().height); if(h0>0) return h0; }
  var h=headEl(); return h?Math.ceil(h.getBoundingClientRect().height):0;
}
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
/* WHERE THE SECTION BAR PINS. It sits under the title row while the title is
   pinned, and moves up to the top once the title has scrolled away with the rest
   of the head - otherwise the bar would pin 55px down and leave a blank strip
   over the content it is supposed to be pinned above. Read off the page on every
   scroll, never assumed. */
function pinBarTop(){
  var host=document.querySelector('#card .card'); if(!host) return;
  var id=host.querySelector('.rhead .mdid'), bar=host.querySelector('.secbar');
  if(!id) return;
  var r=id.getBoundingClientRect(), hh=Math.ceil(r.height);
  /* the top hh pixels of the scrollport are always the same slot: the title row
     while it is on screen, the name strip once it is gone. The bar therefore
     never moves by a pixel when the two swap. */
  host.style.setProperty('--head-h',hh+'px');
  if(bar) bar.style.setProperty('top',hh+'px');
  host.style.setProperty('--stack-h',(hh+(bar?Math.ceil(bar.getBoundingClientRect().height):0))+'px');
  var strip=host.querySelector('.namestrip');
  if(strip){
    var box=strip.firstElementChild;
    if(box&&box.getAttribute('data-h')!==String(hh)){ box.setAttribute('data-h',String(hh)); box.style.height=hh+'px'; }
    /* THE TITLE ROW'S TOP DECIDES, not its bottom. Waiting for the bottom to
       leave left a 55px window where the title was sliced in half at the top of
       the pane and nothing covered it. The strip comes on the moment the title's
       top reaches the top of the scrollport, and because it is the same height
       and sits above the title in the stack it covers the title as it goes under,
       so there is never a half name on screen and never two names at once. */
    var pane=pinScroller();
    var top0=pane?Math.round(pane.getBoundingClientRect().top):0;
    var on=r.top<top0;
    if(strip.classList.contains('on')!==on) strip.classList.toggle('on',on);
  }
}
window.pinBarTop=pinBarTop;
function pinScroller(){
  var host=document.querySelector('#card .card'); if(!host) return null;
  var e=host.parentElement;
  while(e&&e!==document.body){
    var cs=getComputedStyle(e);
    if(e.scrollHeight>e.clientHeight+2&&/auto|scroll/.test(cs.overflowY)) return e;
    e=e.parentElement;
  }
  return null;
}
function syncPin(){
  try{ placeCells(); }catch(e){}
  var host=document.querySelector('#card .card'); if(!host) return;
  var head=headEl(), bar=barEl();
  if(!head) return;
  pinBarTop();
  try{
    var sc=pinScroller();
    if(sc&&sc.getAttribute('data-pinned')!=='1'){
      sc.setAttribute('data-pinned','1');
      sc.addEventListener('scroll',function(){ try{ pinBarTop(); }catch(e){} },{passive:true});
    }
    if(window.__pinWin!==1){
      window.__pinWin=1;
      window.addEventListener('scroll',function(){ try{ pinBarTop(); }catch(e){} },{passive:true});
      window.addEventListener('resize',function(){ try{ pinBarTop(); }catch(e){} },{passive:true});
    }
  }catch(e){}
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
  /* THE PINNED NAME STRIP. It carries the record name exactly as the title row
     prints it, at the same size, and it lives inside the section bar as an
     absolutely placed row above it - so it takes no space in the flow and the bar
     does not move when the strip appears. Shown only when the title row has left
     the top of the scrollport and the bar is pinned; one copy visible at a time. */
  try{
    var h2=host.querySelector('.rhead h2');
    var nm=h2?(h2.textContent||'').replace(/\s+/g,' ').trim():'';
    if(bar&&nm){
      var strip=document.createElement('div');
      strip.className='namestrip';
      strip.setAttribute('data-namestrip','1');
      /* the outer element is the sticky box and takes no height; the inner box is
         what the reader sees. A zero-height sticky element pins at the top of the
         scrollport without shifting anything below it. */
      strip.innerHTML='<div class="nsbox">'+esc(nm)+'</div>';
      /* placed at the top of the card, above the head: its natural position is
         already above the title row, so the sticky box pins at the top of the
         scrollport as soon as the card starts scrolling and can cover the title
         as it goes under. Anchored to the bar it only pinned near the bar, which
         left the title sliced in half in between. */
      var head0=host.querySelector('.rhead');
      host.insertBefore(strip,head0||host.firstChild);
    }
  }catch(e){}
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
  if(S.verOnly) list=list.filter(function(a){ return hasMyTrial(a.id); });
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
function _mergeFilters(){
  /* one filter band. The record filters and the form filters are two questions
     asked of the same list, so they share a row and share one reset: "All" is
     the state of no choice at all, on either question. */
  try{
    var lf=document.getElementById('lfilter'), ff=document.getElementById('ffilter');
    if(!lf||!ff) return;
    var q=document.getElementById('lfQ');
    /* the published/proposal pair is one question with three answers; the third
       pill was in this function already, under a branch that never ran */
    if(!document.getElementById('lfProp')){
      var pb=document.createElement('button');
      pb.type='button'; pb.className='lf'; pb.id='lfProp'; pb.setAttribute('data-f','prop');
      var pn=0;
      try{ pn=apiRowsOf(DATA.filter(function(a){ return !isPublished(a)&&a.kind!=='docgap'; })).length; }catch(e){}
      pb.innerHTML='Proposal <span class="n" id="lfPropN">'+pn+'</span>';
      if(q) lf.insertBefore(pb,q); else lf.appendChild(pb);
    }
    /* the form pills stay in their own band and the status pills stay in
       theirs: the two questions are asked on two rows, each labelled, instead
       of one row the reader has to sort out */
    ff.style.display='';
    var sb=document.querySelector('.searchbox');
    if(sb&&!document.getElementById('qCount')){
      var sp=document.createElement('span');
      sp.id='qCount'; sp.className='qcount';
      sp.textContent=apiRowsOf(DATA).length+' records';
      sb.appendChild(sp);
    }
  }catch(e){}
}
/* ---- the front page ---------------------------------------------------------
   One page for everyone, and it grows with use: a visitor who has saved nothing
   and opened nothing sees the search box and the library, and their own things
   appear above the library the first time there is something in them. Every
   entry is conditional on its own count, so nothing on this page ever reads
   zero, and there is no panel standing empty waiting to be filled. */
var RECENT_KEY='veraform.recent.v1';
function _recentIds(){
  try{
    var v=JSON.parse(localStorage.getItem(RECENT_KEY)||'[]');
    return Array.isArray(v)?v.filter(function(id){ return !!byId[id]; }):[];
  }catch(e){ return []; }
}
function _pushRecent(id){
  try{
    if(!id||!byId[id]) return;
    var v=_recentIds().filter(function(x){ return x!==id; });
    v.unshift(id);
    localStorage.setItem(RECENT_KEY, JSON.stringify(v.slice(0,2)));
  }catch(e){}
}

/* ---------- the home screen: chips from the data, then what is unfinished and
   what was looked at last ---------- */
function heroRow(label,meta,badge,isProp,onclick){
  var b=document.createElement('button');
  b.type='button'; b.className='hrow';
  var left=document.createElement('span');
  var n=document.createElement('span'); n.className='hrn'; n.textContent=label;
  var m=document.createElement('span'); m.className='hrm'; m.textContent=meta||'';
  left.appendChild(n); left.appendChild(m); b.appendChild(left);
  if(badge){ var x=document.createElement('span'); x.className='hrb'+(isProp?' prop':''); x.textContent=badge; b.appendChild(x); }
  if(onclick) b.addEventListener('click',onclick);
  return b;
}
/* the header's My trials button is gone: the filter pill in the list band is the
   one control for that filter, and it is on the page at zero as well. */
/* ---------- the library row: one line, and a badge instead of a sentence ----------
   The status wording is the record's own, so it is kept on the row as its title
   and shortened to a badge here. Nothing about which records exist changes. */
function paintRowBadges(){
  try{
    Array.prototype.forEach.call(document.querySelectorAll('.paneL .idxrow .idxst'),function(el){
      var full=(el.getAttribute('data-full')||el.textContent||'').replace(/\s+/g,' ').trim();
      if(!full) return;
      if(!el.getAttribute('data-full')) el.setAttribute('data-full',full);
      var t=full.toLowerCase(), cls='rb-comp', short=full;
      if(/published/.test(t)){ cls='rb-pub'; short='published'; }
      else if(/proposal/.test(t)){ cls='rb-prop'; short='proposal'; }
      else if(/composition/.test(t)){ cls='rb-comp'; short='composition'; }
      else if(/not built/.test(t)){ cls='rb-nb'; short='not built'; }
      /* the phrase stays whole: it is what the card prints at the top right,
         and what each line of a multi-record card prints at its end */
      if(el.textContent.trim()!==full) el.textContent=full;
      el.className=el.className.replace(/\brb-\w+\b/g,'').trim()+' '+cls;
      el.setAttribute('title',full);
    });
  }catch(e){}
}
window.paintRowBadges=paintRowBadges;

/* ---------- the library list, grouped by active substance ----------
   One heading per substance, with that substance's strengths under it. Every
   strength stays its own button with its own handler, because every strength is
   its own record with its own formula: grouping must not cost a record its own
   way in. The rows are moved, never rebuilt, so nothing about a record changes.
   The published / proposal mark stays on each strength, because one substance
   can hold a published 100 mg and a proposed 300 mg. */
function libGroupKey(name){
  var t=String(name||'').replace(/\s+/g,' ').trim();
  /* the substance is the name up to the first strength or the first bracketed
     qualifier, and only where those start a new word: "Vitamin D3 1000 IU" keeps
     its D3, "Berberine combination (four actives...)" stops before the bracket,
     "Metformin hydrochloride 500 mg tablet" stops before the 500. */
  var m=t.match(/^(.+?)(?=\s+\d|\s*\()/);
  var k=(m?m[1]:t).replace(/[\s,\u2013-]+$/,'').trim();
  return k||t;
}
function groupLibrary(){
  try{
    var host=document.getElementById('chips');
    if(!host) return;
    if(host.getAttribute('data-grouped')==='1' && host.querySelectorAll('.lgrp').length) return;
    var rows=Array.prototype.slice.call(host.querySelectorAll('.idxrow'));
    if(!rows.length) return;
    var box=rows[0].parentNode;                 /* the list container the rows live in */
    var order=[], groups={};
    rows.forEach(function(r){
      var nm=(r.querySelector('.idxnme')||{}).textContent||'';
      var k=libGroupKey(nm);
      if(!groups[k]){ groups[k]=[]; order.push(k); }
      groups[k].push(r);
    });
    var frag=document.createDocumentFragment();
    order.forEach(function(k){
      var rowsK=groups[k];
      /* one record, one card: the row the list already draws, with the name,
         the strength under it and the status at the top right. Nothing is
         wrapped, so nothing about that card changes. */
      if(rowsK.length===1){
        rowsK[0].classList.remove('li-item');
        frag.appendChild(rowsK[0]);
        return;
      }
      var g=document.createElement('div'); g.className='lgrp';
      if(rowsK.some(function(r){ return r.classList.contains('on'); })) g.classList.add('on');
      var h=document.createElement('div'); h.className='lgrph';
      h.textContent=k;
      h.setAttribute('title',k);
      var items=document.createElement('div'); items.className='lglines';
      rowsK.forEach(function(r){
        r.classList.add('li-item');
        /* the strength is sometimes in the name ("Berberine hydrochloride 100 mg
           (marketed tablet, China)") and sometimes in its own span. The item
           shows whatever follows the substance name, so every item carries the
           thing that tells it apart from its neighbours. */
        var full=((r.querySelector('.idxnme')||{}).textContent||'').replace(/\s+/g,' ').trim();
        var rest=full.slice(k.length).replace(/^[\s,\u2013-]+/,'').trim();
        /* a qualifier without a strength ("(sustained release)") is not enough to
           tell two items apart, so the strength the name carries goes in front */
        if(rest && !/\d/.test(rest)){
          var sm=full.match(/(\d[\d.,]*\s*(?:mg\/g|mg|g|IU|%)[^,;(]*)/i);
          if(sm) rest=sm[1].replace(/\s+/g,' ').trim()+' '+rest;
        }
        var stEl=r.querySelector('.idxst');
        if(stEl){
          var word=(stEl.getAttribute('data-full')||stEl.textContent||'').trim();
          if(word) stEl.setAttribute('title',word);
        }
        var strEl=r.querySelector('.idxstr');
        if(rest){
          if(!strEl){ strEl=document.createElement('span'); strEl.className='idxstr'; r.insertBefore(strEl, r.querySelector('.idxst')); }
          strEl.textContent=rest;
          /* THE STRENGTH IS PRINTED ONCE IN A GROUPED ITEM. The name line is
             hidden here (the heading names the substance) and the line under it
             is the row's visible label, but the name still carried the strength
             too, so the row's own text read it twice: "Amlodipine besylate 10 mg
             (patent example)" over "10 mg (patent example)". The hidden name is
             left as the substance the heading already names, and the visible
             label keeps the strength and the qualifier that tell this record
             from its neighbours, so the two together still read the record's
             name once. A record the reader added keeps its own markup. */
          var _nmEl=r.querySelector('.idxnme');
          if(_nmEl&&!_nmEl.querySelector('.mine')&&String(_nmEl.textContent||'').trim()!==k) _nmEl.textContent=k;
        }
        items.appendChild(r);
      });
      g.appendChild(h); g.appendChild(items); frag.appendChild(g);
    });
    box.innerHTML='';
    /* the status is written on each line now, so the dot legend has nothing
       left to explain */
    var _oldlg=host.querySelector('.lglegend');
    if(_oldlg&&_oldlg.parentNode) _oldlg.parentNode.removeChild(_oldlg);
    box.appendChild(frag);
    host.setAttribute('data-grouped','1');
  }catch(e){}
}
window.groupLibrary=groupLibrary;
try{
  var _chipsHost=document.getElementById('chips');
  if(_chipsHost&&window.MutationObserver){
    var _gt=0;
    new MutationObserver(function(){
      if(_gt) return;
      _gt=setTimeout(function(){ _gt=0; if(_chipsHost.getAttribute('data-grouped')!=='1') groupLibrary(); },60);
    }).observe(_chipsHost,{childList:true});
  }
}catch(e){}
function paintHeroHome(){
  try{ paintRowBadges(); groupLibrary();
    /* chips: taken from the library's own form filters, so the counts are the
       counts the list will actually show. A form with one record gets no chip,
       and "not built here" is a state, not a form. */
    var host=document.getElementById('heroChips');
    if(host){
      host.innerHTML='';
      var src=document.querySelectorAll('.ff');
      Array.prototype.forEach.call(src,function(c){
        var t=(c.textContent||'').replace(/\s+/g,' ').trim();
        if(/not built/i.test(t)) return;
        if(/\ball\b/i.test((c.className||'').toString())) return;
        var n=parseInt((t.match(/(\d+)\s*$/)||[])[1]||'0',10);
        if(!(n>1)) return;
        var b=document.createElement('button');
        b.type='button'; b.className='hchip'; b.textContent=t;
        b.addEventListener('click',function(){ c.click(); paintHeroHome(); });
        host.appendChild(b);
      });
      var pub=null;
      Array.prototype.forEach.call(document.querySelectorAll('.lfilter .lf'),function(x){ if(/^Published/.test((x.textContent||'').trim())) pub=x; });
      if(pub){
        var b2=document.createElement('button');
        b2.type='button'; b2.className='hchip mod';
        b2.textContent='Published only';
        b2.addEventListener('click',function(){ pub.click(); paintHeroHome(); });
        host.appendChild(b2);
      }
      host.hidden=!host.children.length;
    }
    /* Continue: only work that is genuinely unfinished, and in the one-line
       header it is a control of its own rather than a group on the page */
    var hc=document.getElementById('btnHContinue');
    if(hc){
      var hds=(typeof DRAFTS!=='undefined'&&DRAFTS)?DRAFTS:[];
      hc.hidden=!hds.length;
      hc.onclick=function(){ var b=document.getElementById('btnDrafts'); if(b) b.click(); };
    }
    /* Continue: only work that is genuinely unfinished */
    var cg=document.getElementById('heroContinue'), cl=document.getElementById('heroContinueList');
    if(cg&&cl){
      cl.innerHTML='';
      var ds=(typeof DRAFTS!=='undefined'&&DRAFTS)?DRAFTS:[];
      ds.slice(0,3).forEach(function(d){
        var nm=(d.name||d.label||d.api||'Draft formula');
        cl.appendChild(heroRow(String(nm),'Draft, not saved yet','Draft',true,function(){
          var b=document.getElementById('btnDrafts'); if(b) b.click();
        }));
      });
      cg.hidden=!ds.length;
    }
    /* Recently viewed: the library's own row for each record, so the badge and
       the click are the same as in the list */
    var rg=document.getElementById('heroRecent'), rl=document.getElementById('heroRecentList');
    if(rg&&rl){
      rl.innerHTML='';
      var ids=_recentIds();
      ids.slice(0,4).forEach(function(id){
        var row=null;
        Array.prototype.forEach.call(document.querySelectorAll('.idxrow'),function(x){
          if(!row && x.getAttribute('data-id')===id) row=x;
        });
        if(row){
          var g=function(sel){ var e=row.querySelector(sel); return e?(e.textContent||'').replace(/\s+/g,' ').trim():''; };
          var nm=g('.idxnme')||'Record';
          var str=g('.idxstr'), st=g('.idxst');
          var pub2=/published/i.test(st), prop=/proposal/i.test(st);
          var meta=str;
          var badge=pub2?'Published':(prop?'Proposal':(st?'Composition only':''));
          rl.appendChild(heroRow(nm,meta,badge,prop,function(){ row.click(); }));
        }
      });
      rg.hidden=!ids.length;
      var sa=document.getElementById('heroSeeAll');
      if(sa){ sa.textContent='See all '+DATA.length; sa.onclick=function(e){ e.preventDefault(); var b=document.getElementById('btnLib'); if(b) b.click(); }; }
    }
  }catch(e){}
}
window.paintHeroHome=paintHeroHome;
try{ document.addEventListener('DOMContentLoaded',function(){ setTimeout(paintHeroHome,300); }); }catch(e){}

function _paintWorkspace(){
  try{ if(typeof paintHeroHome==='function') setTimeout(paintHeroHome,0); }catch(e){}
  /* the three tiles are the visitor's own numbers and they always show one:
     zero is a number, and a dash reads as a broken panel. The records tile is
     the whole index, so a first visit is not a page of noughts either. */
  var trials=0, mine=0, total=0;
  try{ trials=DATA.filter(function(a){ return verFor(a.id).length; }).length; }catch(e){}
  try{ mine=DATA.filter(function(a){ return a.user; }).length; }catch(e){}
  try{ total=recordTotal(); }catch(e){ total=DATA.length; }
  /* the dash is his: an empty tile reads as a dash in his drawing, and the
     moment there is something behind it the tile carries that number instead.
     Nothing here is a placeholder for a number that will never arrive. */
  var t1=document.getElementById('tileTrialsN'); if(t1) t1.textContent=String(trials||0);
  var t2=document.getElementById('tileFormulasN'); if(t2) t2.textContent=String(mine||0);
  var t3=document.getElementById('tileRecordsN'); if(t3) t3.textContent=total;
  var rl=document.getElementById('raList');
  if(!rl) return;
  var rec=_recentIds();
  rl.innerHTML='';
  if(!rec.length){
    var p=document.createElement('p'); p.className='rasub';
    p.textContent='Recently viewed APIs, formulas and trials appear here.';
    rl.appendChild(p);
    return;
  }
  rec.slice(0,3).forEach(function(id){
    var a=byId[id]; if(!a) return;
    var b=document.createElement('button');
    b.type='button'; b.className='rarow'; b.textContent=a.name; b.title=a.name;
    b.onclick=function(){ try{ select(id); }catch(e){} };
    rl.appendChild(b);
  });
}
function _buildWorkspace(){
  var lf=document.getElementById('lfilter');
  if(!lf){ _paintWorkspace(); return; }
  if(!document.getElementById('wsLib')){
    /* one name for the list, and it is the only entry to it: the mockup had
       "API Library" twice, as a button and as a card, and a second door to the
       same room is the extra step this page exists to remove */
    var lb=document.createElement('div'); lb.id='wsLib'; lb.className='wslib'; lb.textContent='API library';
    lf.parentNode.insertBefore(lb,lf);
  }
  _paintWorkspace();
}
/* every card and button on the front page lands on something that already
   exists in this tool; none of them is a picture of a screen */
function _scrollToLib(){
  var t=document.getElementById('wsLib')||document.getElementById('lfilter');
  if(t) window.scrollTo({top:Math.max(0,t.getBoundingClientRect().top+window.scrollY-8),behavior:'smooth'});
}
function _wireFront(){
  function on(id,fn){ var b=document.getElementById(id); if(b) b.onclick=fn; }
  on('btnLib',_scrollToLib);
  on('btnNewFormula',function(){ try{ openForm(null); }catch(e){} });
  on('tileTrials',function(){ S.verOnly=true; S.pubMode=''; S.pubOnly=false; try{ renderChips(DATA); }catch(e){} _scrollToLib(); });
  on('tileFormulas',function(){ try{ openMine(); }catch(e){} });
  on('tileRecords',_scrollToLib);
  on('qaStudio',function(){ try{ openForm(null); }catch(e){} });
  on('qaApi',_scrollToLib);
  on('qaTrials',function(){ S.verOnly=true; S.pubMode=''; S.pubOnly=false; try{ renderChips(DATA); }catch(e){} _scrollToLib(); });
  on('qaKnowledge',function(){ try{ openSources(); }catch(e){} });
  on('btnDash',vfShowDash);
}
function _buildListCtl(){
  /* THE LETTER STRIP, ONE ROW UNDER THE SEARCH BOX.
     It narrows the list to a letter and All clears it, so it filters rather than
     jumps. It sits above the filter pills and composes with them and with the
     search: every control narrows the same list. It scrolls sideways instead of
     wrapping, because 27 buttons cannot fit one row at 390 at a tappable size,
     and All is pinned to the left so it is always the way out. */
  var host=document.querySelector('.paneL');
  var chipsEl=document.getElementById('chips');
  var lf=document.getElementById('lfilter');
  if(!host) return;
  var box=document.getElementById('listctl');
  function paint(){
    Array.prototype.forEach.call(box.querySelectorAll('.lt'),function(b){
      var L=b.getAttribute('data-l')||'';
      var on=L?(S.letter===L):(!S.letter);
      b.classList.toggle('on',on);
      b.setAttribute('aria-pressed',on?'true':'false');
    });
  }
  function apply(){ paint(); renderChips(_listBase()); }
  if(!box){
    box=document.createElement('div');
    box.id='listctl'; box.className='lstrip';
    box.setAttribute('role','group'); box.setAttribute('aria-label','Filter the list by first letter');
    var all=document.createElement('button');
    all.type='button'; all.className='lt all'; all.setAttribute('data-l',''); all.textContent='All';
    all.onclick=function(){ S.letter=''; apply(); };
    box.appendChild(all);
    (typeof LETTERS!=='undefined'?LETTERS:'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')).forEach(function(L){
      var b=document.createElement('button');
      b.type='button'; b.className='lt'; b.setAttribute('data-l',L); b.textContent=L;
      b.setAttribute('aria-label','Substances starting with '+L);
      b.onclick=function(){
        /* a letter with no substance under it can only empty the list: it looks
           inert and it is inert */
        if(b.getAttribute('aria-disabled')==='true') return;
        S.letter=(S.letter===L?'':L); apply();
      };
      box.appendChild(b);
    });
    /* the strip scrolls sideways in a narrow pane, so the rest of the alphabet
       must be visibly reachable: an arrow at each end that moves the row by five
       letters, shown only when there is something to move to */
    var wrap=document.createElement('div');
    wrap.id='lstripwrap';
    wrap.appendChild(box);
    var prev=document.createElement('button');
    prev.type='button'; prev.className='ltnav prev'; prev.setAttribute('aria-label','Earlier letters');
    prev.textContent='\u2039';
    prev.onclick=function(){ box.scrollLeft-=140; navSync(); };
    var next=document.createElement('button');
    next.type='button'; next.className='ltnav next'; next.setAttribute('aria-label','Later letters');
    next.textContent='\u203a';
    next.onclick=function(){ box.scrollLeft+=140; navSync(); };
    wrap.appendChild(prev); wrap.appendChild(next);
    function navSync(){
      var more=box.scrollWidth>box.clientWidth+2;
      var left=box.scrollLeft>2;
      var right=box.scrollLeft+box.clientWidth<box.scrollWidth-2;
      prev.style.display=(more&&left)?'flex':'none';
      next.style.display=(more&&right)?'flex':'none';
      wrap.classList.toggle('scrolls',more);
    }
    box.addEventListener('scroll',navSync);
    window.addEventListener('resize',navSync);
    setTimeout(navSync,0);
    var anchor=chipsEl||lf;
    if(anchor&&anchor.parentNode) anchor.parentNode.insertBefore(wrap,anchor);
    else host.appendChild(wrap);
  }
  paint();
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
    win.textContent=n?(n+(n===1?' record':' records')):'';
  }
}
/* ONE SCROLL FOR THE WHOLE COLUMN. The list used to be a second scroller inside
   the pane - a 977px box holding ten of fifty-two rows, with its own scrollbar -
   so a reader had two things to scroll and forty-two rows they could not see
   without noticing the inner bar. The list now flows inside the pane, and the
   pane is the only thing that scrolls. */
function _fitList(){
  var g=document.querySelector('#chips .idxgrp');
  var box=document.getElementById('listctl');
  if(!g){ if(box) box.classList.remove('tight'); return; }
  g.classList.remove('scrollbox');
  g.style.maxHeight='';
}
function renderChips(list){
  var _keepScroll=(chips.scrollTop||0);
  chips.innerHTML='';
  var base=list;
  if(S.verOnly) base=base.filter(function(a){return hasMyTrial(a.id);});
  var all=recordTotal(), pub=publishedTotal();
  var nAll=document.getElementById('lfAllN'), nPub=document.getElementById('lfPubN'), note=document.getElementById('lfNote');
  if(nAll) nAll.textContent=all;
  if(nPub) nPub.textContent=pub;
  /* the trials pill is shown at zero: a browser with nothing saved is exactly
     the reader who has to be told that trials exist, and the count says the
     list is empty rather than the control being absent. */
  var _tr=document.getElementById('lfTrials');
  /* The count is saved trials, not in-house records: the button says "My
     trials", and a browser with a trial saved on metformin was showing no
     button at all because it counted apiform.v8.verified instead. */
  var _trN=DATA.filter(function(a){ return hasMyTrial(a.id); }).length;
  if(_tr){
    _tr.style.display='';
    var _trn=document.getElementById('lfTrialsN'); if(_trn) _trn.textContent=_trN;
  }
  /* the filter is not dropped when the browser holds no trial: the pill is on the
     page at zero, so a click has to light it and show what an empty trial list
     means. Trials cannot be deleted, so no state can outlive the data it
     filtered. */

  try{ _paintWorkspace(); }catch(e){}
  /* the count is at each record's own dose: a record displayed at an adapted
     dose carries the adapted badge and is not claimed as published here */
  var _openAdapted=(S.id&&byId[S.id]&&typeof doseAdapted==='function')?doseAdapted(byId[S.id]):false;
  var _adNote=_openAdapted?' The record on screen is shown at a dose it was not written for, so its badge reads adapted by this tool, not published.':'';
  /* a record can print a published formula's percentages while computing the
     masses itself at another strength: it is badged adapted, so it is not in
     the published count, and the line says where it went */
  var _massRecs=DATA.filter(function(a){ var r=(window.SRCREC&&window.SRCREC.get)?window.SRCREC.get(a.id):null; return !!(r&&r.massesFromTool); }).length;
  var _massNote=_massRecs?(' '+(1===_massRecs?('One of those '+pub+' records prints'):(_massRecs+' of those '+pub+' records print'))+' a published formula\'s percentages but computes the masses at a strength the document does not print, and it is counted among those '+pub+' at its own dose.'):'';
  var _dg=docGapCount();
  var _dgLine=_dg?((_dg===1?'1 further record is':'')+(_dg>1?(_dg+' further records are'):'')+' a documented composition that is not built here and prints no formula.'):'';
  var _counts=_dg?(all+' records built on this tool, and '+_dg+' documented composition'+(_dg>1?'s':'')+' that ' + (_dg>1?'are':'is') + ' not built here.'):'';
  /* one number for the record count and one for the published count, both from
     recordTotal() and publishedTotal(); the records this tool does not build are
     a qualifier on the same sentence, not a second total */
  if(note) note.textContent=(S.pubOnly
    ? ('Showing '+base.filter(isPublished).length+' of '+all+' records: only those whose formula is published in a named document, at that record\'s own dose.')
    : (pub+' of '+all+' records on this tool rest on a published formula, counted at each record\'s own dose. Of those '+all+', '+modelledCount()+' are built on this tool and '+_dg+' are documented compositions that are not built here.'))+(S.pubOnly?'':' '+_massNote)+_adNote;
  /* two true numbers in one panel: the records are the unit of a formula, the
     substances are the unit of the list, and the sentence says which is which */
  if(note){
    var _nrec=recordTotal(), _nsub=substanceCount(), _nrow=rowCount();
    if(_nsub<_nrec) note.textContent+=' '+_nrec+' records, '+_nsub+' substances, '+_nrow+' rows: every record has a row of its own, and a substance with more than one record carries a heading above its rows.';
  }
  var _sumEl=document.getElementById('lfSum');
  if(_sumEl){
    var _rs=_railSource();
    var _nr=_rs.length, _nrow=apiRowsOf(_rs).length;   /* every record the rail shows, documented gaps included */
    /* the substance count follows the same rows as the record and row counts:
       an empty filter reads 0 records, 0 substances, 0 rows */
    var _ksub={};
    _rs.forEach(function(x){ _ksub[(substanceMap()[x.id]||x.id)]=1; });
    var _nsub=Object.keys(_ksub).length;
    _sumEl.textContent=(S.pubMode==='pub'?'Published formulas only \u00b7 ':S.pubMode==='prop'?'Proposals only \u00b7 ':'')+
      _nr+(1===_nr?' record':' records')+' \u00b7 '+_nsub+(1===_nsub?' substance':' substances')+' \u00b7 '+_nrow+(1===_nrow?' row':' rows');
  }
  /* an empty list with a search in it is a dead end unless it says where the
     thing it did not find is searched: this box never looks at excipients, and
     their list lives behind the menu. */
  var _hintEl=document.getElementById('lfHint');
  if(_hintEl){
    var _qv=String((document.getElementById('q')||{}).value||'').replace(/\s+/g,' ').trim();
    if(S.verOnly&&_trN===0){
      /* the pill is on the page at zero, so its empty list has to say what it is
         empty of, and where a trial comes from */
      _hintEl.innerHTML='No trial saved on this device yet. A trial is one batch you made and measured: open a record, then <b>Trials</b>, and save what you saw at the bench.';
      _hintEl.hidden=false;
    } else if(_nr===0&&_qv){
      _hintEl.innerHTML='No record matches this search. Excipients are not searched here: open <b>Menu</b>, then <b>Excipients</b>.';
      _hintEl.hidden=false;
    } else if(!_hintEl.hidden){ _hintEl.hidden=true; _hintEl.textContent=''; }
  }
  /* the count beside the search box is this list's own count, never a fixed
     total: filtered to 19 it says 19, so it cannot claim 52 rows on screen */
  var _qc=document.getElementById('qCount');
  if(_qc){ var _qtot=recordTotal(); _qc.textContent=(_nr===_qtot)?(_nr+' records'):(_nr+' of '+_qtot+' records'); }
  var lf=document.getElementById('lfilter');
  if(lf) Array.prototype.forEach.call(lf.querySelectorAll('.lf'),function(b){
    /* "All records" carries data-f="all"; the state it stands for is the empty
       one, so it is on when no published/proposal choice is made */
    var _k=b.getAttribute('data-f')||''; if(_k==='all') _k='';
    if(_k==='trials'){ b.className='lf'+(S.verOnly?' on':''); return; }
    /* "All records" is the state of no choice at all, so it is not lit while
       another pill is: two lit pills read as two filters running at once */
    if(_k===''){ b.className='lf'+((!S.pubMode&&!S.verOnly&&!S.formFilter)?' on':''); return; }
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
  /* the pills count the records under the search and the letter, never under
     the trials filter: a filter that empties the list must not empty the count
     that says how many records there are */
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
  /* the form facet is gone: the dosage-form filter row was removed on 27 December,
     because the record's own Form picker answers the same question with the forms
     that record actually has */

  if(S.formFilter) shown=shown.filter(function(a){ return matchForm(a,S.formFilter); });
  /* ONE group at a time. The pills above choose a form; under them sits that
     form's name and count and only its substances - never a second group, and
     nothing after it. With no pill chosen the list is flat under one heading,
     because stacking every group is the thing this replaced. */
  var _rows=apiRowsOf(shown);
  var _rowsAll=_rows.slice();
  if(S.letter) _rows=_rows.filter(function(r){ return _initial(r)===S.letter; });
  if(S.sortMode!=='az') _rows=_sortRows(_rows,S.sortMode);
  /* THE COUNT FOLLOWS EVERY FILTER, NOT SOME OF THEM.
     It used to be written before the form filter ran, so a form pill left it at
     the full total while a letter moved it: two controls, two rules, and no way
     for a reader to know which one the number obeyed. It is computed here, from
     the rows that are about to be drawn, after the form, the letter and the
     search have all had their say. */
  try{
    var _qc2=document.getElementById('qCount');
    if(_qc2){
      var _qtot2=recordTotal();
      var _n2=_rows.reduce(function(n,r){ return n+((r&&r.recs&&r.recs.length)?r.recs.length:1); },0);
      _qc2.textContent=(_n2===_qtot2)?(_n2+' records'):(_n2+' of '+_qtot2+' records');
    }
  }catch(e){}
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
    /* The heading is drawn only when it says something the reader cannot see
       otherwise: a form, or a letter. "All substances 52" was the count's old
       home, and the count now sits beside the search box, so with no filter
       there is no heading at all. Hiding the node after the fact did not work:
       this renderer rebuilds the list on every change, so a hidden node came
       back on the next render. */
    if(S.formFilter||S.letter){
      var head=document.createElement('div'); head.className='idxhead';
      head.innerHTML='<span class="idxname">'+esc(_headName)+'</span><span class="idxn">'+_rows.length+'</span>';
      wrap.appendChild(head);
    }
    var _subN={}; _rows.forEach(function(r){ _subN[r.sub]=(_subN[r.sub]||0)+1; });
    var _lastSub=null;
    _rows.forEach(function(r){
      /* a substance with more than one record carries a heading above its rows;
         one record needs no heading, because the row already names it */
      if(r.sub!==_lastSub){
        _lastSub=r.sub;
        if(_subN[r.sub]>1){
          var sh=document.createElement('div'); sh.className='idxhead idxsub';
          sh.innerHTML='<span class="idxname">'+esc(subName(r.sub))+'</span><span class="idxn">'+_subN[r.sub]+'</span>';
          wrap.appendChild(sh);
        }
      }
      var sib=r.recs;
      var openRec=sib.filter(function(x){ return x.id===S.id; })[0]||sib[0];
      var b=document.createElement('button');
      b.type='button'; b.className='idxrow'+(sib.some(function(x){return x.id===S.id;})?' on':''); b.setAttribute('data-id',openRec.id);
      if(sib.length>1) b.setAttribute('data-api',r.key);
      /* the label is the record's own name, read from the record this row
         opens. Taking it from the group's root while the id followed another
         record was the lie: a row labelled with one product opened another. */
      /* the record's own name, in full: stripping the parenthetical made the two
         lacosamide records read the same, which is the hiding this list exists to
         end */
      var nm=esc(String(openRec.name||openRec.id||''));
      var _st=(sib.length>1)?strengthSiblings(openRec):[];
      var strTxt=(_st.length>1)
        ? (_st.length+' strengths \u00b7 '+_st.map(function(x){ return strengthLabel(x); }).join(' / '))
        : idxStrength(openRec);
      /* the record's own name often already carries the strength and the form
         ("Celecoxib 200 mg capsule"), and idxStrength prints them again for a
         capsule: printing both put "200 mg capsule" on the row twice. Where the
         name carries the strength, the row prints it once, in the name, and the
         second line is not drawn at all: an empty <span> still held its grid row
         and left a blank line in the row (three records read that way). */
      var _nmRaw=String(openRec.name||'');
      if(strTxt&&_nmRaw.toLowerCase().indexOf(String(strTxt).toLowerCase())>=0) strTxt='';
      b.innerHTML='<span class="idxnme">'+nm+(openRec.user?'<i class="mine">yours</i>':'')+'</span>'+
                  (strTxt?('<span class="idxstr">'+esc(strTxt)+'</span>'):'')+
                  '<span class="idxst">'+esc(apiStatus(sib))+'</span>';
      b.onclick=function(){ select(openRec.id); };
      wrap.appendChild(b);
    });
    chips.appendChild(wrap);
  }
  /* a typed search that matches no record has to say so in the strip too, or
     the reader sees an empty library, a disabled A-Z and "All 0" and concludes
     the tool is broken rather than that the word is an excipient */
  if(!shown.length && !S.verOnly && q && q.value && q.value.trim()){
    var _qe=document.createElement('div'); _qe.className='chipempty';
    _qe.textContent='No record matches "'+q.value.trim()+'". The box above also looks among the excipients the records use.';
    chips.appendChild(_qe);
  }
  /* a filter that hides every record has to say so: a first-time visitor
     clicking it otherwise watches the whole strip disappear with no reason */
  if(S.verOnly && !shown.length){
    var _em='No record here has one of your trials yet: this shows only the records you have saved a trial version of in this browser, and none of them carries one.';
    var em=document.createElement('div');
    em.className='chipempty'; em.textContent=_em;
    /* the way back is a control on the notice, not a sentence telling the reader
       to tap something that may not be drawn: the old copy said "tap the filter
       again" while the filter chip was hidden, leaving a reload as the only way
       out of an empty library */
    var _back=document.createElement('button');
    _back.type='button'; _back.className='chipempty-back';
    _back.textContent='Show all '+all+' records';
    _back.onclick=function(){
      S.verOnly=false;
      var q0=document.getElementById('q');
      renderChips(q0&&q0.value?DATA.filter(function(x){ return x._n.indexOf(norm(q0.value))>=0; }):DATA);
    };
    em.appendChild(document.createElement('br'));
    em.appendChild(_back);
    chips.appendChild(em);
    /* the strip is hidden on the landing page and on a phone, so the sentence
       has to reach the line that is visible there, or the filter looks broken */
    if(note) note.textContent=_em;
  }
  try{ _paintListCtl(_rowsAll,_rows); }catch(e){}
  try{ _fitList(); }catch(e){}
}
/* after a record is chosen, put the card where the reader is looking */
function _bringCardIntoView(auto){
  /* a record the page opened for the reader, not one the reader opened: leave
     the page where it is, so a first visit still lands on the dashboard */
  if(auto) return;
  var card=document.getElementById('card'); if(!card) return;
  var pane=document.querySelector('.paneR');
  if(window.innerWidth>=1100){
    /* the card is beside the list here, but the panes sit under the front page:
       opening a record without moving the page left the card below the fold and
       the tap looked like it had done nothing. The pane is sticky and a full
       viewport tall, so bringing its top to the top gives the record the screen */
    if(pane) pane.scrollTop=0;
    if(pane){
      var pt=pane.getBoundingClientRect().top+window.scrollY-8;
      window.scrollTo({top:Math.round(Math.max(0,pt)),behavior:'auto'});
    }
    return;
  }
  /* the index row scrolls itself into view as part of the same tap, so the
     card's position is only final on the next frame: measure there, not here,
     or the two scrolls fight and the reader stays at the top of the page */
  requestAnimationFrame(function(){
    /* in the phone's card view the page has been taken over, so the top of the
       page IS the card: scrolling to the controls there left the notice above
       it half on screen */
    if(document.body.classList.contains('cardview')){ window.scrollTo({top:0,behavior:'auto'}); return; }
    /* land on the controls - the dose and the strengths - not on the card's
       body: those are what a reader opens a record to change */
    var ctl=document.getElementById('controls');
    var target=(ctl&&ctl.children.length)?ctl:card;
    var top=target.getBoundingClientRect().top+window.scrollY-8;
    window.scrollTo({top:Math.round(Math.max(0,top)),behavior:'auto'});
  });
}
function backToList(){
  var _wasCard=false;
  try{ _wasCard=document.body.classList.contains('cardview'); }catch(e){}
  try{ document.body.classList.remove('cardview');
       var _pl2=document.querySelector('.paneL'); if(_pl2) _pl2.style.display=''; }catch(e){}
  try{ history.replaceState({},'',location.pathname+location.search); }catch(e){}
  /* back lands where the reader left the list, not at the top of the page: with
     the front page above it, "the top" is 900px of dashboard away from the row
     they were working through */
  if(_wasCard){
    try{ if(_listReturnY!=null) window.scrollTo({top:_listReturnY,behavior:'auto'}); }catch(e){}
  }
}
function _applyHashView(){
  try{
    /* a link from the built excipients page lands here with the excipient to open:
       the page carries no renderer of its own, so it hands the reader to this one */
    var _x=/^#exc=([^&]+)/.exec(location.hash||'');
    if(_x){
      var _k=decodeURIComponent(_x[1]||'');
      setTimeout(function(){
        try{ if(typeof openExcToRecords==='function') openExcToRecords(_k); }
        catch(e){ try{ console.error('[excipients] the records view failed to open:', e); }catch(_e){} }
      },400);
      return;
    }
    var m=/^#api=([^&]+)/.exec(location.hash||'');
    if(!m) return;
    /* the record is its own view at every width: the dashboard above it is
       the workspace's, and it pushed the card a screen down on a wide
       screen too. Only the list column is hidden, and only on a phone. */
    document.body.classList.add('cardview');
    if((window.innerWidth||0)<900){ var pl=document.querySelector('.paneL'); if(pl) pl.style.display='none'; }
  }catch(e){}
}
if(document.readyState!=='loading'){ setTimeout(_applyHashView,0); }
else { document.addEventListener('DOMContentLoaded',function(){ setTimeout(_applyHashView,0); }); }
window.addEventListener('popstate',function(){
  var m=/^#api=([^&]+)/.exec(location.hash||'');
  if(m&&byId[decodeURIComponent(m[1])]){ select(decodeURIComponent(m[1])); }
  else { backToList(); }
});
var _listReturnY=null;
function select(id,opts){
  if(!(opts&&opts.auto)){ try{ vfMarkUsed(); }catch(e){} }
  var a=byId[id]; if(!a) return;
  /* THE COMPARE VIEW BELONGS TO THE RECORD IT WAS OPENED FROM.
     It is drawn once into #cmpWrap on the body, outside the card, so opening
     another record left it standing over the new card and still naming the old
     one - it offered to compare Paracetamol with Paracetamol. Closing it here
     is the same rule the compare bar follows: clear before the card is rebuilt,
     because a re-render cannot be trusted to sweep up what lives outside it. */
  try{ if(typeof cmpClose==='function' && id!==window.__cmpRecord) cmpClose(); window.__cmpRecord=id; }catch(e){}
  /* where the list was when the record was opened, so Back can put the reader
     back on that row rather than at the top of the front page */
  try{ if(!document.body.classList.contains('cardview')) _listReturnY=window.scrollY; }catch(e){}
  try{ if(!(opts&&opts.auto)){ _pushRecent(id); _paintWorkspace(); } }catch(e){}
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
  /* a card is its own view: the list is hidden, not unmounted, so the filter and
     the scroll position survive the round trip; the address carries the record so
     a shared link still opens it */
  try{
    var _phone=(window.innerWidth||0)<900;
    document.body.classList.add('cardview');
    var _pl=document.querySelector('.paneL'); if(_pl&&_phone) _pl.style.display='none';
    if(location.hash!=='#api='+id) history.pushState({api:id},'','#api='+id);
  }catch(e){}
  /* the card opens on the form the record is in: ownForm() reads the record's
     own stated release form first, so a delayed-release tablet opens as one */
  S.id=id; S.tw=null; S.form=ownForm(a); S.dose=formDefaultDose(a,S.form); S.coat='ready';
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
  try{ _bringCardIntoView(opts&&opts.auto); }catch(e){}
  try{ var _h='#api='+encodeURIComponent(id); if(_h!==location.hash) history.replaceState(null,'',_h); }catch(e){}
  if((window.innerWidth||0)<1100) window.scrollTo({top:0,behavior:'smooth'});
}
/* A reader who types an excipient is not asking for a record that does not
   exist: the tool carries 88 excipient cards and every stored formula that uses
   one. Before the empty state says "this tool does not have that record", look
   for the word among the excipients the records actually use, and offer the way
   in. Only an exact-ish substring on the excipient key is accepted, so a typo
   still gets the honest empty state. */
function _excFind(text){
  var t=_excKey(text);
  if(!t||t.length<3) return null;
  var rows=[];
  try{ rows=_excRecs(); }catch(e){ return null; }
  var counts={},names={};
  rows.forEach(function(r){ counts[r.k]=(counts[r.k]||0)+1; names[r.k]=names[r.k]||r.name; });
  var best=null;
  Object.keys(counts).forEach(function(k){
    if(k===t||k.indexOf(t)>=0||t.indexOf(k)>=0){
      if(!best||counts[k]>counts[best]) best=k;
    }
  });
  if(!best) return null;
  return {k:best, name:names[best]||best, n:counts[best]};
}
function _excRefName(text){
  try{
    var t=_excKey(text), L=(EXCREF&&EXCREF.list)||[];
    for(var i=0;i<L.length;i++){
      var n=_excKey(L[i].name);
      if(n===t) return L[i].name;
    }
  }catch(e){}
  return null;
}
function search(){
  var t=norm(q.value);
  if(!t){
    /* emptying the box is not a way to lose the record you were reading: the
       selection comes back, and the URL is what remembers it */
    var m0=/[#&]api=([^&]+)/.exec(location.hash);
    var back=(S.id&&byId[S.id])?S.id:null;
    if(!back&&m0){ var _b0=null; try{ _b0=decodeURIComponent(m0[1]); }catch(e){ _b0=null; } if(_b0&&byId[_b0]) back=_b0; }
    if(back){ select(back); return; }
    renderChips(DATA); ctl.innerHTML=''; S.id=null;
    card.innerHTML='<div class="empty">'+recordTotal()+' records on this tool. Type a name or a brand, or tap one above.'+(DATA.filter(function(a){return a.user;}).length?' Your own entries are included, marked "yours".':'')+'</div>'; return; }
  var hits=DATA.filter(function(a){return a._n.indexOf(t)>=0;});
  renderChips(hits);
  /* the excipient notice belongs to the query that produced it: without this a
     reader types "magnesium stearate", then "metformin", and the card keeps
     telling them about an excipient while the list shows a record */
  if(hits.length){
    try{
      if(card.querySelector('[data-exrmsg]')){
        card.innerHTML='<div class="empty">'+recordTotal()+' records on this tool. Type a name or a brand, or tap one above.</div>';
        S.id=null;
      }
    }catch(e){}
  }
  /* Typing narrows the list and nothing else. It used to open the record the
     moment the search found exactly one, which on a phone meant the matching
     list never appeared: the reader was pulled into a record they had not
     tapped. A single match is shown as a single row, and a tap opens it. */
  if(!hits.length){
    /* nothing is written while he types. A name becomes an entry only when he
       commits to it, which is Enter on a search that found nothing - see the
       keydown handler below - so a half-typed word is never recorded */
    var typed=q.value;
    var onList=false;
    if(window.demandHas) try{ onList=demandHas(typed); }catch(e){}
    /* an excipient is in the tool, just not as an active ingredient */
    var _ex=_excFind(typed);
    if(_ex){
      card.innerHTML='<div class="empty" data-exrmsg="1"><b>'+esc(_ex.name)+'</b> is an excipient, not an active ingredient. '+
        'It appears in <b>'+_ex.n+'</b> of the records on this tool, with the level each one carries and the band behind it.'+
        '<div class="nores"><button type="button" class="btn" data-exrgo="'+esc(_ex.k)+'">Show the '+_ex.n+' records that use it</button></div></div>';
      ctl.innerHTML='';
      return;
    }
    var _exName=_excRefName(typed);
    if(_exName){
      card.innerHTML='<div class="empty" data-exrmsg="1">"'+esc(typed)+'" is an excipient, not an active ingredient. It is in the reference of 88 excipients, but no stored formula on this tool uses it yet, so there are no records to show. Open <b>Excipients</b> from the menu for its properties.</div>';
      ctl.innerHTML='';
      return;
    }
    card.innerHTML='<div class="empty">Nothing matches "'+esc(typed)+'". Try the INN name, a brand, or an alias. This version covers '+DATA.length+' APIs.'+
      '<div class="nores" data-nores="1"><b>This tool does not have that record yet.</b> '+
      (onList
        ? 'This name is on your list of searches that found nothing, on this device only. It is not sent anywhere.'
        : 'Press Enter to put this name on the list of searches that found nothing, kept on this device only. Nothing is sent anywhere.')+
      ' <button type="button" class="btn ghost" data-ask="'+esc(typed)+'">Ask about it</button>'+
      ' <button type="button" class="btn ghost" data-apireq="'+esc(typed)+'">Request this API</button></div></div>';
    ctl.innerHTML='';
  }
}
window.addEventListener('hashchange',function(){
  var _cm=compareIdsInHash();
  if(_cm.length){ try{ compareView(_cm); }catch(e){} return; }
  var m=/[#&]api=([^&]+)/.exec(location.hash);
  if(m&&byId[m[1]]&&m[1]!==S.id){ var _d0=null; try{ _d0=decodeURIComponent(m[1]); }catch(e){ _d0=null; } if(_d0) select(_d0); }
});
document.addEventListener('click',function(e){
  var t=e.target&&e.target.closest?e.target.closest('[data-exrgo]'):null;
  if(!t) return;
  var k=t.getAttribute('data-exrgo');
  if(!k) return;
  try{ openExcToRecords(k); }catch(err){}
});
q.addEventListener('input',search);
document.addEventListener('click',function(e){
  var t=e.target&&e.target.closest?e.target.closest('[data-ask]'):null;
  if(!t) return;
  if(window.askOpen) askOpen(t.getAttribute('data-ask'),(window.S&&S.id)||null);
});
/* the same empty search offers the second thing a person may want: ask for the
   record itself, with an address only if they choose to leave one */
document.addEventListener('click',function(e){
  var t=e.target&&e.target.closest?e.target.closest('[data-apireq]'):null;
  if(!t) return;
  if(window.apiRequestOpen) apiRequestOpen(t.getAttribute('data-apireq'));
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
/* A link from a document page can open a sheet in the app: the owner's sign-in
   and the message form are the two doors a reader needs from a static page, and
   both live in a sheet rather than on a page of their own. The hash names which
   one; nothing else about the app changes. */
(function(){
  try{
    var _h=location.hash||'';
    if(/[#&]owner=1/.test(_h)){
      setTimeout(function(){
        try{
          /* the door is the owner door at every state: signed in it goes to the
             lists, signed out it goes to the Owner sheet that carries the
             sign-in. It used to fall through to the About sheet, so a reader who
             followed the owner link landed on a sheet headed About. About keeps
             its own link. */
          if(typeof ownerSheet==='function') ownerSheet();
          else if(typeof aboutSheet==='function') aboutSheet();
        }catch(e){}
      },700);
    }
    var _a=/[#&]ask=([^&]*)/.exec(_h);
    if(_a){
      var _txt=''; try{ _txt=decodeURIComponent(_a[1]||''); }catch(e){ _txt=''; }
      setTimeout(function(){ try{ if(typeof askOpen==='function') askOpen(_txt,null); }catch(e){} },700);
    }
  }catch(e){}
})();
(function(){
  var doOpen=/[#&]open=1/.test(location.hash);
  var m=/[#&]api=([^&]+)/.exec(location.hash);
  if(m&&byId[m[1]]){
    var d=/[#&]dose=([^&]+)/.exec(location.hash), f=/[#&]form=([^&]+)/.exec(location.hash), c=/[#&]coat=([^&]+)/.exec(location.hash);
    S.id=m[1]; var _dd=null; try{ _dd=d?latDigits(decodeURIComponent(d[1])):null; }catch(e){ _dd=null; } S.dose=d?parseFloat(_dd):byId[m[1]].refDose;
    if(!isFinite(S.dose)||S.dose<=0) S.dose=byId[m[1]].refDose;
    /* a form in the link is only honoured when the record in the link has it.
       Carrying "tablet_er" from a record that has one onto a record that does
       not opened the card on a refusal the reader never asked for: a refusal is
       for a form the reader picks, not for the form the last record was on. */
    if(f&&FORMSEL.some(function(x){return x[0]===f[1];})&&formAvailable(byId[m[1]],f[1])) S.form=f[1];
    else { /* a bare link names the record, not the form: open the form the
              record's own document describes, the same way a click does */
      var _rc=byId[m[1]];
      S.form=ownForm(_rc);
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
    renderChips(DATA); renderControls();
    /* The record's own class - published, or a starting range - is read from
       SRCREC, and SRCREC is defined after this file in the bundle: rendering the
       card here draws it while the class is still unknown, which is the one
       moment a published record at another dose can slip past the refusal below
       and print the document's table under an adapted badge. One tick later the
       class is known and the card is drawn with it. */
    setTimeout(renderCard,0);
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
  /* the empty pane is the first screen a visitor sees, so it says what the tool
     is for before it says how to search, and it settles the two numbers a reader
     meets side by side: the library's record count and the number the tool models */
  var _built=modelledCount(), _all=recordTotal(), _dg=Math.max(0,_all-_built);
  card.innerHTML='<div class="empty">'+
    '<b>'+_built+' records on this tool carry a modelled composition.</b> The library lists '+_all+':'+
    (_dg?(' the other '+_dg+(_dg===1?' is a documented composition':' are documented compositions')+' that this tool does not model, and each says so on its card.'):'.')+
    '<br><br>Pick an active, a dose and a form, and the tool works out what that tablet or capsule would weigh and what each excipient does in it. '+
    'Every number says where it came from: a document with an edition and a page, or this tool\u2019s own arithmetic, marked as such. '+
    'Where no document gives a level, the tool proposes one inside a range it holds and badges it as a proposal \u2014 a proposal is not a published formula.'+
    '<br><br>Type a name or a brand, or tap one above.'+
    (DATA.filter(function(a){return a.user;}).length?' Your own entries are included, marked "yours".':'')+
    '</div>';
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
function positionSheet(){
  if(sheetEl.hidden) return;
  /* Every panel of this kind opened just under the header, which on a phone put
     it near the bottom of the screen. It is anchored a tenth of the way down
     instead, and it never grows past the viewport: the head stays fixed and the
     body scrolls inside it. */
  var height=window.innerHeight||document.documentElement.clientHeight;
  var head=sheetEl.querySelector('.sheetHead');
  var headHeight=head?head.getBoundingClientRect().height:0;
  var top=Math.round(height*0.10);
  if(top<8) top=8;
  var maxTop=height-headHeight-180;
  if(maxTop>8&&top>maxTop) top=maxTop;
  sheetEl.style.setProperty('--sheet-top',top+'px');
  sheetEl.style.setProperty('--sheet-height',height+'px');
}
window.addEventListener('resize',positionSheet);
function openSheet(title,html,wide){
  sheetTitle.textContent=title; sheetBody.innerHTML=html; sheetEl.hidden=false;
  var _si=sheetEl.querySelector('.sheetIn');
  if(_si) _si.classList.toggle('wide',!!wide);
  document.body.style.overflow='hidden'; sheetBody.scrollTop=0;
  positionSheet();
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
    h+='<div class="exc"><div class="excHead"><span>Excipient '+(i+1)+'</span><button type="button" class="xrow xrowtext" data-rm="'+i+'" aria-label="Remove this excipient row">Remove</button></div>';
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
  /* the sheet covers the header control this sentence used to name, and the
     backdrop swallowed the click on the header at 1280: so the way to add one is
     a control inside the sheet, which closes the sheet and opens the form */
  if(!USR.length) h+='<div class="empty">Nothing added yet.<br><button class="tbtn primary" id="myAdd" type="button">+ Add an API</button></div>';
  USR.forEach(function(a){
    h+='<div class="myrow"><div><div class="nm">'+esc(a.name)+markChip(a)+'</div><div class="meta">'+esc(fmt(a.refDose)+' mg \u00b7 '+a.formula.length+' ingredients \u00b7 added '+String(a.addedAt||'').slice(0,10))+'</div></div>';
    h+='<div style="display:flex;gap:6px"><button class="mini" type="button" data-open="'+esc(a.id)+'">Open</button><button class="mini" type="button" data-edit="'+esc(a.id)+'">Edit</button><button class="mini danger" type="button" data-del="'+esc(a.id)+'">Delete</button></div></div>';
  });
  h+='<p class="small" style="margin-top:10px">The 35 built-in APIs cannot be edited or deleted: they are curated, with a source per row. To change one, add your own version instead, and send it back so the next version carries the correction.</p>';
  openSheet('My entries',h);
  var _myAdd=document.getElementById('myAdd');
  if(_myAdd) _myAdd.onclick=function(){ try{ closeSheet(); }catch(e){} try{ openForm(null); }catch(e){} };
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
var CHK=[
 {g:'The molecule and the dose',id:'assay',t:'Assay and impurity profile of the API lot',
  w:'How pure the material you will actually compress is, and which impurities must not grow. It sets the specification you will be judged against and can stop the project before any formula work.',
  r:['s-fryrcwmjnf','s-bsztvv4cg2']},
 {g:'The molecule and the dose',id:'dose',t:'Dose and target release profile',
  w:'The dose fixes the drug load and the smallest tablet you can make; immediate or modified release decides the whole design before you choose an excipient.',
  r:['s-5vxpqalzo6','s-aqzyn7d6i7']},
 {g:'The molecule and the dose',id:'bcs',t:'BCS class (solubility and permeability)',
  w:'Says whether dissolution or permeability limits absorption, which fixes the dissolution method and whether a biowaiver can replace a bioequivalence study.',
  r:['s-x5tzr73ybi','s-rie3f6q3im','s-zlk5zkzs4o']},
 {g:'The molecule and the dose',id:'pka',t:'pKa and ionisation state at each pH',
  w:'Gives the charge on the molecule at gastric and intestinal pH, which decides salt selection, pH-dependent solubility, and whether it ion-pairs with charged excipients or with a second API.',
  r:['s-cd355p4xyi','s-5vxpqalzo6']},
 {g:'Solubility and stability in solution',id:'sol',t:'Solubility in water and in the relevant media across pH',
  w:'A pH-solubility profile at 37 °C (water, 0.1 N HCl, pH 4.5, pH 6.8, and fasted and fed intestinal media) shows where the drug dissolves in the gut and which dissolution medium will discriminate.',
  r:['s-5vxpqalzo6','s-ok5agbd7tx']},
 {g:'Solubility and stability in solution',id:'phstab',t:'pH-stability profile in solution and in dispersion',
  w:'Shows the pH window where the molecule survives, which sets the granulation liquid, the pH of the excipient system, and the coating.',
  r:['s-n66onvoea6','s-5vxpqalzo6']},
 {g:'The solid state',id:'poly',t:'Polymorphism and salt-form screening (XRPD, DSC, TGA)',
  w:'Decides which solid form you develop, and whether granulation, drying or compression can convert it into a form with different solubility and stability.',
  r:['s-machoepukv','s-jh2xxvfaac']},
 {g:'The solid state',id:'psd',t:'Particle size distribution and morphology (laser diffraction, SEM)',
  w:'Sets flow, blend uniformity and dissolution rate; needles or a coarse cut may have to be milled before they can be blended or compressed.',
  r:['s-sohvvgrkos','s-fficatmwfl']},
 {g:'The solid state',id:'hygro',t:'Hygroscopicity (dynamic vapour sorption, or storage over saturated salt solutions)',
  w:'Decides the drying end point, the packaging, and whether the API can survive an aqueous granulation or a film coat.',
  r:['s-fficatmwfl','s-n66onvoea6']},
 {g:'Powder and compression',id:'density',t:'Bulk and tapped density, with the Carr index and the Hausner ratio',
  w:'The first test of whether direct compression is possible: a poor Carr index or Hausner ratio means the powder will not fill the die evenly and needs granulation.',
  r:['s-tdihg2xv2e','s-tdsws34ylp','s-wcu4o66t6i']},
 {g:'Powder and compression',id:'flow',t:'Flow (angle of repose, flow through an orifice, or a shear cell)',
  w:'Predicts weight variation and die fill at production speed, and whether a glidant or a different process is needed.',
  r:['s-o7bsogqbdc','s-fficatmwfl']},
 {g:'Powder and compression',id:'comp',t:'Compressibility and compactability (hardness against compression force, Heckel analysis)',
  w:'Shows whether the API makes a strong compact on its own or needs a dry binder, a granulation, or a lower drug load.',
  r:['s-u6w2q4eq66','s-fficatmwfl']},
 {g:'Compatibility and stability',id:'compat',t:'Excipient compatibility by binary mixtures (1:1, 40 °C/75% RH, 4 weeks, assay plus XRPD or DSC)',
  w:'Rules excipients in or out before you spend a batch: it is the only evidence that this filler, binder or lubricant does not degrade this molecule.',
  r:['s-o5eyoaofcw','s-aqzyn7d6i7']},
 {g:'Compatibility and stability',id:'forced',t:'Forced degradation (acid, base, oxidation, heat, light, humidity)',
  w:'Gives you a stability-indicating method and shows which degradation routes the formula has to protect against; without it an assay change cannot be told apart from a method artefact.',
  r:['s-rrbsmzps7z','s-jltldvsq63']},
 {g:'Compatibility and stability',id:'photo',t:'Photostability (ICH Q1B)',
  w:'Decides whether the tablet needs an opaque or pigmented coat and whether the packaging has to be light-protective.',
  r:['s-knzguvgtqz','s-n66onvoea6']}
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
    /* a pointer that cannot resolve is named here, not dropped: a shorter list
       reads as a complete one, which is the failure this change exists to stop */
    var refs=c.r.map(function(ref){ var s=srcById(ref); if(s) return esc(s.title); refMissing(ref); return 'reference not in this build: '+esc(String(ref)); }).filter(Boolean).join('; ');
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
  /* a click that opens nothing and says nothing is the worst outcome: the record
     is looked up in the loaded set as well, and if it is not there the sheet
     still opens and says why it cannot be filled in */
  var a=byId[id]||((window.DATA||[]).filter(function(x){ return x.id===id; })[0]);
  if(!a){
    try{
      var _e=document.getElementById('bsheet');
      if(_e){
        /* on a cold sheet there is no .bsdoc yet: the overlay's own markup is an
           empty div, so writing into a missing body and then unhiding gave a
           blank full screen. The body is made if it is not there. */
        var _d=_e.querySelector('.bsdoc');
        if(!_d){ _d=document.createElement('div'); _d.className='bsdoc'; _e.appendChild(_d); }
        _d.innerHTML='<h1>Trial batch sheet</h1><p class="bsub">This record is not loaded, so the sheet has nothing to fill in. Open the record again and press the button on its card.</p>';
        _e.hidden=false; _e.classList.add('on'); document.body.classList.add('bs-on');
      }
    }catch(e){}
    return;
  }
  var key=id+'|'+S.form+'|'+S.dose+'|'+(S.api2||'')+'|'+(S.dose2||'')+'|'+(S.api3||'')+'|'+(S.dose3||'')+'|'+S.coat;
  if(!BS||BS.key!==key){
    var list=(isTabletForm(S.form))?others():[];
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
  bar+='<div class="bsbgrp bsbact"><button type="button" class="tbtn primary" id="bsPrint">Print the batch sheet</button><button type="button" class="tbtn" id="bsClose">Close</button></div>';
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

/* the enteric sentence prints the record's own sources, not a constant: the
   same sentence used to print one number on every enteric sheet, and only the
   diclofenac record uses that document */
function bsEntericRefText(a){
  var r=entericRefNums(a), parts=[];
  if(r.others.length) parts.push('ref '+r.others.join(' and ref ')+(r.others.length>1?' enteric sources':' enteric study'));
  if(r.colorcon>=0) parts.push('ref '+r.colorcon+' Colorcon');
  if(!parts.length) return '(no coating source is held for this record)';
  return '('+parts.join(', ')+')';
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

  /* the printed numbers in this footer are bound to ids in build/printed-refs.json */
  h+='<p class="bsfoot">Sources on this sheet: Ph. Eur. 2.9.5 (uniformity of mass), 2.9.7 (friability), 2.9.1 (disintegration), 2.9.40 (uniformity of content), the Tablets and Capsules monographs (assay); the tool&rsquo;s coating references '+(enteric?bsEntericRefText(a):'(ref 36 Colorcon Opadry sheet, ref 37 HPMC coating study)')+'; and the row&rsquo;s own process text for the route and any drying condition. Everything not tagged is a starting point to confirm on your equipment, not a validated value. A sheet filled in is a trial record: not a validation, a release, or a transfer approval.</p>';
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
      /* (ref 8) below is a registry position printed to the reader: see
         build/printed-refs.json, which binds it to an id and reports that this
         number resolves to a different document than the sentence names */
      chTxt='Apply the enteric system in layers on '+bsFmtG(c.coreG)+' g of cores: '+cp.lines.map(function(l){return esc(l.name)+' '+fmt(l.pct)+'% = '+bsFmtG(l.g)+' g';}).join('; ')+'.';
      var _en=entericRefNums(a); tgTxt='Each layer at the percentage shown ('+fmt(cp.wg)+'% total), then intact for 2 h in 0.1 N HCl'+(_en.others.length?' (ref '+_en.others[0]+').':'.');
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
document.getElementById('btnMine').onclick=openMine;
var _bChk=document.getElementById('btnChk'); if(_bChk&&_bChk.tagName!=='A') _bChk.onclick=openChecklist;
var _bExc=document.getElementById('btnExc'); if(_bExc&&_bExc.tagName!=='A') _bExc.onclick=openExcRef;
(function(){
  var lf=document.getElementById('lfilter');
  if(!lf) return;
  lf.addEventListener('click',function(ev){
    var b=ev.target&&ev.target.closest?ev.target.closest('.lf'):null;
    if(!b) return;
    var _f=b.getAttribute('data-f')||'';
    /* a form pill in the merged row carries its own handler; it must not clear
       the published/proposal choice on its way through this one */
    if(b.hasAttribute('data-ff')) return;
    /* one reset for the one row: "All" clears both questions */
    /* "All" clears both questions, the trials filter included: a reader who asks
       for every record means every record */
    if(_f==='all'||_f===''){ S.formFilter=''; S.verOnly=false; }
    /* "Records with my trials" is a filter over the same list, so it toggles and
       leaves the published/proposal choice where it was */
    if(_f==='trials'){
      /* one pill lit at a time: "Records with my trials" is a different question
         from "published or proposal", so choosing it drops the other choice
         rather than stacking on top of it */
      S.verOnly=!S.verOnly;
      S.pubMode=''; S.pubOnly=false;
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
/* the six statements sit behind one link in the header. Every word of them is
   still in the page, unchanged; the link opens and closes the block, and the
   attribute it carries is the state a keyboard user and a screen reader read. */
(function(){
  /* One listener on the document, not one on the button: the card renderer
     rebuilds parts of the page, and a listener bound to the node it found at
     load stops firing the moment that node is replaced. Enter and Space on a
     button both fire a click, so the keyboard path is the same code. */
  function panel(){ return document.getElementById('relyPanel'); }
  function setOpen(o){
    var pn=panel(), b=document.getElementById('relyBtn');
    if(!pn) return;
    pn.hidden=!o;
    if(b) b.setAttribute('aria-expanded',o?'true':'false');
  }
  document.addEventListener('click',function(e){
    var t=e.target&&e.target.closest?e.target.closest('#relyBtn'):null;
    if(!t) return;
    var pn=panel(); if(!pn) return;
    var opening=pn.hidden;
    setOpen(opening);
    /* the link lives in the Tools drawer: on the way to the block the drawer
       closes, and the block is scrolled to rather than left above the fold the
       reader has already passed */
    if(opening){
      var x=document.querySelector('.mdrawer-x');
      if(x&&!document.getElementById('toolsPanel').hidden) x.click();
      try{ pn.scrollIntoView({block:'start',behavior:'smooth'}); }catch(err){}
    }
  });
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape') return;
    var pn=panel(); if(!pn||pn.hidden) return;
    setOpen(false);
    var b=document.getElementById('relyBtn');
    try{ if(b) b.focus(); }catch(err){}
  });
})();
/* the composition row is the control for its own arithmetic: one tap opens the
   line that says where the grams came from, another closes it. Delegated to the
   document because the card is re-rendered on every tab click. */
document.addEventListener('click',function(e){
  var t=e.target&&e.target.closest?e.target.closest('table.mbt tbody tr'):null;
  if(!t||t.classList.contains('totrow')) return;
  if(e.target.closest('a,button,input,select,label')) return;
  t.classList.toggle('calcopen');
});
var _bSrc=document.getElementById('btnSrc'); if(_bSrc&&_bSrc.tagName!=='A') _bSrc.onclick=openSources;
document.getElementById('btnAbout').onclick=openAbout;
var _bTest=document.getElementById('btnTest'); if(_bTest&&_bTest.tagName!=='A') _bTest.onclick=openTests;
/* the two links that used to be pinned at the foot of the sidebar now live in
   the Tools menu, beside the self-checks */
try{
  var _ba=document.getElementById('btnAboutTool');
  if(_ba&&_ba.tagName!=='A') _ba.onclick=function(){ try{ if(window.aboutSheet) aboutSheet(); else if(window.openAbout) openAbout(); }catch(e){} };
  var _bh=document.getElementById('btnHelpTool');
  if(_bh&&_bh.tagName!=='A') _bh.onclick=function(){ try{ if(window.askOpen) askOpen('',null); }catch(e){} };
}catch(e){}
/* ---------- the Tools panel: a drawer, not a box in the column ---------- */
(function(){
  var tb=document.getElementById('btnTools'), pn=document.getElementById('toolsPanel');
  if(!tb||!pn) return;
  /* The panel used to open inside the sidebar column: it pushed the API Library
     down, shrank to the column's width, and carried the column's small type and
     its own scrollbar. It is a drawer now, at every width: out of the flow,
     above the page, with a backdrop, and the page behind it does not move. */
  var home=pn.parentNode, homeNext=pn.nextSibling, lastFocus=null, lastY=0;
  var bd=document.createElement('div'); bd.className='mdrawer-backdrop'; bd.hidden=true;
  if(!pn.querySelector('.mdrawer-head')){
    var hd=document.createElement('div'); hd.className='mdrawer-head';
    hd.innerHTML='<span>Menu</span><button type="button" class="mdrawer-x" aria-label="Close menu">&times;</button>';
    pn.insertBefore(hd,pn.firstChild);
  }
  var xb=pn.querySelector('.mdrawer-x');
  /* The button lives in the hero, and a phone takes the hero off the screen when
     a record is open, so the record itself carries a copy of the control. It is
     added only where the hero is gone and taken away again wherever the hero is
     on screen, so no width ends up with two of them. */
  function heroGone(){
    var h=document.querySelector('header.hero'); if(!h) return false;
    var cs=window.getComputedStyle(h);
    return cs.display==='none'||cs.visibility==='hidden'||h.getBoundingClientRect().width===0;
  }
  function syncCardMenu(){
    try{
      var card=document.querySelector('#card .card'); if(!card) return;
      var have=card.querySelector('.cardmenu'), haveS=card.querySelector('.cardsearch');
      if(!heroGone()){
        if(have&&have.parentNode) have.parentNode.removeChild(have);
        if(haveS&&haveS.parentNode) haveS.parentNode.removeChild(haveS);
        return;
      }
      var rh=card.querySelector('.rhead'); if(!rh) return;
      if(!have){
        var b=document.createElement('button');
        b.type='button'; b.className='cardmenu';
        b.setAttribute('aria-label','Menu'); b.setAttribute('aria-controls','toolsPanel');
        b.setAttribute('aria-expanded', pn.hidden?'false':'true');
        b.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>Menu</span>';
        b.addEventListener('click',function(e){ e.stopPropagation(); setOpen(pn.hidden); });
        var bk=rh.querySelector('.backlist');
        if(bk) rh.insertBefore(b,bk); else rh.appendChild(b);
      }
      /* the record takes the hero off the screen, and the hero carries the only
         search box on the page: the bar keeps one, and it returns the reader to
         the list with the cursor already in the box */
      if(!haveS){
        var s=document.createElement('button');
        s.type='button'; s.className='cardsearch';
        s.setAttribute('aria-label','Search the library');
        s.innerHTML='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg><span>Search</span>';
        s.addEventListener('click',function(e){ e.stopPropagation(); try{ leaveCardToList(); }catch(err){} });
        var bk2=rh.querySelector('.backlist');
        if(bk2) rh.insertBefore(s,bk2); else rh.appendChild(s);
      }
    }catch(e){}
  }
  function setOpen(o){
    if(o){
      lastFocus=document.activeElement; if(!lastFocus||lastFocus===document.body) lastFocus=tb; lastY=window.scrollY||0;
      document.body.appendChild(bd);
      document.body.appendChild(pn);
      pn.classList.add('mdrawer');
      pn.hidden=false; bd.hidden=false;
      document.documentElement.style.overflow='hidden';
      tb.setAttribute('aria-expanded','true'); tb.classList.add('primary');
      try{ var cm1=document.querySelector('#card .cardmenu'); if(cm1) cm1.setAttribute('aria-expanded','true'); }catch(e){}
      try{ xb.focus(); }catch(e){}
    } else {
      pn.hidden=true; pn.classList.remove('mdrawer');
      bd.hidden=true; if(bd.parentNode) bd.parentNode.removeChild(bd);
      if(home){ if(homeNext&&homeNext.parentNode===home) home.insertBefore(pn,homeNext); else home.appendChild(pn); }
      document.documentElement.style.overflow='';
      tb.setAttribute('aria-expanded','false'); tb.classList.remove('primary');
      try{ var cm2=document.querySelector('#card .cardmenu'); if(cm2) cm2.setAttribute('aria-expanded','false'); }catch(e){}
      /* focus without dragging the page to the button, then put the reader
         back where they were */
      /* a tap does not always move focus, so the element to return to can be
         the body: fall back to the control that is actually on screen */
      var _lf=(lastFocus&&lastFocus!==document.body&&document.contains(lastFocus))?lastFocus:null;
      if(!_lf){ var _cmf=document.querySelector('#card .cardmenu'); if(_cmf) _lf=_cmf; }
      if(!_lf) _lf=tb;
      try{ _lf.focus({preventScroll:true}); }catch(e){}
      try{ window.scrollTo(0,lastY); }catch(e){}
    }
  }
  tb.addEventListener('click',function(){ setOpen(pn.hidden); });
  if(xb) xb.addEventListener('click',function(){ setOpen(false); });
  bd.addEventListener('click',function(){ setOpen(false); });
  pn.addEventListener('click',function(e){
    var b=e.target&&e.target.closest?e.target.closest('button'):null;
    if(b&&!b.classList.contains('mdrawer-x')) setOpen(false);
  });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!pn.hidden) setOpen(false); });
  document.addEventListener('click',function(e){
    if(pn.hidden) return;
    if(tb.contains(e.target)||pn.contains(e.target)||bd.contains(e.target)) return;
    setOpen(false);
  });
  /* the drawer's document items are real pages; the record the reader came from
     travels in the query string so the page can offer the way back */
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[data-doc]'):null;
    if(!a) return;
    try{ if(location.hash){ var h=a.getAttribute('href'); if(h&&h.indexOf('?')<0) a.setAttribute('href',h+'?from='+encodeURIComponent(location.hash)); } }catch(err){}
  });
  /* the card's copy of the button follows the card, not the load */
  syncCardMenu();
  window.addEventListener('resize',syncCardMenu);
  window.addEventListener('hashchange',function(){ setTimeout(syncCardMenu,60); });
  try{
    var _ch=document.getElementById('card');
    if(_ch&&window.MutationObserver){
      var _pend=0;
      new MutationObserver(function(){
        if(_pend) return;
        _pend=setTimeout(function(){ _pend=0; syncCardMenu(); },80);
      }).observe(_ch,{childList:true,subtree:true});
    }
  }catch(e){}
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
      /* a legend written for this table goes inside the wrapper with it: on a
         phone the table's rows stack and a sibling paragraph ended up printed
         under the last row instead of above the first. */
      var _lg=t.previousElementSibling;
      if(_lg&&_lg.hasAttribute&&_lg.hasAttribute('data-nolegend')) _w.insertBefore(_lg,_w.firstChild);
      /* the line that counts what the rows are made of is about this table and
         nothing else: it travels into the wrapper with it, above the legend, so
         it stays directly above the rows it counts at every width */
      var _rs=t.previousElementSibling;
      if(_rs&&_rs.hasAttribute&&_rs.hasAttribute('data-rows-sum')) _w.insertBefore(_rs,_w.firstChild);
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
    /* the number of substances, not the number of active rows: a layered tablet
       prints its one active once per layer, and counting rows called this record
       a combination of three APIs */
    var _actives=(function(){
      var seen={}, n=0;
      ((a&&a.formula)||[]).forEach(function(r){
        if(!/active/i.test(String(r&&r[1]||''))) return;
        var k=String((r&&r[0])||'').toLowerCase().replace(/[^a-z0-9]+/g,'');
        if(!k||seen[k]) return;
        seen[k]=1; n++;
      });
      return n;
    })();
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
      /* it is one notice about the record, so it sits in the record's head
         rather than above the content of every tab */
      var _head=document.querySelector('#card .card .rhead');
      if(_head&&_slot.parentNode!==_head) _head.appendChild(_slot);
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
    /* THE SHEET CITES ITS SOURCES BY NUMBER, AND SAYS SO WHEN THE LIST IS NOT ON
       IT. The two print controls put the list on the paper; the browser's own
       print of the page does not, and it prints the open tab alone - so a reader
       who pressed Ctrl+P took away a composition citing [1] to [7] with no list
       under it and no word saying where the list was. The note sits under the
       masthead, prints only on paper and only when the list is not on the sheet,
       and is filled at print time by mdPrintRefNote(). */
    if(!host.querySelector('#mdPrintRefNote')){
      var _rn=document.createElement('div');
      _rn.id='mdPrintRefNote';
      var _after=host.querySelector('#mdPrintHead');
      if(_after&&_after.nextSibling) host.insertBefore(_rn,_after.nextSibling); else host.appendChild(_rn);
    }
    if(!host.querySelector('#mdPrint')){
      var bar=host.querySelector('.secbar');
      var _pb=document.createElement('button');
      _pb.type='button'; _pb.id='mdPrint'; _pb.className='mdprint';
      _pb.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 9V3.8h10V9"/><rect x="3.2" y="9" width="17.6" height="7.4" rx="1.6"/><path d="M7 16.4h10v3.8H7z"/><circle cx="17.1" cy="11.6" r=".9" fill="currentColor" stroke="none"/></svg><span class="mdprint-lbl"></span>';
      _pb.onclick=function(){ try{ mdPrintHead(); mdPrintClean(true); mdPrintWrap(true); window.print(); }catch(e){} };
      if(bar) bar.appendChild(_pb);
      else { var _rh=host.querySelector('.rhead'); if(_rh) _rh.appendChild(_pb); else host.appendChild(_pb); }
      try{ mdPrintLabel(host.getAttribute('data-mdtab')||''); }catch(e){}
    }
    /* step 4: the print-brief control is a control in this bar now, not a
       section of Composition. Same button, same handler, same output; only the
       place changes. Re-applied on every render, because the card rebuilds it. */
    /* step 4: the print-brief control is a control in this bar now, not a
       section of Composition. It is built here, once per render, rather than
       moved out of the card: a moved node is destroyed by the next re-render,
       which is what emptied this control on the first tab click. Same label,
       same delegated handler, same output. The two print controls share a row
       of their own under the pills, because the pill row is already full at
       1280 and a third control on it pushed the tab print onto a line by
       itself. */
    try{
      var _bar2=host.querySelector('.secbar');
      if(_bar2){
        var _row=_bar2.querySelector('.mdprintrow');
        if(!_row){ _row=document.createElement('div'); _row.className='mdprintrow'; _bar2.appendChild(_row); }
        var _mp=_bar2.querySelector('#mdPrint');
        var _bbtn=_row.querySelector('#mdBrief');
        if(!_bbtn){
          _bbtn=document.createElement('button');
          _bbtn.type='button'; _bbtn.id='mdBrief'; _bbtn.className='mdprint mdbrief';
          _bbtn.setAttribute('data-brief','1');
          _bbtn.textContent='Print the record brief';
          /* what the two controls print, carried by the controls themselves: a
             grey line standing beside them on every record told a reader who had
             already found the button something they no longer needed */
          _bbtn.title=MDBRIEFNOTE+' '+MDROWNOTE;
          _bbtn.setAttribute('aria-label','Print the record brief. '+MDBRIEFNOTE+' '+MDROWNOTE);
        }
        /* the sentence lives on the buttons now: any note an earlier render left
           standing in the row comes off */
        var _bnOld=_row.querySelector('.mdbriefnote');
        if(_bnOld&&_bnOld.parentNode) _bnOld.parentNode.removeChild(_bnOld);
        /* THE FOUR NAMED SHEETS. His spec asks for the formula sheet, the
           development trial sheet, the scientific evidence report and the
           formula comparison report as separate exports, each reachable on its
           own. They sit behind one control rather than four more buttons in a
           row that is already full: the menu names each sheet and says what it
           prints, and each entry calls its own builder. */
        var _ex=_row.querySelector('#mdExports');
        if(!_ex){
          _ex=document.createElement('details');
          _ex.id='mdExports'; _ex.className='mdexports';
          _ex.innerHTML='<summary>Export a sheet</summary><div class="mdxmenu">'+
            '<button type="button" data-sheet="formula"><b>Formula Sheet</b><span>The composition on one A4 sheet: each level with the document behind it, and the references those numbers point at.</span></button>'+
            '<button type="button" data-sheet="trial"><b>Development Trial Sheet</b><span>The trial to run, the readings the record asks for, the fields the card\u2019s form asks for, and every trial saved on this device.</span></button>'+
            '<button type="button" data-sheet="evidence"><b>Scientific Evidence Report</b><span>The figures, what the checks say, the cautions, the coverage, the chemical data and the full reference list.</span></button>'+
            '<button type="button" data-sheet="compare"><b>Formula Comparison Report</b><span>Two records side by side, printed as they are compared. It asks for the second record first.</span></button>'+
          '</div>';
        }
        /* one fixed order in the row on every render: brief, tab print, exports, note */
        _row.appendChild(_bbtn);
        if(_mp) _row.appendChild(_mp);
        _row.appendChild(_ex);
      }
    }catch(e){}
    /* the dosage-form picker rides the title line, beside the print control */
    var _fc=document.getElementById('formCtl');
    var _rh2=host.querySelector('.rhead');
    if(_fc&&_rh2&&_fc.parentNode!==_rh2){
      var _pb2=document.getElementById('mdPrint');
      if(_pb2&&_pb2.parentNode===_rh2) _rh2.insertBefore(_fc,_pb2); else _rh2.appendChild(_fc);
    }
    ctlBandMove();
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
/* the running print footer: the record's name, the date it was printed, and
   the page number of the total, on every sheet. A margin box is the only place
   a browser will print counter(page)/counter(pages) - a counter is not readable
   from an element - so the text is written into an @page rule at print time,
   when the record's name is known. It sits in the 18 mm band at the foot of the
   paper, below the watermark. */
function mdPrintFoot(){
  try{
    var st=document.getElementById('mdPrintFoot');
    if(!st){ st=document.createElement('style'); st.id='mdPrintFoot'; document.head.appendChild(st); }
    /* the name is read from the card's own heading: the record object is not in
       scope here, and the heading is what the sheet shows anyway */
    var h=document.querySelector('#card .rhead h2')||document.querySelector('#card .card h2');
    var nm=h?String(h.textContent||'').replace(/\s+/g,' ').trim():'';
    if(!nm) nm='Veraform';
    var d=new Date();
    var mo=['January','February','March','April','May','June','July','August','September','October','November','December'];
    var date=d.getDate()+' '+mo[d.getMonth()]+' '+d.getFullYear();
    var q=function(t){ return '"'+String(t).replace(/\\/g,'\\\\').replace(/"/g,'\\"')+'"'; };
    var face='font:7.5pt/1.2 Helvetica,Arial,sans-serif;color:#33424c;vertical-align:top;padding-top:2mm;border-top:.4pt solid #9aa8b2;width:100%';
    st.textContent='@media print{@page{'
      /* the date is not printed: he asked for the sheet to carry none, and it
         goes back only if one is ever needed. The footer keeps the record's
         name, which is what tells two sheets apart on a bench. */
      +'@bottom-left{content:'+q(nm)+';'+face+'}'
      +'@bottom-right{content:"Page " counter(page) " of " counter(pages);'+face+';text-align:right}'
      +'}}';
  }catch(e){}
}
window.mdPrintFoot=mdPrintFoot;
function mdPrintHead(){
  try{ mdPrintFoot(); }catch(e){}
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

/* ITEM B: AN EMPTY FIELD SAYS WHY IT IS EMPTY.
   One rule for the whole tool, three states, and no fourth: a field is empty
   because it was searched for and the sources do not carry it, because it has
   not been searched for yet, or because the document that would carry it sits
   behind a subscription. "Not recorded" on its own is not an allowed state -
   it tells a reader nothing about whether the gap is ours or the record's. */
var EMPTY_STATES={
  absent:'searched and absent: the sources this record holds do not state it',
  unsearched:'not searched yet: no source for this field has been read for this record',
  gated:'behind a subscription: the document that would carry it is not open to a reader'
};
function emptyWhy(state){
  return 'Not recorded - '+(EMPTY_STATES[state]||EMPTY_STATES.unsearched);
}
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
var _printRefs=null, _printOpened=null, _printCau=null;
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
      /* THE SHEET CITES ITS SOURCES BY NUMBER, SO THE LIST HAS TO BE ON THE PAPER.
         The numbered list lives in the "References & Source Records" tab, which is
         closed when Print is pressed, and the print carries the open tab only: the
         body cited [1] to [7] and never printed the list they point to, so on paper
         every number was a dead end. It is taken out of the card BEFORE the card's
         children move into the print table - once they have moved the table is
         still detached, and a lookup by selector finds nothing - and put at the END
         of the printed flow after they have moved, so the list follows the body
         that cites it and does not lead the sheet. */
      /* A SECTION THAT IS CLOSED ON SCREEN IS NOT A SECTION THE READER WANTS
         WITHHELD ON PAPER. The print stylesheet hides every closed <details>, so
         the cautions - the practical warnings a person takes to the bench - were
         the one part of the card that never reached the sheet: 49 of the 50
         records that carry them printed none. They are opened for the print and
         closed again after it, so the screen is left exactly as the reader had
         it. */
      var _det=document.querySelectorAll('#card .card details:not([open])');
      _printOpened=[];
      Array.prototype.forEach.call(_det,function(d){ _printOpened.push(d); d.setAttribute('open',''); });
      /* the cautions live in a tab that is not open, so opening the section is
         not enough - the panel itself is hidden and the print carries the open
         tab only. Each cautions block is lifted out here, while the card is
         still in place, and put on the sheet after the body. */
      /* two shapes carry cautions and they do not share a class: the tablet cards
         put them in a <details> holding a ul.cau, the gel card puts them in a
         div[data-cautions] holding a ul.blist. Both are collected here, or the gel
         would keep printing a sheet with no cautions on it while every other card
         printed them. */
      _printCau=[];
      Array.prototype.forEach.call(document.querySelectorAll('#card .cau, #card [data-cautions]'),function(u){
        var d=(u.hasAttribute&&u.hasAttribute('data-cautions'))?u:(u.closest('details')||u);
        var pn=d.closest('.mdpanel');
        if(pn&&getComputedStyle(pn).display==='none'&&!_printCau.some(function(x){return x.el===d;})) _printCau.push({el:d,parent:d.parentNode});
      });
      var _ol=document.querySelector('#card .refnumlist');
      var _hd=_ol?document.querySelector('#card .refnumhead'):null;
      if(_ol){
        _printRefs={ol:_ol, olParent:_ol.parentNode, hd:_hd, hdParent:_hd?_hd.parentNode:null};
        if(_ol.parentNode) _ol.parentNode.removeChild(_ol);
        if(_hd&&_hd.parentNode) _hd.parentNode.removeChild(_hd);
      }
      nodes.forEach(function(x){ if(x===head) tdh.appendChild(x); else tdb.appendChild(x); });
      if(_printCau&&_printCau.length){ _printCau.forEach(function(o){ if(o.el&&o.el.parentNode) o.el.parentNode.removeChild(o.el); tdb.appendChild(o.el); }); }
      if(_printRefs){ if(_printRefs.hd) tdb.appendChild(_printRefs.hd); tdb.appendChild(_printRefs.ol); }
      host.appendChild(tbl);
      try{ mdPrintRefNote(); }catch(_e){}
    } else if(tbl){
      var back=tbl.querySelector('tbody td'), hd=tbl.querySelector('thead td');
      /* the reference list goes back into its own tab before anything else is
         moved, so the panel it belongs to is still there to receive it */
      Array.prototype.forEach.call(_printOpened||[],function(d){ d.removeAttribute('open'); });
      if(_printCau){ _printCau.forEach(function(o){ try{ if(o.parent&&o.parent.isConnected) o.parent.appendChild(o.el); }catch(_x){} }); _printCau=null; }
      _printOpened=null;
      if(_printRefs){
        /* put it back where it came from, and if that node has gone, put it at
           the end of the references tab rather than leave it inside the print
           table: a list left there is a card that cannot be read. Each step is
           guarded on its own, because one stale sibling used to abort the whole
           restore and leave the card wrapped. */
        try{
          var _tgt=(_printRefs.olParent&&_printRefs.olParent.isConnected)?_printRefs.olParent
                   :document.querySelector('#card .mdpanel[data-tab="References & Source Records"]');
          if(_printRefs.hd){
            var _ht=(_printRefs.hdParent&&_printRefs.hdParent.isConnected)?_printRefs.hdParent:_tgt;
            if(_ht&&_ht.appendChild) _ht.appendChild(_printRefs.hd);
          }
          if(_tgt&&_tgt.appendChild) _tgt.appendChild(_printRefs.ol);
        }catch(_x){}
        _printRefs=null;
      }
      if(hd&&hd.firstChild) host.insertBefore(hd.firstChild,tbl);
      while(back&&back.firstChild) host.insertBefore(back.firstChild,tbl);
      if(tbl.parentNode) tbl.parentNode.removeChild(tbl);
      try{ mdPrintRefNote(); }catch(_e){}
    }
  }catch(e){}
}
/* the printed watermark: the mark, drawn as SVG so it stays sharp at any page
   size, turned 55 degrees and centred on the sheet. It is a fixed element, so
   Chrome paints it on every printed page, and it sits behind the content at low
   opacity - it is a mark on the paper, not a layer over the numbers.

   The geometry is measured from the renderer, never from canvas metrics: the
   word is drawn once off screen, its own ink box is read back with getBBox(),
   and the viewBox is that ink box plus a margin at both ends. A viewBox built
   from measureText() is a few units narrower than the ink the SVG renderer
   paints, and that is what sliced the last letter of the word at the image
   edge: a clipped letter still leaves an ink box that stops at the clip, so
   no print-diff measurement could see it. */
function mdMarkSVG(){
  if(window.__mdMarkSVG) return window.__mdMarkSVG;
  try{
    var SVGNS='http://www.w3.org/2000/svg', ANGLE=55, FONT=228, TRACK=22, WORD='VERAFORM';
    var host=document.createElementNS(SVGNS,'svg');
    host.setAttribute('viewBox','-2500 -2500 5000 5000');
    host.style.cssText='position:absolute;left:-99999px;top:0;width:600px;height:600px;overflow:visible';
    var g=document.createElementNS(SVGNS,'g');
    var tx=document.createElementNS(SVGNS,'text');
    tx.setAttribute('x','0'); tx.setAttribute('y','0');
    tx.setAttribute('font-family','Helvetica,Arial,sans-serif');
    tx.setAttribute('font-size',String(FONT));
    tx.setAttribute('letter-spacing',String(TRACK));
    tx.setAttribute('fill','#1c4f7c');
    tx.appendChild(document.createTextNode(WORD));
    g.appendChild(tx); host.appendChild(g); document.body.appendChild(host);
    var tb=tx.getBBox();
    if(!(tb.width>0&&tb.height>0)){ document.body.removeChild(host); return null; }
    var cx=tb.x+tb.width/2, cy=tb.y+tb.height/2;
    g.setAttribute('transform','rotate(-'+ANGLE+' '+cx.toFixed(2)+' '+cy.toFixed(2)+')');
    var m=g.transform.baseVal.consolidate().matrix;
    var xs=[], ys=[];
    [[tb.x,tb.y],[tb.x+tb.width,tb.y],[tb.x,tb.y+tb.height],[tb.x+tb.width,tb.y+tb.height]].forEach(function(p){
      xs.push(m.a*p[0]+m.c*p[1]+m.e); ys.push(m.b*p[0]+m.d*p[1]+m.f);
    });
    var x0=Math.min.apply(null,xs), x1=Math.max.apply(null,xs);
    var y0=Math.min.apply(null,ys), y1=Math.max.apply(null,ys);
    var inkW=x1-x0, inkH=y1-y0;
    var PAD=Math.max(12,0.025*Math.max(inkW,inkH));
    var boxW=inkW+2*PAD, boxH=inkH+2*PAD;
    var vb=[x0-PAD,y0-PAD,boxW,boxH].map(function(n){return n.toFixed(2);}).join(' ');
    document.body.removeChild(host);
    /* the drawing is written out from the measured numbers, not from the
       measuring element: serialising that element would carry its off-screen
       style and its missing namespace into the image, and an image needs both
       clean. */
    var art='<svg xmlns="'+SVGNS+'" viewBox="'+vb+'" preserveAspectRatio="xMidYMid meet">'
      +'<g transform="rotate(-'+ANGLE+' '+cx.toFixed(2)+' '+cy.toFixed(2)+')">'
      +'<text x="0" y="0" font-family="Helvetica,Arial,sans-serif" font-size="'+FONT+'" letter-spacing="'+TRACK+'" fill="#1c4f7c">'+WORD+'</text>'
      +'</g></svg>';
    var res={url:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art),
             inkW:inkW, inkH:inkH, boxW:boxW, boxH:boxH};
    window.__mdMarkSVG=res;
    return res;
  }catch(e){ return null; }
}
window.mdMarkSVG=mdMarkSVG;
/* the reference list is on the card's Sources tab, which the page's own print
   does not carry: this fills the one sentence that says so, and leaves it empty
   when the list is on the sheet - the brief prints it, and the tab-print control
   moves it onto the paper. Every record is judged the same way: a card that
   holds a numbered list and does not print it says where it is. */
function mdPrintRefNote(){
  try{
    var host=document.querySelector('#card .card'); if(!host) return;
    var n=document.getElementById('mdPrintRefNote'); if(!n) return;
    var hasList=!!host.querySelector('.refnumlist li');
    var wrap=document.getElementById('mdprintwrap');
    var onSheet=!!(wrap&&wrap.querySelector('.refnumlist li'));
    var refPanel=null;
    Array.prototype.forEach.call(host.querySelectorAll('.mdpanel'),function(p){
      if(p.getAttribute('data-tab')==='References & Source Records') refPanel=p;
    });
    var panelOnPaper=!!(refPanel&&getComputedStyle(refPanel).display!=='none'&&!refPanel.hasAttribute('hidden'));
    if(!hasList||onSheet||panelOnPaper){ n.removeAttribute('data-on'); n.textContent=''; return; }
    n.textContent='This sheet prints the tab that was open. The numbers on it point to the record\u2019s reference list, which is on the References & Source Records tab of the card and is not printed here.';
    n.setAttribute('data-on','1');
  }catch(e){}
}
window.mdPrintRefNote=mdPrintRefNote;
/* the browser's own print, Ctrl+P, never runs the control's code: this is the
   only hook it gives us, and it fires before the paper is drawn */
if(window.addEventListener) window.addEventListener('beforeprint',function(){ try{ mdPrintRefNote(); }catch(e){} });
/* the reference product's controls: the two expanders toggle the panel each one
   names, and the brand's card can send the reader to the register's entry in the
   numbered list */
document.addEventListener('click',function(e){
  var t=e.target; if(!t||!t.closest) return;
  var j=t.closest('[data-rbjump]');
  if(j){ if(e.preventDefault) e.preventDefault(); if(e.stopPropagation) e.stopPropagation(); rbJumpToSource(); return; }
  var b=t.closest('.rbopen[aria-controls], .rbbrand[aria-controls]'); if(!b) return;
  var p=document.getElementById(b.getAttribute('aria-controls')); if(!p) return;
  if(e.preventDefault) e.preventDefault();
  if(e.stopPropagation) e.stopPropagation();
  var open=b.getAttribute('aria-expanded')==='true';
  b.setAttribute('aria-expanded',open?'false':'true');
  if(open) p.setAttribute('hidden',''); else p.removeAttribute('hidden');
});
/* the brand is a span with role=button, so Enter and Space are its own to honour:
   a control a keyboard cannot reach is not finished */
document.addEventListener('keydown',function(e){
  var t=e.target;
  if(!t||!t.classList||!t.classList.contains('rbbrand')) return;
  if(e.key!=='Enter'&&e.key!==' '&&e.key!=='Spacebar') return;
  if(e.preventDefault) e.preventDefault();
  if(e.stopPropagation) e.stopPropagation();
  var p=document.getElementById(t.getAttribute('aria-controls')); if(!p) return;
  var open=t.getAttribute('aria-expanded')==='true';
  t.setAttribute('aria-expanded',open?'false':'true');
  if(open) p.setAttribute('hidden',''); else p.removeAttribute('hidden');
});
function mdPrintMark(){
  try{
    if(document.getElementById('mdPrintMark')) return;
    var mk=mdMarkSVG(); if(!mk) return;
    var d=document.createElement('div');
    d.id='mdPrintMark'; d.setAttribute('aria-hidden','true');
    d.innerHTML='<img alt="" src="'+mk.url+'">';
    /* the ink is sized to the sheet, not the box: 170 mm of ink across the
       diagonal leaves 20 mm of paper either side of a 210 mm sheet, and the
       element is centred on the page area (186 mm wide inside 12 mm margins),
       so the margin the drawing carries is even at both ends. */
    var mmPerUnit=170/mk.inkW, w=mk.boxW*mmPerUnit, h=mk.boxH*mmPerUnit;
    var img=d.querySelector('img');
    if(img){ img.style.width=w.toFixed(1)+'mm'; img.style.height='auto'; }
    d.style.width=w.toFixed(1)+'mm';
    d.style.left=((186-w)/2).toFixed(1)+'mm';
    d.style.top=((273-h)/2).toFixed(1)+'mm';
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
  /* the print stylesheet could not be trusted to win this one: a screen rule for
     the master-detail column comes later in the sheet with the same weight, and
     the library printed above the record. Setting it here settles it whatever the
     cascade does, and afterprint puts it back. */
  try{
    var _pl=document.querySelector('.paneL');
    if(_pl){ window.__plDisplay=_pl.style.display||''; _pl.style.setProperty('display','none','important'); }
  }catch(e){}
  mdPrintHead(); mdPrintClean(true); mdPrintWrap(true);
  try{ if(window.__mdTitle==null) window.__mdTitle=document.title; document.title=mdPrintFileName(); }catch(e){}
});
window.addEventListener('afterprint',function(){ try{ var _pl=document.querySelector('.paneL'); if(_pl&&window.__plDisplay!=null){ _pl.style.display=window.__plDisplay; window.__plDisplay=null; } }catch(e){} mdPrintWrap(false); mdPrintClean(false); mdTitleRestore(); try{ syncPin(); }catch(e){} });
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
/* One question, one answer: is this record the form the pill names? It reads
   recForm(), the same function the card uses, so the pill and the card cannot
   disagree. "Combo" is not a form and is not offered as one; it is a state a
   record can carry in any form. */
function formHeld(a,key){
  if(!key) return true;
  if(key==='combo') return isCombo(a);
  return recForm(a)===key;
}
function matchForm(a,key){
  if(!key) return true;
  return formHeld(a,key);
}
function _paintCoat(){
  Array.prototype.forEach.call(document.querySelectorAll('#coatseg button'),function(b){
    b.className=(b.getAttribute('data-v')===S.coat?'on':'');
  });
}
/* the six sentences stay one click away: the ? is a real control (focusable,
   opens on click and on Enter/Space, closes on Escape) */
function _wireLegendQ(){
  var q=document.getElementById('lfQ'), full=document.getElementById('lfNote');
  if(!q||!full||q.getAttribute('data-wired')) return;
  q.setAttribute('data-wired','1');
  /* on a wide screen the note opens under the button rather than inside the
     rail: six lines of prose in 320px pushed the letter index down the page.
     The button's own box is the only reliable anchor here. */
  function unpop(){
    full.classList.remove('pop');
    full.style.left=''; full.style.top=''; full.style.width='';
  }
  function place(){
    if(window.innerWidth<900){ unpop(); return; }
    var r=q.getBoundingClientRect();
    var w=Math.min(520,window.innerWidth-32);
    full.classList.add('pop');
    full.style.width=w+'px';
    full.style.left=Math.max(8,Math.min(r.left,window.innerWidth-8-w))+'px';
    full.style.top=Math.round(r.bottom+6)+'px';
  }
  function set(open){
    full.hidden=!open;
    if(open){ place(); } else { unpop(); }
    q.setAttribute('aria-expanded',open?'true':'false');
    q.setAttribute('aria-label',open?'Hide how these counts are counted':'How these counts are counted');
  }
  q.onclick=function(){ set(full.hidden); };
  q.onkeydown=function(e){
    if(e.key==='Enter'||e.key===' '){ e.preventDefault(); set(full.hidden); }
    if(e.key==='Escape'){ set(false); q.focus(); }
  };
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!full.hidden){ set(false); } });
  /* a note that opens over the list has to close on the way out: a click
     anywhere else puts it away, and the click that opened it is not treated as
     an outside click because the button is checked first */
  document.addEventListener('click',function(e){
    if(full.hidden) return;
    if(e.target===q||q.contains(e.target)) return;
    if(full.contains(e.target)) return;
    set(false);
  });
  /* a fixed box does not travel with the page, so it closes when the layout
     under it moves instead of hanging over the wrong thing */
  window.addEventListener('resize',function(){ if(!full.hidden) place(); });
  window.addEventListener('scroll',function(){ if(!full.hidden&&full.classList.contains('pop')) set(false); },true);
  set(false);
}
/* the function above was written and then never called, so the "?" beside the
   status pills was dead twice over: hidden by CSS, and wired to nothing when it
   was not. Calling it here is the whole fix - the DOM is parsed by the time this
   script runs. */
try{ _wireLegendQ(); }catch(e){}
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
/* THE DASHBOARD FOLDS AFTER THE FIRST RECORD THE READER OPENS.
   Not the first keystroke: someone who types a letter and changes their mind has
   not used the tool. The record being opened is the moment the tool has been
   used, and it is remembered per browser, not per session, so a reload keeps the
   slim bar. A record the page opens for itself does not count. */
var USED_KEY='vf_used_v1';
function vfUsed(){
  try{ return localStorage.getItem(USED_KEY)==='1'; }catch(e){ return false; }
}
function vfMarkUsed(){
  try{ localStorage.setItem(USED_KEY,'1'); }catch(e){}
  try{ document.body.classList.add('used'); }catch(e){}
}
function vfShowDash(){
  try{ document.body.classList.remove('used'); }catch(e){}
  try{ window.scrollTo({top:0,behavior:'auto'}); }catch(e){}
}
try{ if(vfUsed()) document.body.classList.add('used'); }catch(e){}
function _mdAuto(){
  try{
    _buildListCtl();
    _mergeFilters();
    _buildWorkspace();
    _wireFront();
    /* A bare load opens the home screen, not a record. Auto-opening metformin on
       a wide screen set body.cardview, and body.cardview #front hides the home
       screen, so every control on it measured 0x0 and a first-time visitor never
       saw the page's own front door. A record now opens only when a hash or a
       click names one. */
    if(false&&window.innerWidth>=1100&&!S.id){
      var m=byId['metformin']||DATA[0];
      if(m) select(m.id,{auto:true});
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
  if(m[k]) return m[k];
  /* the register reading of 2026-12-28 carries its own source record: one page
     of the register, cited the same way as every other, so its rows are numbered
     in the reference list too */
  if(k==='eddb-register'&&typeof REFPROD_EDDB!=='undefined'&&REFPROD_EDDB.meta){
    var e=REFPROD_EDDB.meta;
    return {type:'',
            name:'EDA register (EDDB) product record',
            url:e.url,retrieved:e.retrieved,
            gated:'the register shows its results only after an image-code challenge, so a reader cannot open it again without repeating that check'};
  }
  return null;
}
function rbSrcLine(k, sec){
  var s=rbSrc(k);
  if(!s) return '';
  /* the document is named in a citation span, so it takes a number and an entry
     in the reference list: a source note that names a document without citing it
     is a document the reader cannot look up from the list */
  /* the leaflet source is one record serving every product: the entry names the
     product's own leaflet, which the reference record carries, rather than the
     placeholder a shared source record has to use */
  var nm=s.name||k;
  if(k==='eda-leaflet'){
    try{ var _e=(typeof S!=='undefined'&&S&&S.id&&typeof refEntry==='function')?refEntry(S.id):null;
      if(_e&&_e.leafletName) nm=_e.leafletName; }catch(_x){}
  }
  /* a source nobody can re-check says so inside the citation, not beside it: the
     entry in the reference list is what a reader lands on, and a date printed
     next to the chip never reaches it */
  /* the date and the gate are added AFTER the short label is cut, not before:
     a generated entry carries its field list after '. As this record records
     it', and cutting the label there used to cut the date and the gate off with
     it, so a captcha-gated leaflet printed as though a reader could open it
     again. The full citation and the printed line now both carry them. */
  /* the numbered entry carries the document's own text, which can be longer than the
     label a row prints; a source that states it puts it in cite */
  var _full=(s.cite||nm)+((s.gated)?(', retrieved '+(s.retrieved||'date not recorded')+'. '+s.gated):'');
  var t=(s.type?(' \u00b7 '+s.type):'')+((s.retrieved&&!s.gated)?(' \u00b7 retrieved '+s.retrieved):'');
  /* the row prints a short label; the entry in the numbered list carries the
     full text. The pointer keeps the full citation, so nothing is minted short. */
  var _disp=String(nm).split('. As this record records it')[0];
  /* a field can name the section of the document it used: the row says which
     section, and the numbered entry keeps the document's own text, so the two
     stay one citation rather than becoming two */
  if(sec) _disp=_disp+', '+sec;
  /* one gate, said once: the register line above already prints its own gate in
     full, so the leaflet line carries its date and points at that gate instead
     of restating it. Read together, the two lines no longer look equally
     checkable. */
  if(s.gated) _disp=_disp+', retrieved '+(s.retrieved||'date not recorded')+
    '; reached only through the register\u2019s image-code check, so not independently re-checkable';
  return '<span class="rbsrcnote"><span class="cite" data-cite="'+esc(_full)+'">'+esc(_disp)+'</span>'+esc(t)+'</span>';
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
/* ONE TEMPERATURE, PRINTED ONE WAY.
   The storage lines come from different documents and different readings: the
   EDA register's own field, the record's line, a US label. The figure is each
   document's and does not move here; what moves is the glyph. The same 30 °C
   was printing as "30 C", "30°C", "30 °c" and, where the register's own field
   prints the degree sign broken, "30?" and "30 ?C". A reader comparing two
   cards should not have to work out that these are one temperature. Only the
   unit is rewritten: no number is added, changed or widened. */
function normTemp(s){
  return String(s)
    .replace(/(\d)\s*\?\s*[cC]\b/g, '$1 \u00b0C')
    .replace(/(\d)\s*\?/g, '$1 \u00b0C')
    .replace(/(\d)\s*\u00b0\s*[cC]\b/g, '$1 \u00b0C')
    .replace(/(\d)\s*[cC]\b/g, '$1 \u00b0C')
    .replace(/(\d)\s*\u00b0\s*[fF]\b/g, '$1 \u00b0F')
    .replace(/(\d)\s*[fF]\b/g, '$1 \u00b0F');
}
window.normTemp=normTemp;
/* a storage field, printed with that one form: the field is copied, so the
   stored record is untouched and only what the page prints is normalised */
function rbStorageField(label,f){
  if(!f) return '';
  var v=f.v;
  if(v==null) return rbField(label,f);
  var c={};
  Object.keys(f).forEach(function(k){ c[k]=f[k]; });
  c.v=Array.isArray(v)?v.map(function(x){ return (typeof x==='string')?normTemp(x):x; })
                      :((typeof v==='string')?normTemp(v):v);
  return rbField(label,c);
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
        /* an excipient's function is sourced to a named document (CosIng, the
           maker's page, a technical data sheet): cited, so it is numbered and
           listed, not just printed as a sentence */
        (x.fsrc?('<div class="rbfsrc"><span class="cite" data-cite="'+esc(x.fsrc)+'">'+esc(citeLabel(x.fsrc))+'</span></div>'):'')+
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
    noteHtml+(f.src?rbSrcLine(f.src,f.sec):'')+(f.src2?rbSrcLine(f.src2,f.sec2):'')+'</span></div>';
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
  /* the sentence above points at this block, so it is rendered here and not in a
     collapsed section: a pointer a reader cannot follow is worse than no pointer */
  h+=checkedElsewhereBlock(fr);
  if(fr.note) h+='<div class="rbnote">'+esc(fr.note)+'</div>';
  if(p.sourceUrl) h+='<div class="rbfoot"><a href="'+esc(p.sourceUrl)+'" target="_blank" rel="noopener">The regulator\u2019s document</a>'+
    (p.retrieved?(' \u00b7 retrieved '+esc(p.retrieved)):'')+'</div>';
  h+='</div>';
  return h;
}

/* The market checks behind a record whose product is not approved here or in the
   markets named: the card's sentence sends the reader to this block, so it is
   rendered where that sentence is, in the reference block at the top of the
   record, rather than inside a section the reader has to open to find it. One
   line per market, in the record's own words, and a market whose register could
   not be queried says so instead of claiming an absence. */
function checkedElsewhereBlock(fr){
  var c=fr&&fr.checkedElsewhere;
  if(!c) return '';
  var LAB={unitedStates:'United States',unitedKingdom:'United Kingdom',europeanUnion:'European Union',egypt:'Egypt',india:'India',canada:'Canada',australia:'Australia',japan:'Japan'};
  var ORDER=['unitedStates','unitedKingdom','europeanUnion','egypt','india'];
  var keys=[];
  ORDER.forEach(function(k){ if(c[k]) keys.push(k); });
  Object.keys(c).forEach(function(k){ if(keys.indexOf(k)<0&&c[k]&&typeof c[k]==='string') keys.push(k); });
  if(!keys.length) return '';
  var h='<div class="rbsec rbext ceblock"><div class="rbk2">Checked elsewhere</div>';
  keys.forEach(function(k){
    var lab=LAB[k]||(k.charAt(0).toUpperCase()+k.slice(1).replace(/([A-Z])/g,' $1'));
    h+='<div class="rbrow"><span class="rbk">'+esc(lab)+'</span><span class="rbv">'+esc(String(c[k]))+'</span></div>';
  });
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
    (p.route&&!/^not stated$/i.test(p.route)?('<span class="rbsep">\u00b7</span>'+esc(p.route)):'')+'</span></div>';
  h+='<div class="rbrow"><span class="rbk">Sponsor</span><span class="rbv">'+esc(p.sponsor||'not printed')+'</span></div>';
  h+='<div class="rbrow"><span class="rbk">Register</span><span class="rbv">'+esc(sup.register||'')+
    (p.registrationNumber?(' \u00b7 '+esc(p.registrationNumber)):'')+'</span></div>';
  if(p.status) h+='<div class="rbrow"><span class="rbk">Status</span><span class="rbv">'+esc(p.status)+(p.market?(' \u00b7 '+esc(p.market)):'')+'</span></div>';
  h+=rbField('Composition, as the register lists it', (fields||{}).supplementComposition);
  if(sup.note) h+='<div class="rbnote">'+esc(sup.note)+'</div>';
  h+='</div>';
  return h;
}

/* The reference file is keyed by record id, and a record renamed after the
   file was built keeps its old key: the 250 mg capsule record is
   "azithromycin-250" in the build and "azithromycin-250-capsule" in the file.
   One map, so the block and the register row read the same entry. */
var REFPROD_ALIAS={'azithromycin-250':'azithromycin-250-capsule'};
function refEntry(id){
  if(typeof REFPROD==='undefined'||!REFPROD.byId) return null;
  var e=REFPROD.byId[id];
  if(!e&&REFPROD_ALIAS[id]) e=REFPROD.byId[REFPROD_ALIAS[id]]||null;
  return e||null;
}
/* ---- the EDA register reading of 2026-12-28 --------------------------------
   build/refprod-eddb.js carries one entry per record, read from the register's
   own product page on 2026-12-28. It sits beside the earlier block rather than
   replacing it, and the page prefers it where both speak: it is the newer
   reading, and the only one that carries the two fields the originator check
   needs - the licensor holder and the registration type.

   A record can carry a state here with no entry in the earlier block (a record
   whose register product is a different dosage form has a finding, not a
   product), so both files are asked before a card says it was never looked up. */
function eddbEntry(id){
  if(typeof REFPROD_EDDB==='undefined'||!REFPROD_EDDB.byId) return null;
  var e=REFPROD_EDDB.byId[id];
  if(!e&&REFPROD_ALIAS[id]) e=REFPROD_EDDB.byId[REFPROD_ALIAS[id]]||null;
  return e||null;
}
/* "500MG", "500.000 mg", "EQ 250MG BASE", "1000.000 I.U." -> "500 mg", "250 mg",
   "1000 iu". Null where the text states no strength: the register prints
   "0.000 comb" for a combination product, which is a type code, not a strength. */
function strengthNumber(s){
  var m=String(s==null?'':s).match(/([0-9]+(?:\.[0-9]+)?)\s*(I\.?\s?U\.?|mcg|\u00b5g|mg|g)\b/i);
  if(!m) return null;
  var u=m[2].toLowerCase().replace(/[.\s]/g,'');
  if(u==='\u00b5g') u='mcg';
  return Number(m[1])+' '+u;
}
/* the strength a record is, as a comparable value. A per-gram strength is not
   compared with a milligram figure, and a combination has no single one. */
function recordStrengthNumber(a){
  if(!a) return null;
  if(a.strength&&/\//.test(String(a.strength))) return null;
  var l=strengthLabel(a);
  if(!l||/actives|not stated/i.test(l)) return null;
  return strengthNumber(l);
}
function releaseOfText(t){
  t=String(t==null?'':t);
  /* the Orange Book shortens it: "CAPSULE, DELAYED REL PELLETS" is a
     delayed-release capsule, and reading only "delayed release" called it
     immediate */
  if(/extended[\s-]?rel|prolonged|sustained|modified[\s-]?rel|\bER\b|\bXR\b|\bSR\b/i.test(t)) return 'extended';
  if(/delayed[\s-]?rel|enteric|gastro[\s-]?resistant/i.test(t)) return 'delayed';
  if(/gastro-?retentive/i.test(t)) return 'gastro-retentive';
  return 'immediate';
}
function formOfText(t){
  t=String(t==null?'':t);
  if(/capsule/i.test(t)) return 'capsule';
  if(/tablet/i.test(t)) return 'tablet';
  if(/gel\b|gel$/i.test(t)) return 'gel';
  return '';
}
/* the form this record is, read from its own title first: the record's name says
   "capsule" or "tablet" where its composition block cannot */
function ownFormWord(a){
  var n=String((a&&a.name)||'');
  if(/capsule/i.test(n)) return 'capsule';
  if(/tablet/i.test(n)) return 'tablet';
  if(/gel/i.test(n)) return 'gel';
  var f=recForm(a);
  /* a documented composition states no formula, so it states no form either:
     the reference's form is then not compared with a guess */
  return f==='docgap'?'':f;
}
/* The release type this record is, from the markers its own title carries. Null
   where the record carries none: "immediate" is the default bucket the strength
   strip groups by, not a statement the record made, and a default is not used to
   contradict a register product that says gastro-resistant. */
function ownReleaseWord(a){
  var t=String((a&&a.name)||'')+' '+(((a&&a.aliases)||[]).join(' '));
  var m=t.match(/gastro-?\s?resistant|gastro-?\s?retentive|sustained[\s-]?release|extended[\s-]?release|modified[\s-]?release|delayed[\s-]?release|prolonged[\s-]?release|enteric/i);
  if(m) return releaseOfText(m[0]);
  var c=(a&&a.capsule)||{};
  if(/sr_pellets|enteric/i.test(String(c.state||''))) return 'delayed';
  return null;
}
/* whether this record holds a formula for that form at all: a reference in a
   form the record also builds is not a different product */
function recHasForm(a,form){
  if(!a||!form) return false;
  if(form==='gel') return !!a.gel;
  if(form==='capsule'){
    var c=a.capsule||{};
    return !!(c.primary||c.state==='full'||c.state==='qualitative'||c.state==='sr_pellets'||c.state==='softgel'||c.state==='brands_only');
  }
  if(form==='tablet') return !!((a.formula&&a.formula.length)||a.tw);
  return false;
}
/* Does the register product this card carries match the record's own strength,
   release type and form? Returns ok:true, ok:false with the reasons in words, or
   ok:null where the record states no single strength and no comparison is
   possible. The card prints the reasons verbatim, so a mismatch can never be
   read as the record's reference. */
function edaFit(a,e){
  if(!e||!e.reg) return {ok:null,why:[]};
  var recS=recordStrengthNumber(a), candS=strengthNumber(e.strength);
  var recR=ownReleaseWord(a), candR=releaseOfText(e.form);
  var recF=ownFormWord(a), candF=formOfText(e.form);
  var why=[];
  if(recS&&candS&&recS!==candS) why.push('The register record at this strength is '+candS+', and this record is '+recS+'.');
  if(recR&&recR!==candR) why.push('The register record is '+candR+'-release, and this record is '+recR+'-release.');
  if(recF&&candF&&recF!==candF&&!recHasForm(a,candF)) why.push('The register record is a '+candF+', and this record holds no '+candF+' formula.');
  if(!why.length) return {ok:true,why:[]};
  return {ok:false,why:why};
}
/* The Orange Book entry, read the same way. The two shapes in this build differ:
   the Orange Book block carries one row per strength (str[]), and the reference
   block's own summary carries a single strength and dosage form. */
function usCandidates(u){
  var out=[];
  if(u&&u.str&&u.str.length){
    u.str.forEach(function(s){ out.push({s:s.s,df:s.df||u.df||''}); });
  } else if(u&&(u.strength||u.dfRoute||u.df)){
    out.push({s:u.strength||'',df:u.dfRoute||u.df||''});
  }
  return out;
}
function usFit(a,u){
  var cands=usCandidates(u);
  var recS=recordStrengthNumber(a);
  var recR=ownReleaseWord(a);
  var recF=ownFormWord(a);
  var strengths=cands.map(function(c){ return strengthNumber(c.s); }).filter(Boolean);
  var candForm=formOfText((u&&(u.dfRoute||u.df))||'');
  var candRel=releaseOfText((u&&(u.dfRoute||u.df))||'');
  /* nothing to compare against: an entry that names no strength and no form is
     not evidence either way */
  if(!cands.length){
    return {ok:null,recStrength:recS,recRelease:recR,recForm:recF,strengths:strengths,candForm:candForm,candRelease:candRel};
  }
  if(!recS){
    return {ok:null,recStrength:null,recRelease:recR,recForm:recF,strengths:strengths,candForm:candForm,candRelease:candRel};
  }
  var sOk=strengths.length?(strengths.indexOf(recS)>=0):null;
  var relOk=recR?cands.some(function(c){ return releaseOfText(c.df)===recR; }):null;
  var fOk=recF?cands.some(function(c){ return formOfText(c.df)===recF; }):null;
  var ok=(sOk!==false)&&(relOk!==false)&&(fOk!==false||recHasForm(a,formOfText(cands[0]&&cands[0].df)));
  return {ok:ok,strengthOk:sOk,releaseOk:relOk,formOk:fOk,recStrength:recS,recRelease:recR,recForm:recF,
          strengths:strengths,candForm:candForm,candRelease:candRel};
}
/* why the listing is not this record's reference, in one clause */
function usMismatchWords(fit){
  var bits=[];
  if(!fit.recStrength) bits.push('this record states no single strength, so the listing is not compared with it');
  else if(fit.strengthOk===false) bits.push('a different strength ('+(fit.strengths.join(', ')||'none listed')+' against this record\u2019s '+fit.recStrength+')');
  if(fit.releaseOk===false) bits.push('a different release type ('+fit.candRelease+' against '+fit.recRelease+')');
  /* the record states no release type, so it is not contradicted; the listing's
     own release is still printed, because it is part of why it is not this
     record's product */
  else if(fit.releaseOk===null&&fit.candRelease&&fit.candRelease!=='immediate') bits.push((/^[aeiou]/.test(fit.candRelease)?'an ':'a ')+fit.candRelease+'-release listing, where this record states no release type');
  if(fit.formOk===false) bits.push('a different dosage form ('+(fit.candForm||'not stated')+' against '+fit.recForm+')');
  return bits.join(', and ');
}
/* the product as the two readings together show it: the register record where it
   speaks, the earlier reading where it is silent, each field keeping its source */
function edaProduct(ref,e){
  var eda=(ref&&ref.eda)||{};
  var lic=[];
  if(e&&e.chain){
    e.chain.forEach(function(c){
      if(/licensor/i.test(String(c.role||''))) lic.push(c.name+(c.country?(' ('+c.country+')'):''));
    });
  }
  if(!lic.length&&eda.licensor) lic=eda.licensor.slice();
  var mkt=[];
  if(e&&e.mkt) mkt=[e.mkt,e.mktType,e.licence].filter(Boolean);
  else if(eda.mktStatus) mkt=eda.mktStatus.slice();
  var strength=(e&&e.strength)?String(e.strength):String(eda.strength||'');
  if(/^0(\.0+)?\s*comb$/i.test(strength)) strength='';
  return {
    trade:(e&&e.trade)||eda.trade||'',
    strength:strength,
    form:(e&&e.form)||eda.dosageForm||'',
    route:(e&&e.route)||eda.route||'',
    reg:(e&&e.reg)||eda.reg||'',
    regType:(e&&e.regType)||eda.regType||'',
    applicant:(e&&e.applicant)||eda.manufacturer||eda.applicant||'',
    licensor:lic,
    chain:(e&&e.chain)||null,
    mkt:mkt,
    shelf:(e&&e.shelf)||'',
    storage:(e&&e.storage)||null,
    physical:(e&&e.physical)||'',
    pack:(e&&e.pack)||'',
    orig:(e&&e.orig)||null,
    retrieved:(e&&e.retrieved)||(ref&&ref.retrieved)||'',
    register:!!(e&&e.reg)
  };
}
/* The originator product outside Egypt, for a record the Egyptian register does
   not establish one for. His rule: if there is no originator in Egypt, look
   outside Egypt, and print which authority and which country it comes from so a
   US listing is never read as an Egyptian one. */
function foreignEntry(id){
  if(typeof REFPROD_FOREIGN==='undefined'||!REFPROD_FOREIGN.byId) return null;
  return REFPROD_FOREIGN.byId[id]||null;
}
function rbForeignRef(a,fe){
  if(!fe) return '';
  var h='<div class="rbsec rbeforeign"><div class="rbk2">Reference product outside Egypt \u2014 '+
    esc(fe.authority)+(fe.country?(', '+esc(fe.country)):'')+'</div>';
  h+='<div class="rbsrcnote">'+esc(fe.register||'')+(fe.retrieved?(', read '+esc(fe.retrieved)):'')+rbSrcLine(fe.src)+'</div>';
  h+=rbRow('Product',esc(fe.trade||'')+(fe.appl?(' \u00b7 '+esc(fe.appl)):''));
  h+=rbRow('Strength and form',esc(fe.strength||'')+(fe.form?(' \u00b7 '+esc(fe.form)):'')+(fe.route?(', '+esc(fe.route)):''));
  if(fe.status) h+=rbRow('Status on that register',esc(fe.status));
  if(fe.match) h+=rbRow('Compared with this record',esc(fe.match));
  h+='<div class="rbnote">Approved by '+esc(fe.authority)+' for '+esc(fe.country||'that market')+
     '. This is not an Egyptian registration and says nothing about availability in Egypt.</div>';
  h+='</div>';
  return h;
}
function rbRow(k,v){
  return '<div class="rbrow"><span class="rbk">'+esc(k)+'</span><span class="rbv">'+v+'</span></div>';
}
/* the registration chain, one row per role, in the register's own order */
function rbChainRows(chain){
  var order=[],by={};
  (chain||[]).forEach(function(c){
    var r=String(c.role||'');
    if(!by[r]){ by[r]=[]; order.push(r); }
    by[r].push(c.name+(c.country?(' ('+c.country+')'):''));
  });
  return order.map(function(r){ return rbRow(r,esc(by[r].join('; '))); }).join('');
}
/* The register record of this product, printed first: it is the product's own
   document, and the originator check is made on two of its fields. A field the
   record leaves empty is printed as not stated; nothing is filled in from
   another database. No EDA database carries a dissolution method, so the line
   says that rather than printing one. */
function rbEdaSection(a,p,isOrig){
  if(!p||!p.register) return '';
  var src=rbSrcLine('eddb-register');
  var h='<div class="rbsec rbeda"><div class="rbk2">'+
    (isOrig?'The EDA register record':'What the EDA register holds at this strength, which is not the originator')+'</div>';
  /* one citation for the section: every row under it is that one record, and the
     row that carries the storage line does not need to cite it a second time */
  if(src) h+='<div class="rbsrcnote">'+src+'</div>';
  h+=rbRow('Registration',esc(p.reg)+(p.regType?(' \u00b7 '+esc(p.regType)):'')+' \u00b7 Egypt');
  if(p.applicant) h+=rbRow('Applicant',esc(p.applicant));
  h+=rbChainRows(p.chain);
  if(p.mkt&&p.mkt.length) h+=rbRow('Marketing status',esc(p.mkt.join(' \u00b7 ')));
  if(p.shelf) h+=rbRow('Shelf life',esc(p.shelf));
  h+=rbStorageField('Storage, the product\u2019s own record',{v:p.storage?p.storage.v:null,
    reason:p.storage?p.storage.reason:'the register record prints no storage field'});
  if(p.physical) h+=rbRow('Physical',esc(p.physical));
  if(p.pack) h+=rbRow('Packaging',esc(p.pack));
  h+=rbRow('Dissolution','<span class="rbnull">Not stated. No EDA database carries a dissolution method, so none is printed for this product.</span>');
  h+='</div>';
  return h;
}
/* ---- THE BRAND'S CARD -------------------------------------------------------
   What the reference product is, in one small card under the product line: the
excipients by name, the product's own description, its storage and its
dissolution method, with the EDA record number as the source line.
   Nothing here is fetched and nothing new is claimed. Every line is a field the
block already prints further down, read from the same object, so the card and
the block cannot disagree. A field the record does not establish says so in the
block's own words, with its reason, rather than going blank.
   The source line names the EDA record number and carries the register document's
number rather than minting one: the card sits above the block's own citation of
that document, so a pointer here would put the register first in the numbered
list and renumber every entry after it on 29 cards. The number is copied from the
block's pointer (data-cite-after), so the list keeps the order it had. */
function rbbVal(v){
  if(v==null) return '';
  if(typeof v==='string'||typeof v==='number') return esc(String(v));
  if(Array.isArray(v)) return esc(v.map(function(x){ return (x&&x.n)?x.n:String(x); }).join(' \u00b7 '));
  if(typeof v==='object'){
    if(v.text) return esc(String(v.text));
    var out=[];
    Object.keys(v).forEach(function(k){
      if(v[k]==null||v[k]==='') return;
      out.push('<span class="rbbkv"><i>'+esc(String(k).toUpperCase())+'</i> '+esc(String(v[k]))+'</span>');
    });
    return out.join('<br>');
  }
  return esc(String(v));
}
/* the register document's full citation, exactly as rbSrcLine mints it: one
   string, so the card's pointer and the block's pointer are one entry */
function rbRegFullCite(){
  var s=rbSrc('eddb-register');
  if(!s) return '';
  return (s.cite||s.name||'EDA register')+((s.gated)?(', retrieved '+(s.retrieved||'date not recorded')+'. '+s.gated):'');
}
function rbBrandCard(a,p,f){
  if(!p||!p.register) return '';
  f=f||{};
  var rows=[];
  /* excipients, by name: the leaflet prints no amounts, so neither does this */
  var comp=f.qualitativeComposition||{};
  var names=(comp.v&&comp.v.length)?comp.v.map(function(x){ return (x&&x.n)?String(x.n):(x?String(x):''); }).filter(Boolean):[];
  if(names.length) rows.push({k:'Excipients',v:esc(names.join(' \u00b7 ')),n:'names only; the leaflet prints no quantities'});
  else rows.push({k:'Excipients',v:'<span class="rbnull">Not established. '+esc(comp.reason||'no source states the composition')+'</span>'});
  /* the product's own description, from the register first: it is the product's
     record, and the record's own line is printed when the register has none */
  var desc='',dn='';
  if(p.physical){ desc=esc(String(p.physical)); dn='as the register record prints it'; }
  else if(f.physical&&f.physical.v){ desc=rbbVal(f.physical.v); dn='as this record holds it'; }
  else desc='<span class="rbnull">Not established. '+esc((f.physical&&f.physical.reason)||'no source states it')+'</span>';
  rows.push({k:'Description',v:desc,n:dn});
  /* storage: the product's own record first, then the record's line, each
     saying which of the two it is */
  var st='',sn='';
  if(p.storage&&p.storage.v){ st=esc(normTemp(String(p.storage.v))); sn='the register record\u2019s own line'; }
  else if(f.storage&&f.storage.v){ st=esc(normTemp(String(f.storage.v))); sn='as this record holds it'; }
  else st='<span class="rbnull">Not established. '+esc((p.storage&&p.storage.reason)||(f.storage&&f.storage.reason)||'no source states it')+'</span>';
  rows.push({k:'Storage',v:st,n:sn});
  /* the dissolution method: the record's, and where it holds none the block's
     own sentence about the register, not a blank */
  var dis='',din='';
  if(f.dissolution&&f.dissolution.v){ dis=rbbVal(f.dissolution.v); din='as this record holds it'; }
  else dis='<span class="rbnull">Not stated. No EDA database carries a dissolution method, so none is printed for this product.</span>';
  rows.push({k:'Dissolution method',v:dis,n:din});
  var h='<div class="rbbcard" id="rbBrandCard" data-rbbcard="1" hidden>';
  rows.forEach(function(r){
    h+='<div class="rbbrow"><span class="rbbk">'+esc(r.k)+'</span><span class="rbbv">'+r.v+
       (r.n?(' <span class="rbbnote">'+esc(r.n)+'</span>'):'')+'</span></div>';
  });
  var cite=rbRegFullCite();
  h+='<div class="rbbfoot"><b>EDA record '+esc(p.reg)+'</b>'+
     (cite?('<span class="rbsep">\u00b7</span><span class="cite" data-cite-after="'+esc(cite)+'">the register reading</span>'):'')+
     (p.retrieved?(' <span class="rbbwhen">retrieved '+esc(p.retrieved)+'</span>'):'')+'</div>';
  h+='<button type="button" class="rbbjump" data-rbjump="1">Open in References &amp; Source Records</button>';
  h+='</div>';
  return h;
}
/* the card's second control: the tab that holds the numbered list, scrolled to
   the register's own entry. The list is rebuilt on every render and its numbers
   move from card to card, so the entry is found by the words it prints. */
function rbJumpToSource(){
  if(typeof mdGoTab!=='function') return;
  var host=mdGoTab('References & Source Records');
  if(!host) return;
  /* THE SCROLL MOVES WHATEVER IS SCROLLING, AND THE ENTRY HAS TO BE LAID OUT
     BEFORE IT CAN BE SCROLLED TO. On a wide screen the card scrolls inside the
     right pane and the window does not move at all, so a jump written for the
     window leaves the reader at the top of a list they cannot see the entry in;
     _scrollToEl is the page's own pane-aware scroller. The numbered list also
     sits inside a section that is closed on arrival, and a closed section has no
     height to scroll to, so the section is opened first and the scroll follows
     the layout it makes. */
  var findEntry=function(){
    var pan=host.querySelector('.mdpanel[data-tab="References & Source Records"]');
    if(!pan) return null;
    var hit=null;
    Array.prototype.forEach.call(pan.querySelectorAll('ol.reflist > li'),function(li){
      if(hit) return;
      if(/EDDB|EDA register/i.test(String(li.textContent||''))) hit=li;
    });
    return hit||pan.querySelector('.refnumhead')||pan;
  };
  var openSection=function(t){
    var d=t&&t.closest?t.closest('details'):null;
    while(d){
      d.setAttribute('open','');
      var up=d.parentElement;
      d=up&&up.closest?up.closest('details'):null;
    }
  };
  var land=function(){
    try{
      var t=findEntry(); if(!t) return;
      openSection(t);
      setTimeout(function(){
        try{
          if(typeof _scrollToEl==='function') _scrollToEl(t,130);
          else if(typeof mdGoTo==='function') mdGoTo(t);
          t.classList.add('flash');
          setTimeout(function(){ try{ t.classList.remove('flash'); }catch(e){} },2600);
        }catch(e){}
      },70);
    }catch(e){}
  };
  setTimeout(land,220);
  /* the panel is still laying itself out when the tab opens, so one correction
     after it settles, and only when the entry is not in view */
  setTimeout(function(){
    try{
      var t=findEntry(); if(!t) return;
      var r=t.getBoundingClientRect();
      var pane=document.querySelector('.paneR');
      var box=pane?pane.getBoundingClientRect():{top:0,bottom:window.innerHeight};
      if(r.top<box.top+8||r.top>box.bottom-140) land();
    }catch(e){}
  },900);
}
window.rbJumpToSource=rbJumpToSource;
/* A record with no entry has to say why in words. Either the register lookup
   was made for a sibling form and not for this one, or none was made at all:
   a blank would read as "not registered", which is a different claim. */
function refNoEntryWhy(a){
  var sib=null;
  try{
    apiSiblingsAnyForm(a).forEach(function(x){
      if(sib) return;
      var e=refEntry(x.id)||eddbEntry(x.id);
      if(e&&(e.reg||e.trade)) sib=e;
    });
  }catch(e){}
  if(sib){
    var f=String(sib.form||'').toLowerCase();
    var st=String(sib.strength||'').replace(/\.?0+\s*mg/i,' mg').trim();
    return 'No register lookup has been made for this record. The lookup on file covers '+
      (f?('the '+f):'another form of the same substance')+(st?(' at '+st):'')+
      ', not this record, so this record has no reference product of its own yet.';
  }
  return 'No register lookup has been made for this record yet, so there is no reference product to compare it against.';
}
/* The conflict list belongs to the reference block, not to one branch of it.
   A record whose reference product sits outside Egypt, or which has none,
   carries the same conflictState and the same conflicts as one registered
   here, and the heading that names them used to be printed only on the
   Egyptian branch: refBlock() returned before it. One builder, called from
   both branches, so the state a record carries always reaches the card. */
function rbConflictBlock(ref){
  if(!ref||!ref.conflicts||!ref.conflicts.length) return '';
  /* the heading follows the list it heads: a fixed "Two sources, both
     recorded" sat above a list whose only entry began "None", so the card
     contradicted itself in two lines. An entry that starts with None is a
     checked-and-agreed note, not a disagreement. */
  var _realConf=ref.conflicts.filter(function(c){ return !/^\s*none\b/i.test(String(c)); });
  /* the heading is read off the list, not fixed above it: a list whose entries
     all say one source per field was headed "No conflict between the sources",
     which claims a comparison that never happened */
  var _cstate=ref.conflictState||(_realConf.length?'disagree':'one-source');
  var _chead={disagree:'Sources that disagree, both recorded',
              agree:'Two sources for the active levels, and they agree',
              'one-source':'One source per field: nothing was compared',
              unchecked:'Not checked against a second source'}[_cstate]||'Sources, as they stand';
  return '<div class="rbsec rbconf" data-cstate="'+esc(_cstate)+'"><div class="rbk2">'+esc(_chead)+'</div><ul>'+
    ref.conflicts.map(function(c){ return '<li>'+esc(String(c))+'</li>'; }).join('')+'</ul></div>';
}
/* Which register tab a lookup used. The register splits its products over seven
   tabs and opens on Human Pharmaceutical, so a search on one tab says nothing
   about the other six: a biological filed under Biological returns "No Data
   Found" on the Human Pharmaceutical tab, and that empty answer is not evidence
   about the product. A record marked foreign_reference or none therefore prints
   the tab or tabs its lookup searched, or says that it did not record one. */
function rbTabs(eda){
  if(!eda) return '';
  var t=eda.tabs;
  var head='<div class="rbrow"><span class="rbk">Register tabs searched</span><span class="rbv">';
  if(t&&t.length){
    return head+esc(t.join(' \u00b7 '))+(eda.tabsNote?(' <span class="rbnull">'+esc(eda.tabsNote)+'</span>'):'')+'</span></div>';
  }
  return head+'<span class="rbnull">Not recorded for this lookup. The register splits products over seven tabs (Human Pharmaceutical, Biological, Herbal Medicine, Veterinary, Biocides, Cosmetics, Complementary) and this lookup did not record which it used.</span></span></div>';
}
/* The reference product, in one line on the face of the card, for the records
   that have none. The block that carries the register reading sits inside the
   Composition panel's collapsed Product & Market Information section, so a
   reader meeting the card saw nothing about a reference product at all.
   Two states, two claims: a register that was searched and came back empty is a
   finding and carries its date; a register nobody searched is not a finding,
   and prints no date. A record whose reference exists (found here, or approved
   outside Egypt) gets no line: its block states it. */
/* where a record's reference stands, from the two files together */
function refStateOf(id){
  var r=refEntry(id), e=eddbEntry(id);
  var st=(e&&e.state)||(r?String(r.state||(r.ref&&r.ref.eda&&r.ref.eda.state)||''):'');
  return {base:r,eddb:e,state:st||((r||e)?'found':'')};
}
/* The reference product, in one line on the face of the card. The block that
   carries the register reading sits inside the Composition panel's collapsed
   Product & Market Information section, so a reader meeting the card would see
   nothing about a reference product at all. Three claims, three lines: a
   register that was searched and came back empty is a finding and carries its
   date; a register nobody searched is not a finding, and prints no date; and a
   register record whose two originator fields do not establish the originator is
   said plainly, because the brand name alone must never carry that claim. */
function refFaceLine(a){
  if(!a||typeof REFPROD==='undefined'||!REFPROD.byId) return '';
  var s=refStateOf(a.id), r=s.base, e=s.eddb;
  var when=(e&&e.retrieved)||(r&&r.ref&&r.ref.retrieved)||(r&&r.retrieved)||'';
  if(!r&&!e){
    return '<b>No reference product</b> on file for this active and strength. The EDA register has not been searched for this record, so this is not a finding that none exists.';
  }
  if(s.state==='not_in_register'){
    return '<b>No EDA register record</b> for this product: the register was searched'+(when?(' on '+esc(when)):'')+
      ' by trade name, by generic name and by the registration number this card used to carry, and holds no semaglutide product. This card prints no Egyptian registration for it.';
  }
  if(s.state==='none'){
    var f=(e&&e.finding)||'';
    if(f) return '<b>No reference product</b> for this record. '+esc(f);
    return '<b>No reference product</b> was found in Egypt or outside it for this active and strength.'
      +(when?(' EDA register searched '+esc(when)+'.'):'');
  }
  var o=e&&e.orig;
  var fe=foreignEntry(a.id);
  if(fe&&o&&o.verdict&&o.verdict!=='originator'){
    return '<b>No originator reference product in Egypt</b> for this record: the EDA record is a '+
      esc(String(e.regType||'').toLowerCase())+' registration, so it is not the originator brand. '+
      'The originator product approved outside Egypt ('+esc(fe.authority)+', '+esc(fe.country||'')+') is printed in the reference block.';
  }
  if(fe&&(!o||!o.verdict||o.verdict!=='originator')){
    return '<b>No EDA register record</b> for this product. The originator product approved outside Egypt ('+
      esc(fe.authority)+', '+esc(fe.country||'')+') is printed in the reference block.';
  }
  if(o&&o.verdict&&o.verdict!=='originator'){
    if(o.verdict==='not_originator'){
      return '<b>No originator reference product</b> is established for this record: the EDA record is a '+
        esc(String(e.regType||'').toLowerCase())+' registration, licensed to '+esc((o.licensor||'a local company'))+
        ', so it is not the originator brand whatever the trade name says.';
    }
    return '<b>No originator reference product</b> is established for this record: the licensor holder and the registration type on the EDA record do not establish one.';
  }
  return '';
}
function refBlock(a){
  if(!a||typeof REFPROD==='undefined'||!REFPROD.byId) return '';
  var s=refStateOf(a.id), r=s.base, e=s.eddb;
  var m=REFPROD.meta||{};
  if(!r&&!e){
    return '<div class="refblock" data-ref="unlooked"><div class="rbhead"><span class="rblab">Reference product</span>'+
      /* this branch is a card that was never looked up: printing the file's own
         generation date as a retrieval claimed a reading this card never made */
      '<span class="rbsrc">EDA register. This card was not looked up individually, so no retrieval date is printed here'+(m.generated?(', and the file behind this page was generated on '+esc(m.generated)):'')+'. The register shows its results only after an image-code challenge, so a reading is taken by hand; re-checking means repeating the search.</span></div>'+
      '<div class="rbmsg">'+esc(refNoEntryWhy(a))+'</div></div>';
  }
  var ref=(r&&r.ref)||{};
  var eda=ref.eda||{};
  var state=s.state;
  var when=(e&&e.retrieved)||ref.retrieved||(r&&r.retrieved)||'';
  /* a per-card retrieval, never the file's generation date: a card that holds no
     reading of its own prints no date rather than borrowing the file's */
  var headSrc='EDA register'+(when?(', retrieved '+esc(when)):'')+'. The register shows its results only after an image-code challenge, so this is a single reading taken by hand; re-checking means repeating the search.';
  var h='<div class="refblock" data-ref="'+esc(state)+'">';

  if(state!=='found'){
    var finding=(e&&e.finding)||(r&&r.finding)||eda.finding||'';
    var corr=(e&&e.correction)||(r&&r.correction)||ref.correction||'';
    var fr=ref.foreignRef, sup=ref.supplementRef, ff=ref.fields||{};
    var msgUsedFinding=false;
    var lab={none:'Reference product: none found','not_in_register':'Reference product: no register record',foreign_reference:'Reference product'}[state]||'Reference product';
    h+='<div class="rbhead"><span class="rblab">'+esc(lab)+'</span><span class="rbsrc">'+headSrc+'</span></div>';
    if(state==='foreign_reference'){
      h+='<div class="rbmsg">No originator product is registered in Egypt at this strength. The reference below is approved by a regulator outside Egypt and is marked as such: it is not an Egyptian registration.</div>';
    } else if(state==='not_in_register'){
      h+='<div class="rbmsg"><b>No EDA register record.</b> The register holds no record of this product, so this card prints no Egyptian registration for it. '+
        (foreignEntry(a.id)?'The originator product approved outside Egypt is printed below.':'What the register was asked, and what it answered, is below.')+'</div>';
    } else if(e&&e.state==='none'&&finding){
      /* a finding written for this record says what it found, and the card
         prints it rather than a blanket sentence about every market */
      h+='<div class="rbmsg">'+esc(finding)+'</div>';
      msgUsedFinding=true;
    } else {
      h+='<div class="rbmsg">No reference product was found in Egypt or outside it at this record\u2019s strength, so this record has none to compare against.</div>';
    }
    if(finding&&!msgUsedFinding) h+='<details class="rbdet"><summary class="rbsum">What the search returned</summary>'+
      '<div class="rbsec"><div class="rbtxt">'+esc(finding)+'</div>'+
      /* a search result can name the products the file does hold. Where the
         record has none, that sentence says in words that they are not it, so a
         named brand cannot be read as this record's reference */
      (state==='none'&&!(e&&e.state==='none')?'<div class="rbnote">Any product named above is what the file holds for a different strength, dosage form or release type. None of them is this record\u2019s reference.</div>':'')+
      (eda.src?rbSrcLine(eda.src):'')+'</div></details>';
    if(r&&state!=='not_in_register') h+='<div class="rbsec">'+rbTabs(eda)+'</div>';
    if(fr) h+=rbForeign(fr);
    if(sup) h+=rbSupplement(sup, ff);
    /* no originator in Egypt: the one approved outside it, with its authority */
    h+=rbForeignRef(a,foreignEntry(a.id));
    if(fr||sup){
      h+='<details class="rbdet"><summary class="rbsum">What the reference states</summary><div class="rbsec">';
      h+=rbField('Composition',ff.qualitativeComposition);
      h+=rbField('Physical',ff.physical);
      h+=rbField('Form and route',ff.dosageFormRoute);
      h+=rbField('Strengths',ff.availableStrengths);
      h+=rbField('Packaging',ff.packaging);
      h+=rbField('Shelf life',ff.shelfLife);
      h+=rbStorageField('Storage',ff.storage);
      h+=rbField('Dissolution',ff.dissolution);
      if(ff.labData&&ff.labData.v!=null) h+=rbField('Lab data',ff.labData);
      h+='</div></details>';
    }
    /* a sentence the record used to carry, with why it changed: kept out of the
       conflict list, which names two sources that disagree and what disagreed */
    if(corr) h+='<div class="rbsec rbcorr"><div class="rbk2">What this card said before, and why it changed</div><div class="rbtxt">'+esc(corr)+'</div></div>';
    /* what the older block carried for a registration the register does not
       hold is not printed as current: the correction above says what changed */
    if(state!=='not_in_register'){
      h+=rbConflictBlock(ref);
      if(r&&r.caution) h+='<div class="rbnote">'+esc(r.caution)+'</div>';
      if(r&&r.excipNote) h+='<div class="rbnote">'+esc(r.excipNote)+'</div>';
    }
    h+='</div>';
    return h;
  }

  var us=ref.usRld||{};
  var f=ref.fields||{};
  var p=edaProduct(ref,e);
  var orig=p.orig;
  var isOrig=!orig||orig.verdict==='originator';
  var fit=edaFit(a,e);
  var comp=(f.qualitativeComposition&&f.qualitativeComposition.v)||null;
  var nExc=Array.isArray(comp)?comp.length:0;

  /* THE HEADING AGREES WITH THE BLOCK UNDER IT. A block that names a product at
     this strength and heads itself "not established" reads as two statements
     about one record: the originator check can fail while the register still
     holds a product at this strength, and then the heading says which of the
     two it is rather than denying both. */
  var _rbHasProduct=!!(p.trade||p.register);
  h+='<div class="rbhead"><span class="rblab">'+(isOrig?'Reference product':(_rbHasProduct?'Reference product: originator not confirmed in Egypt':'Reference product: not established'))+'</span><span class="rbsrc">'+headSrc+'</span></div>';
  /* the originator claim, and where it comes from: two fields of the register
     record, never the trade name. A record that fails it says so before the
     product is named, so the name cannot be read as the claim. */
  var fref=foreignEntry(a.id);
  if(orig&&!isOrig){
    h+='<div class="rbwarn" data-orig="'+esc(orig.verdict)+'"><b>No originator brand is established for this record in Egypt.</b> '+esc(orig.why)+' '+
      (fref?'The originator product approved outside Egypt is printed below, with its authority and country. The register record above it is the Egyptian record, not the originator.'
           :'The register record is printed below, marked as not the originator; nothing else is put in its place.')+'</div>';
  }
  if(fit.ok===false){
    h+='<div class="rbwarn" data-orig="mismatch"><b>This register product is not this record\u2019s reference.</b> '+esc(fit.why.join(' '))+'</div>';
  }
  /* THE BRAND IS THE CONTROL, AND IT OPENS A CARD, NOT A LINK.
     The register record holds four facts a formulator compares against - the
excipients by name, the product's own description, its storage and its
dissolution - and they sat three scrolls down inside the block. The brand now
opens them in one small card under the product line. It is a span with
role=button rather than a <button> for one reason: the printed sheets skip every
BUTTON element (build/studio.js sheetSkip), so a real button here would take the
brand's own words off the brief. The cue is a ::after +/\u2212, the same one the
"What it contains" expander uses, so it reads as expand and never as navigate:
the EDA serves no shareable record address, and a link would be a dead end.
     A record with no register record keeps the block exactly as it was: there
is no EDA record number to name as the card's source. */
  var _brand=p.trade||a.name||a.id;
  var _brandHtml=p.register
    ?('<b><span class="rbbrand" role="button" tabindex="0" data-rbbrand="1" aria-expanded="false" aria-controls="rbBrandCard" title="What this reference product is">'+esc(_brand)+'</span></b>')
    :('<b>'+esc(_brand)+'</b>');
  var line=_brandHtml+
    (p.strength?('<span class="rbsep">\u00b7</span>'+esc(p.strength)):'')+
    (p.form?('<span class="rbsep">\u00b7</span>'+esc(p.form)):'')+
    (p.route?('<span class="rbsep">\u00b7</span>'+esc(p.route)):'')+
    (isOrig&&orig?'<span class="rbstat">originator brand</span>':'');
  /* the product line and the count are information; the expander is the only
     control. They used to sit together inside the summary, so the count was
     part of the button: clicking it opened the list, and a screen reader read
     "8 excipients named" as part of the control's name. The count is a span and
     the expander is a button with aria-expanded, so only the button is
     focusable and only the button opens the panel. */
  h+='<div class="rbtopline"><span class="rbtop">'+line+
     (nExc?('<span class="rbsep">\u00b7</span><span class="rbmore">'+nExc+' excipients named</span>'):'')+
     '</span><button type="button" class="rbopen" aria-expanded="false" aria-controls="rbContains">What it contains</button></div>';
  h+=rbBrandCard(a,p,f);
  /* A PRODUCT NOTE THE BLOCK CARRIES: what the register holds at this strength
     when it is not the product this card's composition comes from. Printed
     under the product line, so the name cannot be read as the record's own
     product without the sentence that says which product it is. */
  if(r&&r.productNote) h+='<div class="rbnote" data-productnote="1">'+esc(r.productNote)+'</div>';
  h+='<div class="rbsec" id="rbContains" hidden>';
  h+=rbField('Composition',f.qualitativeComposition);
  h+='</div>';
  h+=rbEdaSection(a,p,isOrig);
  if(!isOrig) h+=rbForeignRef(a,fref);
  /* what this record holds for the active, kept apart from the product's own
     record: the storage line here is the record's, the one above is the
     product's, and each is printed with its own source */
  h+='<div class="rbsec"><div class="rbk2">What this record holds for the active</div>';
  h+=rbField('Strengths',f.availableStrengths);
  if(!p.register){
    h+=rbField('Physical',f.physical);
    h+=rbField('Form and route',f.dosageFormRoute);
    h+=rbField('Packaging',f.packaging);
    h+=rbField('Shelf life',f.shelfLife);
  }
  h+=rbStorageField('Storage, as this record holds it',f.storage);
  h+=rbField('Dissolution, as this record holds it',f.dissolution);
  if(f.labData&&f.labData.v!=null) h+=rbField('Lab data',f.labData);
  h+='</div>';
  /* the US listing, after the Egyptian one and never in its place: where it does
     not match this record it is headed as what it is and says why */
  if(us&&us.state==='found'){
    var ufit=usFit(a,us);
    h+='<div class="rbsec"><div class="rbk2">'+
      (ufit.ok===true?'US reference listed drug':(ufit.ok===false?'US Orange Book entry, not this record\u2019s reference':'US Orange Book entry for this ingredient'))+'</div>';
    h+=rbRow('Product',esc(us.trade||'')+(us.applNo?(' \u00b7 '+esc(us.applType||'')+esc(us.applNo)):'')+
      (us.strength?(' \u00b7 '+esc(us.strength)):'')+(us.dfRoute?(' \u00b7 '+esc(us.dfRoute)):''));
    if(ufit.ok!==true) h+='<div class="rbnote"><b>Not this record\u2019s reference:</b> '+esc(usMismatchWords(ufit))+'.</div>';
    if(us.note) h+='<div class="rbnote">'+esc(us.note)+'</div>';
    h+='<div class="rbsrcnote">'+rbSrcLine(us.src||'ob')+'</div>';
    h+='</div>';
  }
  var corr=ref.correction||(r&&r.correction);
  /* a sentence the record used to carry, with why it changed: kept out of the
     conflict list, which names two sources that disagree and what disagreed */
  if(corr) h+='<div class="rbsec rbcorr"><div class="rbk2">What this card said before, and why it changed</div><div class="rbtxt">'+esc(corr)+'</div></div>';
  h+=rbConflictBlock(ref);
  var _pe=r;
  if(_pe&&(_pe.leaflet||_pe.retrieved||_pe.excipNote)){
    h+='<div class="rbsec"><div class="rbk2">Where these figures come from</div>';
    if(_pe.leaflet) h+='<div class="rbrow"><span class="rbk">Leaflet</span><span class="rbv"><a href="'+esc(_pe.leaflet)+'" target="_blank" rel="noopener">the EDA-approved leaflet</a>'+(_pe.retrieved?(' \u00b7 retrieved '+esc(_pe.retrieved)):'')+
      /* THE LINK OPENS OVER HTTP, AND THE READER IS TOLD WHY.
         The EDA serves its leaflets from a bare address whose certificate does
         not name that address, so the https form stops at a browser warning and
         the document never opens. Changing the scheme silently would leave a
         reader who notices http wondering what else changed, so the reason sits
         beside the link, in the same row. */
      (/^http:\/\//i.test(String(_pe.leaflet||''))?' <span class="tcite" data-httpwhy="1">opens over http: the EDA server\u2019s certificate does not match its address</span>':'')+'</span></div>';
    if(_pe.excipNote) h+='<div class="rbrow"><span class="rbk">Excipients</span><span class="rbv">'+esc(_pe.excipNote)+'</span></div>';
    h+='</div>';
  }
  if(r&&!p.register) h+='<div class="rbsec">'+rbTabs(ref.eda)+'</div>';
  if(r&&r.caution) h+='<div class="rbnote">'+esc(r.caution)+'</div>';
  h+='<div class="rbfoot">'+(_pe&&_pe.leaflet?'<a href="'+esc(_pe.leaflet)+'" target="_blank" rel="noopener">Leaflet PDF</a> \u00b7 ':'')+'retrieved '+esc(when)+'</div>';
  h+='</div>';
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
/* ---- one pass over the panels the tab classifier built ----
   Three faults the tabs shared, found by walking every tab on every record:
   a drawer with nothing in it, one fact printed twice in a row, and a tab whose
   content was a row of drawers with the same content open underneath them. The
   empty drawers and the Sources arrangement are fixed here, once, rather than in
   each of the three renderers that emit them. */
/* WHAT COMES OFF A REFERENCE LINE, AND WHAT DOES NOT.
   Two things on a reference line are not the citation: the day the document was
   retrieved, and the word for how it can be reached ("Subscription"). Both stay
   in the record and in the entry's tooltip; neither prints. They come off the
   line after it has been cut, so a date that sat at the cut leaves with it
   instead of hanging at the end of the line.
   A date is only ever taken off when it is the word "retrieved" followed by a
   date: "read on 2026-12-24" is the record saying when a figure was read, which
   is a claim about the record, not a note about access, and it stays. */
function refLineNoise(s){
  var t=String(s||'');
  /* ", retrieved 2026-12-24" at the end of the line, with its punctuation */
  t=t.replace(/[,\s]*\bretrieved\s+\d{4}-\d{2}-\d{2}\b\.?\s*$/i,'');
  /* the same phrase inside a long entry */
  t=t.replace(/[,\s]*\bretrieved\s+\d{4}-\d{2}-\d{2}\b/gi,'');
  /* an access word that leads a gate sentence: "Subscription: one reading, not
     independently re-checkable" keeps the sentence and loses the word */
  t=t.replace(/(^|[.!?]\s+)(?:subscription(?:\s+required)?|subscriber\s+access|paywalled|paywall|login\s+required|registration\s+required)\s*:\s*([a-z])/gi,
              function(m,lead,ch){ return lead+ch.toUpperCase(); });
  /* an access word that ends the line */
  t=t.replace(/[,\s]*\b(?:subscription(?:\s+required)?|subscriber\s+access|paywalled|paywall|login\s+required|registration\s+required)\b\.?\s*$/i,'');
  t=t.replace(/\s+([.,;:])/g,'$1').replace(/\s{2,}/g,' ').trim();
  /* A SENTENCE STARTS WITH A CAPITAL. Taking the retrieval date off the end of
     a citation left the record's own next sentence starting lower case ("... EDA
     register (EDDB) product record. the register shows ..."), which reads as a
     typo on 29 entries. This is typography, not wording: every letter the record
     wrote stays the letter it wrote, except the first one of a sentence. An
     abbreviation is not the end of a sentence, so "e.g. the" and "et al. the"
     are left alone. */
  t=t.replace(/([.!?])\s+([a-z])/g,function(m,p1,ch,off,whole){
    var before=String(whole).slice(0,off);
    if(/(?:\b(?:e\.g|i\.e|etc|vs|cf|no|vol|ed|al|approx|ca|resp|dr|mr|ms|st))$/i.test(before)) return m;
    return p1+' '+ch.toUpperCase();
  });
  /* a line that ended in a full stop still ends in one */
  if(/[.!?]$/.test(String(s||'').trim())&&t&&!/[.!?]$/.test(t)) t+='.';
  return t;
}
/* one line per reference: the citation, its locator and the figure the line
   exists for stay; what is not the citation comes off (refLineNoise); the whole
   entry, exactly as the record holds it, is kept on the element as its tooltip.
   The numbering is not touched.

   IT IS NOT CUT AT A COLON. The colon fallback cut the entry at the first colon
   it met, which is where the figure lives: "PubChem CID 338, salicylic acid:
   pKa 2.97" printed as "PubChem CID 338, salicylic acid", the CosIng entry lost
   the function it was cited for, and the USP chapter lost the sentence saying
   it is one reading nobody can re-check. A line a reader cannot check is worse
   than a line that runs to two.

   IT IS NOT CUT AT A SENTENCE END EITHER, unless a locator came first. That
   fallback stopped the same entries one sentence later: an entry is cut after
   its locator, because that is the citation plus the figure it points at, and
   an entry with no locator is not cut at all. An entry longer than a line is
   not a defect; an entry a reader cannot check is. */
function trimRefLines(panel){
  var host=document.querySelector('#card .card');
  var pan=panel||(host?host.querySelector('.mdpanel[data-tab="References & Source Records"]'):null);
  if(!pan) return;
  var ol=pan.querySelector('ol.reflist');
  if(!ol) return;
  Array.prototype.forEach.call(ol.querySelectorAll('li'),function(li){
    if(li.getAttribute('data-short')==='1') return;
    /* THE ENTRY'S OWN SENTENCE IS ITS FIRST TEXT NODE, AND ONLY THAT IS TOUCHED.
       What follows it - the claims the record's other rows add, the kind word,
       the reading date, the note - is markup, and it is the part of the entry a
       citation points at. Rebuilding the line from its whole text threw those
       claims away, so a table cited by seven rows printed one row's figure and
       put the other six in a title attribute no printed sheet carries. */
    var node=li.firstChild;
    if(!node||node.nodeType!==3) return;
    var full=String(li.textContent||'').replace(/\s+/g,' ').trim();
    var lead=String(node.nodeValue).replace(/\s+/g,' ').trim();
    var out=lead;
    if(lead.length>=70){
      /* A LOCATOR IS A KEYWORD AND A NUMBER. The old match took any occurrence
         of the words p., pp., section, Table or claim, so "Tablets" inside a
         book's title matched as "Table" and the entry was cut at the next
         sentence end: "Pharmaceutical Dosage Forms: Tablets, 2nd ed." printed
         with its pp.174-178 and its 0.5-2% band gone. A keyword now has to stand
         as a word and be followed by a number, which is what a locator is. */
      var loc=lead.match(/(?:^|[\s,(])(?:(?:p\.|pp\.)\s?\d[\w.\-\u2013]*|(?:section|sections|Table|Tables|claim|claims)\s?\d[\w.\-\u2013]*)/i);
      var cutAt=-1;
      if(loc){
        /* a citation is cut after its locator, never before it: the locator is
           what makes the entry checkable, and it is the last thing that stays */
        var from=loc.index+loc[0].length;
        if(lead.charAt(from)===')') from++;
        var m=lead.slice(from).match(/\.\s/);
        if(m) cutAt=from+m.index+1;
      }
      if(cutAt>20&&cutAt<lead.length-10) out=lead.slice(0,cutAt).trim();
    }
    out=refLineNoise(out);
    if(!out||out===lead) return;
    li.setAttribute('title',full);
    li.setAttribute('data-short','1');
    node.nodeValue=out+' ';
  });
}
/* A block left at card level prints above the panels, on every tab. This is the
   one place that puts such a block into the tab it belongs to, and it is called
   both from the render and from an observer on the card. */
/* ---- EXCIPIENT INTELLIGENCE: COMPATIBILITY, PER EXCIPIENT -------------------
   His 27 Dec spec, §5, asks for excipient intelligence per excipient and, in
   particular, that three different things are never printed as one: a documented
   incompatibility, a potential compatibility risk, and no evidence found - with
   his own rule attached, that the absence of a reported incompatibility is not
   proof of compatibility.

   Most of what §5 lists is already printed on the row itself: the function, the
   reason the row exists, the published band with the document that gives it and
   the number that points at its entry, and whether the level is the document's
   figure or this tool's proposal. None of that is repeated here. What is printed
   here is the one thing no row can say: which excipients the record's own
   cautions name, which ones nothing is recorded for, and what this tool does not
   hold. The cautions are not quoted again - they print in full above, in the same
   tab, and this block points at them.
   The tool does not classify a caution by reading its wording. A regex over a
   scientist's sentence would be this card making a claim about a source, and a
   wrong label there is exactly what it may not do. So the caution is named as the
   record's own, the three-way rule is stated in words, and each excipient lands
   in one of the two states the record can actually support: named in its
   cautions, or nothing recorded. */
function excipientCompatBlock(a){
  if(!a) return '';
  var rows=((typeof S!=='undefined'&&S.form==='capsule'&&a.capsule&&a.capsule.formula)?a.capsule.formula:(a.formula||[]))||[];
  /* A DOCUMENTED COMPOSITION HAS NO `formula`: its rows live in the docgap
     table, which prints name, role and amount. This block returned nothing on
     those records, so their Risk tab had no per-excipient line at all - the
     same gap that had already shown up on the Properties tab and on Brands.
     The docgap rows are read here into the shape the block already walks, and
     the active row is skipped by the same rule that skips it everywhere. */
  if(!rows.length&&a.docgap&&a.docgap.rows&&a.docgap.rows.length){
    rows=a.docgap.rows.map(function(r){ return [r.name,r.role,r.amount]; });
  }
  var exc=[], seen={};
  rows.forEach(function(r){
    if(!r||!r[0]) return;
    if(/^active$/i.test(String(r[1]||''))) return;
    var nm=String(r[0]).replace(/\s*\([^)]*\)\s*$/,'').trim();
    var k=nm.toLowerCase();
    if(!nm||seen[k]) return;
    seen[k]=1; exc.push(nm);
  });
  if(!exc.length) return '';
  var caut=(a.cautions||[]).map(function(c){ return String(c||''); }).join(' \u2022 ');
  function esc1(t){ return String(t).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); }
  /* A NAME IS MATCHED WHOLE, OR BY ITS HEAD ONLY WHEN THE REST IS A GRADE.
     "Carbomer (Carbopol 980 NF)" is named in a caution as "Carbomer", so the head
     has to count. "Sodium starch glycolate" is not named by a caution that says
     "sodium" about something else, so a bare first word cannot count on its own:
     the head is used only where what follows it is a grade - a token carrying a
     digit or set in capitals - which is what makes "MCC PH102" a name and
     "sodium starch glycolate" three words. A false positive here would be this
     block telling a reader the record names an excipient it does not. */
  var named=[], rest=[];
  exc.forEach(function(nm){
    var parts=String(nm).split(/[\s\/]+/).filter(Boolean);
    var head=parts[0]||'';
    var tail=parts.slice(1).join(' ');
    var grade=tail&&(/\d/.test(tail)||/[A-Z]{2,}/.test(tail));
    var hit=false;
    try{
      if(nm.length>3&&new RegExp('\\b'+esc1(nm)+'\\b','i').test(caut)) hit=true;
      else if(grade&&head.length>2&&new RegExp('\\b'+esc1(head)+'\\b','i').test(caut)) hit=true;
    }catch(e){ hit=false; }
    (hit?named:rest).push(nm);
  });
  /* THE COUNT, WRITTEN ONCE AND READ BY TWO SURFACES. The tab's one line above
     the sections cannot be a node inserted after the render: the tab's own
     section pass sweeps a loose child into a section, and a re-render wipes it
     entirely, which is what happened to the first attempt. It is set as text on
     the tab hint instead, which every render rebuilds. The counts are computed
     here, in the block, and left where the hint can read them, so the hint and
     the block's own attributes can never disagree. */
  window.__excintCounts={id:String((a&&a.id)||''),total:exc.length,lim:named.length};
  var h='<div class="excint" id="excint" data-excint="1" data-exc-total="'+exc.length+'" data-exc-lim="'+named.length+'">';
  h+='<div class="excinth">Compatibility, per excipient</div>';
  /* THE LIMITATIONS LINE, one per excipient, sourced or said to be absent.
     His §5 asks every excipient for its known limitations. A limitation this
     tool may print is one a source states, and the only place a record states
     one is its own cautions, which print in full above in this same tab. So the
     line points at the caution by number rather than restating it, which keeps
     the citation with the sentence it belongs to, and an excipient no caution
     names says plainly that no limitation is recorded for it here - not that
     none exists. */
  var cauList=(a.cautions||[]).map(function(c){ return String(c||''); });
  function cauNums(nm){
    /* "Lactose, anhydrous" is lactose: a name that carries its grade after a
       comma has to be matched on what comes before the comma as well, or the
       line says no limitation is recorded for an excipient a caution names by
       name. */
    var base=String(nm).split(',')[0].trim();
    var out=[], parts=base.split(/[\s\/]+/).filter(Boolean), head=parts[0]||'';
    var tail=parts.slice(1).join(' '), grade=tail&&(/\d/.test(tail)||/[A-Z]{2,}/.test(tail));
    cauList.forEach(function(c,i){
      var hit=false;
      try{
        if(base.length>3&&new RegExp('\\b'+esc1(base)+'\\b','i').test(c)) hit=true;
        else if(grade&&head.length>2&&new RegExp('\\b'+esc1(head)+'\\b','i').test(c)) hit=true;
      }catch(e){}
      if(hit) out.push(i+1);
    });
    return out;
  }
  h+='<div class="exclim" data-exclim="1"><b>Limitations, per excipient.</b> ';
  h+='A limitation prints here only where this record\u2019s own cautions state one for that excipient, and the line points at the caution rather than repeating it, so the citation stays with the sentence. ';
  h+='Where a row says nothing is recorded, that is a statement about this record\u2019s sources, not a finding that no limitation exists.';
  h+='</div>';
  if(named.length){
    h+='<p><b>Named in this record\u2019s own cautions:</b> '+named.map(function(x){ return esc(x); }).join(', ')+
       '. The cautions themselves are printed above, in full, and this block does not restate them.</p>';
  }
  if(rest.length){
    h+='<p><b>Nothing recorded:</b> no incompatibility is recorded in this record\u2019s sources for '+
       rest.map(function(x){ return esc(x); }).join(', ')+
       '. That is not a finding that none exists.</p>';
  }
  /* one line per excipient: the cautions that name it, by number, or the honest
     absence. A name that no caution carries is not "clear": it is unrecorded. */
  /* ONE RULE, TWO SHAPES. When every excipient would print the same absence,
     the block says it once for the record instead of nine times in a row: nine
     identical lines read as a wall and stop being read at all. The moment one
     excipient carries a limitation, every row prints, so a reader can see which
     one differs from the rest. The same rule will govern the alternatives lines
     when they arrive. */
  /* ---------- alternatives, one line per excipient ----------
     His §5 asks every excipient for alternatives. Three states, and the rule
     that decides between them is his own, in four parts:
       - where a source this record holds names a substitution, that is printed
         with its citation, and only then;
       - where the function is one where a like-for-like swap is routine, this
         tool proposes one and says in words that it is this tool's proposal,
         that no source here names it, and that it needs its own trial;
       - where a swap would move release, stability or a specification the
         record already sets, no name is offered at all: the line says a
         substitution there needs its own trial;
       - where the record's own cautions already name the excipient as a risk,
         nothing is proposed either, because a confident swap on top of a
         recorded risk is the one thing that could mislead.
     A proposal never carries a citation, and it is styled apart from a sourced
     line, the way a proposed formula already is on these cards. */
  var ALT_PROP={
    'lubricant':'sodium stearyl fumarate',
    'diluent':'mannitol, or dibasic calcium phosphate anhydrous where this record\u2019s own compatibility note does not rule it out',
    'filler':'mannitol, or dibasic calcium phosphate anhydrous where this record\u2019s own compatibility note does not rule it out',
    'diluent / dry binder':'mannitol, or dibasic calcium phosphate anhydrous where this record\u2019s own compatibility note does not rule it out',
    'diluent / binder':'mannitol, or dibasic calcium phosphate anhydrous where this record\u2019s own compatibility note does not rule it out',
    'disintegrant':'croscarmellose sodium, sodium starch glycolate or crospovidone',
    'binder':'hypromellose or povidone',
    'dry binder':'hypromellose or povidone',
    'binder / disintegrant':'hypromellose, or crospovidone where the row is doing the disintegrant work',
    'glidant':'talc',
    'glidant / antiadherent':'talc',
    'glidant / anti-tacking':'talc'
  };
  /* a swap here is not a like-for-like change: it moves where or how fast the
     dose is released, or how stable the unit is, so no name is offered */
  var ALT_TRIAL=/enteric|release-controlling|rate-controlling|subcoat|coating|film coat|plasticis|wetting|buffer|alkalinis|alkalis|antioxidant|perfume|solubility enhancer|separating layer|pellet core/i;
  function roleOf(nm){
    for(var i=0;i<rows.length;i++){
      var r=rows[i]; if(!r||!r[0]) continue;
      if(String(r[0]).replace(/\s*\([^)]*\)\s*$/,'').trim()===nm) return String(r[1]||'');
    }
    return '';
  }
  function altOf(nm){
    var role=roleOf(nm), rl=role.toLowerCase();
    /* the only place a substitution can be sourced: the row's own note, where
       a document behind that row names one. Five rows in the whole tool do. */
    var note='';
    for(var i=0;i<rows.length;i++){
      var r=rows[i]; if(!r||!r[0]) continue;
      var rn=String(r[0]).replace(/\s*\([^)]*\)\s*$/,'').trim();
      if(rn!==nm) continue;
      for(var j=2;j<r.length;j++){
        var v=r[j];
        if(typeof v!=='string') continue;
        /* only a note where a source this record holds names a substitute
           counts; notes about this tool's own level move are stripped of that
           prefix and must still say a named source names one */
        var t=String(v).replace(/^This (card carries one|tool\u2019s) substitution:\s*/i,'');
        if(/names\b[^.;]{0,80}\b(as|for)\b/i.test(t) && /(label|monograph|chapter|source|patent|record|pharmacopoeia|handbook)/i.test(t)){
          note=t; break;
        }
      }
      if(note) break;
    }
    if(!note){
      /* a substitution the card states in its own basis sentence: the source
         names one excipient and the record's row uses another */
      var bs=String(a.basis||'')+' '+String(a.sub||'');
      if(/substitut/i.test(bs) && /names\b[^.;]{0,90}\b(as|for)\b/i.test(bs)){
        var mrow=bs.match(/and this row is ([^,.;]+)/i);
        var who=mrow?mrow[1].trim().toLowerCase():'';
        if(who && (who===nm.toLowerCase() || nm.toLowerCase().indexOf(who)===0)){
          note=bs.replace(/^This (card carries one|tool\u2019s) substitution:\s*/i,'');
        }
      }
    }
    if(note) return {kind:'sourced',text:note};
    /* a row a caution already limits gets no proposal, and no absence claim
       either: the limitations block above already says what the record holds */
    if(cauNums(nm).length) return {kind:'none',why:'none-named'};
    if(ALT_TRIAL.test(rl)) return {kind:'trial'};
    var key=Object.keys(ALT_PROP).filter(function(k){ return rl===k||rl.indexOf(k)===0; })[0];
    if(key){
      /* a substitute has to be a different excipient: drop the row's own name
         from the list, and if nothing is left there is no name to give */
      var self=nm.toLowerCase().replace(/\s*\([^)]*\)\s*$/,'').trim();
      var keep=String(ALT_PROP[key]).split(', ').filter(function(t){
        var w=t.toLowerCase().replace(/^or /,'').trim();
        if(w.indexOf(' where ')>0) w=w.split(' where ')[0].trim();
        return w!==self && self.indexOf(w)!==0 && w.indexOf(self)!==0;
      });
      if(!keep.length) return {kind:'none',why:'none-left'};
      return {kind:'proposal',text:keep.join(', '),role:role};
    }
    return {kind:'none',why:'no-role'};
  }
  var lim=exc.map(function(nm){ return {nm:nm,nums:cauNums(nm)}; });
  var anyLim=lim.some(function(x){ return x.nums.length; });
  if(!anyLim){
    h+='<div class="exclimrows" data-exclimrows="1" data-exclimall="1"><div class="exclimrow">'
      +'No limitation is recorded for any of this record\u2019s excipients in the sources it holds. That is a statement about this record\u2019s sources, not a finding that none exists.</div></div>';
  } else {
    h+='<div class="exclimrows" data-exclimrows="1">';
    lim.forEach(function(x){
      h+='<div class="exclimrow"><b>'+esc(x.nm)+'</b>'+(x.nums.length
        ? (' limitation stated in caution'+((x.nums.length>1)?'s ':' ')+x.nums.join(', ')+' above, this record\u2019s own')
        : (' no limitation is recorded for this excipient in this record\u2019s sources'))+'</div>';
    });
    h+='</div>';
  }
  /* the alternatives lines, under the same one-rule-two-shapes collapse */
  var alts=exc.map(function(nm){ var x=altOf(nm); x.nm=nm; return x; });
  var anyAlt=alts.some(function(x){ return x.kind==='sourced'||x.kind==='proposal'||x.kind==='trial'; });
  h+='<div class="excalts" data-excalts="1"><div class="excaltsh">Alternatives, per excipient</div>';
  h+='<div class="tcite" style="margin:0 0 6px">A line here is one of three things, and the card says which: a substitution a source this record holds names (with that source); this tool\u2019s proposal, which no source names and which needs its own trial; or, where a swap would move release, stability or a specification this record sets, the statement that a substitution there needs its own trial rather than a name.</div>';
  if(!anyAlt){
    h+='<div class="excaltr" data-excaltrall="1">No alternative is named in the sources this record holds for any of its excipients, and this tool proposes none here.</div>';
  } else {
    alts.forEach(function(x){
      if(x.kind==='sourced'){
        h+='<div class="excaltr src" style="margin:3px 0;padding-left:8px;border-left:2px solid #0d6e6e"><b>'+esc(x.nm)+'</b> a source this record holds names a substitution: '+esc(x.text)+'</div>';
      } else if(x.kind==='proposal'){
        h+='<div class="excaltr prop" style="margin:3px 0;padding:5px 8px;border-left:2px dashed #8a6d3b;background:#fdf8ec;font-style:italic"><b>'+esc(x.nm)+'</b> <span style="font-style:normal;font-weight:600;color:#8a6d3b">this tool\u2019s proposal, not from any source this record holds:</span> '+esc(x.text)+', of the same function ('+esc(x.role||'same role')+'). It needs its own trial; nothing here says it works.</div>';
      } else if(x.kind==='trial'){
        h+='<div class="excaltr trial" style="margin:3px 0;padding-left:8px;border-left:2px solid #bbb"><b>'+esc(x.nm)+'</b> a substitution here would move release, stability or a specification this record sets, so it needs its own trial rather than a name.</div>';
      } else {
        h+='<div class="excaltr" style="margin:3px 0;padding-left:8px;border-left:2px solid #ddd"><b>'+esc(x.nm)+'</b> no alternative is named in the sources this record holds, and this tool proposes none for this row.</div>';
      }
    });
  }
  h+='</div>';
  h+='<p class="excinrule">This tool keeps three things apart and does not merge them: a <b>documented incompatibility</b>, where a source states one; a <b>potential compatibility risk</b>, where a source states an effect to measure rather than an incompatibility; and <b>no evidence found</b>, which is what the second line above reports. An excipient no source names is not cleared here, and nothing in this block is a compatibility study: this tool holds no measured interaction data for this record, and no alternative-excipient list. Where a row\u2019s own note names a substitution, that note says so on the row.</p>';
  h+='</div>';
  return h;
}
/* the block lives under the Cautions it points at, and is rebuilt on every
   render: a stale copy would describe a composition the reader has changed */
function placeExcipCompat(){
  try{
    var host=document.querySelector('#card .card'); if(!host) return;
    var pan=host.querySelector('.mdpanel[data-tab="Risk Assessment"]'); if(!pan) return;
    var a=(window.S&&S.id)?((window.byId&&byId[S.id])||((window.DATA||[]).filter(function(x){return x.id===S.id;})[0]||null)):null;
    if(!a) return;
    /* every stale copy, not just the first: a tab rebuild can leave the block
       behind in a section the reader later opens, and two copies of the same
       block on one card is the one thing this must never do */
    Array.prototype.forEach.call(document.querySelectorAll('[data-excint]'),function(o){ if(o&&o.parentNode) o.parentNode.removeChild(o); });
    var html=excipientCompatBlock(a); if(!html) return;
    var sec=null;
    Array.prototype.forEach.call(pan.querySelectorAll('details.csect'),function(d){
      if(sec) return;
      if(/^Cautions/i.test(String((d.querySelector('summary')||{}).textContent||''))) sec=d;
    });
    var box=sec?(sec.querySelector('.csectbody')||sec):null;
    if(!box) return;
    box.insertAdjacentHTML('beforeend',html);
    /* THE MARKING RUNS HERE, WHERE THE BLOCK LANDS.
       markExcintSection was called from sweepEmptyGroups, which runs before this
       block is placed, so it looked for a block that was not in the page yet and
       wrote nothing: the code computed the counts correctly and the header never
       carried them. The sweep call stays for a block already in the page; this
       call is the one that fires on the render that creates it. */
    try{ markExcintSection(document); }catch(e){}
    /* the tab's own line is rebuilt from the counts just written, so the line and
       the header carry the same numbers in the same render */
    try{ if(window.tabHint) window.tabHint(); }catch(e){}
  }catch(e){}
}
window.excipientCompatBlock=excipientCompatBlock;
function sweepLoose(host){
  if(!host) return;
  /* Anything left loose at card level prints above the panels, on every tab: a
     block that escaped its panel is the fault he photographed, and it is not a
     margin problem. Every loose child that is not part of the head, the bar or
     the print sheet is put into the tab it belongs to. */
  try{
    var keep=['rhead','secbar','stickstack','namestrip','stubline','sumline','refnoline','mdid','backlist','draftrec','cardlegend','tabhint'];
    Array.prototype.forEach.call(Array.prototype.slice.call(host.children),function(c){
      if(!c.classList) return;
      if(c.classList.contains('mdpanel')) return;
      for(var i=0;i<keep.length;i++){ if(c.classList.contains(keep[i])) return; }
      if(c.id==='mdPrintHead'||c.id==='mdPrint'||c.id==='comboState') return;
      if(c.tagName==='SCRIPT'||c.tagName==='STYLE') return;
      var target='Composition';
      if(c.classList.contains('uspbox')) target='Finished-product tests';
      var pan=host.querySelector('.mdpanel[data-tab="'+target+'"]');
      if(!pan){ var first=host.querySelector('.mdpanel'); if(!first) return; pan=first; }
      pan.appendChild(c);
    });
  }catch(e){}
}
function tidyTabs(){
  var host=document.querySelector('#card .card'); if(!host) return;
  try{ sweepLoose(host); }catch(e){}
  /* a render that happens after this pass recreates the loose blocks, so the
     sweep is also attached to the card: anything appended at card level is moved
     into its tab in the same tick it appears, and the observer stops by itself
     because a sweep that finds nothing appends nothing */
  try{
    if(!window._looseWatch){
      window._looseWatch=1;
      var mo=new MutationObserver(function(){ try{ sweepLoose(document.querySelector('#card .card')); }catch(e){} });
      mo.observe(host,{childList:true});
    }
  }catch(e){}
  Array.prototype.forEach.call(host.querySelectorAll('.mdpanel'),function(panel){
    /* a drawer with nothing in it is not a section: it reads as a fault. Read
       with textContent, not innerText: a closed drawer has no rendered text and
       every one of them would look empty. */
    Array.prototype.forEach.call(panel.querySelectorAll('details'),function(d){
      var body=d.querySelector('.body')||d;
      var txt=String(body.textContent||'').replace(/\s+/g,' ').trim();
      var sum=d.querySelector('summary');
      var st=sum?String(sum.textContent||'').replace(/\s+/g,' ').trim():'';
      if(!txt||txt===st){ if(d.parentNode) d.parentNode.removeChild(d); }
    });
  });
  /* the trial tab's two drawers held real content behind a click, and a drawer
     is the shell he asked to be rid of: they print as plain sections now */
  var tr=host.querySelector('.mdpanel[data-tab="Development Trials"]');
  if(tr){
    Array.prototype.forEach.call(tr.querySelectorAll('details'),function(d){
      var sum=d.querySelector('summary');
      var title=sum?String(sum.textContent||'').trim():'';
      if(!/^(Coating parameters|In-house batch records)/i.test(title)) return;
      var body=d.querySelector('.body')||d;
      var w=document.createElement('div');
      var hd=document.createElement('div'); hd.className='sec'; hd.textContent=title; w.appendChild(hd);
      while(body.firstChild) w.appendChild(body.firstChild);
      if(d.parentNode) d.parentNode.replaceChild(w,d);
    });
  }
  /* the trial this tool proposes is a trial, not a risk judgement: it moves to
     the Trials tab, ahead of the trial form, and Risk assessment keeps the
     unknowns and the cautions */
  try{
    var rp=host.querySelector('.mdpanel[data-tab="Risk Assessment"]');
    var tp=host.querySelector('.mdpanel[data-tab="Development Trials"]');
    if(rp&&tp){
      Array.prototype.forEach.call(rp.querySelectorAll('.wg'),function(w){
        if(!/^\s*THE TRIAL THIS TOOL PROPOSES/i.test(String(w.innerText||''))) return;
        tp.appendChild(w);
      });
    }
  }catch(e){}
  var src=host.querySelector('.mdpanel[data-tab="References & Source Records"]');
  if(src) tidySourcesPanel(src);
  try{ placeExcipCompat(); }catch(e){}
  try{ trimRefLines(); }catch(e){}
}
/* The Sources tab was a row of collapsible drawers with the same material open
   underneath them, so a reader met a drawer and then the thing it held, and the
   drawers read as empty. It is plain sections now, each fact once, in the order
   the tab exists for: the references that resolve a figure's number, then the
   regulatory status, then the chemical data. */
function tidySourcesPanel(panel){
  if(panel.getAttribute('data-tidied')==='1') return;
  panel.setAttribute('data-tidied','1');
  function head(txt){ var d=document.createElement('div'); d.className='sec'; d.textContent=txt; return d; }
  Array.prototype.forEach.call(panel.querySelectorAll(':scope > details'),function(d){
    if(d.hasAttribute('data-methods')){ if(d.parentNode) d.parentNode.removeChild(d); return; }
    var sum=d.querySelector('summary');
    var title=sum?String(sum.textContent||'').trim():'';
    var body=d.querySelector('.body')||d;
    var w=document.createElement('div'); w.className='srcsec';
    w.setAttribute('data-srcsec',title.toLowerCase().replace(/[^a-z0-9]+/g,'-'));
    if(title) w.appendChild(head(title));
    while(body.firstChild) w.appendChild(body.firstChild);
    if(d.parentNode) d.parentNode.replaceChild(w,d);
  });
  /* the numbered list is the references: it is what the card's [n] markers
     resolve to. A second list holding the same entries is dropped, and one
     holding entries of its own keeps them under the same heading. */
  var numList=panel.querySelector('ol.reflist');
  var refSec=panel.querySelector('[data-srcsec="references"]');
  if(refSec&&numList){
    var have={};
    Array.prototype.forEach.call(numList.querySelectorAll('li'),function(li){
      have[String(li.textContent||'').replace(/\s+/g,' ').trim().slice(0,90)]=1;
    });
    var ol=refSec.querySelector('ol');
    if(ol){
      Array.prototype.forEach.call(ol.querySelectorAll('li'),function(li){
        var k=String(li.textContent||'').replace(/\s+/g,' ').trim().slice(0,90);
        if(have[k]&&li.parentNode) li.parentNode.removeChild(li);
      });
      if(!ol.querySelector('li')&&refSec.parentNode) refSec.parentNode.removeChild(refSec);
    }
  }
  var numHead=panel.querySelector('.refnumhead');
  var wrap=document.createElement('div'); wrap.className='srcsec';
  wrap.setAttribute('data-srcsec','numbered-references');
  if(numHead&&numList){
    wrap.appendChild(head('References'));
    wrap.appendChild(numList);
    if(numHead.parentNode) numHead.parentNode.removeChild(numHead);
  }
  /* One line per reference. Each entry is the citation, the locator and then a
     sentence or two of explanation; the explanation is what makes the list read
     as prose. The entry is cut at the first sentence end after its locator, the
     locator stays, and the whole original text is kept on the element as its
     title, so nothing is lost and no number moves: the numbering is not touched
     here, only the words inside each entry. */
  /* one rule, one place: the list can be re-homed after the first pass, so the
     same function runs again rather than a second copy of it */
  try{ trimRefLines(panel); }catch(e){}
  /* the state of every source, printed beside it: the same function the
     renumbering calls, so the two paths cannot produce two answers */
  try{ vfRefDecorateWhenReady(); }catch(e){}
  /* References first: the tab exists to resolve the number a figure cites, so
     that list opens it. Moving the rest around the numbered list was fragile -
     the list is re-homed later in the render than this pass - so the list is
     put at the top and everything else keeps the order it already had. */
  if(wrap.querySelector('ol')) panel.insertBefore(wrap, panel.firstChild);
  /* HIS POINT 15, ON THIS TAB AND NOWHERE ELSE: the corrections a record's own
     figures have been through, one line each, printed by the tab's own render
     pass. A node inserted after the render is wiped by the card's section pass -
     three attempts on 1 January ended that way - so the block is drawn here,
     where the tab is being built, and the tab's print carries it with no second
     code path. A record with no corrections appends nothing at all. */
  try{
    var _ca=null;
    try{ _ca=(window.byId&&typeof S!=='undefined'&&S&&S.id)?byId[S.id]:null; }catch(e){ _ca=null; }
    var _oldc=panel.querySelector('[data-srcsec="corrections"]');
    if(_oldc&&_oldc.parentNode) _oldc.parentNode.removeChild(_oldc);
    var _cb=(typeof correctionsBlock==='function')?correctionsBlock(_ca):'';
    if(_cb) panel.insertAdjacentHTML('beforeend',_cb);
  }catch(e){}
}
window.refBlock=refBlock;
/* leaving the card on a phone: close it, clear the hash and put the list back.
   "Back to the list" and the phone bar's search both do it, and the search puts
   the cursor in the search box it returns to. */
function leaveCardToList(){
  try{
    var _q=document.getElementById('q'), _l=document.getElementById('chips');
    var t=(_l||_q);
    if(t){ var y=t.getBoundingClientRect().top+window.scrollY-8; window.scrollTo({top:Math.max(0,y),behavior:'smooth'}); }
    if(_q) _q.focus({preventScroll:true});
    /* below 1100 the card sits under the list, so this reads as "leave this
       record": it closes the card and clears the hash as well as scrolling, or a
       refresh reopens the record the reader left */
    var _narrow=(window.matchMedia?window.matchMedia('(max-width:1099px)').matches:(window.innerWidth<1100));
    if(_narrow){
      try{ if(typeof S!=='undefined'){ S.id=null; S.api2=null; S.api3=null; } }catch(e){}
      var _c=document.getElementById('card'); if(_c) _c.innerHTML='';
      var _ctl=document.getElementById('controls'); if(_ctl) _ctl.innerHTML='';
      /* backToList, not a bare hash clear: it is the function that takes the
         card view off the body and puts the list pane back. Clearing only the
         hash left the phone on a hidden list with no card. */
      try{ backToList(); }catch(e){}
      try{ renderChips(DATA); }catch(e){}
      /* the focus has to come after the list is rebuilt: focusing first left
         activeElement on BODY, because the re-render replaced the node the
         cursor had just been put in */
      try{ if(_q) setTimeout(function(){ try{ _q.focus({preventScroll:true}); }catch(e){} },0); }catch(e){}
    }
  }catch(e){}
}
window.leaveCardToList=leaveCardToList;
/* the tab bar's print names the tab it prints. A short word per tab, because the
   bar is one row: "Finished-product tests" would push the pills off it. */
/* the sentence the print-brief control carries, the same words the card's own
   bar used to show under it (build/studio.js, briefBar) */
var MDBRIEFNOTE='The record on one A4 sheet, black and white: the formula with each level\u2019s basis, the checks, the cautions and the references, plus what this tool does not claim.';
/* what the two print controls print, said on the controls and not in a line beside them */
var MDROWNOTE='The brief prints the whole record on one A4 sheet; the control beside it prints the tab you are reading.';
var MDPRINTNAME={'Composition':'Composition','Calculation & Traceability':'calculation & trace','Risk Assessment':'risk assessment','Development Trials':'trials','Finished-product tests':'tests','Properties':'properties','References & Source Records':'sources'};
/* ONE LINE ABOVE THE TABS, on every record: what this card is, and how to read a
   row. The second half is the card's own legend word for word, from the paragraph
   inside Formula Summary, so the card does not explain itself in two vocabularies.
   It sits outside the sticky stack: the tabs pin, the sentence does not. */
/* WHERE THE PACKAGING AND THE SHELF LIFE PRINT. The Properties tab held the BCS
   class and the brands, and the packaging, the storage and the shelf life the card
   carries are the reference product's registered data, printed in Product & Market
   Information on the Composition tab. That section stays closed - it is register
   data and 1,261 px of it - so the tab says where the fields are instead of the
   card opening them under the formula. A pointer, not a claim about this record. */
/* ONE LINE UNDER THE TABS: what the tab in front of the reader answers, in a
   formulator's words. It follows the tab, it adds no claim the tab does not
   already make, and it is navigation, so it does not print. */
function tabHint(){
  try{
    var host=document.querySelector('#card .card');
    if(!host) return;
    var bar=host.querySelector('.secbar'); if(!bar) return;
    var on=bar.querySelector('.secbtn.on');
    var name=on?String(on.textContent||'').trim():'';
    var H={
      'Composition':'What the product contains, and what each figure rests on.',
      'Documented composition':'What the document states the product contains, and where each line comes from.',
      'Calculation & trace':'The mass balance, and the steps that reach every number.',
      'Risk assessment':'What the checks say, what to watch, and what this tool does not know.',
      'Trials':'The trial this tool proposes, and any trial recorded against it.',
      'Finished-product tests':'The tests this form takes, and where each limit comes from.',
      'Properties':'What the active is like, and the brands registered in Egypt.',
      'Sources':'Every document this record cites, and where each one stands.'
    };
    var txt=H[name]||'';
    /* THE TAB SAYS WHAT IT CARRIES. The per-excipient compatibility block is
       inside the Cautions disclosure, and a reader who never opens it does not
       learn it is there. The counts come from the block's own computation, so
       this line cannot claim a number the block does not print. */
    /* THE TRIALS TAB SAYS WHAT A READER CAN DO. Comparing two saved trials side
       by side is built, but the manager that offers it draws nothing until a
       trial is saved, so a reader with none never learns it is there. This is
       text on the tab's own line, written by every render: not a node put into
       the panel afterwards, which the section pass sweeps into a section and a
       re-render throws away. The count is read from this record's own stored
       trials, so it cannot carry another record's number, and the sentence
       leads with the capability rather than with an absence. */
    if(name==='Trials'){
      try{
        var tid=(window.S&&window.S.id)?String(window.S.id):'';
        var tn=0; if(tid&&typeof trialsFor==='function') tn=(trialsFor(tid)||[]).length;
        var tail=(tn===0)?'none saved on this record yet.'
                :(tn===1)?'1 saved on this record, and a second one makes the comparison.'
                :(tn+' saved on this record.');
        txt+=' Two saved trials can be compared side by side here, each shown with the version of the composition it was run on; '+tail;
      }catch(e){}
    }
    if(name==='Risk assessment'){
      try{
        var c=window.__excintCounts, cur=(window.S&&window.S.id)?String(window.S.id):'';
        if(c&&c.total&&(!cur||c.id===cur)){
          txt+=' Compatibility, per excipient for all '+c.total+' of them ('+c.lim+
               ' with a limitation), is inside Cautions.';
        }
      }catch(e){}
    }
    var el=host.querySelector('.tabhint');
    if(!txt){ if(el&&el.parentNode) el.parentNode.removeChild(el); return; }
    if(!el){ el=document.createElement('p'); el.className='small tabhint'; el.setAttribute('data-tabhint','1'); }
    el.textContent=txt;
    var st=host.querySelector('.stickstack');
    var ref=st||bar;
    if(el.previousElementSibling!==ref||el.parentNode!==host) host.insertBefore(el,ref.nextSibling);
    /* THE LINE MUST NOT LAND BEHIND THE BAR. The tab bar is sticky and a tab
       switch scrolls the pane, so the first line under the bar ends up under it:
       present in the DOM, invisible to the reader, its top sliced off. Nudge the
       pane by the overlap so the sentence sits clear of the bar. It only fires
       when the pane is already scrolled and the line is inside the bar, so a
       reader at the top of a tab is never moved. */
    try{
      var pr=host.closest?host.closest('.paneR'):null;
      if(pr&&pr.scrollTop>0){
        var br=bar.getBoundingClientRect(), hr=el.getBoundingClientRect();
        var gap=hr.top-br.bottom;
        if(gap<6) pr.scrollTop=Math.max(0,pr.scrollTop-(6-gap));
      }
    }catch(e){}
  }catch(e){}
}
window.tabHint=tabHint;
function propsPointer(){
  try{
    /* it goes at the top of the Properties section's own body, which is the
       section that now opens: left loose in the panel, the card's section pass
       swept it into a heading of its own and the tab grew an empty section */
    var body=document.querySelector('.mdpanel[data-tab="Properties"] details.csect[data-csect="Properties"] .csectbody')
          || document.querySelector('.mdpanel[data-tab="Properties"]');
    if(!body) return;
    var el=body.querySelector('[data-propspointer]');
    if(!el){ el=document.createElement('p'); el.className='small propspointer'; el.setAttribute('data-propspointer','1'); }
    el.textContent='Packaging, storage and shelf life print in Product & Market Information on the Composition tab: they are the registered reference product\u2019s data, not this record\u2019s own figures.';
    if(body.firstChild!==el) body.insertBefore(el,body.firstChild);
  }catch(e){}
}
window.propsPointer=propsPointer;
function mdLegend(host){
  try{
    host=host||document.querySelector('#card .card'); if(!host) return;
    var bar=host.querySelector('.secbar'); if(!bar) return;
    var lg=host.querySelector('.cardlegend');
    if(!lg){ lg=document.createElement('p'); lg.className='cardlegend'; lg.setAttribute('data-legend','1'); }
    lg.textContent='This card is one record: what the product contains, what its figures rest on, and what can be checked on it. How to read these lines: a reference number means a document on this card states it; a grey label means it is this tool\u2019s reasoning, a proposal, a test still to be run, or an absence the record is stating; with neither, it is established chemistry, or the card describing its own numbers.';
    var p=bar.parentNode; if(!p||!p.insertBefore) return;
    var ref=(p.classList&&p.classList.contains('stickstack'))?p:bar;
    if(lg.parentNode!==ref.parentNode||lg.nextSibling!==ref) ref.parentNode.insertBefore(lg,ref);
  }catch(e){}
}
window.mdLegend=mdLegend;
function mdPrintLabel(name){
  var b=document.getElementById('mdPrint'); if(!b) return;
  var w=MDPRINTNAME[name]||'';
  /* the print control carries the name of the tab it prints, and on a record
     with no formula that tab is called Documented composition, not Composition */
  try{
    if(name==='Composition'&&window.S&&window.S.id&&window.byId&&window.byId[window.S.id]&&window.byId[window.S.id].kind==='docgap') w='documented composition';
  }catch(e){}
  var l=b.querySelector('.mdprint-lbl');
  if(l) l.textContent=w?('Print '+w):'Print this tab';
  var aria=w?('Print the '+w+' tab as it looks'):'Print this tab as it looks';
  aria=aria+'. The brief beside it prints the whole record on one A4 sheet.';
  b.setAttribute('aria-label',aria); b.title=aria;
}
window.mdPrintLabel=mdPrintLabel;
/* WHEN THIS RECORD'S SOURCES WERE LAST RETRIEVED.
   Every reference entry in a record's source record carries the date its
   document was retrieved, as `accessed`. This reads the newest of them for one
   record. It never invents one: a record with no source record, or with entries
   that carry no retrieval date, gets null and a sentence that says so. The
   record's own review date (lastReviewed) is deliberately NOT used here - it
   says when a person reviewed the record, which is a different claim from when
   the document behind it was read, and one label cannot carry both. */
function srcCheckedText(id){
  var none={date:null,text:'No retrieval date is recorded for this record\u2019s sources.'};
  try{
    /* the page keeps the source records behind a small wrapper, not in a plain
       array: window.SRCREC.get(id) is the one record, or null when the tool
       ships none for it */
    var api=(typeof window!=='undefined'&&window.SRCREC)?window.SRCREC:null;
    if(!api||typeof api.get!=='function'||!id) return none;
    var rec=api.get(id);
    if(!rec) return none;
    var docs=(rec.document?[rec.document]:[]).concat(rec.documents||[]);
    var best='';
    docs.forEach(function(d){ var v=d&&d.accessed; if(v&&String(v)>best) best=String(v); });
    /* A document that was opened and checked after it was downloaded was read
       on the day of the check, so the header may not claim the sources were
       last retrieved before the dates printed under it. The verification dates
       are the record's own (build/refloc.js, and the day an entry's sentence
       records); the header takes the newest of them when it is later than the
       newest retrieval date. The per-document `accessed` is left as it is: it
       says when the file was downloaded, a different fact, and the source
       panel prints it as such. */
    try{
      var loc=(typeof REFLOC!=='undefined'&&REFLOC)?REFLOC[String(id)]:null;
      if(loc) for(var s in loc){ var r=loc[s]&&loc[s].read; if(r&&String(r)>best) best=String(r); }
    }catch(e){}
    if(!best) return none;
    return {date:best, text:'Sources last retrieved '+vfLongDate(best)+'.'};
  }catch(e){ return none; }
}
/* ---- HIS FOUR WORDS, BESIDE EVERY SOURCE ------------------------------------
   The numbered list is the one a reader follows: a document's name, the place in
   it, and the day it was read. It printed none of the verification state, so a
   source read at a named place on a named day and a bare citation of a
   monograph looked the same. Every entry now carries its state and the day it
   was last checked, and the record says how its sources stand as a set.

   NOTHING IS PROMOTED. The word and the date are one fact: an entry is
   Extracted only when the record holds the day it was read at a place in that
   document (build/refloc.js), or the day the entry's own sentence records it was
   read. No date, no Extracted: the entry says Not yet verified, which is what
   the record shows. Verified is a second person's check and nothing here is at
   that level. A record whose sources disagree shows Conflicting sources, and
   both values keep printing where they already print.

   The printed sheets skip this block (build/studio.js sheetSkip), so the brief
   and the four exports are byte for byte what they were. */
function vfRefWordChip(word){
  var V=(window.SRCREC_STATE&&window.SRCREC_STATE.VWORD)||{};
  var cls=(word==='verified')?'ver':(word==='extracted'?'ext':(word==='conflicting'?'conf':'non'));
  return '<span class="vw '+cls+'" title="'+esc((window.SRCREC_STATE&&window.SRCREC_STATE.VMEAN&&window.SRCREC_STATE.VMEAN[word])||'')+'">'+esc(V[word]||word)+'</span>';
}
/* ---- A DATE HE RECORDS HIMSELF ---------------------------------------------
   A source is Extracted when the record holds the day it was read at a place in
   it, and 781 of the 973 entries hold no such day. The only honest way that
   number comes down is for him to read a source and for the day to be written
   down, so every entry carries one small control: press it and today's date is
   recorded for that entry, and the entry turns from Not yet verified into
   Extracted.

   WHERE IT LIVES. In this browser, under veraform.refreads.v1, beside the
   trials (veraform.trials.v1). It is not written into the record, the data file
   or the database, and no sheet carries it. Another device - or this one after
   its storage is cleared - shows the entries exactly as the record has them.
   The record's own data is never rewritten.

   NOTHING SETS IT BUT HIS PRESS. No default, no backfill, no date inferred on
   load, nothing written while a card renders.

   AN ENTRY THE RECORD ALREADY DATES KEEPS ITS OWN DATE. Pressing there says so
   and writes nothing: the record's date is the record's claim, and a date
   recorded here cannot stand in for it.

   AND IT COMES OFF. A date set by mistake is a false claim about a source, so
   the same control takes it back and the entry returns to the state it had.

   THE LINE IS A SIBLING OF THE ENTRY and the control sits inside it, and
   build/studio.js's sheet walker skips it exactly as it skips prophelp, so no
   brief and no export sheet ever carries a button or a date recorded here. */
var REFREAD_KEY='veraform.refreads.v1';
function refReadAll(){
  try{ var v=JSON.parse(localStorage.getItem(REFREAD_KEY)||'{}'); return (v&&typeof v==='object'&&!Array.isArray(v))?v:{}; }
  catch(e){ return {}; }
}
function refReadSave(a){ try{ localStorage.setItem(REFREAD_KEY,JSON.stringify(a)); return true; }catch(e){ return false; } }
/* today in the reader's own timezone: a date taken from UTC would put an
   evening press in Cairo on tomorrow's date */
function vfRefToday(){
  var d=new Date(); function p(n){ return (n<10?'0':'')+n; }
  return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
}
/* THE KEY IS THE ENTRY, NOT ITS POSITION. The list is renumbered whenever a
   record changes, and a date must not follow a number onto a different source.
   So the key is a hash of the entry's own words, and the first 40 characters
   are stored beside it: a date only ever applies to the words it was recorded
   against, and an entry whose wording changed comes back unread rather than
   dated by something that was never about it. */
function vfRefKeyOf(text){
  var t=String(text||''), h=5381;
  for(var i=0;i<t.length;i++){ h=((h<<5)+h+t.charCodeAt(i))|0; }
  return 'r'+(h>>>0).toString(36)+'-'+t.length;
}
function refReadOf(recId,key,text){
  try{
    var a=refReadAll(), m=a[recId], r=m&&m[key];
    if(!r||!/^\d{4}-\d{2}-\d{2}$/.test(String(r.d||''))) return null;
    if(r.t&&String(text||'').indexOf(String(r.t))!==0) return null;
    return r;
  }catch(e){ return null; }
}
function refReadPut(recId,key,text,date){
  var a=refReadAll();
  if(!a[recId]||typeof a[recId]!=='object') a[recId]={};
  a[recId][key]={d:String(date),t:String(text||'').slice(0,40)};
  return refReadSave(a);
}
function refReadDrop(recId,key){
  var a=refReadAll();
  if(!a[recId]||!a[recId][key]) return false;
  delete a[recId][key];
  if(!Object.keys(a[recId]).length) delete a[recId];
  return refReadSave(a);
}
/* a message that belongs to one entry, and survives the line being redrawn */
var __vfRefMsg={};
function vfRefNote(key,msg){
  key=String(key);
  if(!msg){ delete __vfRefMsg[key]; return; }
  __vfRefMsg[key]={m:String(msg),t:Date.now()};
}
function vfRefNoteOf(key){
  var n=__vfRefMsg[String(key)];
  if(!n) return '';
  if(Date.now()-n.t>12000){ delete __vfRefMsg[String(key)]; return ''; }
  return n.m;
}
/* one entry's state: the record's own, with a date recorded here laid over it
   only where the record holds none */
function vfRefStateOf(recId, e){
  try{
    var ST=window.SRCREC_STATE;
    if(!ST||!e) return null;
    var st=ST.refState(recId, ST.srcIdForUrl(e.url, e.text), e.text, e.locator);
    /* ONE DOCUMENT, ONE STATE. Two registry entries can describe one document -
       one set id, two addresses - and the record's read is filed under whichever
       id it was recorded against. An entry that resolves to an id holding no read
       tries every id its own address and its folded addresses answer to, and
       takes the first that holds one, so renaming an entry's title or folding a
       duplicate citation cannot turn a read document into an unread one. */
    if(st&&st.word==='unverified'){
      var _c=[];
      try{ _c=ST.srcIdsForUrl?ST.srcIdsForUrl(e.url):[]; }catch(_x){ _c=[]; }
      (e.altUrls||[]).forEach(function(u){ try{ _c=_c.concat(ST.srcIdsForUrl(u)); }catch(_x){} });
      for(var _i=0;_i<_c.length;_i++){
        if(!_c[_i]) continue;
        var _alt=null;
        try{ _alt=ST.refState(recId,_c[_i],e.text,e.locator); }catch(_x){ _alt=null; }
        if(_alt&&_alt.word!=='unverified'){ st=_alt; break; }
      }
    }
    if(!st) return null;
    st.key=vfRefKeyOf(e.text);
    st.text0=String(e.text||'');
    st.local=false; st.strayLocal=false;
    var r=refReadOf(recId,st.key,st.text0);
    if(r&&st.word==='unverified'){ st.word='extracted'; st.read=r.d; st.loc=''; st.local=true; }
    else if(r){ st.strayLocal=true; }
    return st;
  }catch(x){ return null; }
}
function vfRefSig(st){
  return [st.word,st.read||'',st.loc||'',st.local?1:0,vfRefNoteOf(st.key)?1:0].join('|');
}
/* one entry's line: the word, what it means here, and the control. The words
   are the record's own; only the local date says where it came from.
   AN ENTRY THE RECORD ALREADY DATES CARRIES NO CONTROL AT ALL. A button there
   could only explain why it does nothing, and a row that needs a sentence to
   say it is not for pressing is furniture. The line reads exactly what it read
   before this feature existed. */
function vfRefLine(st){
  if(!st) return '';
  var LD=(window.SRCREC_STATE&&window.SRCREC_STATE.longDate)||function(x){return String(x||'');};
  var t='', btn='', cls='';
  if(st.local){
    cls=' local';
    t='read '+esc(LD(st.read))+', recorded on this device';
    btn='<button type="button" class="refread undo" data-refread="undo" aria-label="Remove the date recorded here for this source">Undo</button>';
  } else if(st.word==='extracted'){
    t='last verified '+esc(LD(st.read))+(st.loc?(' at '+esc(st.loc)):'');
  } else if(st.word==='verified'){
    t='checked against the document'+(st.read?(' on '+esc(LD(st.read))):'');
  } else {
    t='no verification date on record';
    btn='<button type="button" class="refread set" data-refread="set" aria-label="Record today\u2019s date for this source">Record today\u2019s date</button>';
  }
  var note=vfRefNoteOf(st.key);
  return '<div class="refst'+cls+'" data-vfkey="'+esc(st.key)+'" data-vfsig="'+esc(vfRefSig(st))+'">'
    +vfRefWordChip(st.word)+'<span class="refstt">'+t+'</span>'+btn
    +(note?'<span class="refreadmsg" role="status">'+esc(note)+'</span>':'')+'</div>';
}
/* THE PRESS. The only thing in this file that writes a read date, and it writes
   only what the press asked for. */
function vfRefPress(btn){
  try{
    var line=btn.closest?btn.closest('.refst'):null;
    if(!line) return;
    var ol=line.parentNode;
    while(ol&&ol!==document.body&&!(ol.getAttribute&&ol.getAttribute('data-vfrec'))) ol=ol.parentNode;
    var recId=(ol&&ol.getAttribute)?String(ol.getAttribute('data-vfrec')||''):'';
    if(!recId) recId=String((typeof S!=='undefined'&&S&&S.id)||'');
    var key=String(line.getAttribute('data-vfkey')||'');
    if(!recId||!key) return;
    var li=line.previousElementSibling;
    var txt=li?String(li.textContent||'').replace(/\s+/g,' ').trim():'';
    var mode=String(btn.getAttribute('data-refread')||'');
    if(mode==='set'){
      var d=vfRefToday();
      if(refReadPut(recId,key,txt,d)) vfRefNote(key,'');
      else vfRefNote(key,'This browser would not store the date, so nothing was recorded.');
    } else if(mode==='undo'){
      refReadDrop(recId,key); vfRefNote(key,'');
    } else return;
    decorateRefSources();
    setTimeout(function(){
      try{ if(__vfRefMsg[key]){ vfRefNote(key,''); decorateRefSources(); } }catch(e){}
    },12500);
  }catch(e){}
}
window.vfRefPress=vfRefPress;
document.addEventListener('click',function(ev){
  var t=ev.target;
  var b=(t&&t.closest)?t.closest('[data-refread]'):null;
  if(!b) return;
  try{ ev.preventDefault(); }catch(e){}
  vfRefPress(b);
});
/* the pair a conflict is about: both values, as the record holds them, without
   the resolution sentence the row already carries */
function vfConflictRow(c){
  var aL='',bL='',a='',b='';
  if(c&&(c.a_label||c.b_label)){ aL=String(c.a_label||'one source'); a=String(c.a||''); bL=String(c.b_label||'the other source'); b=String(c.b||''); }
  else { aL='Table'; a=String((c&&c.table)||''); bL='Text'; b=String((c&&c.text)||''); }
  return '<tr><td class="refcf">'+esc(String((c&&c.what)||''))+'</td>'
    +'<td><span class="refcl">'+esc(aL)+'</span>'+esc(a)+'</td>'
    +'<td><span class="refcl">'+esc(bL)+'</span>'+esc(b)+'</td></tr>';
}
/* one place, one rule: run after the list is final, and again only when the
   list or the record changes */
function decorateRefSources(){
  try{
    var host=document.querySelector('#card .card'); if(!host) return false;
    var panel=host.querySelector('.mdpanel[data-tab="References & Source Records"]'); if(!panel) return false;
    var ol=panel.querySelector('ol.reflist'); if(!ol) return false;
    var recId=(typeof S!=='undefined'&&S&&S.id)?String(S.id):'';
    if(!recId) return false;
    /* WHERE THE BLOCK GOES. The list is re-homed during the render: the
       "References" heading and the list are moved into this tab as a pair, and a
       block wedged between them stops the list being moved with its heading.
       So the block goes above the heading when the heading is the list's own
       previous element, and above the list otherwise, and the pair stays a
       pair. If either moves later, the block is rebuilt in its new home. */
    var head=panel.querySelector('.refnumhead');
    var anchor=(head&&head.nextElementSibling===ol)?head:ol;
    var entries=(window.__vfRefEntries||[]), byN={};
    entries.forEach(function(e){ byN[String(e.n)]=e; });
    /* a snapshot, not the live collection: a line inserted beside an entry is a
       new child of the same list, and a live collection would skip every entry
       after the one just decorated. Every pass reconciles the lines it finds
       instead of only filling the empty ones, because a press has to redraw
       one entry's line and the count above the list without a reload. */
    Array.prototype.forEach.call(Array.prototype.slice.call(ol.children),function(li,idx){
      if(!li||li.tagName!=='LI') return;
      var n=li.getAttribute('data-ref');
      var e=n?byN[String(n)]:entries[idx];
      var st=vfRefStateOf(recId,e);
      if(!st) return;
      /* THE LINE SITS BESIDE THE ENTRY, NOT INSIDE IT. The printed brief reads
         each entry's own text (build/studio.js), so a word added inside the
         entry would print on the sheet and change it. A sibling line is the
         entry's own row to the reader and is not part of the entry to the
         sheet, which is what keeps the brief byte for byte what it was. */
      var html=vfRefLine(st);
      var next=li.nextElementSibling;
      if(next&&next.className&&/\brefst\b/.test(next.className)){
        if(next.getAttribute('data-vfsig')!==vfRefSig(st)) next.outerHTML=html;
      } else {
        li.insertAdjacentHTML('afterend',html);
      }
    });
    /* counted off the list, not off this pass: a second pass must not report a
       count of zero for entries an earlier pass already labelled */
    var counts={extracted:0,verified:0,unverified:0};
    Array.prototype.forEach.call(ol.querySelectorAll('.refst .vw'),function(c){
      var k=/ ext$/.test(c.className)?'extracted':(/ ver$/.test(c.className)?'verified':'unverified');
      counts[k]++;
    });
    var localCount=ol.querySelectorAll('.refst.local').length;
    var rec=null;
    try{ rec=(window.SRCREC&&window.SRCREC.get)?window.SRCREC.get(recId):null; }catch(e){ rec=null; }
    Array.prototype.forEach.call(host.querySelectorAll('[data-refsum]'),function(x){ if(x.parentNode) x.parentNode.removeChild(x); });
    var total=counts.extracted+counts.verified+counts.unverified;
    var html='';
    var dc=(rec&&rec.docConflicts)||[];
    if(dc.length){
      html+='<div class="refconf" data-refsum="1">'+vfRefWordChip('conflicting')
        +'<b>'+dc.length+(dc.length===1?' figure':' figures')+' on this record '+(dc.length===1?'rests':'rest')+' on sources that disagree.</b> '
        +'Both values are printed here and on the rows that carry them; nothing is averaged and neither is chosen.'
        +'<table class="refconftab"><thead><tr><th>Figure</th><th>One value</th><th>The other value</th></tr></thead><tbody>'
        +dc.map(vfConflictRow).join('')+'</tbody></table></div>';
    }
    html+='<div class="refsum" data-refsum="1">'
      +'<div class="refsumline"><b>'+total+(total===1?' source':' sources')+', and where each one stands</b> '
      +vfRefWordChip('extracted')+counts.extracted+' '
      +vfRefWordChip('verified')+counts.verified+' '
      +vfRefWordChip('unverified')+counts.unverified+'</div>'
      +'<div class="small">A source is <b>Extracted</b> when the record holds the day it was read at a place in it, <b>Not yet verified</b> when the document is cited but no place in it was read on record, and <b>Verified</b> only after a second person has checked it \u2014 nothing in this tool has reached that level. Where a record\u2019s sources disagree it shows <b>Conflicting sources</b>, and both values print.</div>'
      +(localCount?('<div class="small refsumlocal">'+localCount+(localCount===1?' entry was':' entries were')+' dated here, on this device: the date is kept in this browser, is not written into the record, and is not printed on any sheet.</div>'):'')
      +'</div>';
    anchor.insertAdjacentHTML('beforebegin',html);
    ol.setAttribute('data-vfstate','1'); ol.setAttribute('data-vfrec',recId);
    window.__vfRefDecor={ol:ol,parent:anchor.parentNode,rec:recId};
    return true;
  }catch(e){ return false; }
}
/* the list lands in the panel at the end of the render, after both the
   renumbering and the tidy pass have run, so the decoration waits for the node
   it decorates instead of being lost. It stops by itself: a record with no list
   leaves no watcher behind. */
function vfRefDecorateWhenReady(){
  try{
    if(decorateRefSources()) return;
    if(window.__vfRefWatch) return;
    window.__vfRefWatch=1;
    var host=document.getElementById('card')||document.body;
    var mo=new MutationObserver(function(){
      try{ if(decorateRefSources()){ window.__vfRefWatch=0; mo.disconnect(); } }catch(e){}
    });
    mo.observe(host,{childList:true,subtree:true});
    setTimeout(function(){ if(window.__vfRefWatch){ window.__vfRefWatch=0; try{ mo.disconnect(); }catch(e){} } },5000);
  }catch(e){}
}
/* the list is rebuilt late in the render (the finished-tests fill numbers the
   card again), so the state goes on where the list is final, not where it is
   first made */
(function(){
  var _nr=window.numberReferences;
  if(typeof _nr!=='function') return;
  window.numberReferences=function(root){
    var r=_nr.apply(this,arguments);
    try{ vfRefDecorateWhenReady(); }catch(e){}
    return r;
  };
})();
/* 2026-12-28 -> 28 December 2026. Anything that is not that shape is printed
   as it stands rather than turned into a plausible-looking date. */
function vfLongDate(iso){
  var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso||''));
  if(!m) return String(iso||'');
  var mo=['January','February','March','April','May','June','July','August','September','October','November','December'];
  return String(Number(m[3]))+' '+mo[Number(m[2])-1]+' '+m[1];
}
/* ---- COMPARING RECORDS ------------------------------------------------------
   Two or three records side by side, composition rows and checks lined up so the
   same row sits at the same height in every column.

   The alignment is a UNION, never an intersection. A component one record
   carries and another does not gets a cell on that side that says it is not
   there - never a zero, never a blank, never silently dropped - because a zero
   is a claim that the record states 0%, and an absent row is a claim that the
   record says nothing about it.

   Figures are printed exactly as each record prints them, with that record's own
   unit and its own precision: nothing is converted, rounded together or
   normalised. Checks print each record's own limit sentence beside the others,
   so two limits worded differently stay two different claims rather than one
   number with two spellings. Nothing here computes a comparison the data does
   not support, and nothing here decides which record is better. */
function cmpKey(name){
  return String(name||'').toLowerCase().replace(/\s*\([^)]*\)\s*$/,'').replace(/\s+/g,' ').trim();
}
/* A CHECK IS NOT A COMPONENT, SO ITS RULE IS NARROWER.
   Two records can word one test differently - "Dissolution, tablets (30 min)"
   beside "Dissolution, Test 1 (30 min)" - and that reads as an absence when it
   is a wording difference. This pairs two names only when ALL of these hold:
     - the same test family (the text before the first comma),
     - the same time or condition in the trailing parenthesis, and that
       parenthesis is present on both,
     - different descriptors, and
     - they are not both numbered tests ("Test 1" against "Test 2" is two tests,
       not one test worded twice).
   What it then says is that the records WORD the test differently. It never
   says the two tests are the same test: that is a claim about methods and
   conditions, and no record here makes it. */
function chkParts(name){
  var s=String(name||'').trim();
  var m=/^(.*?)\s*\(([^)]*)\)\s*$/.exec(s);
  return m?{head:m[1].trim(),paren:m[2].trim()}:{head:s,paren:''};
}
function chkSameTestWordedDifferently(a,b){
  if(!a||!b||a===b) return false;
  var A=chkParts(a), B=chkParts(b);
  if(!A.paren||!B.paren||A.paren!==B.paren) return false;
  var fa=(A.head.split(',')[0]||'').toLowerCase().trim();
  var fb=(B.head.split(',')[0]||'').toLowerCase().trim();
  if(!fa||fa!==fb) return false;
  var da=(A.head.split(',').slice(1).join(',')||'').trim().toLowerCase();
  var db=(B.head.split(',').slice(1).join(',')||'').trim().toLowerCase();
  if(!da||!db||da===db) return false;
  /* ONLY THE GENERIC WAYS OF NAMING ONE TEST COUNT AS WORDING.
     "tablets", "single" and "Test 2" are three ways of saying which test in a
     record this is; "chewable tablets", "buffer stage" and "acid stage" say what
     the test IS, and two of those are two different tests however alike their
     times look. So a pairing needs both sides to be a generic name, and two
     numbered tests never pair with each other. */
  var generic=function(d){ return /^(single|tablet|tablets|capsule|capsules|the tablet|test\s*\d+)$/.test(d); };
  if(!generic(da)||!generic(db)) return false;
  var na=/^test\s*\d+$/.test(da), nb=/^test\s*\d+$/.test(db);
  if(na&&nb) return false;
  return true;
}
function cmpRecords(ids){
  var out=[];
  (ids||[]).forEach(function(i){ var a=null; try{ a=byId[i]; }catch(e){ a=null; } if(a&&out.indexOf(a)<0) out.push(a); });
  return out;
}
function cmpStrength(a){
  var t='';
  try{ t=(typeof strengthLabel==='function')?strengthLabel(a):''; }catch(e){ t=''; }
  if(!t){ try{ t=(a.form||'')+((a.dose!=null)?(' '+a.dose+' mg'):''); }catch(e){ t=''; } }
  return String(t||'').trim();
}
function cmpBadge(a){
  try{ var b=basisInfo(a); return (b&&b.meta&&b.meta.label)||''; }catch(e){ return ''; }
}
/* ---- WHAT TO TEST NEXT, AT THE FOOT OF A COMPARISON ----
   A recommendation, in words, of the one variable a trial could move next. It
   is derived from what actually moved between the two compositions and from
   nothing else: no verdict on either formula, no claim that a difference
   matters. The choice is made by one of two stated bases - the movement that is
   largest, or the movement the records' own data explains least (no caution in
   either record names the component) - and the line says which basis it used.
   Where nothing a trial could test moved, it says that instead of naming one. */
function cmpNextVariable(recs,order,seen,byRec){
  function num(v){ var x=Number(String(v==null?'':v).replace(/[^0-9.\-]/g,'')); return (v==null||v===''||!isFinite(x))?null:x; }
  function cautioned(a,nm){
    var first=String(nm||'').toLowerCase().replace(/\s*\([^)]*\)\s*$/,'').split(/[\s,]+/)[0];
    if(!first||first.length<4) return true; /* too short to match safely: treat as possibly explained */
    var list=(a&&a.cautions)||[];
    for(var i=0;i<list.length;i++){ if(String(list[i]).toLowerCase().indexOf(first)>=0) return true; }
    return false;
  }
  var movers=[], only=[];
  order.forEach(function(k){
    var present=[], idxs=[];
    byRec.forEach(function(m,i){ if(m[k]){ present.push(m[k]); idxs.push(i); } });
    if(present.length===recs.length){
      var p=present.map(function(r){ return num(r[2]); });
      if(p.length===2 && p[0]!=null && p[1]!=null && Math.abs(p[0]-p[1])>0.004){
        var caut=false;
        present.forEach(function(r,i){ if(cautioned(recs[idxs[i]],r[0])) caut=true; });
        movers.push({k:k,label:seen[k].name,delta:Math.abs(p[0]-p[1]),pct:p,caut:caut,who:idxs});
      }
    } else if(present.length===1){
      only.push({k:k,label:seen[k].name,who:recs[idxs[0]].name||recs[idxs[0]].id});
    }
  });
  function fig(x){ return (typeof f2==='function')?f2(x):String(x); }
  var nm=function(a){ return esc(a.name||a.id); };
  var out='';
  if(recs.length!==2){
    out='<div class="cmphead cmpgap"><b>What to test next</b> <span class="cmpnote">A recommendation from this comparison, not a verdict on either formula.</span></div>'+
      '<div class="cmpnext" data-cmpnext="1"><p class="cmpnote" style="margin:0">A next variable is named for a pair of records. With '+recs.length+' records on the screen this names none, because the movement it would have to weigh is between more than two formulas.</p></div>';
    return out;
  }
  if(!movers.length && !only.length){
    /* two records with no composition to read are not two compositions that
       agree: the block says which of the two it is looking at */
    var rows=0;
    recs.forEach(function(a){ rows+=((a.formula||[]).length); });
    var body=(rows===0)
      ? 'Neither of these records carries a composition of its own, so there is nothing here for a trial to move. No next variable is named, and none is invented.'
      : 'These two compositions differ in nothing a trial could test on this reading: no component they both carry prints a different percentage, and neither carries a component the other lacks. No next variable is named here, and none is invented.';
    return '<div class="cmphead cmpgap"><b>What to test next</b> <span class="cmpnote">A recommendation from this comparison, not a verdict on either formula.</span></div>'+
      '<div class="cmpnext" data-cmpnext="1" data-cmpnextbasis="'+(rows===0?'no composition':'nothing moved')+'"><p style="margin:0 0 6px">'+body+'</p></div>';
  }
  var pick=null, basis='';
  var unex=movers.filter(function(m){ return !m.caut; }).sort(function(a,b){ return b.delta-a.delta; });
  var big=movers.slice().sort(function(a,b){ return b.delta-a.delta; });
  if(unex.length){ pick=unex[0]; basis='least explained'; }
  else if(big.length){ pick=big[0]; basis='largest movement'; }
  if(!pick){
    var o=only[0];
    return '<div class="cmphead cmpgap"><b>What to test next</b> <span class="cmpnote">A recommendation from this comparison, not a verdict on either formula.</span></div>'+
      '<div class="cmpnext" data-cmpnext="1" data-cmpnextbasis="only difference"><p style="margin:0 0 6px"><b>Recommendation: test whether '+esc(o.label)+' belongs in the formula at all.</b> It is the only difference between the two that a trial could move: '+esc(o.label)+' is in '+esc(o.who)+' and not in the other record.</p>'+
      '<p class="cmpnote" style="margin:0">This is a recommendation, chosen because it is the only difference a trial could test. Nothing here says either composition is wrong, and nothing here says the difference matters.</p></div>';
  }
  var a=recs[pick.who[0]], b=recs[pick.who[1]];
  var moved='from '+fig(pick.pct[0])+'% w/w in '+nm(a)+' to '+fig(pick.pct[1])+'% w/w in '+nm(b);
  var why=(basis==='least explained')
    ? 'It is the one that moved between the two and that the records\u2019 own data explains least: no caution in either record names it, and its level moved '+moved+'.'
    : 'It is the one that moved most between the two: its level moved '+moved+'.';
  return '<div class="cmphead cmpgap"><b>What to test next</b> <span class="cmpnote">A recommendation from this comparison, not a verdict on either formula.</span></div>'+
    '<div class="cmpnext" data-cmpnext="1" data-cmpnextbasis="'+esc(basis)+'"><p style="margin:0 0 6px"><b>Recommendation: test the level of '+esc(pick.label)+' next.</b> '+why+'</p>'+
    '<p class="cmpnote" style="margin:0">This is a recommendation: it was chosen because it is the '+esc(basis==='least explained'?'least explained of what moved':'largest movement')+' between these two compositions. Nothing here says either record\u2019s level is wrong, and nothing here says the difference matters.</p></div>';
}
function compareView(ids){
  /* a comparison opened from a link has no card on the page yet: the list view
     draws none until a record is opened, so the comparison makes the surface it
     needs rather than depending on a card being there first */
  var host=document.querySelector('#card .card');
  if(!host){
    var holder=document.querySelector('#card')||document.querySelector('.paneR');
    if(!holder) return;
    holder.innerHTML='<div class="card"></div>';
    host=holder.querySelector('.card');
    if(!host) return;
  }
  var recs=cmpRecords(ids);
  if(recs.length<2){
    host.innerHTML='<div class="cmpwrap"><div class="cmphead"><b>Compare records</b></div>'+
      '<p class="cmpnote">Pick at least two records to compare. Open a record and press <b>Compare</b>, then choose the second one.</p></div>';
    return;
  }
  var n=recs.length;
  /* ---- composition, as a union of components ---- */
  var order=[], seen={}, byRec=[];
  recs.forEach(function(a,ci){
    var map={};
    (a.formula||[]).forEach(function(r){
      var k=cmpKey(r[0]);
      if(!k) return;
      if(!(k in seen)){ seen[k]={name:String(r[0]||''), rows:[]}; order.push(k); }
      map[k]=r;
    });
    byRec.push(map);
  });
  /* TWO RECORDS CAN NAME ONE COMPONENT DIFFERENTLY - "Berberine" in one,
     "Berberine hydrochloride" in another. That is a fact about the two names,
     and it is the only fact this can state: no record here says the two are the
     same substance, so nothing here says it either. The two rows are printed
     next to each other, each still carrying its own record's figure, with one
     line between them that names the difference and claims nothing more. */
  var cmpGroups=[], cmpUsed={};
  order.forEach(function(k){
    if(cmpUsed[k]) return;
    var rel=[k];
    order.forEach(function(k2){
      if(k2===k||cmpUsed[k2]) return;
      var short=(k.length<=k2.length)?k:k2, long=(k.length<=k2.length)?k2:k;
      if(long.indexOf(short)===0 && /^[\s\-]/.test(long.slice(short.length))) rel.push(k2);
    });
    rel.forEach(function(x){ cmpUsed[x]=1; });
    if(rel.length>1) cmpGroups.push(rel);
  });
  if(cmpGroups.length){
    var reordered=[], done={};
    order.forEach(function(k){
      if(done[k]) return;
      var g=null;
      cmpGroups.forEach(function(gr){ if(gr.indexOf(k)>=0) g=gr; });
      if(g){ g.forEach(function(x){ if(!done[x]){ reordered.push(x); done[x]=1; } }); }
      else { reordered.push(k); done[k]=1; }
    });
    order=reordered;
  }
  var h='<div class="cmpwrap">';
  h+='<div class="cmphead"><b>Comparing '+n+' records</b> <span class="cmpnote">Rows are aligned by component. A component a record does not carry says so; it is not shown as zero. Each figure is printed as its own record prints it.</span></div>';
  h+='<div class="cmpscroll"><table class="cmpt"><thead><tr><th class="cmprowh">Component</th>';
  recs.forEach(function(a){
    h+='<th class="cmpcol"><span class="cmpname">'+esc(a.name||a.id)+'</span>'+
       '<span class="cmpstr">'+esc(cmpStrength(a))+'</span>'+
       '<span class="cmpbadge">'+esc(cmpBadge(a))+'</span>'+
       '<span class="cmpsrc">'+esc(srcCheckedText(a.id).text)+'</span>'+
       '<button type="button" class="cmpadd" data-cmpadd="'+esc(a.id)+'">+ Add a record</button></th>';
  });
  h+='</tr></thead><tbody>';
  order.forEach(function(k){
    var any=false;
    byRec.forEach(function(m){ if(m[k]) any=true; });
    if(!any) return;
    var label=seen[k].name;
    byRec.forEach(function(m){ if(m[k]&&String(m[k][0]).length>label.length) label=String(m[k][0]); });
    h+='<tr><td class="cmprowh"><b>'+esc(seen[k].name)+'</b><span class="cmprole">'+esc((byRec.find(function(m){ return m[k]; })||{})[k]?((byRec.find(function(m){return m[k];})[k][1])||''):'')+'</span></td>';
    byRec.forEach(function(m){
      var r=m[k];
      if(!r){ h+='<td class="cmpcol"><span class="cmpabsent">not in this record</span></td>'; return; }
      var pct=(r[2]==null||r[2]==='')?'':(f2(r[2])+'% w/w');
      var mg=(r[3]==null||r[3]==='')?'':(fmt(r[3])+' mg');
      h+='<td class="cmpcol"><span class="cmpval">'+(pct||'<span class="cmpabsent">no percentage printed</span>')+'</span>'+
         '<span class="cmpmg">'+(mg||'<span class="cmpabsent">no mass printed</span>')+'</span></td>';
    });
    h+='</tr>';
    var _g=null;
    cmpGroups.forEach(function(gr){ if(gr[gr.length-1]===k) _g=gr; });
    if(_g){
      var _parts=[];
      _g.forEach(function(key){
        var idx=-1;
        byRec.forEach(function(m,i){ if(m[key]&&idx<0) idx=i; });
        _parts.push('\u201c'+esc(seen[key].name)+'\u201d in '+esc((recs[idx]||{}).name||''));
      });
      h+='<tr class="cmpnames"><td colspan="'+(n+1)+'">These records name the component differently: '+_parts.join(', and ')+'.</td></tr>';
    }
  });
  h+='</tbody></table></div>';
  /* ---- checks, as a union of the tests each record carries ---- */
  var torder=[], tseen={}, tmaps=[];
  recs.forEach(function(a){
    var map={};
    var rows=[]; try{ rows=trialReadingRows(a)||[]; }catch(e){ rows=[]; }
    rows.forEach(function(r){
      var k=String(r.test||'').toLowerCase().replace(/\s+/g,' ').trim();
      if(!k) return;
      if(!(k in tseen)){ tseen[k]={label:String(r.test||'')}; torder.push(k); }
      map[k]=r;
    });
    tmaps.push(map);
  });
  if(torder.length){
    h+='<div class="cmphead cmpgap"><b>Checks</b> <span class="cmpnote">Each column prints that record\u2019s own limit, in its own words. Two limits worded differently are left as two claims; nothing is converted or averaged.</span></div>';
    h+='<div class="cmpscroll"><table class="cmpt"><thead><tr><th class="cmprowh">Check</th>';
    recs.forEach(function(a){ h+='<th class="cmpcol"><span class="cmpname">'+esc(a.name||a.id)+'</span></th>'; });
    h+='</tr></thead><tbody>';
    /* the same adjacency treatment the component names get, on the narrower
       rule above: two wordings of one test print next to each other with one
       line that names the wording difference and claims nothing about method */
    var chkGroups=[], chkUsed={};
    torder.forEach(function(k){
      if(chkUsed[k]) return;
      var rel=[k];
      torder.forEach(function(k2){
        if(k2===k||chkUsed[k2]) return;
        if(chkSameTestWordedDifferently(tseen[k].label,tseen[k2].label)) rel.push(k2);
      });
      rel.forEach(function(x){ chkUsed[x]=1; });
      if(rel.length>1) chkGroups.push(rel);
    });
    if(chkGroups.length){
      var tre=[], tdone={};
      torder.forEach(function(k){
        if(tdone[k]) return;
        var g=null;
        chkGroups.forEach(function(gr){ if(gr.indexOf(k)>=0) g=gr; });
        if(g){ g.forEach(function(x){ if(!tdone[x]){ tre.push(x); tdone[x]=1; } }); }
        else { tre.push(k); tdone[k]=1; }
      });
      torder=tre;
    }
    torder.forEach(function(k){
      h+='<tr><td class="cmprowh"><b>'+esc(tseen[k].label)+'</b></td>';
      tmaps.forEach(function(m){
        var r=m[k];
        if(!r){ h+='<td class="cmpcol"><span class="cmpabsent">not in this record</span></td>'; return; }
        h+='<td class="cmpcol"><span class="cmpval">'+(r.limit?esc(String(r.limit)):'<span class="cmpabsent">no limit on this record</span>')+'</span></td>';
      });
      h+='</tr>';
      var _tg=null;
      chkGroups.forEach(function(gr){ if(gr[gr.length-1]===k) _tg=gr; });
      if(_tg){
        var _tp=[];
        _tg.forEach(function(key){
          var idx=-1;
          tmaps.forEach(function(m,i){ if(m[key]&&idx<0) idx=i; });
          _tp.push('\u201c'+esc(tseen[key].label)+'\u201d in '+esc((recs[idx]||{}).name||''));
        });
        h+='<tr class="cmpnames"><td colspan="'+(n+1)+'">These records word the test differently: '+_tp.join(', and ')+'. The two rows are left as they are written; nothing here says they are the same test.</td></tr>';
      }
    });
    h+='</tbody></table></div>';
  } else {
    h+='<div class="cmphead cmpgap"><b>Checks</b> <span class="cmpnote">None of these records prints a finished-product test limit, so there is nothing to line up here.</span></div>';
  }
  /* the recommendation sits at the foot, under the two tables it is drawn from */
  try{ h+=cmpNextVariable(recs,order,seen,byRec); }catch(e){}
  h+='<div class="cmpfoot"><button type="button" class="cmplink" data-cmpopen="'+esc(recs[0].id)+'">Open '+esc(recs[0].name||recs[0].id)+'</button>'+
     /* the comparison prints as its own A4 report from here: the record\u2019s
        print row is not on this screen, so without this the report would have
        no control of its own where it is actually made */
     '<button type="button" class="cmplink" data-sheet="compare">Print the comparison report</button>'+
     '<span class="cmpnote">Comparing is reading, not judging: no column is marked better, and no figure is adjusted to make the two line up.</span></div>';
  h+='</div>';
  host.innerHTML=h;
  try{ host.setAttribute('data-mdtab',''); }catch(e){}
  try{ _scrollToEl(host,0); }catch(e){}
}
window.compareView=compareView;
/* the picker: a sheet of records to add to the comparison */
function cmpPicker(current){
  var html='<div class="cmpicklist">';
  DATA.forEach(function(a){
    if(a.id===current) return;
    html+='<button type="button" class="cmpick" data-cmpick="'+esc(a.id)+'"><b>'+esc(a.name||a.id)+'</b><span>'+esc(cmpStrength(a))+'</span></button>';
  });
  html+='</div>';
  openSheet('Compare with this record', html, true);
}
window.cmpPicker=cmpPicker;
document.addEventListener('click',function(e){
  var t=e.target&&e.target.closest?e.target.closest('[data-cmpick],[data-cmpadd],[data-cmpopen]'):null;
  if(!t) return;
  try{
    if(t.hasAttribute('data-cmpick')){
      var pick=t.getAttribute('data-cmpick');
      var cur=(window.S&&S.id)||'';
      var ids=compareIdsInHash();
      var list=(ids.length?ids.slice():[]).concat([pick]);
      if(!list.length) list=[cur,pick];
      if(cur&&list.indexOf(cur)<0&&!ids.length) list=[cur,pick];
      list=list.slice(0,3);
      /* THE ADDRESS IS WRITTEN, NOT NAVIGATED TO. Assigning location.hash is a
         same-document navigation: the app's own popstate handler sees a hash that
         is not #api=, reads it as "the reader left the record", calls backToList
         and clears the address before hashchange can draw anything. That is why
         pressing a card in this picker closed it and showed nothing. replaceState
         records the same shareable link without moving through history, and the
         comparison is drawn here, the way the composition bar's pick draws it. */
      var _ch='#compare='+list.map(encodeURIComponent).join(',');
      closeSheet();
      try{ if(location.hash!==_ch) history.replaceState(null,'',_ch); }catch(e){}
      try{ compareView(list); }catch(e){}
      return;
    }
    if(t.hasAttribute('data-cmpadd')){ cmpPicker(t.getAttribute('data-cmpadd')); return; }
    if(t.hasAttribute('data-cmpopen')){
      var id=t.getAttribute('data-cmpopen');
      location.hash='api='+encodeURIComponent(id);
      try{ select(id); }catch(e2){}
      return;
    }
  }catch(err){}
});
function compareIdsInHash(){
  var m=/[#&]compare=([^&]+)/.exec(location.hash||'');
  if(!m) return [];
  return m[1].split(',').map(function(x){ try{ return decodeURIComponent(x); }catch(e){ return x; } }).filter(Boolean);
}
window.compareIdsInHash=compareIdsInHash;
/* a #compare= link opened directly, or reloaded, has to render the comparison:
   the app's own start-up path opens a record, and would otherwise leave the
   card empty under a comparison URL */
try{
  var _cmpBoot=function(){ var ids=compareIdsInHash(); if(ids.length){ try{ compareView(ids); }catch(e){} } };
  window.addEventListener('load',function(){ setTimeout(_cmpBoot,200); });
  setTimeout(_cmpBoot,400);
}catch(e){}
/* START A DEVELOPMENT TRIAL FROM THE TOP OF THE RECORD.
   Presses the Development Trials tab the card already draws, then puts the
   reader at the trial form that tab already contains and leaves the caret in
   its first field. Nothing here builds a form, reads a record or writes a
   value: the form, its fields and its data are the ones the tab has always
   had, so the two ways in cannot drift apart. */
function startTrialFromHead(){
  try{
    var host=document.querySelector('#card .card'); if(!host) return;
    var btns=Array.prototype.slice.call(host.querySelectorAll('.secbtn'));
    var tab=null;
    for(var i=0;i<btns.length;i++){
      if((btns[i].textContent||'').replace(/\s+/g,' ').trim()==='Trials'){ tab=btns[i]; break; }
    }
    if(!tab) return;
    if(!tab.classList.contains('on')) tab.click();
    var form=host.querySelector('[data-trialentry],[data-trialnone]');
    if(!form) return;
    var off=((typeof stackH==='function')?(stackH()||0):0)+10;
    if(typeof _scrollToEl==='function') _scrollToEl(form,off); else form.scrollIntoView({block:'start'});
    var f=form.querySelector('input.tin, select, input');
    if(f&&f.focus){ try{ f.focus({preventScroll:true}); }catch(e){ try{ f.focus(); }catch(e2){} } }
  }catch(e){}
}
window.startTrialFromHead=startTrialFromHead;
/* THE REMAINDER AND THE TOTAL MOVE WHEN A LEVEL DOES.
   A stated row's percentage is an input on the screen. When it changes, this
   recomputes the two rows the record does not state as figures: the remainder
   (100.00 minus the stated rows) and the total. Every other row keeps the figure
   the document prints, untouched, and nothing is written back to the record -
   the change lives on this screen until the card is redrawn.
   Both computed rows carry a marker naming the arithmetic as this tool's, so a
   reader can never mistake a computed remainder for a document figure. */
function compRecalc(inp){
  try{
    var tbl=inp.closest('table.mbt'); if(!tbl) return;
    var batch=Number(tbl.getAttribute('data-batch'))||0;
    var sum=0, editables=tbl.querySelectorAll('input.compedit');
    Array.prototype.forEach.call(editables,function(e){
      var v=Number(String(e.value).replace(/[^0-9.\-]/g,''));
      if(isFinite(v)) sum+=v;
    });
    /* THE ROW BEING EDITED MOVES FIRST.
       Its own mass follows its percentage and the batch weight, and its own
       sentence follows with it: a table where the percentage says 3.00 and the
       mass beside it still says 1.00 is a table that no longer adds up, and the
       one figure a reader just changed is the worst figure to leave behind. */
    var _row=inp.closest('tr');
    if(_row){
      var _pv=Number(String(inp.value).replace(/[^0-9.\-]/g,''));
      if(!isFinite(_pv)) _pv=0;
      var _g=_pv*batch/100;
      var _gs=_row.querySelector('[data-grams]');
      if(_gs) _gs.textContent=f2(_g);
      var _cl=_row.querySelector('.calcline');
      if(_cl){
        var _roleEl=_row.querySelector('.refsub');
        var _isAct=/^\s*active\b/i.test(_roleEl?(_roleEl.textContent||''):'');
        var _line=f2(_pv)+'% \u00d7 '+fmt(batch)+' g \u00f7 100 = '+f2(_g)+' g';
        if(_isAct) _line+=' = '+f2(_pv*10)+' mg/g';
        _line+=' \u00b7 basis: weight percentage of the batch'+(_isAct?' \u00b7 conversion: % w/w \u2192 mg/g (\u00d710), the same figure in another unit':' \u00b7 conversion: none');
        _cl.textContent=_line;
      }
    }
    var rest=Math.round((100-sum)*100)/100;
    if(rest<-0.005) rest=0;
    var wRow=tbl.querySelector('tr[data-water]');
    if(wRow){
      var cells=wRow.querySelectorAll('td');
      if(cells[1]) cells[1].textContent=f2(rest);
      if(cells[2]) cells[2].textContent=f2(rest*batch/100);
      var cl=wRow.querySelector('.calcline');
      /* the same sentence vfCalcLine writes for this row, so the line does not
         change shape when a level is changed: the input, the basis, the
         arithmetic, the result, in both columns the row prints */
      if(cl) cl.textContent='q.s.: '+fmt(batch)+' g minus the other rows ('+f2(sum*batch/100)+' g) = '+f2(rest*batch/100)+' g, which is '+f2(rest)+'% of the batch \u00b7 basis: the remainder of the batch, computed from the rows above it, not typed';
    }
    var tp=tbl.querySelector('[data-totpct]'), tg=tbl.querySelector('[data-totg]');
    if(tp) tp.textContent=f2(sum+rest);
    if(tg) tg.textContent=f2((sum+rest)*batch/100);
    tbl.setAttribute('data-live','1');
  }catch(e){}
}
window.compRecalc=compRecalc;
document.addEventListener('input',function(e){
  var t=e.target;
  if(!t||!t.classList||!t.classList.contains('compedit')) return;
  compRecalc(t);
});
document.addEventListener('change',function(e){
  var t=e.target;
  if(!t||!t.classList||!t.classList.contains('compedit')) return;
  compRecalc(t);
});
function mergedUI(a){
  var host=document.querySelector('#card .card');
  if(!host) return;
  /* 1. the record band: identity on the left, four figure chips on the right */
  var h2=host.querySelector('h2'), sub=host.querySelector('.sub'),
      badges=host.querySelector('.badges'), sum=host.querySelector('.sum'),
      sumline=host.querySelector('.sumline');
  var head=host.querySelector('.rhead');
  if(!head){ head=document.createElement('div'); head.className='rhead'; host.insertBefore(head,host.firstChild); }
  /* a way back to the list from a card, shown only where the list can leave the
     screen: on a phone the card is under it, and a reader 14 screens down had
     no way back except the browser's own */
  try{
    if(!host.querySelector('.backlist')){
      var _bk=document.createElement('button');
      _bk.type='button'; _bk.className='backlist';
      _bk.textContent='\u2190 Back to the list';
      _bk.onclick=function(){ leaveCardToList(); };
      var _id0=host.querySelector('.rhead')||host;
      if(_id0.firstChild) _id0.insertBefore(_bk,_id0.firstChild); else _id0.appendChild(_bk);
    }
  }catch(e){}
  /* the sentence a record without a formula carries is written into that
     record's own render (docGapCard). Here it is only placed: the section
     classifier moves every top-level child of the card into a panel, so without
     this the line travels into the first tab instead of staying on the face
     where the reader meets the record. Moving an element that is already in the
     head is a no-op, so this is safe on every render. */
  /* the stub line is a direct child of the card and stays there: the section
     classifier is told to skip it (see skipList), so it reads on the face above
     the tabs rather than travelling into the first tab */
  var id=host.querySelector('.mdid');
  if(!id){ id=document.createElement('div'); id.className='mdid'; head.insertBefore(id,head.firstChild); }
  [h2,sub,badges].forEach(function(n){ if(n&&n.parentNode!==id) id.appendChild(n); });
  /* WHEN THIS RECORD'S SOURCES WERE LAST RETRIEVED, on the face of the card.
     The date is the newest one the record's own reference entries carry, and
     nothing else: a record whose entries carry none says so instead of showing
     a blank, borrowing the record's review date, or falling back to a default.
     It sits inside .mdid, beside the name, so the section classifier cannot
     carry it into a tab. */
  try{
    var sc=host.querySelector('.srccheck');
    if(!sc){ sc=document.createElement('p'); sc.className='srccheck'; }
    var _sct=srcCheckedText(a&&a.id);
    sc.setAttribute('data-srcdate',_sct.date||'');
    if(sc.textContent!==_sct.text) sc.textContent=_sct.text;
    if(sub&&sub.parentNode===id) id.insertBefore(sc,sub.nextSibling);
    else if(sc.parentNode!==id) id.appendChild(sc);
  }catch(e){}
  /* START A DEVELOPMENT TRIAL FROM THE TOP OF THE RECORD.
     The trial loop is the tool's own idea, and the trial data is what makes the
     rest of the card worth comparing, but the only way in was the third tab.
     This is a second way in, not a new flow: it presses the tab the card
     already has, and puts the reader at the form that tab already draws, with
     the same fields and the same record behind them. It is not offered on a
     record with no formula, because there is no batch to record against and a
     button there would promise a form the record cannot support. */
  try{
    var st=host.querySelector('.starttrial');
    var _canTrial=!!((a&&a.formula&&a.formula.length)||(a&&a.capsule&&a.capsule.formula&&a.capsule.formula.length));
    if(!st){ st=document.createElement('button'); st.type='button'; st.className='starttrial'; st.setAttribute('data-starttrial','1'); }
    if(st.textContent!=='Start a development trial') st.textContent='Start a development trial';
    st.hidden=!_canTrial;
    st.onclick=function(ev){
      if(ev&&ev.stopPropagation) ev.stopPropagation();
      if(ev&&ev.preventDefault) ev.preventDefault();
      startTrialFromHead(); return false;
    };
    if(_canTrial){
      /* outside the pinned title row: an action scrolls with the card, the
         pinned block is the name and the tab bar only */
      if(st.parentNode!==head||st.previousElementSibling!==id) head.insertBefore(st,id.nextSibling);
    }
  }catch(e){}
  /* COMPARE THIS RECORD WITH ANOTHER, from the same place: the head already
     offers the trial loop, and comparing is the other thing a reader does with
     two records open. The picker is a sheet; the view is #compare=, a link. */
  try{
    var cb=host.querySelector('.startcmp');
    if(!cb){ cb=document.createElement('button'); cb.type='button'; cb.className='startcmp'; cb.setAttribute('data-startcmp','1'); cb.textContent='Compare'; }
    cb.onclick=function(ev){
      if(ev&&ev.stopPropagation) ev.stopPropagation();
      if(ev&&ev.preventDefault) ev.preventDefault();
      try{ cmpPicker((a&&a.id)||''); }catch(e){}
      return false;
    };
    var _cba=host.querySelector('.starttrial');
    if(_cba&&_cba.parentNode===head){ if(cb.previousElementSibling!==_cba) head.insertBefore(cb,_cba.nextSibling); }
    else if(cb.parentNode!==head) head.insertBefore(cb,id.nextSibling);
  }catch(e){}

  if(sum&&sum.parentNode!==head) head.appendChild(sum);
  /* OPEN ON THIS RECORD: the Risk assessment's unresolved points, put on the
     face so a reader meets them before the formula rather than after it. Three
     sources, and the subtitle names the one that is actually printing: the
     entries written for this record's Risk assessment tab, which are this tool's
     reading of the record's own data; a list the record itself carries, which is
     the record's own words; or the generic defaults every record falls back to.
     The strip adds no unknown, supplies no reason the record does not give, and
     ranks nothing. If a record carries nothing open it draws nothing - an empty
     strip would be a promise, and a manufactured first step would be advice this
     tool has no basis for. */
  try{
    var fs=host.querySelector('.firststrip');
    var _fu=(a&&a.unknowns&&a.unknowns.length)?a.unknowns:null;
    var _fItems=[];
    /* the subtitle travels with the list it belongs to: the record's own words
       for the record's own list, this tool's reading for the entries this tool
       wrote, and the sentence the strip has always carried for the defaults */
    var _fSub='What the Risk assessment leaves unresolved, in the record\u2019s own words.';
    var _rn=null;
    try{ _rn=(typeof RISKNOTES!=='undefined'&&a&&a.id&&RISKNOTES[a.id]&&RISKNOTES[a.id].items)?RISKNOTES[a.id].items:null; }catch(e){ _rn=null; }
    if(_rn&&_rn.length){
      _fItems=_rn.map(function(it){ return String((it&&it.t)||''); }).filter(function(t){ return !!t; });
      _fSub='What the Risk assessment leaves unresolved in this record\u2019s own data, as this tool reads it.';
    } else if(_fu){
      _fItems=_fu.slice();
    } else {
      /* the same fallback the Risk assessment block uses, built the same way, so
         the strip and the tab cannot disagree about what is open */
      try{ _fItems=(typeof unknownsItemsFor==='function')?unknownsItemsFor(a):[]; }catch(e){ _fItems=[]; }
    }
    if(!_fItems.length){ if(fs&&fs.parentNode) fs.parentNode.removeChild(fs); }
    else{
      if(!fs){ fs=document.createElement('div'); fs.className='firststrip'; fs.setAttribute('data-firststrip','1'); }
      var _fh='<div class="fsh"><b>Open on this record</b><span>'+esc(_fSub)+'</span></div><ul>';
      _fItems.forEach(function(t){ _fh+='<li>'+esc(t)+'</li>'; });
      _fh+='</ul>';
      if(fs.innerHTML!==_fh) fs.innerHTML=_fh;
      if(fs.parentNode!==head) head.appendChild(fs);
    }
  }catch(e){}

  /* the reference product sits directly under the four numbers */
  try{
    var _oldRb=host.querySelector('.refblock'); if(_oldRb&&_oldRb.parentNode) _oldRb.parentNode.removeChild(_oldRb);
    /* a refusal gets no reference product: the block names a brand and a
       regulator for a form the record does not hold, which is the same leak as
       the market section under a refusal */
    /* a documented composition holds no formula for any form, so formAvailable
       is false for it and the reference product used to vanish from the card
       altogether: the reference is not a property of a formula, and a record
       whose register lookup came back empty has to be able to say so */
    var _rb=(typeof formAvailable==='function'&&!formAvailable(a,S.form)&&a.kind!=='docgap')?'':refBlock(a);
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
  /* the reference product on the face: no record is silent about whether it
     has one, and the line is placed outside every panel so it reads before the
     tabs rather than behind a collapsed section */
  try{
    var _oldRl=host.querySelector('.refnoline'); if(_oldRl&&_oldRl.parentNode) _oldRl.parentNode.removeChild(_oldRl);
    var _rl=refFaceLine(a);
    if(_rl){
      var _rlEl=document.createElement('div'); _rlEl.className='refnoline'; _rlEl.innerHTML=_rl;
      /* a quiet line, not body copy: it sits directly above the tabs, on the
         face, where a reader meets the record without opening anything */
      _rlEl.setAttribute('style','margin:8px 0 0;padding:7px 10px;border-left:3px solid #c9d6e2;background:#faf9f8;font-size:12.5px;line-height:1.45;color:#41505e');
      var _bar=host.querySelector('.secbar');
      if(_bar&&_bar.parentNode===host) host.insertBefore(_rlEl,_bar);
      else if(head&&head.parentNode) host.insertBefore(_rlEl,head.nextSibling);
      else host.insertBefore(_rlEl,host.firstChild);
    }
  }catch(e){}
  if(sumline){
    if(!sumline.classList.contains('mdsumline')){ sumline.className='mdsumline'; }
    /* the sentence that explains the basis is not part of the pinned block: it
       sits directly under the head and scrolls away with the card */
    if(sumline.parentNode!==host) host.insertBefore(sumline,head.nextSibling);
  }
  /* 2. the coverage block used to be pinned outside every tab, directly under
     the band, so it showed on all five. It is a record of the sources, so it
     now travels into the references with the rest of the provenance; nothing
     here holds it on the face. */
  var cov=null;
  var anchorEl=(sumline||head);
  /* 3. unwrap the one wrapper the card's sections were built inside */
  var mb=host.querySelector(':scope > .mbline');
  if(mb){
    /* THE LABEL AND THE SENTENCE IT INTRODUCES ARE ONE LINE, so they are
       wrapped together and travel to the same tab. Moved out on its own, the
       <b>Mass balance check:</b> label was read by the tab classifier as a bare
       <b> beginning "mass balance" and sent to Calculation & trace, while the
       sentence after it stayed in Composition: the calc tab printed a label with
       nothing after it, on screen and on the sheet, and Composition printed the
       sentence starting mid-thought. */
    var _lb=mb.firstChild;
    if(_lb&&_lb.nodeType===1&&_lb.tagName==='B'&&/^mass balance/i.test(String(_lb.textContent||''))&&_lb.nextSibling&&_lb.nextSibling.nodeType===3){
      var _sn=_lb.nextSibling, _pair=document.createElement('span'); _pair.className='mdtxt';
      mb.insertBefore(_pair,_lb);
      _pair.appendChild(_lb); _pair.appendChild(_sn);
    }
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
  /* ---- the seven sections of the Composition tab -------------------------
     The card is long, and the reader needs the formula first, the reasoning
     second, and the paperwork last. Each block lands in one section, so no
     sentence appears twice on the tab. */
  function groupCompositionSections(panel){
    if(!panel||panel.getAttribute('data-grouped')==='1') return;
    panel.setAttribute('data-grouped','1');
    /* the trial block and the print bar arrive inside the basis box: lift them
       out so they can be sectioned on their own */
    ['[data-trial1pointer]','[data-briefbar]'].forEach(function(sel){
      var el=panel.querySelector(sel);
      if(el&&el.parentNode!==panel) panel.insertBefore(el,el.parentNode);
    });
    var kids=Array.prototype.slice.call(panel.children);
    /* the table opens the tab: a formulator opens Composition to see the
       formula, and it used to sit under five paragraphs of explanation, a quoted
       block and the reference list. The prose follows the table now. */
    var order=[['Formula Composition',true],['Formula Summary',true],['Scientific Rationale',false],
               ['Product & Market Information',false],
               ['Performance Testing Considerations',false]];
    function sectOf(el){
      var c=(el.className||'').toString();
      /* the card carries one sentence about the first trial: it says the trial
         is written out in full on the Development Trials tab, so it opens that
         section here rather than sitting in the summary */
      if(el.hasAttribute&&el.hasAttribute('data-trial1pointer')) return 'First Development Trial';
      /* the sentence about the monograph not being this form's belongs to the
         summary, right under the label sentence it qualifies */
      if(el.hasAttribute&&el.hasAttribute('data-specform')) return 'Formula Summary';
      if(el.hasAttribute&&el.hasAttribute('data-phtarget')) return 'Scientific Rationale';
      if(el.hasAttribute&&el.hasAttribute('data-neutraliser')) return 'Scientific Rationale';
      /* the calculation blocks keep their own section: the mass balance, the
         strip that carries it and the steps that reach it */
      if(c.indexOf('mbstrip')>=0||c.indexOf('formula-head')>=0||c.indexOf('stack2')>=0) return 'Calculation & Traceability';
      if(el.tagName==='B'){ var _bt=(el.textContent||'').trim(); if(/^mass balance/i.test(_bt)) return 'Calculation & Traceability'; }
      if(el.tagName==='DETAILS'){
        var _sm=((el.querySelector('summary')||{}).textContent||'').trim();
        if(/^(Calculation steps|How the numbers were calculated)/i.test(_sm)) return 'Calculation & Traceability';
      }
      if(el.hasAttribute&&el.hasAttribute('data-sum')) return 'Formula Summary';
      if(el.hasAttribute&&el.hasAttribute('data-comphead')) return 'Formula Composition';
      /* the proposed composition is a composition block: it carries its own
         table, and the bare-table rule below would hoist that table out of it */
      if(el.hasAttribute&&el.hasAttribute('data-proposal')) return 'Formula Composition';
      /* the one line that counts what the composition rows are made of belongs
         to the composition, not to the summary: it is counted from the rows
         below it and means nothing away from them */
      if(el.hasAttribute&&el.hasAttribute('data-rows-sum')) return 'Formula Composition';
      if(el.hasAttribute&&el.hasAttribute('data-briefbar')) return 'Export & Reports';
      if(c.indexOf('basisbox')>=0) return 'Formula Summary';
      /* the specification table is wrapped in the same scrolling wrapper as the
         composition table, and the generic rule below sent it to Formula
         Composition: the heading above a TEST/LIMIT/SOURCE table read as if the
         table were the formula, and the monograph note stayed behind in another
         group. The spec is routed first, with its own note. */
      if(c.indexOf('spect')>=0) return 'Performance Testing Considerations';
      if(el.hasAttribute&&el.hasAttribute('data-spec')) return 'Performance Testing Considerations';
      if(el.tagName==='TABLE'&&el.classList&&el.classList.contains('spect')) return 'Performance Testing Considerations';
      if(c.indexOf('tblwrap')>=0){
        var _sp=el.querySelector&&el.querySelector('table.spect, [data-spec]');
        if(_sp) return 'Performance Testing Considerations';
        return 'Formula Composition';
      }
      /* the composition table can arrive at panel level on its own, without
         its scrolling wrapper: it is still the composition */
      if(el.tagName==='TABLE') return 'Formula Composition';
      if(c.indexOf('refwrap')>=0) return 'Product & Market Information';
      if(c.indexOf('spec')>=0) return 'Performance Testing Considerations';
      if(el.tagName==='DETAILS'){
        var sm=((el.querySelector('summary')||{}).textContent||'').trim();
        if(/^Properties|^Brands/i.test(sm)) return 'Product & Market Information';
        if(/^Performance/i.test(sm)) return 'Performance Testing Considerations';
      }
      return 'Formula Summary';
    }
    var buckets={};
    kids.forEach(function(el){ var k=sectOf(el); (buckets[k]=buckets[k]||[]).push(el); });
    var wrap=document.createElement('div'); wrap.className='csects';
    var _drawn=0;
    order.forEach(function(pair){
      var list=buckets[pair[0]]||[];
      /* An empty section is not drawn. It used to print "Nothing in this record
         belongs to this section." under its own heading, which on a record with
         little in it filled the panel with apologies; worse, those paragraphs
         were then swept into the Sources tab by the block classifier, so one
         record opened on a run of them before any real content. A section with
         nothing in it is simply not offered. */
      if(!list.length) return;
      /* a heading opens its section, whatever order the card drew it in */
      list.sort(function(a,b){ var ah=/^H3$/.test(a.tagName)?0:1, bh=/^H3$/.test(b.tagName)?0:1; return ah-bh; });
      var d=document.createElement('details'); d.className='csect'; d.setAttribute('data-csect',pair[0]);
      if(pair[1]) d.open=true;
      var sm=document.createElement('summary'); sm.textContent=pair[0];
      var body=document.createElement('div'); body.className='csectbody';
      list.forEach(function(el){ body.appendChild(el); });
      d.appendChild(sm); d.appendChild(body); wrap.appendChild(d);
      /* the reference block carries the card's own sentence about the other
         markets and, under it, the checks that sentence points at: a section
         holding them opens, so neither the claim nor the evidence sits behind a
         click the reader has to guess at. Tested after the body is filled: read
         before it, the selector threw and took the whole section with it. */
      if(!d.open&&body.querySelector('.ceblock')) d.open=true;
      _drawn++;
    });
    /* A block whose section name is not in the list above is appended to the
       last section drawn rather than dropped. Dropping it is silent: the block
       is in the DOM when the grouper starts and gone when it finishes, with
       nothing on the page to say so. */
    var _placed={};
    order.forEach(function(pair){ _placed[pair[0]]=1; });
    Object.keys(buckets).forEach(function(k){
      if(_placed[k]) return;
      var last=wrap.lastChild;
      var body=last&&last.querySelector?last.querySelector('.csectbody'):null;
      if(!body) return;
      buckets[k].forEach(function(el){ body.appendChild(el); });
    });
    /* a record with nothing at all to section says so once, not once per
       empty section */
    if(!_drawn){
      var _none=document.createElement('p'); _none.className='small';
      _none.textContent='Nothing in this record belongs to this section.';
      wrap.appendChild(_none);
    }
    while(panel.firstChild) panel.removeChild(panel.firstChild);
    panel.appendChild(wrap);
  }

  /* ---- the sections of the other four tabs --------------------------------
     The Composition tab has had named collapsible sections since the pilot;
     the other four were still one run of blocks, and on a built tablet that is
     between five and nine thousand characters under a single tab. This is the
     same component, not a second one: the same details.csect, the same CSS, the
     same rule that an empty section is not drawn.

     A section is started by the block that opens it and is named from a fixed
     list, so the same tab reads the same way on every record. A block that
     starts nothing joins the section above it, which is why nothing is left
     outside a section and no block is moved to another tab: the grouping only
     wraps what the classifier already put in the panel. */
  function tabSectionNames(tab){
    if(tab==='Calculation & Traceability') return [['Mass balance',true],['Calculation steps',false]];
    /* the tab opened to two closed rows and read as blank: its own section now
       opens, so the BCS class and the physical form are in front of the reader.
       Brands in Egypt stays closed, and Product and market keeps its own flag. */
    if(tab==='Properties') return [['Product and market',true],['Properties',true],['Brands in Egypt',false]];
    if(tab==='Risk Assessment') return [['What the checks say',true],['Cautions',false],['What this tool does not know',false],['Your own composition',false]];
    /* the trial record is the one section on this tab that is a form to fill in:
       it stays open, because a control behind a closed section is a control a
       reader has to hunt for */
    if(tab==='Development Trials') return [['The trial this tool proposes',true],['Batch and process',false],['Formula studio',false],['First Development Trial',false],['Trial record',true]];
    if(tab==='Finished-product tests') return [['Tests and limits',true],['USP dissolution',false]];
    /* the corrections open the tab: a reader who opens this tab to see where a
       figure came from is also the reader who needs to know the figure was
       changed, and the block prints nothing at all on a record with none, so the
       section is drawn only where there is something in it */
    if(tab==='References & Source Records') return [['Corrections to this record',true],['How to read this section',false],['Regulatory listing',true],['Chemical data',false],['Source records',false],['The fields, source by source',false],['Coverage',false],['References',false],['Extracted and verified',false]];
    return null;
  }
  /* Which section a block opens. The block's own words decide it, so the
     sections follow the card rather than a guess about it; a block that names
     nothing joins the section above it. Only the opening of the block is read,
     so a sentence further down cannot move it to another section. */
  function tabSectionStart(tab, el){
    var c=(el.className||'').toString(), t=el.tagName;
    var txt=(el.textContent||'').replace(/\s+/g,' ').trim().slice(0,120);
    var sum='';
    if(t==='DETAILS'){ var sm=el.querySelector('summary'); sum=((sm&&sm.textContent)||'').replace(/\s+/g,' ').trim(); }
    if(tab==='Calculation & Traceability'){
      /* the two halves of the arithmetic: the balance itself and the steps that
         reach it, which the record carries as its own disclosure. The step list
         is a div, and it was falling to Mass balance, which left the Calculation
         steps section with a header and nothing under it on screen and on paper */
      if(t==='DETAILS') return 'Calculation steps';
      if(c.indexOf('audit')>=0||c.indexOf('astep')>=0) return 'Calculation steps';
      return 'Mass balance';
    }
    if(tab==='Properties'){
      /* the pointer line at the top of the tab belongs to no section: swept into
         one, it made an empty 'Product and market' heading above the tab's own */
      if(el.hasAttribute&&el.hasAttribute('data-propspointer')) return null;
      if(/^properties/i.test(sum||txt)) return 'Properties';
      if(/^brands/i.test(sum||txt)) return 'Brands in Egypt';
      return 'Product and market';
    }
    if(tab==='Risk Assessment'){
      if(/^your own composition/i.test(txt)) return 'Your own composition';
      if(/^cautions/i.test(txt)) return 'Cautions';
      if(/does not know|does not predict/i.test(txt)) return 'What this tool does not know';
      return 'What the checks say';
    }
    if(tab==='Development Trials'){
      if(el.hasAttribute&&el.hasAttribute('data-trial1pointer')) return 'First Development Trial';
      if(c.indexOf('studiobar')>=0||c.indexOf('bsbtnrow')>=0) return 'Formula studio';
      if(t==='H3'||t==='H4') return 'Batch and process';
      if(c.indexOf('trialentry')>=0) return 'Trial record';
      if(c.indexOf('wg')>=0||c.indexOf('trial')>=0) return 'The trial this tool proposes';
      return null;
    }
    if(tab==='Finished-product tests'){
      if(c.indexOf('uspbox')>=0) return 'USP dissolution';
      return 'Tests and limits';
    }
    if(tab==='References & Source Records'){
      /* the corrections block is its own section, and it says so here rather
         than being swept into Source records, which is shut by default: a
         correction a reader has to open a drawer to find is a correction the
         card did not make */
      if(el.getAttribute&&el.getAttribute('data-srcsec')==='corrections') return 'Corrections to this record';
      if(c.indexOf('reftabwrap')>=0) return 'Extracted and verified';
      if(c.indexOf('disagwrap')>=0) return 'The fields, source by source';
      if(c.indexOf('regbox')>=0) return 'Regulatory listing';
      if(c.indexOf('srcsec')>=0||t==='DETAILS'){
        var key=sum||txt;
        if(/^chemical/i.test(key)) return 'Chemical data';
        if(/regulatory/i.test(key)) return 'Regulatory listing';
        return 'Source records';
      }
      if(c.indexOf('refnumhead')>=0) return 'References';
      if(t==='OL') return 'References';
      if(c.indexOf('msg')>=0) return 'Coverage';
      if(t==='P') return 'How to read this section';
      return null;
    }
    return null;
  }
  /* A section is drawn when the first block that belongs to it arrives, and it
     is drawn in the fixed order, so a tab reads the same way on every record and
     an empty section is never offered. Blocks arrive after the first paint too -
     the proposed trial, the numbered reference list - so the panel is watched
     and a late block is homed where it belongs instead of landing outside every
     section. */
  function groupTabSections(panel){
    if(!panel) return;
    var tab=panel.getAttribute('data-tab');
    var order=tabSectionNames(tab);
    if(!order) return;
    var idx={};
    order.forEach(function(pair,i){ idx[pair[0]]=i; });
    var wrap=null;
    Array.prototype.forEach.call(panel.children,function(ch){ if(ch.classList&&ch.classList.contains('csects')) wrap=ch; });
    if(!wrap){ wrap=document.createElement('div'); wrap.className='csects'; panel.appendChild(wrap); }
    function sectionFor(name){
      var have=null;
      Array.prototype.forEach.call(wrap.children,function(d){ if(d.getAttribute('data-csect')===name) have=d; });
      if(have) return have;
      var i=idx[name];
      if(i==null) return null;
      var d=document.createElement('details'); d.className='csect'; d.setAttribute('data-csect',name);
      if(order[i][1]) d.open=true;
      var sm=document.createElement('summary'); sm.textContent=name;
      var body=document.createElement('div'); body.className='csectbody';
      d.appendChild(sm); d.appendChild(body);
      var before=null;
      Array.prototype.forEach.call(wrap.children,function(k){
        var ki=idx[k.getAttribute('data-csect')];
        if(before===null&&ki!=null&&ki>i) before=k;
      });
      if(before) wrap.insertBefore(d,before); else wrap.appendChild(d);
      return d;
    }
    /* the same heading twice, one line above the other: the record carries a
       heading for a block and the section carries the same words above it. The
       duplicate is taken out of the reader's way where the two match exactly and
       only there. The element itself is left whole and hidden, because the
       renderer rebuilds it and anything that unwraps it is undone on the next
       render. */
    function dedupe(d){
      try{
        var body=d.querySelector('.csectbody');
        if(!body||!body.firstElementChild) return;
        var head=((d.querySelector('summary')||{}).textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
        if(!head) return;
        var f=body.firstElementChild;
        if(f.tagName==='DETAILS'){
          var fsm=f.querySelector('summary');
          var fl=((fsm&&fsm.textContent)||'').replace(/\s+/g,' ').trim().toLowerCase();
          if(fl&&fl===head&&fsm.style.display!=='none'){
            f.open=true; fsm.style.display='none'; fsm.setAttribute('data-dupehead','1');
          }
          return;
        }
        var line=(f.textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
        if(line===head&&!f.children.length){
          f.style.display='none'; f.setAttribute('data-dupehead','1');
        }
      }catch(e){}
    }
    function place(node, cur){
      var n=tabSectionStart(tab,node);
      if(!n) n=cur||order[0][0];
      return {name:n, cur:n};
    }
    function home(node, name){
      var d=sectionFor(name);
      if(!d) return false;
      var body=d.querySelector('.csectbody');
      if(!body) return false;
      /* a record's own disclosure that carries the section's own words is the
         section: wrapping it would put a closed drawer inside a closed section
         and the reader would open the same heading twice to reach anything. Its
         body moves up and its heading is the one already drawn. */
      try{
        if(node.tagName==='DETAILS'){
          var _sm=node.querySelector('summary');
          var _st=((_sm&&_sm.textContent)||'').replace(/\s+/g,' ').trim();
          if(_st&&_st.toLowerCase()===String(name).toLowerCase()){
            /* the same heading twice, one above the other: the section carries
               the words and the record's own disclosure keeps its body, open,
               with its duplicate heading taken out of the reader's way. The
               element itself is kept whole, because the renderer rebuilds it
               and anything that unwraps it cannot survive a re-render. */
            /* the element is kept whole: the renderer rebuilds it and its
               summary is what routes it to this tab on the next render, so
               taking the summary out is what emptied the tab on a tab click */
            node.open=true;
            if(_sm) _sm.style.display='none';
          }
        }
      }catch(e){}
      body.appendChild(node);
      dedupe(d);
      return true;
    }
    var cur=order[0][0];
    Array.prototype.slice.call(panel.children).forEach(function(el){
      if(el===wrap) return;
      if(el.classList&&(el.classList.contains('csects')||el.classList.contains('mdsaid'))) return;
      var r=place(el,cur); cur=r.cur;
      home(el,r.name);
    });
    /* A section whose first line is the section's own heading, word for word,
       is the same heading printed twice: the record carries a heading for the
       block and the section carries the same one above it. The duplicate line is
       taken out of the reader's way where the two match exactly, and only there.
       The record's element is left whole - it is rebuilt on every render, so
       removing a part of it is undone or worse on the next one. */
    Array.prototype.forEach.call(wrap.children,function(d){ dedupe(d); });
    if(!panel._csectObs&&window.MutationObserver){
      try{
        var obs=new MutationObserver(function(muts){
          for(var i=0;i<muts.length;i++){
            var an=muts[i].addedNodes;
            for(var j=0;j<an.length;j++){
              var n=an[j];
              if(!n||n.nodeType!==1) continue;
              if(n.parentNode!==panel) continue;
              if(n.classList&&(n.classList.contains('csects')||n.classList.contains('mdsaid'))) continue;
              var r=place(n,order[0][0]);
              home(n,r.name);
            }
          }
        });
        obs.observe(panel,{childList:true});
        panel._csectObs=obs;
      }catch(e){}
    }
  }

  function tabOf(el,prev){
    /* A documented composition is the record's own content, not its sources.
       Its card wraps the composition table and the reference list in one
       element, so the wrapper rule below sent the whole card to References and
       the composition sat in a panel with no tab: on metronidazole 50 mg the
       patent's eight rows were in the DOM and nothing could reveal them. The
       card itself is Composition, which a record with no formula labels "What
       this record has". */
    if(el.classList&&el.classList.contains('docgap')) return 'Composition';
    /* the coverage panel records which documents were searched and what each
       one gave: it is a record of the sources, so it is routed like the other
       references. It used to be held out of the classifier entirely, which left
       it a face-level block and showed it under every tab. */
    if(el.hasAttribute&&el.hasAttribute('data-coverage')) return 'References & Source Records';
    /* the pH target block is the formula's own business: it says what the target
       is, where it comes from and what was measured, so it sits with the formula
       and not with the risk blocks it shares a class with */
    /* the composition table's own legend: a bare p.small after an h3 was routed
       to the references, which left the rule on the wrong tab and the table
       without it */
    if(el.hasAttribute&&el.hasAttribute('data-nolegend')) return 'Composition';
    if(el.hasAttribute&&el.hasAttribute('data-phtarget')) return 'Composition';
    if(el.hasAttribute&&el.hasAttribute('data-neutraliser')) return 'Composition';
    if(el.hasAttribute&&el.hasAttribute('data-sum')) return 'Composition';
    if(el.hasAttribute&&el.hasAttribute('data-comphead')) return 'Composition';
    if(el.hasAttribute&&el.hasAttribute('data-proposal')) return 'Composition';
    if(el.hasAttribute&&el.hasAttribute('data-briefbar')) return 'Composition';
    if(el.hasAttribute&&el.hasAttribute('data-compnote')) return 'Composition';
    /* the unit note under the table is the table's own footnote: without a rule
       it fell to the p.small rule below and printed at the top of the Sources
       tab, which is the same fault the legend and the row count had */
    if(el.hasAttribute&&el.hasAttribute('data-wvnote')) return 'Composition';
    /* the line that counts what the composition rows are made of belongs to the
       composition: without this it fell through to the p.small rule below and
       printed at the top of the Sources tab, above the references it counts */
    if(el.hasAttribute&&el.hasAttribute('data-rows-sum')) return 'Composition';
    /* the in-house batch action belongs to the formula it records a trial of.
       It had no rule of its own and fell through to Development Trials on a
       card's first paint, so the button sat in a panel nobody had opened and a
       reader could not reach it until some tab was clicked - the click
       re-renders the card and the same button lands under Composition. Same
       block, two tabs, depending on how the card was drawn. */
    if(el.querySelector&&el.querySelector('[data-new]')) return 'Composition';
    var t=el.tagName.toLowerCase(), cl=(el.className||'').toString();
    var txt=(el.textContent||'').replace(/\s+/g,' ').trim();
    if(el.hasAttribute&&el.hasAttribute('data-specform')) return 'Composition';
    /* the one sentence in Composition that points at the trial names the Trials
       tab, so it travels to it; it is a wg box, and the wg rule below would send
       it to Risk Assessment */
    if(el.hasAttribute&&el.hasAttribute('data-trial1pointer')) return 'Development Trials';
    if(cl.indexOf('wg')>-1) return 'Risk Assessment';
    /* the register entry and the dissolution table are checks on the product, not
       part of its composition: they belong beside the specification */
    /* the dissolution table answers "what must this pass", the same question the
       specification and the cautions answer, so it sits with them; the register
       entry is provenance and goes with the references */
    /* the USP box carries dissolution criteria: a test, not a risk judgement,
       so it goes with the finished-product tests */
    if(cl.indexOf('uspbox')>-1) return 'Finished-product tests';
    if(el.hasAttribute&&el.hasAttribute('data-tests')) return 'Finished-product tests';
    if(el.hasAttribute&&el.hasAttribute('data-disscite')) return 'References & Source Records';
    if(cl.indexOf('regbox')>-1) return 'References & Source Records';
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
    /* every h3 used to fall to Development Trials, which orphaned the
       composition table's own heading on that tab with nothing under it */
    if(t==='h3') return /^Composition, per /i.test(txt)?'Composition':'Development Trials';
    if(t==='details'){
      var sm=((el.querySelector('summary')||{}).textContent||'').replace(/\s+/g,' ').trim();
      if(/^Specification/i.test(sm)) return 'Composition';
      /* the record's own data stays with the record; the regulatory listing and
         the dissolution method are source material and go with the references */
      /* the record's product and market information is its own tab: what the
         product is, its properties, and the brands registered in Egypt. The
         reference product is NOT moved here: it keeps the place it holds today
         while a separate fault in its re-render is fixed. */
      if(/^Properties/i.test(sm)) return 'Properties';
      if(/^Brands/i.test(sm)) return 'Properties';
      if(/^(Product & Market Information|What the search returned)/i.test(sm)) return 'Properties';
      if(/^(Regulatory listing|Dissolution)/i.test(sm)) return 'References & Source Records';
      if(/^(Saved versions|In-house batch records)/i.test(sm)) return 'Development Trials';
      if(/^Coating parameters/i.test(sm)) return 'Development Trials';
      if(/^(Calculation steps|How the numbers were calculated)/i.test(sm)) return 'Calculation & Traceability';
      if(/^(References|US regulatory|Chemical data)/i.test(sm)) return 'References & Source Records';
      /* the record's own provenance table names the Sources tab it belongs to:
         it was left in Composition because no rule read its heading */
      if(/^Sources and data status/i.test(sm)) return 'References & Source Records';
      if(/^Cautions/i.test(sm)) return 'Risk Assessment';
      return 'Composition';
    }
    if(t==='p'&&cl.indexOf('small')>-1){
      return (prev&&prev.tagName.toLowerCase()==='details'&&/^Coating parameters/i.test(((prev.querySelector('summary')||{}).textContent||'')))?'Development Trials':'References & Source Records';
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
  /* The tab that holds everything a formulator has to check keeps the name it
     was given: Risk Assessment. The specification, the cautions and the
     dissolution tests sit in it; the register entry and the coverage panel are
     provenance and live in the references. */
  /* his four tabs. Calculation & Traceability is not a fifth tab any more: its
     blocks are the mass-balance strip and the calculation steps, and they open
     the Composition tab's own last section. Every one of them is kept. */
  /* the calculation blocks get their own tab: the mass balance, the strip that
     carries it and the steps that reach it are what a reader opens the card to
     check, and they were the last section of Composition, below the formula,
     the rationale and the trial pointer. Nothing moves between tabs that was
     not already routed to Calculation & Traceability. */
  var order=['Composition','Calculation & Traceability','Risk Assessment','Development Trials','Finished-product tests','Properties','References & Source Records'];
  var TABLABEL={'Calculation & Traceability':'Calculation & trace','Risk Assessment':'Risk assessment','Development Trials':'Trials','Finished-product tests':'Finished-product tests','Properties':'Properties','References & Source Records':'Sources'};
  var skipList=[head,sumline,host.querySelector('.refnoline'),host.querySelector('.stubline'),host.querySelector('#comboState'),host.querySelector('.stickstack'),host.querySelector('.namestrip'),host.querySelector('.secbar'),host.querySelector('#mdPrintHead'),host.querySelector('#mdPrint')];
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

  /* The Composition tab's seven sections are this function's own wrappers. A
     tab click re-renders the card, so they are dissolved here, before anything
     is classified: a wrapper left in place would be classified as one block and
     the sections would nest inside themselves on every click. */
  Array.prototype.forEach.call(host.querySelectorAll('.csects'),function(w){
    Array.prototype.forEach.call(w.querySelectorAll('.csectbody'),function(b){
      while(b.firstChild){
        var ch=b.firstChild;
        if(ch.classList&&ch.classList.contains('mdsaid')){ b.removeChild(ch); continue; }
        host.insertBefore(ch,w);
      }
    });
    if(w.parentNode) w.parentNode.removeChild(w);
  });
  /* the sentence that points at the trial sits inside the basis box, so the
     walk below never saw it as a block of its own: it was drawn as a section of
     Composition only because the Composition grouper lifted it out later. Lift
     it before the walk instead, so the classifier can send it to the tab it
     names. Its outermost ancestor is the one to insert before, and it stays
     where it was on the card. */
  Array.prototype.forEach.call(Array.prototype.slice.call(host.querySelectorAll('[data-trial1pointer]')),function(el){
    if(el.parentNode===host) return;
    var top=el;
    while(top.parentNode&&top.parentNode!==host) top=top.parentNode;
    if(top.parentNode===host) host.insertBefore(el,top);
  });
  /* two blocks leave the tabs in step 4. The record's provenance table names
     the Sources tab and goes there; it sat inside the calculation stack, which
     is why it rendered inside the Calculation panel on some records and not at
     all on others. The print-brief control stops being a section of Composition
     and becomes a control in the tab bar, beside the per-tab print: same
     button, same output. Both are moved before the walk, so neither is
     classified into a tab at all. */
  Array.prototype.forEach.call(Array.prototype.slice.call(host.querySelectorAll('[data-briefbar]')),function(el){
    if(el.parentNode) el.parentNode.removeChild(el);
  });
  var _provSeen=false;
  Array.prototype.forEach.call(host.querySelectorAll('details'),function(d){
    var _s0=d.querySelector('summary'); if(!_s0) return;
    if(/^Sources and data status/i.test((_s0.textContent||'').replace(/\s+/g,' ').trim())) _provSeen=true;
  });
  /* one fixed rule across records: every card carries the provenance table. A
     card whose own renderer never drew it gets the same component, built from
     the same function, so the block sits in the same tab on every record
     instead of appearing on some and missing on others. */
  if(!_provSeen){
    try{
      var _pid=(window.S&&window.S.id)||null;
      var _prec=_pid?((window.byId&&window.byId[_pid])||((window.DATA||[]).filter(function(x){return x.id===_pid;})[0])):null;
      if(_prec&&typeof provTable==='function'){
        var _pd=document.createElement('details');
        _pd.innerHTML='<summary>Sources and data status</summary><div class="body">'+provTable(_prec)+'</div>';
        host.appendChild(_pd);
      }
    }catch(e){}
  }
  Array.prototype.forEach.call(Array.prototype.slice.call(host.querySelectorAll('details')),function(d){
    var _sm0=d.querySelector('summary'); if(!_sm0) return;
    if(!/^Sources and data status/i.test((_sm0.textContent||'').replace(/\s+/g,' ').trim())) return;
    if(d.parentNode===host) return;
    var _top=d;
    while(_top.parentNode&&_top.parentNode!==host) _top=_top.parentNode;
    if(_top.parentNode===host) host.insertBefore(d,_top);
  });
  var items=[], prev=null;
  Array.prototype.forEach.call(host.children,function(el){
    if(skip(el)) { if(el!==head&&el!==sumline) prev=el; return; }
    var t=tabOf(el,prev); prev=el;
    items.push([el,t]);
  });
  var present={};
  items.forEach(function(p){ present[p[1]]=true; });
  /* The sixth tab is offered on every record, so it counts as present before the
     active tab is resolved, and not after the panels are built. Resolving first
     is what made its button dead on a record whose own renderer never drew the
     block: the click set the tab, the resolution found it absent and put the
     reader back on Composition. The panel it then created had no hidden
     attribute either, because the panels that get one are made in the loop
     below, so the six tests printed under every tab. The block itself is filled
     in after the panels exist, below. */
  present['Finished-product tests']=1;
  /* every record offers every tab, and a tab with nothing behind it says so in
     one line. He set one fixed rule across all records: a tab that appears on
     some records and not others reads as something missing, and this card says
     plainly when it holds nothing. */
  present['Calculation & Traceability']=1;
  present['Properties']=1;
  /* 5. panels, built once per render, in tab order */
  Array.prototype.forEach.call(host.querySelectorAll('.mdpanel'),function(pn){ host.removeChild(pn); });
  var active=host.getAttribute('data-mdtab')||(typeof S!=='undefined'&&S.mdtab)||'Composition';
  host.setAttribute('data-mdtab',active);
  if(typeof S!=='undefined') S.mdtab=active;
  /* every one of the five tabs is drawn now, so a tab with no section still
     opens and says so. Falling back to the first tab that has content is what
     made those buttons look dead: the click set the tab and this line put the
     reader back on Composition. */
  if(order.indexOf(active)<0||!present[active]){
    active=null;
    for(var _oi=0;_oi<order.length;_oi++){ if(present[order[_oi]]){ active=order[_oi]; break; } }
    if(!active) active='Composition';
    host.setAttribute('data-mdtab',active);
    if(typeof S!=='undefined') S.mdtab=active;
    Array.prototype.forEach.call(host.querySelectorAll('.mdpanel'),function(pn){
      if(pn.getAttribute('data-tab')===active) pn.removeAttribute('hidden'); else pn.setAttribute('hidden','hidden');
    });
  }
  var panels={};
  /* A tab is offered only for a section this record has. Drawing all five and
     filling the empty ones with "Nothing in this record belongs to this section"
     made three of them look broken on a record that has no trials, no calculation
     and no references; a section with nothing in it is now simply not offered. */
  order.forEach(function(name){
    if(!present[name]) return;
    var pn=document.createElement('div');
    pn.className='mdpanel'; pn.setAttribute('data-tab',name);
    if(name!==active) pn.setAttribute('hidden','hidden');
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
    /* The table is drawn inside a .tblwrap that scrolls sideways on a narrow
       screen, so the unit that moves is that wrapper, not the bare table: the
       sentences that say whose figures the columns are sit immediately before
       the wrapper, and moving the table alone out of it left both sentences
       stranded at the foot of the section, 750 px below the rows they describe.
       The wrapper and the lines above it now travel together. */
    var tw=(tb&&tb.closest)?(tb.closest('.tblwrap')||tb):tb;
    if(tw&&compP.firstElementChild!==tw){
      /* the lines that belong to the table travel with it: the legend saying
         whose figures the columns are, and any key printed above it. Hoisting
         the table alone would leave its legend stranded below it. */
      var move=[], pv=tw.previousElementSibling;
      while(pv&&pv.classList&&pv.classList.contains('colkey')){ move.unshift(pv); pv=pv.previousElementSibling; }
      /* the reference block keeps the head of the section: the table opens the
         tab only where no block is there to say what the registered product
         contains */
      var _rbw=compP.querySelector('.refwrap');
      /* the block keeps the head of the section: the table goes after it, not
         before it, or a fresh load and a re-render disagree about which comes
         first */
      if(_rbw&&_rbw.parentNode===compP) compP.insertBefore(tw,_rbw.nextSibling);
      else compP.insertBefore(tw,compP.firstElementChild);
      move.forEach(function(k){ compP.insertBefore(k,tw); });
    }
  }
  /* The register entry and the dissolution table are drawn inside the summary
     block, which the classifier skips, so routing alone never reached them: they
     stayed on the face in front of the formula. They are moved into Checks here,
     beside the specification, and they keep every row and every citation. */
  try{
    /* the USP box carries dissolution criteria: a test, not a risk judgement.
       It was moved into Risk Assessment by this block, which outranks routing,
       and that is why dissolution kept printing on a tab that is not about it */
    var _u=host.querySelector('.uspbox');
    if(_u){
      var _ftp0=panels['Finished-product tests'];
      if(_ftp0&&!_ftp0.contains(_u)){ _ftp0.appendChild(_u); }
    }
    if(panels['References & Source Records']){
      var _refP=panels['References & Source Records'];
      var _r=host.querySelector('.regbox');
      if(_r&&!_refP.contains(_r)) _refP.appendChild(_r);
      /* the coverage panel was a face-level block with no panel ancestor, so it
         showed under every tab; it belongs with the provenance it describes */
      var _cv=host.querySelector('[data-coverage]');
      if(_cv&&!_refP.contains(_cv)) _refP.appendChild(_cv);
    }
    /* the coverage panel says which documents were searched and what each one
       gave: that is a record of the sources, so it belongs with the references,
       not between the reader and the formula */
    if(panels['References & Source Records']&&cov&&!panels['References & Source Records'].contains(cov)){
      panels['References & Source Records'].appendChild(cov);
    }
  }catch(e){}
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
  /* the sixth tab is on every record, not only on the ones whose renderer
     emitted its block: a gel and a record drawn by its own renderer never reach
     the composition renderer, and a tab that exists on 52 records and not on two
     is the same fault as a fact printed twice. The panel is made with the other
     panels, above, so it carries the same hidden state they do; here it is only
     filled, and only when the record's own renderer did not fill it. The block
     goes in bare, the way it arrives on a tablet, so every record's sixth tab
     is the same block in the same frame. */
  try{
    var _ftp=panels['Finished-product tests'];
    if(_ftp&&!_ftp.querySelector('[data-tests]')&&typeof finishedTestsBlock==='function'){
      _ftp.innerHTML=finishedTestsBlock(a);
    }
    /* The monograph's own dissolution criteria sit at the foot of this tab, and
       the Dissolution row above says so in those words. A record whose renderer
       never emitted the block - a documented composition, a gel - printed the
       pointer and nothing to point at. Added here, after the panel is filled,
       because filling the panel replaces its content: anything classified into
       it before this line is gone by the time it runs. */
    if(_ftp&&!_ftp.querySelector('.uspbox')&&typeof uspBlock==='function'){
      var _ub=uspBlock(a);
      if(_ub) _ftp.insertAdjacentHTML('beforeend',_ub);
    }
    /* This panel is written after the card's references were numbered, so a
       document first named here carried no number and printed its whole
       citation instead. Numbering runs again over the card: it clears the
       markers it made and mints the same numbers in the same order, so the only
       change is the pointers that arrived with this fill. */
    try{
      if(typeof numberReferences==='function'){
        var _nrHost=document.querySelector('#card .card');
        if(_nrHost) numberReferences(_nrHost);
      }
    }catch(e){}
  }catch(e){}
  /* 6. the tabs: pills, one selected */
  if(!bar){ bar=document.createElement('nav'); bar.className='secbar'; bar.setAttribute('aria-label','Sections of this card'); }
  bar.innerHTML='';
  order.forEach(function(name){
    if(!present[name]) return;
    var b=document.createElement('button');
    b.type='button'; b.className='secbtn'+(name===active?' on':'');
    /* a record with no formula has no composition to show: the tab keeps its
       place in the card but says what is actually behind it */
    b.textContent=(name==='Composition'&&a&&a.kind==='docgap')?'Documented composition':(TABLABEL[name]||name);
    b.onclick=function(ev){
      /* the click must not reach a handler on the card: on the records drawn by
         their own renderer that handler re-drew the card and reset the tab to
         Composition, which is why those buttons looked dead */
      if(ev&&ev.stopPropagation) ev.stopPropagation();
      if(ev&&ev.preventDefault) ev.preventDefault();
      /* on a phone the bar is one control: the section you are in, opening the
         five when tapped. Tapping the current one toggles the list */
      var _narrow=(window.matchMedia?window.matchMedia('(max-width:600px)').matches:(window.innerWidth<=600));
      if(_narrow&&b.classList.contains('on')&&!bar.classList.contains('open')){ bar.classList.add('open'); return false; }
      S.mdtab=name; host.setAttribute('data-mdtab',name);
      bar.classList.remove('open');
      try{ tabHint(); }catch(e){}
      mergedUI(a); _mdShowPanel(name);
      try{ mdPrintLabel(name); }catch(e){}
      return false;
    };
    bar.appendChild(b);
  });
  mdRefHome(host);
  if(cov&&cov.nextElementSibling!==bar) host.insertBefore(bar,cov.nextSibling);
  else if(!cov&&anchorEl.nextElementSibling!==bar) host.insertBefore(bar,anchorEl.nextSibling);
  try{ mdLegend(host); }catch(e){}
  /* a print control on every tab, and a print-only masthead carrying the mark,
     the record, the tab and the date, so a sheet on a bench can be traced back
     to a record and a moment. Neither prints the chrome around it. */
  if(!host.querySelector('#mdPrint')){
    var _pb=document.createElement('button');
    _pb.type='button'; _pb.id='mdPrint'; _pb.className='mdprint';
    /* the print sits in the tab bar and carries the name of the tab it prints.
       Beside a visible "Print the one-page brief" in the same pane, "Print this
       tab" read as the same command with a second result; the bar knows which tab
       is open, so the control says which tab it prints. */
    _pb.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 9V3.8h10V9"/><rect x="3.2" y="9" width="17.6" height="7.4" rx="1.6"/><path d="M7 16.4h10v3.8H7z"/><circle cx="17.1" cy="11.6" r=".9" fill="currentColor" stroke="none"/></svg><span class="mdprint-lbl"></span>';
    _pb.onclick=function(){ try{ mdPrintHead(); mdPrintClean(true); mdPrintWrap(true); window.print(); }catch(e){} };
    if(bar) bar.appendChild(_pb);
    else { var _rh=host.querySelector('.rhead'); if(_rh) _rh.appendChild(_pb); else host.appendChild(_pb); }
    mdPrintLabel(active);
  }
  /* step 4: the print-brief control rides this bar too. This function rebuilds
     the bar on every tab click, and the bar's own contents are wiped by the line
     above, so the control is put back here as well as in mdEnsurePrint. */
  try{ if(typeof mdEnsurePrint==='function') mdEnsurePrint(); }catch(e){}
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
  /* last, after the panels and the bar exist: the coverage panel is a record of
     which documents were searched and what each one gave, so it belongs in the
     references with the rest of the provenance. Done here so nothing built
     later in this function can put it back on the face. */
  try{
    var _refP2=host.querySelector('.mdpanel[data-tab="References & Source Records"]');
    var _cv2=host.querySelector('[data-coverage]');
    if(_refP2&&_cv2&&_cv2.parentNode!==_refP2) _refP2.appendChild(_cv2);
  }catch(e){}
  /* PHASE 1 PILOT: the references as a table, once the panels and the bar are
     final, so it lands inside the references panel and not wherever the list
     happened to sit mid-render. */
  try{ if(typeof vfRefTableWhenReady==='function') vfRefTableWhenReady(a); else if(typeof vfRefTable==='function') vfRefTable(a); }catch(e){}
  try{ if(typeof vfDisagreeTable==='function') vfDisagreeTable(a); }catch(e){}
  /* the Composition tab is seven collapsible sections, in the order the reader
     needs them, and every block appears in exactly one of them. This runs
     last, after the table has been re-homed, so the table lands inside its
     section rather than beside it. */
  /* a tab with nothing behind it carries one line saying so, in the same voice
     as the other absence lines: no invented content, no silent empty panel */
  try{
    Array.prototype.forEach.call(document.querySelectorAll('#card .mdpanel'),function(pn){
      if((pn.textContent||'').trim()) return;
      var tb=pn.getAttribute('data-tab');
      var d=document.createElement('p'); d.className='mdsaid small';
      if(tb==='Calculation & Traceability') d.textContent='No calculation is held for this record: it states no formula, so there is no mass balance to show and nothing here to reach.';
      else d.textContent='Nothing in this record belongs to this tab.';
      pn.appendChild(d);
    });
  }catch(e){}
  try{ groupCompositionSections(document.querySelector('.mdpanel[data-tab="Composition"]')); }catch(e){}
  /* the other four tabs, the same component: the card is sections on every tab,
     not sections on one and a wall on the rest */
  try{
    Array.prototype.forEach.call(document.querySelectorAll('#card .mdpanel'),function(pn){
      var tb=pn.getAttribute('data-tab');
      if(tb&&tb!=='Composition') groupTabSections(pn);
    });
  }catch(e){}
  /* the comparison control sits at the top of the composition, where a reader
     starts comparing, and is put back on every render because the section is
     rebuilt with the card */
  try{
    var _cmpP=document.querySelector('.mdpanel[data-tab="Composition"] .csect[data-csect="Formula Composition"] .csectbody');
    /* a record whose card draws no composition section still gets the control:
       it goes at the top of the Composition tab instead of disappearing, because
       a control that exists on some records and not others reads as missing */
    if(!_cmpP) _cmpP=document.querySelector('.mdpanel[data-tab="Composition"]');
    /* the section grouping moves the bar into whichever section it lands in, so
       the guard below never sees the copy an earlier render placed: every tab
       switch added another one and they piled up in Formula Summary. Clear the
       whole Composition panel first, then place exactly one. */
    try{
      Array.prototype.forEach.call(document.querySelectorAll('.mdpanel[data-tab="Composition"] .cmpbar'),function(x){ if(x.parentNode) x.parentNode.removeChild(x); });
    }catch(e){}
    if(_cmpP){
      var _bar=document.createElement('div'); _bar.className='cmpbar';
      _bar.innerHTML='<button type="button" class="cmpbtn" data-cmpopen="1">Compare with another record</button>';
      _cmpP.insertBefore(_bar,_cmpP.firstChild);
    }
  }catch(e){}
  /* a section a reader can open to find nothing under it is worse than no
     section: the heading promises content and the body is empty, on screen and
     on paper. A section left empty after grouping is marked and hidden in print
     only: the tabs fill some sections after this runs, so taking them out of the
     page here emptied the Properties tab. The count is kept so it is reportable. */
  try{
    var _empty=0;
    Array.prototype.forEach.call(document.querySelectorAll('#card .mdpanel .csect'),function(d){
      var b=d.querySelector('.csectbody');
      var txt=b?((b.innerText||'').replace(/\s+/g,'').length):0;
      var kids=b?b.children.length:0;
      if(!kids||!txt){ d.setAttribute('data-emptysect','1'); _empty++; }
    });
    if(_empty) host.setAttribute('data-emptysect',String(_empty));
  }catch(e){}
  /* a row control whose step this record does not hold comes off the row rather
     than sitting there doing nothing. Counted, so the number is reportable. */
  try{
    var _cp=document.querySelector('.mdpanel[data-tab="Calculation & Traceability"]');
    var _has={};
    if(_cp){
      Array.prototype.forEach.call(_cp.querySelectorAll('[data-tstep]:not(.rowtrace)'),function(x){ _has[x.getAttribute('data-tstep')]=1; });
      /* the control beside the mass balance lands on the Mass balance section */
      if(_cp.querySelector('.csect[data-csect="Mass balance"]')) _has['balance']=1;
    }
    var _gone=0;
    Array.prototype.forEach.call(document.querySelectorAll('#card .rowtrace'),function(b){
      var off=b.classList.contains('rowtrace-off')||!_has[b.getAttribute('data-tstep')||''];
      if(off&&b.style.display!=='none'){ b.style.display='none'; b.setAttribute('tabindex','-1'); b.setAttribute('aria-hidden','true'); _gone++; }
    });
    if(_gone){ try{ host.setAttribute('data-rowtrace-off',String(_gone)); }catch(e){} }
  }catch(e){}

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
  try{ tidyTabs(); }catch(e){}
  /* the trial table's pre-filled rows carry the kind the composition table
     prints for the same component, copied from the composition row that is now
     in the page. It runs here because this is the one pass every card shape
     reaches after its markup is in the document, and again on the next frame
     for a shape that draws its composition table after this point. */
  try{ if(window.trialKindFill) trialKindFill(); }catch(e){}
  /* the numbered reference list is re-homed later in this render than the pass
     above, so the trim runs once more when the card has settled */
  setTimeout(function(){ try{ trimRefLines(); }catch(e){} try{ tidyTabs(); }catch(e){} try{ mdLegend(); }catch(e){} try{ tabHint(); }catch(e){} try{ propsPointer(); }catch(e){} try{ if(window.trialKindFill) trialKindFill(); }catch(e){} },0);
}
window.mergedUI=mergedUI;
