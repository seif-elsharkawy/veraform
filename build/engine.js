/* ==========================================================================
   API Formulation Tool v10 - calculation engine
   Pure functions, no DOM. Every number that reaches the screen comes from
   here, and every number carries its origin and its arithmetic.
   ========================================================================== */
var ENG=(function(){
"use strict";

/* ---------- units ---------- */
var MASS={mg:1,g:1000,mcg:0.001,ug:0.001,ng:0.000001,kg:1000000};
function unitKind(u){
  u=String(u||'mg').trim();
  if(MASS[u.toLowerCase()]!=null) return 'mass';
  if(/^iu$/i.test(u)) return 'iu';
  return 'unknown';
}
function toMg(v,u){
  if(v==null||v===''||!isFinite(v)) return null;
  var k=MASS[String(u||'mg').toLowerCase()];
  return (k==null)?null:v*k;
}
function nf(x,d){
  if(x==null||!isFinite(x)) return '-';
  var p=Math.pow(10,d==null?3:d), y=Math.round(x*p)/p;
  return String(y);
}
function num(x){ var v=parseFloat(x); return isFinite(v)?v:null; }

/* ---------- capsule shells ----------
   Two published volume sets disagree. They are kept apart, never averaged.
   low  = capsule manufacturers' nominal fill volume (Vivion, LFA Machines)
   high = textbook tables (Ansel's, UNC Pharmlabs)                             */
var CAPS=[
 {size:'000', lo:1.37, hi:1.40},
 {size:'00',  lo:0.90, hi:0.95},
 {size:'0',   lo:0.68, hi:0.69},
 {size:'1',   lo:0.48, hi:0.50},
 {size:'2',   lo:0.36, hi:0.37},
 {size:'3',   lo:0.27, hi:0.30},
 {size:'4',   lo:0.20, hi:0.21},
 {size:'5',   lo:0.13, hi:0.13}
];

/* ---------- flow classification, USP <1174> tables 1 and 2 ---------- */
function ciClass(ci){
  if(ci==null||!isFinite(ci)) return null;
  if(ci<1) return 'below the tabulated range';
  if(ci<=10) return 'Excellent';
  if(ci<=15) return 'Good';
  if(ci<=20) return 'Fair';
  if(ci<=25) return 'Passable';
  if(ci<=31) return 'Poor';
  if(ci<=37) return 'Very poor';
  return 'Very, very poor';
}
function hrClass(hr){
  if(hr==null||!isFinite(hr)) return null;
  if(hr<1) return 'below the tabulated range';
  if(hr<=1.11) return 'Excellent';
  if(hr<=1.18) return 'Good';
  if(hr<=1.25) return 'Fair';
  if(hr<=1.34) return 'Passable';
  if(hr<=1.45) return 'Poor';
  if(hr<=1.59) return 'Very poor';
  return 'Very, very poor';
}
function aorClass(a){
  if(a==null||!isFinite(a)) return null;
  if(a<25) return 'below the tabulated range';
  if(a<=30) return 'Excellent';
  if(a<=35) return 'Good';
  if(a<=40) return 'Fair - aid not needed';
  if(a<=45) return 'Passable - may hang up';
  if(a<=55) return 'Poor - must agitate, vibrate';
  if(a<=65) return 'Very poor';
  return 'Very, very poor';
}

/* ---------- excipient allocation ----------
   Give every excipient its share of the excipient mass, proportionally to its
   reference percentage, but never outside its own stated min/max. Nothing is
   clamped silently: every row that lands on a bound is reported.            */
function distribute(total,items){
  var n=items.length,i,pct=[],free=[],rem=total,guard=0,touched=[];
  for(i=0;i<n;i++){ pct[i]=0; }
  if(!n) return {pct:pct,touched:touched};
  /* a stored figure that sits outside its own band is never moved: it is held
     exactly as stored, marked, and the other rows take the remainder. Clamping
     it would replace the record's number with the band's edge. */
  for(i=0;i<n;i++){
    var it=items[i], ref=Math.max(it.ref||0,0);
    /* A row the caller hands over as the record's own figure is taken exactly
       as given, inside its band or not: a studio that opens on a record has to
       print that record's numbers, not a proportional refit of them. */
    if(it.fixedRef){
      pct[i]=ref; rem-=ref; touched.push({i:i,at:'stored'});
    } else if(it.hold&&it.lo!=null&&it.hi!=null&&(ref<it.lo-1e-9||ref>it.hi+1e-9)){
      pct[i]=ref; rem-=ref; touched.push({i:i,at:'stored'});
    } else free.push(i);
  }
  while(guard++<n+4 && free.length){
    var wsum=0;
    free.forEach(function(k){ wsum+=Math.max(items[k].ref||0,0); });
    var alloc={},hit=false,next=[];
    free.forEach(function(k){
      alloc[k]= wsum>1e-12 ? rem*Math.max(items[k].ref||0,0)/wsum : rem/free.length;
    });
    free.forEach(function(k){
      var lo=items[k].lo,hi=items[k].hi;
      if(alloc[k]<lo-1e-9){ pct[k]=lo; rem-=lo; hit=true; touched.push({i:k,at:'min'}); }
      else if(alloc[k]>hi+1e-9){ pct[k]=hi; rem-=hi; hit=true; touched.push({i:k,at:'max'}); }
      else next.push(k);
    });
    if(!hit){ next.forEach(function(k){ pct[k]=alloc[k]; }); free=[]; }
    else free=next;
  }
  /* residual: hand any leftover to the rows that still have room */
  var sum=0; for(i=0;i<n;i++) sum+=pct[i];
  var left=total-sum;
  if(Math.abs(left)>1e-9){
    var room=[],tot=0;
    for(i=0;i<n;i++){ var s=items[i].hi-pct[i]; if(s>1e-9){ room.push(i); tot+=s; } }
    if(tot>1e-9){
      room.forEach(function(k){ pct[k]+= left*(items[k].hi-pct[k])/tot; });
    } else {
      var over=[],tot2=0;
      for(i=0;i<n;i++){ var d=pct[i]-items[i].lo; if(d>1e-9){ over.push(i); tot2+=d; } }
      if(tot2>1e-9) over.forEach(function(k){ pct[k]-= (-left)*(pct[k]-items[k].lo)/tot2; });
    }
  }
  /* tidy floating noise, then re-balance on the largest row */
  for(i=0;i<n;i++) pct[i]=Math.round(pct[i]*1e6)/1e6;
  var s2=0; for(i=0;i<n;i++) s2+=pct[i];
  var d2=Math.round((total-s2)*1e6)/1e6;
  if(Math.abs(d2)>1e-9){
    var big=0;
    for(i=1;i<n;i++) if(pct[i]>pct[big]) big=i;
    pct[big]=Math.round((pct[big]+d2)*1e6)/1e6;
  }
  return {pct:pct,touched:touched};
}

/* ---------- display rounding ----------
   Each component is rounded independently by the naive method, the displayed
   column does not add up: five rows of 1 dp can sum to 100.1 while the total
   says 100. Largest-remainder rounding fixes the column to the total instead:
   floor every value to the display precision, then hand the leftover units to
   the rows with the largest remainders. The total is then the sum of the
   column, exactly, by construction. */
function roundToSum(vals,dec,target){
  var f=Math.pow(10,dec), n=vals.length;
  if(!n) return [];
  var t=Math.round(target*f);
  var base=[],i;
  for(i=0;i<n;i++) base.push(Math.floor(vals[i]*f+1e-9));
  var rem=t-base.reduce(function(s,x){return s+x;},0);
  var order=[];
  for(i=0;i<n;i++) order.push({i:i,r:vals[i]*f-Math.floor(vals[i]*f+1e-9)});
  order.sort(function(a,b){ return b.r-a.r; });
  var k=0;
  while(rem>0&&k<order.length*4){ base[order[k%order.length].i]++; rem--; k++; }
  k=order.length-1;
  while(rem<0&&k>-order.length*4){ base[order[k<0?order.length-1:k].i]--; rem++; k--; }
  var out=[];
  for(i=0;i<n;i++) out.push(base[i]/f);
  return out;
}

/* ---------- display columns ----------
   The percentage column and the mass column have to agree with each other, row
   by row, and each column has to add up to its own total. Rounding each row on
   its own cannot do that. Neither can a largest-remainder pass over every row:
   that pass moves the API off its true share to make the column close.

   The rule applied here, in this order:
   1. The API mass is the label claim times the salt factor. It is exact and it
      is never adjusted. Its percentage is 100 x that mass / tablet weight.
   2. A row stored as a single value keeps its stored percentage; its mass is
      that percentage of the weight.
   3. A user-entered fill formula keeps its own percentages; the masses follow.
   4. Every other excipient mass is rounded so that the masses add up to the
      stated weight. Only those rows absorb the remainder.
   5. Every other percentage is derived from its own displayed mass, so
      % = mg / weight holds on that row.
   6. If the derived column still misses 100 by one display unit, the free
      excipient masses are re-paired by the smallest mass unit until it closes,
      which keeps both totals. A percentage is never moved off its own mass.
*/
function roundTo(x,d){
  if(x==null||!isFinite(x)) return null;
  var p=Math.pow(10,d); return Math.round(x*p)/p;
}
function sumOf(idx,rows){
  var t=0; for(var j=0;j<idx.length;j++) t+=rows[idx[j]].dispMg; return roundTo(t,6);
}
function mgDecimals(rows){
  var d=1,i,k;
  for(i=0;i<rows.length;i++){
    var r=rows[i];
    if(r.kind!=='api'||r.pctPrimary||r.fixed) continue;
    for(k=1;k<=3;k++){ var p=Math.pow(10,k); if(Math.abs(r.mg*p-Math.round(r.mg*p))<1e-6) break; }
    if(k>d) d=k;
  }
  return Math.min(3,d);
}
function dispColumns(rows,W,opts){
  opts=opts||{};
  var start=(opts.mgDec==null?1:opts.mgDec), used=start, closed=false, d;
  for(d=start;d<=3;d++){
    used=d;
    if(allocColumns(rows,W,d)){ closed=true; break; }
  }
  if(!closed) fallbackPct(rows,W,used);
  return used;
}
function allocColumns(rows,W,mgDec){
  var pDec=2, fMg=Math.pow(10,mgDec), n=rows.length, i;
  if(!n||!(W>0)) return false;
  var exact=[],lock=[],free=[];
  for(i=0;i<n;i++){
    var r=rows[i];
    r.dispMg=null; r.dispPct=null;
    if(r.pctPrimary||r.fixed) lock.push(i);
    else if(r.kind==='api') exact.push(i);
    else free.push(i);
  }
  var tgt=roundTo(W,mgDec), rest=tgt;
  exact.forEach(function(k){ var v=roundTo(rows[k].mg,3); rows[k].dispMg=v; rest=roundTo(rest-v,mgDec); });
  if(lock.length){
    /* a row whose percentage is fixed takes its own percentage of the weight */
    lock.forEach(function(k){ var v=roundTo(rows[k].pct/100*W,mgDec); rows[k].dispMg=v; rest=roundTo(rest-v,mgDec); });
  }
  if(free.length){
    var gf=roundToSum(free.map(function(k){ return rows[k].mg; }),mgDec,rest);
    free.forEach(function(k,j){ rows[k].dispMg=gf[j]; });
  } else if(lock.length){
    /* Every row keeps its own percentage, so the masses are whatever those
       percentages are worth. If they do not add up at this precision, a finer
       precision is tried before any mass is moved off its own percentage. */
    lock.forEach(function(k){ rows[k].dispMg=roundTo(rows[k].pct/100*W,mgDec); });
    var ms=0; for(i=0;i<n;i++) ms+=rows[i].dispMg;
    if(Math.abs(roundTo(ms,mgDec)-tgt)>1e-9){
      if(mgDec<3) return false;
      var got=roundToSum(lock.map(function(k){ return rows[k].dispMg; }),mgDec,roundTo(tgt-sumOf(exact,rows),mgDec));
      lock.forEach(function(k,j){ rows[k].dispMg=got[j]; });
    }
  }
  function deriveAll(){
    for(var j=0;j<n;j++){
      var q=rows[j];
      if(q.pctPrimary||q.fixed) q.dispPct=roundTo(q.pct,pDec);
      else q.dispPct=roundTo(100*q.dispMg/W,pDec);
    }
  }
  function psum(){ var s=0; for(var j=0;j<n;j++) s+=rows[j].dispPct; return roundTo(s,pDec); }
  deriveAll();
  if(!free.length) return Math.abs(psum()-100)<0.004;
  /* Move the smallest mass unit between two free rows, which leaves the mass
     column total unchanged, until the percentage column closes. Percentages
     are always re-derived from their own masses, so they are never moved off
     them. */
  var guard=0;
  while(guard<80){
    guard++;
    var cur=psum();
    if(Math.abs(cur-100)<0.004) break;   /* closes here: the guard below still has to pass */
    var best=null, bestD=Math.abs(cur-100), a, b, step;
    for(a=0;a<free.length;a++){
      for(b=0;b<free.length;b++){
        if(a===b) continue;
        var ka=free[a], kb=free[b], ma=rows[ka].dispMg, mb=rows[kb].dispMg;
        for(step=1;step<=1;step++){
          var na=roundTo(ma-step/fMg,mgDec), nb=roundTo(mb+step/fMg,mgDec);
          if(na<0) continue;
          rows[ka].dispMg=na; rows[kb].dispMg=nb;
          deriveAll();
          var dd=Math.abs(psum()-100);
          if(dd<bestD-1e-9){ bestD=dd; best=[ka,kb,na,nb]; }
          rows[ka].dispMg=ma; rows[kb].dispMg=mb;
        }
        deriveAll();
      }
    }
    if(!best) break;
    rows[best[0]].dispMg=best[2]; rows[best[1]].dispMg=best[3];
    deriveAll();
  }
  if(Math.abs(psum()-100)>=0.004) return false;
  /* A column that only closes by moving a row's mass off its own value is not
     closed: the row would then print a composition the record does not state.
     The budget is a tenth of a milligram, the coarsest unit the mass column is
     ever shown at. Past that, the caller tries a finer precision instead. */
  var dev=0;
  for(i=0;i<free.length;i++) dev=Math.max(dev,Math.abs(rows[free[i]].dispMg-rows[free[i]].mg));
  if(dev>0.1+1e-9) return false;
  return true;
}
function fallbackPct(rows,W,mgDec){
  /* Last resort, reached only when no mass precision closes the column.
     Every row prints the correct rounding of its own mass and nothing is
     redistributed: on atorvastatin-80 the six rows are all figures a document
     prints, so no row can absorb the remainder, and spreading it across them
     moved the colloidal silicon dioxide to 0.5% when its own 2 mg is 0.51% of
     the 392.9 mg batch. A row that prints a percentage its own mass does not
     give is a worse fault than a column that reads a hundredth off 100.00,
     because the row is the claim and the column is the sum of the claims. The
     card's Total row already says when the hundredth is rounding. */
  var i;
  for(i=0;i<rows.length;i++){
    var r=rows[i];
    if(r.pctPrimary||r.fixed||r.kind==='api') continue;
    r.dispPct=roundTo(100*r.dispMg/W,2);
  }
}

/* ---------- display assertion ----------
   What the screen shows has to satisfy all three of these on every formula:
   the percentage of each row is its own displayed mass over the weight, the
   percentages add up to 100.00, and the masses add up to the stated weight.
   The check is exposed so the test screen can run it over every record. */
function checkDisplay(res){
  var bad=[];
  if(!res||!res.rows||!res.rows.length) return bad;
  var W=(res.kind==='capsule'?res.fill:res.tw);
  if(!(W>0)) return bad;
  var mgDec=(res.mgDec==null?1:res.mgDec), fMg=Math.pow(10,mgDec);
  var sp=0,sm=0,i;
  for(i=0;i<res.rows.length;i++){
    var r=res.rows[i];
    if(r.dispPct==null||r.dispMg==null){ bad.push({name:r.name,why:'no displayed value'}); continue; }
    sp+=r.dispPct; sm+=r.dispMg;
    var tol=0.005+1e-9;
    if(r.pctPrimary||r.fixed) tol+=0.5/fMg/W*100;
    var want=100*r.dispMg/W;
    if(Math.abs(r.dispPct-want)>tol)
      bad.push({name:r.name,why:'shows '+r.dispPct+'% but its own mass '+r.dispMg+' mg is '+roundTo(want,4)+'% of '+roundTo(W,4)+' mg'});
    if(r.kind==='api'&&!r.pctPrimary&&!r.fixed){
      var want2=roundTo(100*r.mg/W,2);
      if(Math.abs(r.dispPct-want2)>1e-9)
        bad.push({name:r.name,why:'API shows '+r.dispPct+'% against 100 x '+roundTo(r.mg,4)+' / '+roundTo(W,4)+' = '+want2+'%'});
    }
  }
  /* The column may sit a hundredth off 100.00 when every row above prints the
     correct rounding of its own mass: that is arithmetic, not a fault, and no
     row is moved to hide it. Anything larger is a real disagreement. */
  var spR=roundTo(sp,2);
  if(Math.abs(spR-100)>0.011)
    bad.push({name:'column',why:'the displayed percentages add up to '+roundTo(sp,4)+', not 100.00'});
  if(Math.abs(roundTo(sm,mgDec)-roundTo(W,mgDec))>1e-9)
    bad.push({name:'column',why:'the displayed masses add up to '+roundTo(sm,mgDec)+' mg against a stated '+roundTo(W,mgDec)+' mg'});
  return bad;
}

/* ---------- origin labels ---------- */
var ORIGIN={
  reference:'Reference composition',
  literature:'Literature-based',
  user:'User-defined',
  theoretical:'Theoretical preliminary'
};

/* ======================================================================
   TABLET
   in = {
     apis:[{name,dose,unit,factor}],
     excipients:[{name,role,ref,lo,hi,coat,note}],
     targetWeight, targetLoad, loadMin, loadMax,
     basis:'min'|'weight'|'load',
     process:'dc'|'wg'|'rc'|'other',
     practical:{min,max,comfortMax},
     ref:{dose,unit,factor,tw,source},
     origin
   }
   ====================================================================== */
function tablet(inp){
  inp=inp||{};
  var errors=[],concerns=[],needs=[],notes=[],audit=[],rows=[],apiPcts=[],dataFlags=[];
  function err(code,title,detail,math){ errors.push({code:code,title:title,detail:detail,math:math||null}); }
  function con(code,title,detail,math){ concerns.push({code:code,title:title,detail:detail,math:math||null}); }
  function need(title,detail){ needs.push({title:title,detail:detail}); }
  var step=0;
  function A(title,eq,sub,res,note){ audit.push({n:++step,title:title,eq:eq||null,sub:sub||null,res:res||null,note:note||null}); }

  /* --- 0. the dose has to be a usable number ---
     An empty field, a zero, a negative number or text used to reach the end of
     the calculation and throw there, leaving the previous result on the screen
     against a new input. It is refused here instead, before anything is built. */
  var doseBad=null;
  (inp.apis||[]).forEach(function(x){
    if(doseBad!=null) return;
    var raw=x.dose;
    var v=(raw==null||raw==='')?null:parseFloat(raw);
    if(v==null||!isFinite(v)||v<=0) doseBad=(raw==null||raw==='')?'empty':String(raw);
  });
  if(doseBad!=null){
    err('dose','No result: the dose is not a usable number',
      (doseBad==='empty'?'The dose field is empty.':'The dose entered is "'+doseBad+'".')+' A dose has to be a number greater than zero, so nothing has been calculated and no formula is shown. Enter a dose above zero.',
      'dose > 0');
    return finish();
  }

  /* --- 1. the API substance --- */
  var apis=[],A_=0,missing=false;
  (inp.apis||[]).forEach(function(x){
    var kind=unitKind(x.unit);
    var dose=x.dose;
    var fac=(x.factor==null||!isFinite(x.factor)||x.factor<=0)?1:x.factor;
    var sub=null;
    if(kind==='mass'){ var m0=toMg(dose,x.unit); sub=(m0==null?null:m0*fac); }
    else if(kind==='iu'){
      if(x.factor&&isFinite(x.factor)&&x.factor>0&&x.factor!==1) sub=dose*x.factor;
      else { missing=true; sub=null; }
    }
    if(sub==null){ missing=true; }
    else A_+=sub;
    apis.push({name:x.name,unit:x.unit||'mg',dose:dose,factor:fac,sub:sub,kind:kind});
  });
  if(!apis.length||missing||!(A_>0)){
    err('api','The API mass cannot be calculated',
      'A dose and a mass unit (or, for a potency unit such as IU, the factor that converts it to mg) are needed for every API in the formula. Nothing has been calculated, because there is no defensible value to show.',
      'API substance (mg) = label claim (mg) x salt/base factor');
    return finish();
  }
  var a0=apis[0];
  A('API substance weight','substance (mg) = label claim (mg) x salt/base factor',
    apis.map(function(p){ return nf(p.dose,4)+' '+p.unit+(p.factor!==1?' x '+nf(p.factor,5):''); }).join('  +  '),
    nf(A_,4)+' mg',
    apis.length>1?'The combined substance weight of all APIs in the unit.':'The substance weight, not the label claim: for a salt or a hydrate the two are different numbers.');

  /* --- 2. excipient bounds --- */
  var items=[],Smin=0,Smax=0,rangeFlags=[],hasNoBand=false;
  (inp.excipients||[]).forEach(function(x){
    var ref=num(x.ref), lo=num(x.lo), hi=num(x.hi);
    var alts=(x.alts&&x.alts.length)?x.alts:[];
    /* Is this row the tablet's diluent, or is it the compression aid? The
       Handbook's 20-90% is its tablet binder/diluent band: it describes an
       excipient carrying the tablet's bulk. On a card where the API substance
       is most of the tablet, or where another diluent row is itself inside
       that band, this row cannot be the diluent - nothing is being diluted -
       and the band is not the band for the use the row is in. Such a row is
       not measured against it; it says so instead of printing a verdict. */
    var _dilRole=/diluent|filler/i.test(String(x.role||''));
    /* the excipient list starts after the API row, so the API's share comes
       from the API mass and the weight this record is built at */
    var _tw0=num(inp.targetWeight);
    var _apiShare=(_tw0>0&&A_>0)?(100*A_/_tw0):0;
    var _peerIn=null;
    if(_dilRole){
      (inp.excipients||[]).forEach(function(y){
        if(y===x) return;
        if(!/diluent|filler/i.test(String(y.role||''))) return;
        var _yp=num(y.ref),_yl=num(y.lo),_yh=num(y.hi);
        if(_yp!=null&&_yl!=null&&_yh!=null&&_yp>=_yl-1e-9&&_yp<=_yh+1e-9&&(!_peerIn||_yp>(num(_peerIn.ref)||0))) _peerIn=y;
      });
    }
    var _compAid=!!(_dilRole&&ref!=null&&lo!=null&&ref<lo-1e-9&&/^Handbook of Pharmaceutical Excipients/.test(String(x.rsrc||''))&&(_apiShare>=50||_peerIn));
    var _aidWhy=_compAid?(_apiShare>=50?('the API substance is '+nf(_apiShare,1)+'% of the tablet, so there is little left to dilute'):(String(_peerIn.name)+' already carries that function at '+nf(num(_peerIn.ref)||0,1)+'% of the tablet')):'';
    /* a row may carry no band at all, on purpose: a filler whose share is what
       the rest of the formula leaves, or a row the source does not cover. Such
       a row states why, and it neither constrains the formula nor is measured
       against anything. */
    var noBand=!!x.noBand;
    if(ref==null && lo==null && hi==null && !noBand) return;
    if(!noBand){
      if(lo==null) lo=(ref!=null?ref:0);
      if(hi==null) hi=(ref!=null?ref:lo);
      if(lo>hi){ var t=lo; lo=hi; hi=t; }
      if(lo<0) lo=0;
    }
    /* A coat level is recorded the way every source states it: a weight gain
       on the plain tablet. The row is checked against the finished tablet's
       own weight, so the gain is converted here: a gain of g% makes the coat
       g/(100+g) of the finished tablet. The gain itself is kept for display,
       so the row can show both numbers. */
    var wgLo=null,wgHi=null;
    if(x.coat&&lo!=null&&hi!=null){ wgLo=lo; wgHi=hi; lo=100*lo/(100+lo); hi=100*hi/(100+hi); }
    var r0=(ref==null?lo:ref);
    /* The stored range is used exactly as recorded. It is never widened to
       admit the reference value: a range that ends at the number it was
       widened to admit would look sourced when it is not. A reference value
       outside the stored range is reported on the row, in the mass balance
       panel and in the data flags below. */
    var loE=lo,hiE=hi,refOut=false,rounding=false;
    /* a band whose unit is not recorded, or a milligram band on a record with
       no tablet weight, cannot be compared with a percentage: it does not
       constrain the formula and the row says so instead of printing a verdict */
    if(x.unitIssue){ loE=null; hiE=null; }
    /* the row is not measured against the band (see useNote below); the band
       still constrains the formula exactly as it did before, so no number on
       any card moves because of this. */
    var fromStored=(x.stored!==false);   /* a range recorded with a source, not typed in just now */
    var citedBand=/^Handbook of Pharmaceutical Excipients|CN1682720A|^Pharmaceutical Dosage Forms: Tablets|^Reynir Eyjolfsson|^Bull\. Korean Chem\. Soc\.|^IJPAR|^World Journal of Pharmaceutical Research/.test(String(x.rsrc||''));
    /* a band with no published basis is shown but cannot constrain the record:
       there is nothing to measure the row against, so the row keeps its own
       figure and no above/below comparison is made */
    if(x.record&&!citedBand&&ref!=null&&lo!=null&&hi!=null){ loE=Math.min(lo,ref); hiE=Math.max(hi,ref); }
    /* two references can give two different bands for the same excipient. A
       figure inside either one is inside a published band: it is shown as a
       fact and is not a breach of anything. */
    var altIn=null;
    if(ref!=null&&lo!=null&&hi!=null&&(ref<lo-1e-9||ref>hi+1e-9)){
      alts.forEach(function(al){ if(ref>=al.lo-1e-9&&ref<=al.hi+1e-9) altIn=al; });
    }
    var zeroWidth=(lo!=null&&hi!=null)?(Math.abs(hi-lo)<1e-9):false;
    if(ref!=null && lo!=null && hi!=null && !x.unitIssue && (ref<lo-1e-9 || ref>hi+1e-9)){
      var gap=(ref<lo?lo-ref:ref-hi);
      if(gap<=0.1&&!zeroWidth){
        /* rounding in the stored percentages, not a real constraint */
        loE=Math.min(lo,ref); hiE=Math.max(hi,ref); rounding=true;
      } else if(gap<=0.1&&zeroWidth){
        /* a single stored value: it is held exactly as recorded. The reference
           composition differs only by the rounding of that record, so the row
           is not described as a range and no "points over" is claimed. */
      } else if(fromStored&&citedBand&&altIn){
        /* inside the second reference's band: no breach, and the figure stays
           exactly as recorded. The row shows both bands and says so. */
        loE=Math.min(lo,ref); hiE=Math.max(hi,ref);
      } else if(fromStored&&citedBand){
        /* the recorded range cannot reproduce the recorded composition */
        refOut=true;
        rangeFlags.push({name:x.name,ref:ref,lo0:lo,hi0:hi,gap:gap,cited:/^Handbook of Pharmaceutical Excipients|CN1682720A|^Pharmaceutical Dosage Forms: Tablets|^Reynir Eyjolfsson|^Bull\. Korean Chem\. Soc\.|^IJPAR|^World Journal of Pharmaceutical Research/.test(String(x.rsrc||''))});
        /* the record's own figure is held, so the constraint set has to admit
           it; the band shown on the row is still the cited one, and the row is
           flagged. Nothing is moved, and the table is not refused for it. */
        if(x.hold){ loE=Math.min(lo,ref); hiE=Math.max(hi,ref); }
      }
      /* otherwise the range is the user's own constraint: a minimum above the
         reference value is a legitimate choice and is not a data error */
    }
    items.push({name:x.name,role:x.role||'Excipient',ref:r0,lo:lo,hi:hi,loE:loE,hiE:hiE,refOut:refOut,rounding:rounding,hold:!!x.hold,refBand:x.refBand||'',
                bandUnit:x.bandUnit||null,bandMgLo:x.bandMgLo,bandMgHi:x.bandMgHi,unitIssue:x.unitIssue||null,tw:x.tw||0,
                coat:x.coat||0,wgLo:wgLo,wgHi:wgHi,rsrc:x.rsrc||'',refBand:x.refBand||'',levelFrom:x.levelFrom||'',note:x.note||'',fixed:(lo!=null&&hi!=null&&Math.abs(hi-lo)<1e-9),fixedRef:!!x.fixedRef,
                alts:alts,noBand:noBand,altIn:!!altIn,
                useNote:(_compAid?('This row is a diluent. Its '+nf(ref,2)+'% is below the '+nf(lo,2)+'-'+nf(hi,2)+'% the Handbook gives for a tablet binder/diluent, because '+_aidWhy+'. That band describes an excipient carrying the tablet\u2019s bulk; here the row dilutes a tablet that is mostly API, so the band is not a limit this row can be judged against and no below/above verdict is printed for it.'):''),
                useChk:(_compAid?('diluent; '+nf(ref,2)+'% is below the '+nf(lo,2)+'-'+nf(hi,2)+'% band for a diluent carrying the tablet\u2019s bulk, because '+_aidWhy):'')});
    if(noBand) hasNoBand=true;      /* a filler takes the remainder: no ceiling */
    if(loE!=null) Smin+=loE;
    if(hiE!=null) Smax+=hiE;
  });
  A('Excipient envelope','excipient minimum = sum of every stated minimum; maximum likewise',
    items.length+' excipients',
    'minimum '+nf(Smin,2)+'% w/w, maximum '+(hasNoBand?'no upper limit (a row with no band takes the remainder)':nf(Smax,2)+'% w/w'),
    items.length?null:'No excipients were entered, so the formula is the API alone.');
  if(rangeFlags.length){
    dataFlags.push({code:'ref-out',title:'A level sits outside the band cited for its row',
      detail:rangeFlags.map(function(f){ return f.name+': this row carries '+nf(f.ref,2)+'% w/w, and the band recorded for it is '+nf(f.lo0,2)+' to '+nf(f.hi0,2)+'% w/w, so the level is '+nf(f.gap,2)+' percentage points outside it.'; }).join(' ')+
      ' '+(rangeFlags.some(function(f){return f.cited;})?'Where the band comes from a guideline it is a typical-use range, not a limit, and a high-dose or low-dose tablet can legitimately sit outside it. ':'')+'The record figure is kept exactly as recorded; this is a comparison to read, not a defect to correct.',
      math:rangeFlags.map(function(f){ return f.name+' ref '+nf(f.ref,2)+'% vs stored '+nf(f.lo0,2)+'-'+nf(f.hi0,2)+'%'; }).join('  |  ')});
  }
  var roundingFlags=items.filter(function(x){return x.rounding;});
  if(roundingFlags.length){
    dataFlags.push({code:'rounding',title:'Stored percentages are rounded',
      detail:roundingFlags.map(function(x){ return x.name+': the reference composition works out to '+nf(x.ref,2)+'% w/w from its milligram amount, against a stored '+nf(x.lo,2)+' to '+nf(x.hi,2)+'% w/w. The difference is '+nf(Math.abs(x.ref>x.hi?x.ref-x.hi:x.lo-x.ref),3)+' percentage points, which is rounding in the stored figures rather than a constraint.'; }).join(' ')+
      ' Nothing has been rounded to hide it: the stored range is shown as recorded and the derived percentage is shown beside it.',
      math:null});
  }
  if(items.length && Smin>=100){
    err('envelope','The excipient minimums leave no room for the API',
      'The stated minimums add up to '+nf(Smin,2)+'% w/w. An API needs some of the tablet mass, so no tablet weight can satisfy these minimums.',
      'sum of minimums = '+nf(Smin,2)+'% >= 100%');
    return finish();
  }

  /* --- 3. the interval of tablet weights every constraint allows --- */
  var loadMin=(num(inp.loadMin)==null?null:num(inp.loadMin));
  var loadMax=(num(inp.loadMax)==null?null:num(inp.loadMax));
  if(loadMin!=null&&loadMax!=null&&loadMin>loadMax){ var tmp=loadMin; loadMin=loadMax; loadMax=tmp; }
  var lb=[{v:A_,why:'the API substance alone weighs '+nf(A_,3)+' mg'}], ub=[];
  if(items.length) lb.push({v:100*A_/(100-Smin),why:'excipient minimums total '+nf(Smin,2)+'% w/w'});
  if(items.length && !hasNoBand && Smax<100 && Smax>0) ub.push({v:100*A_/(100-Smax),why:'excipient maximums total '+nf(Smax,2)+'% w/w'});
  if(loadMax!=null&&loadMax>0&&loadMax<100) lb.push({v:100*A_/loadMax,why:'drug loading ceiling '+nf(loadMax,2)+'% w/w'});
  if(loadMin!=null&&loadMin>0) ub.push({v:100*A_/loadMin,why:'drug loading floor '+nf(loadMin,2)+'% w/w'});
  var lo=lb[0],hi=null;
  lb.forEach(function(x){ if(x.v>lo.v) lo=x; });
  ub.forEach(function(x){ if(!hi||x.v<hi.v) hi=x; });
  var hiV=(hi?hi.v:Infinity);
  var loadClause='';
  if(loadMin!=null&&loadMax!=null) loadClause=', drug loading held between '+nf(loadMin,2)+'% and '+nf(loadMax,2)+'%';
  else if(loadMax!=null) loadClause=', drug loading ceiling '+nf(loadMax,2)+'%';
  else if(loadMin!=null) loadClause=', drug loading floor '+nf(loadMin,2)+'%';
  A('Tablet weight interval','weight >= API / (1 - excipient minimum/100);  weight <= API / (1 - excipient maximum/100); a drug loading bound gives the same kind of bounds',
    'API '+nf(A_,3)+' mg, excipients '+nf(Smin,2)+'% to '+(hasNoBand?'no upper limit':nf(Smax,2)+'%')+loadClause,
    nf(lo.v,2)+' mg to '+(isFinite(hiV)?nf(hiV,2)+' mg':'no upper bound'),
    'Every constraint the user set appears here. A weight outside this interval cannot satisfy all of them at once.');

  var tolW=Math.max(0.001*(hiV<Infinity?hiV:lo.v),0.5);
  if(lo.v>hiV+tolW&&!inp.documented){
    err('interval','No tablet weight satisfies every stated constraint',
      'The lowest weight the constraints allow is '+nf(lo.v,2)+' mg (set by '+lo.why+'), and the highest is '+nf(hiV,2)+' mg (set by '+hi.why+'). The lower bound is above the upper one, so the constraint set is contradictory. Nothing has been forced to fit: change the drug loading range, the excipient ranges, or the dose.',
      'lower bound '+nf(lo.v,2)+' mg ('+lo.why+')  >  upper bound '+nf(hiV,2)+' mg ('+hi.why+')');
    return finish();
  }

  /* --- 4. the weight this formula will be built at --- */
  var TW=null,basis=inp.basis||'min';
  if(basis==='weight'){
    var twt=num(inp.targetWeight);
    if(twt==null||!(twt>0)){
      err('target','No target tablet weight was entered','The weight basis is set to a target tablet weight, and that field is empty.','target weight = not entered');
      return finish();
    }
    if((twt<lo.v-tolW||twt>hiV+tolW)&&!inp.documented){
      err('target','The target tablet weight is outside what the constraints allow',
        'A '+nf(twt,2)+' mg tablet cannot satisfy the stated constraints at this dose, so it would put '+nf(100*A_/twt,2)+'% w/w of API in the tablet. The lowest weight the constraints allow is '+nf(lo.v,2)+' mg, set by '+lo.why+'; the highest is '+(isFinite(hiV)?nf(hiV,2)+' mg, set by '+hi.why:'unbounded')+'. The weight has not been changed for you: change the weight, the dose, the loading range or the excipient ranges.'+
        (rangeFlags.length?' Note that '+rangeFlags.map(function(f){return f.name;}).join(' and ')+' cannot reach the reference composition at all, because the stored range excludes the reference value: see the data note above.':'')+'.',
        '100 x '+nf(A_,3)+' mg / '+nf(twt,2)+' mg = '+nf(100*A_/twt,2)+'% w/w, outside '+nf(lo.v,2)+'-'+(isFinite(hiV)?nf(hiV,2):'inf')+' mg');
      return finish();
    }
    TW=twt;
    A('Tablet weight','target weight, checked against the interval',nf(twt,2)+' mg',nf(TW,2)+' mg','The weight is this record\u2019s own, inside the interval every constraint allows.');
  } else if(basis==='load'){
    var tl=num(inp.targetLoad);
    if(tl==null||!(tl>0)||tl>=100){
      err('target','No usable target drug loading was entered','The basis is set to a target drug loading, and that field is empty or not between 0 and 100.','target loading = not entered');
      return finish();
    }
    var w2=100*A_/tl;
    if(w2<lo.v-tolW||w2>hiV+tolW){
      err('target','The target drug loading cannot be reached at this dose',
        'A drug loading of '+nf(tl,2)+'% w/w puts the tablet at '+nf(w2,2)+' mg, outside the range the constraints allow ('+nf(lo.v,2)+' to '+(isFinite(hiV)?nf(hiV,2)+' mg':'unbounded')+'). At the nearest allowed weight the loading would be '+nf(100*A_/lo.v,2)+'% w/w. Nothing has been forced.',
        'weight = 100 x '+nf(A_,3)+' mg / '+nf(tl,2)+' = '+nf(w2,2)+' mg, outside the interval');
      return finish();
    }
    TW=w2;
    A('Tablet weight','weight (mg) = 100 x API substance (mg) / target drug loading (%)', '100 x '+nf(A_,3)+' / '+nf(tl,2), nf(TW,2)+' mg','The weight follows from the loading the user set.');
  } else {
    TW=lo.v;
    A('Tablet weight','smallest weight inside the interval','lower bound = '+nf(lo.v,2)+' mg (set by '+lo.why+')',nf(TW,2)+' mg',
      'With no target weight and no target loading, the tool takes the smallest tablet that still lets every stated constraint hold. Set a target weight or a target loading to override it.');
  }

  /* --- 5. drug loading and excipient allocation --- */
  var dl=100*A_/TW, EtotPct=100-dl;
  A('Drug loading','loading (% w/w) = 100 x API substance (mg) / tablet weight (mg)','100 x '+nf(A_,3)+' / '+nf(TW,2),nf(dl,3)+'% w/w',
    'This is the API share of the tablet. It is the number the excipients have to fit around.');
  var dist=distribute(EtotPct,items.map(function(x){ return {ref:x.ref,lo:(x.loE==null?-1e9:x.loE),hi:(x.hiE==null?1e9:x.hiE),hold:x.hold&&x.refOut,fixedRef:!!x.fixedRef}; }));
  var pctE=dist.pct;
  A('Excipient shares','each excipient takes its share of the '+nf(EtotPct,2)+'% excipient mass in proportion to its reference percentage, held inside its own minimum and maximum',
    items.map(function(x,i){ return x.name+' '+(x.lo==null?'no band: '+(x.noBand?'the row says why':'none stated'):(x.fixed?'fixed at '+nf(x.ref,2)+'%':'ref '+nf(x.ref,2)+'% ['+nf(x.lo,2)+'-'+nf(x.hi,2)+'%]')); }).join('; '),
    items.map(function(x,i){ return x.name+' '+nf(pctE[i],3)+'%'; }).join('; ')||'none',
    dist.touched.length?'Rows that landed on a bound: '+dist.touched.map(function(t){ return items[t.i].name+' ('+t.at+')'; }).join(', ')+'. Those percentages are the limits, not a preferred value.':null);

  /* --- 6. rows and mass balance --- */
  apis.forEach(function(p,i){
    var share=A_>0?dl*p.sub/A_:0;
    apiPcts.push(share);
    rows.push({name:p.name,fn:'Active',pct:share,mg:p.sub,refPct:(i===0?(num(inp.refApiPct)||null):null),refMg:null,lo:null,hi:null,coat:0,kind:'api',origin:inp.origin||'theoretical'});
  });
  items.forEach(function(x,i){
    rows.push({name:x.name,fn:x.role,pct:pctE[i],mg:TW*pctE[i]/100,refPct:x.ref,refMg:null,lo:x.lo,hi:x.hi,coat:x.coat,wgLo:x.wgLo,wgHi:x.wgHi,kind:/active/i.test(x.role||'')?'api':'exc',fixed:!!x.fixed,origin:inp.origin||'theoretical',refOut:x.refOut,useNote:x.useNote||'',useChk:x.useChk||'',rounding:x.rounding,refBand:x.refBand||'',levelFrom:x.levelFrom||'',bandUnit:x.bandUnit||null,bandMgLo:x.bandMgLo,bandMgHi:x.bandMgHi,unitIssue:x.unitIssue||null,tw:x.tw||0,bound:(function(){
      if(x.lo==null||x.hi==null) return null;
      if(Math.abs(pctE[i]-x.lo)<1e-6) return 'min';
      if(Math.abs(pctE[i]-x.hi)<1e-6) return 'max';
      return null;
    })(),note:x.note,rsrc:x.rsrc||'',alts:x.alts||[],noBand:!!x.noBand,altIn:!!x.altIn});
  });
  var ALLOC_TOL=1e-4;   /* percentage points; see the comparison below */
  var outOfRange=[];
  items.forEach(function(x,i){
    /* a row held at the record's own figure is printed as stored and flagged;
       refusing the whole table would hide the record instead of showing it */
    if(x.refOut&&x.hold) return;
    /* a row held at the record's own figure is printed as the record gives it,
       even where that figure sits outside the band cited for the row */
    if(x.fixedRef) return;
    if(x.loE==null||x.hiE==null) return;
    /* The solved share is compared with a band derived from the same printed
       figures, and the division does not come back bit-exact: 150 mg of a
       530 mg tablet solves to 28.301888% against a reference of
       28.30188679245283%, a difference of 1.2e-6 of a percentage point. A
       tolerance finer than that refused a tablet the page prints, in the
       document's own rounding. The shares here are percentages of a tablet
       weight, so 1e-4 of a percentage point is below anything the printed
       numbers can express and far below any constraint. */
    if(pctE[i]<x.loE-ALLOC_TOL||pctE[i]>x.hiE+ALLOC_TOL) outOfRange.push({name:x.name,pct:pctE[i],lo:x.lo,hi:x.hi});
  });
  if(outOfRange.length){
    err('allocation','An excipient could not be held inside its stated range',
      outOfRange.map(function(o){ return o.name+' would need '+nf(o.pct,3)+'% w/w against a stated range of '+nf(o.lo,2)+' to '+nf(o.hi,2)+'% w/w.'; }).join(' ')+' The excipient mass available at this tablet weight is '+(TW-A_).toFixed(3)+' mg ('+nf(EtotPct,3)+'% w/w). Nothing has been forced: change the tablet weight, the dose or the ranges.',
      'excipient mass '+nf(TW-A_,3)+' mg = '+nf(EtotPct,3)+'% w/w');
    return finish();
  }
  var mb=massBalance(rows,TW);
  var mgDec=mgDecimals(rows);
  if(rows.length) mgDec=dispColumns(rows,TW,{mgDec:mgDec});
  A('Mass balance','total = API substance + every excipient; each percentage = 100 x that mass / tablet weight',
    rows.map(function(r){ return r.name+' '+nf(r.mg,3)+' mg'; }).join(' + '),
    'total '+nf(mb.sumMg,4)+' mg of '+nf(TW,4)+' mg; percentages sum to '+nf(mb.sumPct,4)+'%',
    mb.ok?('The arithmetic checks out: the component masses add up to the stated weight and the percentages add up to 100 at this tool\u2019s computed figures. This is a check on the arithmetic, not a judgement about the formulation.'):('The arithmetic does not check out: unallocated '+nf(mb.unallocated,4)+' mg.'));
  if(rows.length){
    var md=mgDec, unitMg=(md===1?'0.1':(md===2?'0.01':'0.001'));
    var shown=rows.filter(function(r){ return Math.abs(r.dispPct-r.pct)>0.0051; });
    var dsum=0; rows.forEach(function(r){ dsum+=r.dispPct; });
    A('Displayed masses and percentages','each mass is its calculated mass rounded to '+unitMg+' mg, rounded so that the masses add up to the tablet weight; the percentages below are this tool\u2019s computed shares of that weight',
      rows.map(function(r){ return r.name+' '+nf(r.mg,3)+' mg \u2192 '+nf(r.dispMg,md)+' mg'; }).join('; '),
      rows.map(function(r){ return nf(r.dispPct,2)+'%'; }).join(' + ')+' = '+nf(dsum,2)+'%',
      'These are this tool\u2019s computed figures; the table on the card prints the record\u2019s stored percentages, and where the two differ the difference is rounding in the record.');
  }
  /* A documented composition is printed as the document gives it, including a
     document whose own rows do not add up to the weight it states: that is a
     finding to show with both figures, not a reason to refuse the card. */
  /* A negative excipient mass is never a formula, documented or not: it is what
     a dose above the tablet weight produces, and printing it puts a minus sign
     in the composition column of a published record. This refuses on the rows
     themselves rather than on mb.ok, because a documented composition whose own
     printed percentages do not quite add up is a finding to show with both
     figures - metformin's six rows add to 99.04% - and refusing that would take
     the card away from most of the published records. */
  var negRows=(rows||[]).filter(function(r){ return r.mg!=null && isFinite(r.mg) && r.mg < -0.0001; });
  if(negRows.length){
    err('mb-neg','The dose does not fit the tablet',
      'At this dose the composition needs '+negRows.map(function(r){ return nf(Math.abs(r.mg),2)+' mg less '+r.name; }).join(', ')+
      ' than the tablet has room for, so the excipient masses come out negative. A composition with a negative mass is not a formula and is not printed.',
      negRows.map(function(r){ return r.name+' '+nf(r.mg,3)+' mg'; }).join('; '));
    return finish();
  }
  if(!mb.ok&&!inp.documented){
    err('mb','The mass balance does not close',
      'The components add up to '+nf(mb.sumMg,4)+' mg against a tablet weight of '+nf(TW,4)+' mg, leaving '+nf(mb.unallocated,4)+' mg unallocated and percentages summing to '+nf(mb.sumPct,4)+'%. A formula that does not balance is not shown as a result.',
      'sum of components '+nf(mb.sumMg,4)+' mg - tablet weight '+nf(TW,4)+' mg = '+nf(mb.unallocated,4)+' mg');
    return finish();
  }

  /* --- 7. scientific judgement, kept apart from the arithmetic --- */
  var proc=inp.process||'dc';
  var procName={dc:'direct compression',wg:'wet granulation',rc:'roller compaction',other:'the stated process'}[proc]||'the stated process';
  var pr=inp.practical||{min:100,max:1300,comfortMax:1000};
  if(dl>85) con('load-very-high','Drug loading '+nf(dl,2)+'% w/w is very high for a compressed tablet',
    'Above roughly 85% w/w the tablet is mostly API: there is little left to bind, disintegrate or lubricate it, and capping and lamination become the expected failure. The arithmetic is valid; the compression probably is not.');
  else if(dl>70&&proc==='dc') con('load-high-dc','Drug loading '+nf(dl,2)+'% w/w is high for direct compression',
    'Direct compression above roughly 70% w/w API leaves little room for a diluent to carry the blend, and usually needs a ductile filler plus a dry binder, or a granulation step instead. The 70% figure is this tool\'s rule of thumb, not a sourced limit: this is a starting point for a compaction trial, not a formula known to press.');
  else if(dl>75) con('load-high','Drug loading '+nf(dl,2)+'% w/w is high',
    'Above roughly 75% w/w API the excipient system has little room to work. Expect a compaction trial to decide whether '+procName+' can carry it. The threshold is this tool\'s rule of thumb, not a sourced limit.');
  if(dl<1) con('load-low','Drug loading '+nf(dl,2)+'% w/w is very low',
    'Below about 1% w/w the content uniformity of the blend and of the tablet is the limiting problem, not the mass balance. A pre-blend or a granulation is normally needed.');
  if(dl<0.1) con('load-trace','Drug loading '+nf(dl,3)+'% w/w is at the level where uniformity usually fails',
    'At this dilution the API is a trace component. Blend uniformity, segregation and tablet-to-tablet variation will decide whether the product is possible at all.');
  if(dl<2&&dl>=1) con('cu','Drug loading '+nf(dl,2)+'% w/w is low',
    'At this API share the tablet is mostly excipient, and content uniformity depends on the blend being uniform rather than on the mass balance. A pre-blend, a granulation or a smaller tablet are the usual answers. The 2% figure is this tool\'s rule of thumb for when uniformity work becomes the critical path.');
  if(A_<1) con('api-mass','Each unit carries '+nf(A_,3)+' mg of API substance',
    'Weighing and dispersing less than about 1 mg per tablet is a uniformity problem before it is a formulation problem.');
  if(TW<pr.min) con('tw-small','Tablet weight '+nf(TW,2)+' mg is below the '+nf(pr.min,0)+' mg floor this tool works with',
    'Very small tablets are hard to press and to keep uniform. The tool has not changed the weight: this is a statement about the number, not a correction of it.');
  if(TW>pr.max) con('tw-large','Tablet weight '+nf(TW,2)+' mg is above the '+nf(pr.max,0)+' mg ceiling this tool works with',
    'A tablet this heavy is hard to swallow and hard to press. The tool has not changed the weight: change the dose split, the loading or the excipient ranges.');
  else if(TW>pr.comfortMax) con('tw-big','Tablet weight '+nf(TW,2)+' mg is above the '+nf(pr.comfortMax,0)+' mg comfort limit this tool uses','Large but pressable. The limit is this tool\'s rule of thumb, not a pharmacopoeial one.');
  if(EtotPct<8&&items.length) con('exc-low','The excipients take only '+nf(EtotPct,2)+'% w/w of the tablet','Under about 8% there is little room for a disintegrant, a glidant and a lubricant together. Check what is actually doing each job.');
  var lub=0,dis=0,bin=0;
  items.forEach(function(x,i){
    if(/lubricant/i.test(x.role)&&!/dry binder/i.test(x.role)) lub+=pctE[i];
    if(/disintegrant/i.test(x.role)) dis+=pctE[i];
    if(/binder/i.test(x.role)) bin+=pctE[i];
  });
  if(lub>1.5) con('lub','Lubricant at '+nf(lub,2)+'% w/w','Above about 1% w/w magnesium stearate or stearic acid, disintegration and dissolution slow down and tensile strength falls. This tool treats 1% as a rule of thumb, not a sourced limit.');
  if(items.length&&dis<0.5&&!/capsule/i.test(inp.form||'')) con('dis','Disintegrant at '+nf(dis,2)+'% w/w','Below about 0.5% w/w a disintegrant is unlikely to do its job in a tablet that is mostly API.');
  var boundMax=dist.touched.filter(function(t){return t.at==='max';}).length;
  if(boundMax) notes.push({title:'Excipients at their stated maximum',detail:boundMax+' excipient'+(boundMax>1?'s are':' is')+' at the top of its stated range. The formula is inside the ranges, but those rows are limits, not preferred levels.'});

  /* reference comparison - shown, never used to drive the weight */
  var refCmp=null;
  if(inp.ref&&isFinite(inp.ref.tw)&&inp.ref.tw>0){
    var refDoseMg=toMg(inp.ref.dose,inp.ref.unit||'mg');
    var refFac=(inp.ref.factor==null||!isFinite(inp.ref.factor)||inp.ref.factor<=0)?1:inp.ref.factor;
    var refSub=(refDoseMg==null?null:refDoseMg*refFac);
    if(refSub){
      var refLoad=100*refSub/inp.ref.tw;
      var twAtRefLoad=100*A_/refLoad;
      refCmp={refDose:inp.ref.dose,refUnit:inp.ref.unit||'mg',refTw:inp.ref.tw,refSub:refSub,refLoad:refLoad,twAtRefLoad:twAtRefLoad,delta:dl-refLoad};
      A('Reference product, for comparison only','reference loading (% w/w) = 100 x reference substance (mg) / reference tablet weight (mg)',
        '100 x '+nf(refSub,3)+' / '+nf(inp.ref.tw,2),nf(refLoad,3)+'% w/w',
        'The reference product\'s loading belongs to that product at its own dose and its own weight. It is not a specification for this dose and it has not been used to choose the weight here.');
      if(twAtRefLoad>pr.max) notes.push({title:'Why the reference loading was not carried over',
        detail:'The reference product carries '+nf(refLoad,2)+'% w/w API. At '+nf(A_,3)+' mg of substance that loading would need a '+nf(twAtRefLoad,2)+' mg tablet, above the '+nf(pr.max,0)+' mg ceiling this tool works with. Scaling the tablet to fit the reference loading would produce a formula that does not match the reference product and does not press. The loading was therefore treated as a property of the reference product, not as a rule.'});
      else if(Math.abs(refCmp.delta)>5) notes.push({title:'This formula is not the reference product',
        detail:'Drug loading here is '+nf(dl,2)+'% w/w against '+nf(refLoad,2)+'% w/w in the reference product. That is expected when the dose changes: the excipient system is the reference one, refitted to a different drug share. It is not bioequivalent to the reference by construction.'});
    }
  }

  need('Blend flow and compaction data','The weight and the loading here are arithmetic. Whether this blend flows into the die and bonds under the press is measured, not calculated: Carr index, Hausner ratio, and a compaction profile on your press.');
  need('API particle size and grade','The same substance at a different particle size or grade (DC grade, milled, micronised) changes flow, segregation and dissolution. The row\'s process text names the grade it was written for.');
  need('API-excipient compatibility','This formula assumes the excipients are compatible with the API. That is a binary compatibility study with assay and impurity results, not an assumption.');
  if(items.some(function(x){return /lactose/i.test(x.name)&&apis.some(function(p){return /amine/i.test(p.name);});}))
    need('Reducing sugar with an amine','A lactose or other reducing-sugar filler is in this formula. Confirm the Maillard reaction is not a problem for this API in your stability work.');

  return finish();

  function finish(){
    /* displayed columns: percentages at 2 dp, masses at 1 dp, each column
       rounded to add up to its own total rather than row by row */
    if(mgDec==null){ mgDec=mgDecimals(rows); if(rows.length) mgDec=dispColumns(rows,TW,{mgDec:mgDec}); }
    var dispDrug=null;
    if(rows.length){ dispDrug=0; rows.forEach(function(r){ if(r.kind==='api') dispDrug+=r.dispPct; }); dispDrug=Math.round(dispDrug*100)/100; }
    var res={
      ok:errors.length===0, kind:'tablet',
      tw:(TW==null?null:Math.round(TW*1e6)/1e6),
      drug:(TW?Math.round(dl*1e4)/1e4:null), dispDrug:dispDrug,
      rows:rows, pcts:apiPcts, mgDec:mgDec,
      apiMg:A_, totalMg:(TW?TW:null), extraMg:(TW?TW-A_:null),
      errors:errors, concerns:concerns, needs:needs, notes:notes, audit:audit, dataFlags:dataFlags,
      mb:mb||null, refCmp:refCmp||null,
      interval:(lo&&isFinite(lo.v))?{lo:Math.round(lo.v*1e6)/1e6,hi:(isFinite(hiV)?Math.round(hiV*1e6)/1e6:null),lbWhy:lo.why,ubWhy:(hi?hi.why:null)}:null,
      origin:inp.origin||'theoretical', basis:basis,
      /* legacy aliases the older screens read */
      bad:errors.map(function(e){return e.title+': '+e.detail;}),
      warn:concerns.map(function(c){return c.title;}),
      sum:(function(){ var s=0; rows.forEach(function(r){s+=r.pct;}); return s; })()
    };
    return res;
  }
}

/* ---------- mass balance, callable on its own ---------- */
function massBalance(rows,TW){
  var sumMg=0,sumPct=0,neg=[],over=[],perRow=[];
  (rows||[]).forEach(function(r){
    sumMg+=r.mg; sumPct+=r.pct;
    if(r.mg<0||r.pct<0) neg.push(r.name);
    if(TW&&r.mg>TW+1e-9) over.push(r.name);
    perRow.push({name:r.name,mg:r.mg,pct:r.pct,inRange:(r.lo==null?null:(r.pct>=r.lo-1e-6&&r.pct<=r.hi+1e-6))});
  });
  var unallocated=(TW==null?null:TW-sumMg);
  var tol=(TW?Math.max(1e-6,TW*1e-8):1e-6);
  return {
    tw:TW, sumMg:sumMg, sumPct:sumPct, unallocated:unallocated, perRow:perRow,
    negative:neg, excessive:over,
    tol:tol,
    ok:(TW==null?false:(Math.abs(unallocated)<=tol && Math.abs(sumPct-100)<=1e-5 && !neg.length && !over.length))
  };
}

/* ======================================================================
   CAPSULE
   in = {
     apis:[{name,dose,unit,factor}],
     fillWeight,               // mg of blend per capsule (optional)
     formula:[{name,role,pct,mg}],
     bulk,tapped,trueD,carr,hausner,aor,   // densities in g/mL
     size:'auto'|'0'|'00'...,
     confirmed:{size,fill,date,by} | null,
     ref:{dose,unit,factor,fill,size},
     origin
   }
   ====================================================================== */
function capsule(inp){
  inp=inp||{};
  var errors=[],concerns=[],needs=[],notes=[],audit=[];
  function err(c,t,d,m){ errors.push({code:c,title:t,detail:d,math:m||null}); }
  function con(c,t,d,m){ concerns.push({code:c,title:t,detail:d,math:m||null}); }
  function need(t,d){ needs.push({title:t,detail:d}); }
  var step=0;
  function A(t,eq,sub,res,note){ audit.push({n:++step,title:t,eq:eq||null,sub:sub||null,res:res||null,note:note||null}); }

  /* --- the dose has to be a usable number, as in the tablet path --- */
  var capDoseBad=null;
  (inp.apis||[]).forEach(function(x){
    if(capDoseBad!=null) return;
    var raw=x.dose;
    var v=(raw==null||raw==='')?null:parseFloat(raw);
    if(v==null||!isFinite(v)||v<=0) capDoseBad=(raw==null||raw==='')?'empty':String(raw);
  });
  if(capDoseBad!=null){
    err('dose','No result: the dose is not a usable number',
      (capDoseBad==='empty'?'The dose field is empty.':'The dose entered is "'+capDoseBad+'".')+' A dose has to be a number greater than zero, so nothing has been calculated and no capsule size is shown. Enter a dose above zero.',
      'dose > 0');
    return finish();
  }

  /* --- API substance --- */
  var apis=[],A_=0,missing=false;
  (inp.apis||[]).forEach(function(x){
    var kind=unitKind(x.unit),fac=(x.factor==null||!isFinite(x.factor)||x.factor<=0)?1:x.factor,sub=null;
    if(kind==='mass'){ var m0=toMg(x.dose,x.unit); sub=(m0==null?null:m0*fac); }
    else if(kind==='iu'&&x.factor&&x.factor!==1) sub=x.dose*x.factor;
    if(sub==null) missing=true; else A_+=sub;
    apis.push({name:x.name,unit:x.unit||'mg',dose:x.dose,factor:fac,sub:sub});
  });
  if(!apis.length||missing||!(A_>0)){
    err('api','The API mass cannot be calculated','A dose and a mass unit are needed before a fill weight can be checked.','substance (mg) = label claim (mg) x factor');
    return finish();
  }

  /* --- densities --- */
  var bulk=num(inp.bulk),tapped=num(inp.tapped),trueD=num(inp.trueD),carr=num(inp.carr),hr=num(inp.hausner),aor=num(inp.aor);
  if(bulk!=null&&(bulk<=0.02||bulk>3)) err('bulk','The bulk density is outside any plausible range','A powder bulk density of '+nf(bulk,3)+' g/mL is not a powder. Enter the measured value in g/mL (typical pharmaceutical blends sit around 0.3 to 1.0 g/mL).','bulk density = '+nf(bulk,3)+' g/mL');
  if(bulk!=null&&tapped!=null&&tapped<bulk-1e-9){
    err('dens','The tapped density is below the bulk density','Tapping consolidates a powder, so the tapped density cannot be lower than the bulk density. One of the two numbers is wrong, and no volume is calculated from them.','tapped '+nf(tapped,3)+' g/mL < bulk '+nf(bulk,3)+' g/mL');
  }
  if(trueD!=null&&tapped!=null&&trueD<tapped-1e-9) con('true','True density below tapped density','The true (particle) density cannot be lower than the tapped bulk density. Check the value before relying on the porosity figure.');
  var carrCalc=(bulk&&tapped)?100*(tapped-bulk)/tapped:null;
  var hrCalc=(bulk&&tapped)?tapped/bulk:null;
  if(carr!=null&&carrCalc!=null&&Math.abs(carr-carrCalc)>2)
    con('carr-mismatch','The Carr index and the densities disagree',
      'The densities you entered give a compressibility index of '+nf(carrCalc,1)+'%, and '+nf(carr,1)+'% was entered. Both are shown; neither is overwritten. Check the cylinder, the sample mass and the number of taps, because the index depends on the method (USP <1174>).',
      '100 x ('+nf(tapped,3)+' - '+nf(bulk,3)+') / '+nf(tapped,3)+' = '+nf(carrCalc,1)+'%');
  if(hr!=null&&hrCalc!=null&&Math.abs(hr-hrCalc)>0.1)
    con('hr-mismatch','The Hausner ratio and the densities disagree',
      'The densities give '+nf(hrCalc,2)+', and '+nf(hr,2)+' was entered. Both are shown separately.',
      nf(tapped,3)+' / '+nf(bulk,3)+' = '+nf(hrCalc,2));
  if(bulk==null&&carr!=null&&tapped!=null){
    bulk=tapped*(1-carr/100);
    A('Bulk density from the tapped density and the Carr index','bulk = tapped x (1 - Carr/100)',nf(tapped,3)+' x (1 - '+nf(carr,1)+'/100)',nf(bulk,3)+' g/mL','Derived, not measured. The estimate inherits every error in the two inputs.');
    notes.push({title:'Bulk density was derived, not measured',detail:'It was back-calculated from the tapped density and the Carr index. Measure it directly (USP <616>) before sizing a production batch.'});
  }
  if(bulk!=null) A('Bulk density','measured value used as entered',nf(bulk,3)+' g/mL',nf(bulk,3)+' g/mL',null);
  if(carrCalc!=null) A('Compressibility (Carr) index','100 x (tapped - bulk) / tapped','100 x ('+nf(tapped,3)+' - '+nf(bulk,3)+') / '+nf(tapped,3),nf(carrCalc,1)+'%  ('+ciClass(carrCalc)+')','USP <1174> Table 2. The index depends on the method used.');
  if(hrCalc!=null) A('Hausner ratio','tapped / bulk',nf(tapped,3)+' / '+nf(bulk,3),nf(hrCalc,2)+'  ('+hrClass(hrCalc)+')','USP <1174> Table 2.');
  if(aor!=null) A('Angle of repose','measured value used as entered',nf(aor,1)+' degrees',nf(aor,1)+' degrees  ('+aorClass(aor)+')','USP <1174> Table 1. USP notes that flow is rarely acceptable for manufacturing above 50 degrees.');

  /* --- fill weight --- */
  var fill=num(inp.fillWeight);
  if(fill==null&&inp.ref&&inp.ref.fill){
    var refDoseMg=toMg(inp.ref.dose,inp.ref.unit||'mg');
    var refFac=(inp.ref.factor==null||!isFinite(inp.ref.factor)||inp.ref.factor<=0)?1:inp.ref.factor;
    var refSub=refDoseMg==null?null:refDoseMg*refFac;
    if(refSub&&inp.ref.fill>0){
      var refLoad=refSub/inp.ref.fill;
      fill=A_/refLoad;
      A('Fill weight','fill (mg) = API substance (mg) / reference drug loading in the fill','('+nf(A_,3)+' mg) / ('+nf(refSub,3)+' mg / '+nf(inp.ref.fill,2)+' mg = '+nf(refLoad*100,2)+'%)',nf(fill,2)+' mg',
        'Taken from the reference fill for comparison. It is the theoretical fill at the reference loading, not a measured fill weight.');
      notes.push({title:'The fill weight is the reference loading applied to your dose',detail:'It is a starting point for sizing, not a target. The measured fill weight of a blend depends on its density and on the filling machine.'});
    }
  }
  if(fill==null||!(fill>0)){
    err('fill','No fill weight','A fill weight per capsule is needed: enter it, or set a dose whose reference fill can carry it.','fill weight = not entered');
    return finish();
  }
  if(fill<A_-1e-6){
    err('fill-dose','The fill weight is less than the API it must contain','The capsule would have to hold '+nf(A_,3)+' mg of API substance inside a fill of '+nf(fill,2)+' mg. Nothing is calculated from an impossible fill.','fill '+nf(fill,2)+' mg < API '+nf(A_,3)+' mg');
    return finish();
  }
  var drugPct=100*A_/fill;
  A('Drug loading in the fill','100 x API substance (mg) / fill weight (mg)','100 x '+nf(A_,3)+' / '+nf(fill,2),nf(drugPct,2)+'% w/w',null);

  /* --- volume and size --- */
  var V=(bulk!=null)?fill/(1000*bulk):null;
  if(V!=null) A('Blend volume','volume (mL) = fill weight (mg) / (1000 x bulk density (g/mL))',nf(fill,2)+' / (1000 x '+nf(bulk,3)+')',nf(V,4)+' mL',
    'This is the volume the blend occupies at its measured bulk density. It is not the capsule volume.');

  var chosen=null,chosenBy=null;
  var sizeIn=(inp.size&&inp.size!=='auto')?String(inp.size):null;
  if(V!=null){
    if(sizeIn){
      chosen=CAPS.filter(function(c){return c.size===sizeIn;})[0]||null;
      if(!chosen) err('size','Unknown capsule size','"'+sizeIn+'" is not one of the standard sizes this tool carries.','sizes: '+CAPS.map(function(c){return c.size;}).join(', '));
      chosenBy='entered';
    } else {
      for(var i=CAPS.length-1;i>=0;i--){
        if(V<=CAPS[i].lo+1e-9){ chosen=CAPS[i]; break; }
      }
      chosenBy='smallest size whose nominal volume holds the blend';
      if(!chosen) err('size','The fill does not fit in one capsule',
        'The blend needs '+nf(V,3)+' mL at its bulk density. The largest standard capsule (000) holds '+CAPS[0].lo+' to '+CAPS[0].hi+' mL depending on the source. Options: a denser blend, a granulation or pellet that packs better, a split dose over two capsules, or a tablet.',
        'volume = '+nf(fill,2)+' mg / (1000 x '+nf(bulk,3)+' g/mL) = '+nf(V,3)+' mL  >  '+CAPS[0].lo+' mL');
    }
  }
  var capInfo=null;
  if(chosen){
    var capLo=chosen.lo,capHi=chosen.hi;
    var capMgLo=bulk!=null?capLo*bulk*1000:null, capMgHi=bulk!=null?capHi*bulk*1000:null;
    var tapMgLo=tapped!=null?capLo*tapped*1000:null, tapMgHi=tapped!=null?capHi*tapped*1000:null;
    capInfo={size:chosen.size,vLo:capLo,vHi:capHi,mgLo:capMgLo,mgHi:capMgHi,tappedMgLo:tapMgLo,tappedMgHi:tapMgHi,
             usedFraction:(V!=null?100*V/capLo:null), usedFractionHi:(V!=null?100*V/capHi:null)};
    if(V!=null) A('Capsule size','the smallest standard size whose nominal volume is at least the blend volume',
      'blend '+nf(V,4)+' mL vs size '+chosen.size+' '+capLo+'-'+capHi+' mL', 'size '+chosen.size+' ('+chosenBy+')',
      'The two published volume sets for this size differ ('+capLo+' and '+capHi+' mL), so the fill fraction is given as a range.');
    if(V!=null&&V>capHi+1e-9)
      con('tight','The blend fills size '+chosen.size+' past the upper published volume',
        'The blend needs '+nf(V,3)+' mL and the published volumes for size '+chosen.size+' are '+capLo+' to '+capHi+' mL. Sizing here depends on which volume figure your shell supplier\'s specification gives. Confirm with the supplier and with a trial fill.');
    else if(V!=null&&V>capLo*0.9)
      con('near-full','The blend takes '+nf(100*V/capHi,0)+'% to '+nf(100*V/capLo,0)+'% of the capsule volume',
        'A fill this full leaves little room for the dosing tolerance. Expect the fill weight to be limited by the machine rather than by the blend.');
    if(V!=null&&V<capLo*0.3)
      con('under-filled','The blend takes only '+nf(100*V/capLo,0)+'% of the capsule volume',
        'A very small fill fraction gives poor fill-weight uniformity and needs a diluent or a smaller shell.');
    if(tapMgHi!=null&&fill>tapMgHi)
      con('tapped-over','At the tapped density the blend would not fit',
        'At its tapped density ('+nf(tapped,3)+' g/mL) size '+chosen.size+' holds '+nf(tapMgLo,0)+' to '+nf(tapMgHi,0)+' mg, and the fill is '+nf(fill,2)+' mg. Machine filling consolidates the powder towards its tapped density, so a fill above that figure is unlikely to close. Consider a granulation, a denser blend, or the next size up.',
        nf(capLo,2)+' mL x '+nf(tapped,3)+' g/mL x 1000 = '+nf(tapMgLo,0)+' mg');
  }
  if(bulk==null){
    need('A measured bulk density','Without one the capsule volume cannot be estimated. This tool does not assume a density: an assumed 0.7 g/mL is the assumption that made older capsule sizing unreliable.');
  } else if(!(tapped>bulk)){
    need('A measured tapped density','Bulk density alone gives an optimistic volume. The tapped density is what the filling machine pushes the powder towards, and it is the figure that decides whether the fill closes.');
  }
  if(aor==null) need('Powder flow (angle of repose, Carr index, Hausner ratio)','Flow decides whether the blend fills the dosing disc evenly. None of it is inferable from the density.');

  /* --- experimental confirmation --- */
  var conf=inp.confirmed||null;
  var status='Estimated';
  if(conf&&conf.size&&conf.fill&&String(conf.size)===String(chosen?chosen.size:sizeIn)){
    status='Experimentally confirmed';
    A('Experimental check','recorded trial fill',nf(conf.fill,2)+' mg in size '+conf.size+(conf.date?' on '+conf.date:''),'confirmed','This is the only basis on which the tool calls a capsule fill confirmed.');
    if(Math.abs(conf.fill-fill)/fill>0.05)
      con('conf-diff','The trial fill differs from the estimate',
        'A trial gave '+nf(conf.fill,2)+' mg and the estimate is '+nf(fill,2)+' mg, a '+nf(100*(conf.fill-fill)/fill,1)+'% difference. Use the trial figure for the batch record; the difference is information about the blend, not an error to hide.');
  } else if(chosen){
    need('A trial fill','The size and the capacity here are estimates from a measured density. Weigh 20 filled capsules and record the mean and the range: until then this is a calculated capacity, not a confirmed one.');
  }

  /* --- fill formula --- */
  var rows=[];
  if(inp.formula&&inp.formula.length){
    var sumPct=0;
    inp.formula.forEach(function(x){ sumPct+=num(x.pct)||0; });
    var scale=(Math.abs(sumPct-100)>0.01)?100/sumPct:1;
    inp.formula.forEach(function(x){
      var p=(num(x.pct)||0)*scale;
      var _lo=num(x.lo),_hi=num(x.hi),_rp=num(x.pct);
      var _out=(_lo!=null&&_hi!=null&&_rp!=null&&(_rp<_lo-1e-9||_rp>_hi+1e-9));
      /* a second published band can hold the figure: then it is inside a
         published band and is not a breach */
      var _alts=(x.alts&&x.alts.length)?x.alts:[];
      if(_out&&_rp!=null) _alts.forEach(function(al){ if(_rp>=al.lo-1e-9&&_rp<=al.hi+1e-9) _out=false; });
      rows.push({name:x.name,fn:x.role||'Excipient',pct:p,mg:fill*p/100,refPct:(num(x.pct)||null),refMg:(num(x.mg)||null),lo:_lo,hi:_hi,refOut:_out,rsrc:(x.rsrc||null),alts:(_alts.length?_alts:null),noBand:!!x.noBand,coat:0,pctPrimary:true,kind:/active/i.test(x.role||'')?'api':'exc'});
    });
    if(Math.abs(sumPct-100)>0.01) notes.push({title:'The fill formula was normalised',detail:'The percentages entered added up to '+nf(sumPct,2)+'% and were scaled to 100% before the masses were calculated. The entered figures are kept in the version record.'});
  } else if(A_>0){
    rows.push({name:apis[0].name,fn:'Active',pct:drugPct,mg:A_,refPct:null,refMg:null,lo:null,hi:null,coat:0,kind:'api'});
    if(fill-A_>1e-6) rows.push({name:'Blend excipients (not specified)',fn:'Excipients',pct:100-drugPct,mg:fill-A_,refPct:null,refMg:null,lo:null,hi:null,coat:0,kind:'exc'});
  }
  var mb=massBalance(rows,fill);
  if(rows.length) A('Mass balance','fill weight = API substance + every excipient in the fill','sum of '+rows.length+' components',nf(mb.sumMg,4)+' mg against '+nf(fill,4)+' mg; percentages '+nf(mb.sumPct,4)+'%',mb.ok?'The mass balance closes.':'The mass balance does not close: '+nf(mb.unallocated,4)+' mg unallocated.');
  if(rows.length&&!mb.ok) err('mb','The fill mass balance does not close','The components add up to '+nf(mb.sumMg,4)+' mg against a fill of '+nf(fill,4)+' mg.','unallocated '+nf(mb.unallocated,4)+' mg');

  if(drugPct>60) con('fill-load','Drug loading in the fill is '+nf(drugPct,2)+'% w/w','A fill this rich in API flows and fills poorly. Above roughly 60% w/w expect a granulation or a denser grade of the API.');
  if(fill<100) con('fill-small','Fill weight '+nf(fill,2)+' mg is low','Below about 100 mg per capsule the fill-weight variation of most machines is a large fraction of the dose.');

  return finish();

  function finish(){
    var mgDec2=mgDecimals(rows);
    if(rows.length) mgDec2=dispColumns(rows,fill,{mgDec:mgDec2});
    return {
      ok:errors.length===0, kind:'capsule',
      fill:(fill?Math.round(fill*1e6)/1e6:null), drug:(fill?Math.round(drugPct*1e4)/1e4:null),
      apiMg:A_, size:(chosen?chosen.size:null), cap:capInfo,
      volume:(V==null?null:Math.round(V*1e6)/1e6),
      rows:rows, mb:mb, status:status, mgDec:mgDec2,
      bulk:(bulk==null?null:bulk), tapped:(tapped==null?null:tapped),
      carr:(carrCalc==null?null:Math.round(carrCalc*10)/10), hausner:(hrCalc==null?null:Math.round(hrCalc*100)/100),
      carrClass:ciClass(carrCalc), hrClass:hrClass(hrCalc), aorClass:aorClass(aor),
      errors:errors, concerns:concerns, needs:needs, notes:notes, audit:audit,
      origin:inp.origin||'theoretical',
      bad:errors.map(function(e){return e.title+': '+e.detail;}),
      warn:concerns.map(function(c){return c.title;}),
      pcts:[drugPct]
    };
  }
}


/* ======================================================================
   CORRECTION LAYER
   Every factor below is a multiplier on one number: the mass of API that goes
   into the unit. The chain is
       claim (base) x salt/hydrate factor x (1 + overage) / assay / (1 - water)
   and because every step is a multiplier the order does not change the total.
   What does change the total is applying a factor twice, so each factor is
   either applied with a stated basis or skipped with the reason it was skipped,
   and the ledger of both is returned for the screen to print.

   in = {
     claim, unit, factor, factorKind:'none'|'salt'|'hydrate'|'potency-unit',
     assay:{value,basis:'as-is'|'dried'|'anhydrous'} | null,
     moisture:{value,method:'LOD'|'KF'} | null,
     overage: number|null,
     tabletWeight: number|null,
     storedApiMg: number|null,
     storedLabel: string|null
   }
   ====================================================================== */
function corrections(inp){
  inp=inp||{};
  var errors=[],warnings=[],steps=[],applied=[],skipped=[];
  function err(code,title,detail,math){ errors.push({code:code,title:title,detail:detail,math:math||null}); }
  function warn(code,title,detail,math){ warnings.push({code:code,title:title,detail:detail,math:math||null}); }
  var step=0;
  function A(title,eq,sub,res,note,basis,source){
    steps.push({n:++step,title:title,eq:eq||null,sub:sub||null,res:res||null,note:note||null,
                basis:basis||null,source:source||null});
  }
  var LIMIT_SRC='No document behind this limit: it is a rule of thumb, not an acceptance criterion. Your own SOP or the API monograph is what sets the real limit.';

  /* ---- 0. the claim has to be a usable number in a usable unit ---- */
  var rawClaim=inp.claim;
  var claim=(rawClaim==null||rawClaim==='')?null:parseFloat(rawClaim);
  if(claim==null||!isFinite(claim)){
    err('claim','No result: the label claim is not a number',
      (rawClaim==null||rawClaim==='')?'The label claim field is empty.':'The label claim entered is "'+String(rawClaim)+'".',
      'claim > 0');
    return finish(null);
  }
  if(claim<=0){
    err('claim','No result: the label claim is zero or negative',
      'A label claim of '+nf(claim,4)+' cannot be manufactured. The claim has to be greater than zero.','claim > 0');
    return finish(null);
  }
  var uk=unitKind(inp.unit||'mg');
  if(uk!=='mass'&&uk!=='iu'){
    err('unit','No result: the label claim unit is not a mass or a potency unit',
      'The unit entered is "'+String(inp.unit)+'". Only mg, g, ug and IU are accepted here.','unit in {mg, g, ug, IU}');
    return finish(null);
  }
  var claimMg=(uk==='mass')?toMg(claim,inp.unit||'mg'):null;
  if(uk==='mass'&&(claimMg==null||!isFinite(claimMg)||claimMg<=0)){
    err('unit','No result: the label claim could not be converted to milligrams',
      'The claim and its unit do not convert.','mg = claim x unit factor');
    return finish(null);
  }
  A('Label claim',uk==='mass'?'claim (mg) = claim x unit factor':'claim (IU)',
    uk==='mass'?(nf(claim,6)+' '+(inp.unit||'mg')+(uk==='mass'&&(inp.unit||'mg')!=='mg'?' x '+nf(claimMg/claim,6):'')):nf(claim,6)+' IU',
    uk==='mass'?nf(claimMg,4)+' mg':nf(claim,4)+' IU',
    uk==='mass'?'The claim is the amount of API the label promises, expressed as the base the label names.':null,
    uk==='mass'?'base, as the label states it':'potency units',
    'The label claim of the product');

  /* ---- 1. salt / hydrate factor ---- */
  /* a factor is classified as a hydrate because it carries water, and the inputs
     here carry no list of substances to test a name against, so this sentence
     speaks only about the water: whether the same material also has a
     counter-ion is not something the factor alone can establish, and a sentence
     that guessed it would be wrong on azithromycin dihydrate. It is also why the
     old name test was unreachable: its only caller passes no apis, so it always
     took the branch that covered both. */
  var fac=(inp.factor==null||!isFinite(inp.factor)||inp.factor<=0)?1:inp.factor;
  var fk=inp.factorKind||(fac===1?'none':'salt');
  var afterFactor=claimMg;
  if(uk==='iu'){
    if(!(fac>0)||fac===1){
      err('iu','No result: no conversion from IU to mass',
        'A potency unit needs the mass that carries one IU. Without it the substance mass cannot be calculated.','mg = IU x mg-per-IU');
      return finish(null);
    }
    afterFactor=claim*fac;
    A('Potency unit to mass','mass (mg) = claim (IU) x mg per IU',
      nf(claim,6)+' IU x '+nf(fac,6)+' mg/IU',nf(afterFactor,4)+' mg',
      'The factor is the strength of the material that carries the dose, not a salt correction.',
      'premix / material strength','The premix or material specification');
    applied.push({name:'Potency unit to mass',value:nf(fac,6)+' mg/IU',why:'an IU claim is not a mass'});
  } else if(fk==='none'||fac===1){
    A('Salt / hydrate factor','mass (mg) = claim (mg) x factor',
      nf(claimMg,4)+' mg x 1.000',nf(claimMg,4)+' mg',
      'Not applied: the claim is already stated as the substance the formula weighs, so a factor here would count the counter-ion or the water twice.',
      'base as stated on the label','The record\u2019s salt/base factor');
    skipped.push({name:'Salt / hydrate factor',why:'the claim is already on the substance basis (factor 1.000)'});
  } else {
    afterFactor=claimMg*fac;
    A('Salt / hydrate factor','mass (mg) = claim (mg) x factor',
      nf(claimMg,4)+' mg x '+nf(fac,5),nf(afterFactor,4)+' mg',
      (fk==='hydrate'
        ?('Applied. This factor carries the water of crystallisation, which is why a loss-on-drying figure on the same material must not be entered again below.')
        :'Applied. The factor carries the counter-ion: the claim is the base, the material weighed is the salt.')
      +(inp.storedApiMg&&Math.abs(claimMg-inp.storedApiMg)<0.05?' The claim you entered equals the stored substance mass, so the factor may already be inside it: check which basis the number is on.':''),
      fk==='hydrate'?'substance, hydrated':'substance, salt',
      'The record\u2019s salt/base factor');
    applied.push({name:'Salt / hydrate factor',value:'x '+nf(fac,5),why:fk==='hydrate'?'hydrate: water of crystallisation':'salt: counter-ion'});
    if(inp.storedApiMg&&Math.abs(claimMg-inp.storedApiMg)<0.05){
      warn('twice-claim','The claim equals the stored substance mass',
        'The stored row already carries '+nf(inp.storedApiMg,4)+' mg as the substance, and the claim you entered is the same number. With a factor of '+nf(fac,5)+' applied on top, the factor is being counted twice. Enter the label claim as the base, or set the factor to 1.000.',
        'claim = stored substance mass');
    }
  }

  /* ---- 2. overage ---- */
  var ov=inp.overage;
  var ovv=(ov==null||ov==='')?0:parseFloat(ov);
  var afterOverage=afterFactor;
  if(ovv==null||!isFinite(ovv)){
    err('overage','No result: the overage is not a number','The overage entered is "'+String(ov)+'". Enter a percentage, or leave it empty for none.','overage >= 0');
    return finish(null);
  }
  if(ovv<0){
    err('overage','No result: the overage is negative','A negative overage removes drug from the label claim. If that is the intent, it is a deliberate underage and has to be stated as one; the field takes 0 or more.','overage >= 0');
    return finish(null);
  }
  if(ovv>100){
    err('overage','No result: the overage is above 100%','An overage of '+nf(ovv,4)+'% more than doubles the claim. That is not an overage, it is a different strength.','0 <= overage <= 100');
    return finish(null);
  }
  if(ovv>0){
    afterOverage=afterFactor*(1+ovv/100);
    A('Overage','mass (mg) = mass x (1 + overage / 100)',
      nf(afterFactor,4)+' mg x (1 + '+nf(ovv,4)+'/100)',nf(afterOverage,4)+' mg',
      'Applied. An overage is a decision about the label claim and the shelf life, not a correction: it needs the reason and the number from your SOP, and it is the first thing a reviewer asks about.',
      'label claim + overage','Your SOP. This tool sets no default overage.');
    applied.push({name:'Overage',value:'+'+nf(ovv,4)+'%',why:'entered'});
    if(ovv>20) warn('ov-big','The overage is large','An overage of '+nf(ovv,4)+'% is well outside what is usual for a solid oral product. '+LIMIT_SRC,'overage > 20%');
  } else {
    A('Overage','mass (mg) = mass x (1 + overage / 100)',nf(afterFactor,4)+' mg x 1.000',nf(afterOverage,4)+' mg',
      'Not applied: no overage entered. Nothing is added for losses, and the label claim is the only thing being made.','label claim','Your SOP');
    skipped.push({name:'Overage',why:'no overage entered'});
  }

  /* ---- 3. assay / potency ---- */
  var as=inp.assay||null, av=null, abasis=null;
  var afterAssay=afterOverage;
  if(as&&as.value!=null&&as.value!==''){
    av=parseFloat(as.value);
    abasis=as.basis||'as-is';
    if(av==null||!isFinite(av)){
      err('assay','No result: the assay is not a number','The assay entered is "'+String(as.value)+'".','0 < assay <= 200');
      return finish(null);
    }
    if(av<=0||av>200){
      err('assay','No result: the assay is outside what a percentage can be',
        'An assay of '+nf(av,4)+'% cannot describe an API content. Enter the assay as a percentage between 0 and 200.','0 < assay <= 200');
      return finish(null);
    }
    afterAssay=afterOverage/(av/100);
    A('Assay / potency','mass (mg) = mass / (assay / 100)',
      nf(afterOverage,4)+' mg / ('+nf(av,4)+'/100)',nf(afterAssay,4)+' mg',
      (abasis==='as-is'
        ?'Applied on an as-is basis: the assay figure already includes whatever water the material holds, so the moisture step below is skipped.'
        :'Applied on a '+(abasis==='dried'?'dried':'anhydrous')+'-basis figure: water is not inside this number, so it is corrected separately below.'),
      abasis==='as-is'?'as-is':'on the '+abasis+' basis',
      'The certificate of analysis for the lot');
    applied.push({name:'Assay / potency',value:nf(av,4)+'% ('+abasis+')',why:'entered'});
    if(av>110||av<90) warn('assay-range','The assay is outside 90-110%','An assay of '+nf(av,4)+'% is unusual for a lot that will be used. '+LIMIT_SRC,'90 <= assay <= 110');
  } else {
    A('Assay / potency','mass (mg) = mass / (assay / 100)',nf(afterOverage,4)+' mg / 1.000',nf(afterAssay,4)+' mg',
      'Not applied: no assay entered. The calculation assumes the material is 100.0% API, which is an assumption and not a measurement.','assumed 100.0%','No source: nothing entered');
    skipped.push({name:'Assay / potency',why:'no assay entered, so 100.0% is assumed'});
  }

  /* ---- 4. moisture ---- */
  var mo=inp.moisture||null, mv=null, afterMoisture=afterAssay;
  var moApplied=false;
  if(mo&&mo.value!=null&&mo.value!==''){
    mv=parseFloat(mo.value);
    if(mv==null||!isFinite(mv)){
      err('moisture','No result: the water content is not a number','The water content entered is "'+String(mo.value)+'".','0 <= water < 100');
      return finish(null);
    }
    if(mv<0||mv>=100){
      err('moisture','No result: the water content is outside 0-100%','A water content of '+nf(mv,4)+'% cannot describe a powder.','0 <= water < 100');
      return finish(null);
    }
    var moSkip=null;
    if(av!=null&&abasis==='as-is') moSkip='an as-is assay already contains this water';
    if(moSkip){
      A('Water content','mass (mg) = mass / (1 - water / 100)',
        nf(afterAssay,4)+' mg / (1 - '+nf(mv,4)+'/100)',nf(afterAssay,4)+' mg',
        'NOT applied. '+nf(mv,4)+'% water was entered, but the assay above is on an as-is basis, so that water is already inside the assay figure. Applying both would remove it twice and the tablet would be under-dosed.',
        'not applied','The basis of the assay figure');
      skipped.push({name:'Water content',why:'not applied: '+moSkip});
      warn('twice-moisture','Water was not applied a second time',
        'The assay is on an as-is basis and already includes the '+nf(mv,4)+'% water. If the assay was in fact measured on the dried basis, change the basis above and the water is applied instead.',
        'as-is assay + water entered');
    } else {
      afterMoisture=afterAssay/(1-mv/100);
      moApplied=true;
      A('Water content','mass (mg) = mass / (1 - water / 100)',
        nf(afterAssay,4)+' mg / (1 - '+nf(mv,4)+'/100)',nf(afterMoisture,4)+' mg',
        (mo.method==='KF'?'Applied from a Karl Fischer figure.':'Applied from a loss-on-drying figure.')
        +(av==null?' No assay was entered, so this assumes the dried material is 100.0% API.':''),
        (mo.method==='KF'?'water by Karl Fischer':'water by loss on drying'),'The certificate of analysis for the lot');
      applied.push({name:'Water content',value:nf(mv,4)+'% '+(mo.method||'LOD'),why:'entered'});
      if(fk==='hydrate') warn('hydrate-lod','Water may be counted twice on a hydrate',
        'The salt/hydrate factor of '+nf(fac,5)+' already carries the water of crystallisation for this material. A loss-on-drying figure measured on the same material includes that water again, so this correction can remove it twice. Enter only free moisture measured on the anhydrous substance, or use the assay on an as-is basis and leave this empty.',
        'hydrate factor + water entered');
      if(mv>20) warn('moist-range','The water content is high','A water content of '+nf(mv,4)+'% is high for a tablet API. '+LIMIT_SRC,'water > 20%');
    }
  } else {
    A('Water content','mass (mg) = mass / (1 - water / 100)',nf(afterAssay,4)+' mg / 1.000',nf(afterMoisture,4)+' mg',
      'Not applied: no water content entered. The calculation assumes the material is dry as weighed, which is an assumption and not a measurement.','assumed 0% water','No source: nothing entered');
    skipped.push({name:'Water content',why:'no water content entered'});
  }

  var apiMg=afterMoisture;
  if(!(apiMg>0)||!isFinite(apiMg)){
    err('result','No result: the corrected API mass is not a positive number','The corrections applied give '+String(apiMg)+' mg. Nothing is shown.','0 < API mass');
    return finish(null);
  }
  A('API mass to weigh','sum of the steps above',null,nf(apiMg,4)+' mg',
    'This is the mass of the lot in hand that carries the label claim. It is a weighing instruction for this lot, not a change to the label claim.',
    (abasis?('assay '+abasis):'assay assumed 100%')+', '+(moApplied?((mo.method||'LOD')+' '+nf(mv,4)+'%'):'water assumed 0%'),
    'The steps above');

  /* ---- 5. reconcile with the stored row ---- */
  if(inp.storedApiMg!=null&&isFinite(inp.storedApiMg)&&inp.storedApiMg>0){
    var d=apiMg-inp.storedApiMg;
    A('Against the stored row','difference (mg) = corrected - stored',
      nf(apiMg,4)+' - '+nf(inp.storedApiMg,4),nf(d,4)+' mg',
      (Math.abs(d)<0.005
        ?'The corrected mass equals the stored row, because no factor was entered that changes it.'
        :'The stored row is '+nf(inp.storedApiMg,4)+' mg: label claim x salt factor only, with no assay, no water and no overage. This lot needs '+nf(d,4)+' mg '+(d>0?'more':'less')+' than that. The stored formula has not been changed here; the row below is what would have to change.'),
      'stored row vs this lot','The record\u2019s stored formula');
  }

  /* ---- 6. mass balance ---- */
  var bal=null;
  var tw=(inp.tabletWeight==null||inp.tabletWeight==='')?null:parseFloat(inp.tabletWeight);
  if(tw!=null&&isFinite(tw)){
    if(tw<=0){ err('tw','No result: the tablet weight is zero or negative','A tablet weight of '+nf(tw,4)+' mg cannot be made.','tablet weight > 0'); return finish(apiMg); }
    if(apiMg>tw){
      err('tw','No result: the API alone is heavier than the tablet',
        'The corrected API mass is '+nf(apiMg,4)+' mg and the tablet weight is '+nf(tw,4)+' mg. There is no room for an excipient, so no formula is shown. Either the tablet weight is too low for this claim or a correction has been applied the wrong way round.',
        nf(apiMg,4)+' mg > '+nf(tw,4)+' mg');
      return finish(apiMg);
    }
    var rest=tw-apiMg, load=apiMg/tw*100;
    bal={apiMg:apiMg,tabletWeight:tw,excipientMg:rest,loadPct:load};
    A('Mass balance','excipient (mg) = tablet weight - API mass; load (%) = 100 x API / weight',
      nf(tw,4)+' - '+nf(apiMg,4),nf(rest,4)+' mg ('+nf(load,4)+'% load)',
      'The excipients take the remainder at the same tablet weight. If the API mass rises, the filler falls by the same mass, and the tablet weight does not move.',
      'tablet weight held','The tablet weight you set');
    if(inp.storedApiMg!=null&&isFinite(inp.storedApiMg)&&inp.storedApiMg>0){
      var dd=apiMg-inp.storedApiMg;
      if(Math.abs(dd)>0.005){
        A('What changes on the row','filler (mg) = stored filler - difference',
          nf(inp.storedApiMg,4)+' mg API stored, '+nf(dd,4)+' mg difference',
          'Filler '+(dd>0?'falls':'rises')+' by '+nf(Math.abs(dd),4)+' mg',
          'Only a diluent row should absorb this. Moving it into the disintegrant or the lubricant would change the performance of the tablet, not just its mass.',
          'same tablet weight','This tool\u2019s stored formula');
      }
    }
    if(load>100) warn('load','The load is above 100%','The API is '+nf(load,4)+'% of the tablet.','load <= 100%');
  } else {
    A('Mass balance','excipient (mg) = tablet weight - API mass','no tablet weight entered',null,
      'Not checked: no tablet weight was entered, so there is nothing to balance against.','not checked','-');
    skipped.push({name:'Mass balance',why:'no tablet weight entered'});
  }

  return finish(apiMg);

  function finish(v){
    var ok=errors.length===0;
    return {ok:ok,apiMg:(v==null?null:v),steps:steps,errors:errors,warnings:warnings,
            applied:applied,skipped:skipped,balance:bal,
            bad:errors.map(function(e){return e.title;}),warn:W_(warnings)};
    function W_(w){ return (w||[]).map(function(x){return x.title;}); }
  }
}

/* ======================================================================
   TEST CASES - the same cases the tool shows on screen, with the expected
   numbers worked out by hand and written down before the code was run.
   ====================================================================== */
function tests(){
  var out=[];
  function add(name,what,expected,actual,tol,unit){
    var pass=null;
    var e=expected,a=actual;
    if(typeof e==='number'){ a=(a==null||a===''||!isFinite(parseFloat(a)))?null:parseFloat(a); pass=(a!=null&&Math.abs(a-e)<=Math.abs(tol||0.01)); }
    else pass=(String(e)===String(a));
    out.push({name:name,what:what,expected:e,actual:(typeof a==='number'?Math.round(a*1e4)/1e4:actual),tolerance:(tol||null),unit:unit||'',pass:pass});
  }

  /* 1. low dose: 1 mg API in a 100 mg tablet. Excipients 99% w/w, load 1.000% */
  var t1=tablet({
    apis:[{name:'API A',dose:1,unit:'mg',factor:1}],
    excipients:[{name:'MCC',role:'Diluent',ref:60,lo:50,hi:70},{name:'Lactose',role:'Diluent',ref:30,lo:25,hi:35},
                {name:'Croscarmellose',role:'Disintegrant',ref:5,lo:3,hi:7},{name:'Mg stearate',role:'Lubricant',ref:1,lo:0.5,hi:1.5},
                {name:'Silica',role:'Glidant',ref:3,lo:1,hi:4}],
    basis:'weight',targetWeight:100,loadMin:0.5,loadMax:90,process:'dc'
  });
  add('Low dose','drug loading for 1 mg API in a 100 mg tablet',1.000,t1.drug,0.0005,'% w/w');
  add('Low dose','mass balance total',100.000,(t1.mb?t1.mb.sumMg:null),0.001,'mg');
  add('Low dose','excipients take the remaining 99%',99.000,(t1.drug==null?null:100-t1.drug),0.001,'% w/w');
  add('Low dose','percentages sum to 100',100.000,(t1.mb?t1.mb.sumPct:null),0.001,'%');

  /* 2. high dose: paracetamol 500 mg, excipient minimums total 20% -> 625 mg, 80% */
  var t2=tablet({
    apis:[{name:'Paracetamol',dose:500,unit:'mg',factor:1}],
    excipients:[{name:'Copovidone',role:'Dry binder',ref:4,lo:3,hi:6},{name:'Crospovidone',role:'Disintegrant',ref:4,lo:3,hi:6},
                {name:'MCC PH200',role:'Diluent',ref:12.5,lo:10,hi:20},{name:'HPC',role:'Binder',ref:1.5,lo:1.5,hi:3},
                {name:'Mg stearate',role:'Lubricant',ref:0.75,lo:1,hi:1.5},{name:'Silica',role:'Glidant',ref:0.25,lo:1.5,hi:2.5}],
    basis:'min',loadMin:20,loadMax:90,process:'dc',
    ref:{dose:500,unit:'mg',factor:1,tw:666.7}
  });
  add('High dose','smallest tablet that keeps every excipient at or above its minimum',625.000,t2.tw,0.001,'mg');
  add('High dose','drug loading',80.000,t2.drug,0.001,'% w/w');
  add('High dose','mass balance total',625.000,(t2.mb?t2.mb.sumMg:null),0.001,'mg');
  add('High dose','excipients land exactly on their minimums',20.000,(t2.drug==null?null:100-t2.drug),0.001,'% w/w');

  /* 3. salt form: 500 mg base x 1.30 = 650 mg substance in an 800 mg tablet */
  var t3=tablet({
    apis:[{name:'Amoxicillin trihydrate',dose:500,unit:'mg',factor:1.3}],
    excipients:[{name:'MCC',role:'Diluent',ref:15,lo:10,hi:25},{name:'Crospovidone',role:'Disintegrant',ref:4,lo:2,hi:6},
                {name:'Mg stearate',role:'Lubricant',ref:1,lo:0.5,hi:1.5}],
    basis:'weight',targetWeight:800,loadMin:10,loadMax:95,process:'wg'
  });
  add('Salt form','substance weight for a 500 mg base at factor 1.30',650.000,t3.apiMg,0.001,'mg');
  add('Salt form','drug loading in an 800 mg tablet',81.250,t3.drug,0.001,'% w/w');
  add('Salt form','mass balance total',800.000,(t3.mb?t3.mb.sumMg:null),0.001,'mg');

  /* 4. extreme drug load: 95% loading with 7% of excipient minimums */
  var t4=tablet({
    apis:[{name:'API D',dose:200,unit:'mg',factor:1}],
    excipients:[{name:'MCC',role:'Diluent',ref:3,lo:2,hi:5},{name:'Crospovidone',role:'Disintegrant',ref:2,lo:2,hi:4},
                {name:'Mg stearate',role:'Lubricant',ref:1,lo:1,hi:2},{name:'Silica',role:'Glidant',ref:1,lo:0.5,hi:2},
                {name:'HPC',role:'Binder',ref:1,lo:1.5,hi:3}],
    basis:'load',targetLoad:95,loadMin:90,loadMax:99,process:'dc'
  });
  add('Extreme drug load','a 95% loading against 7.5% of excipient minimums is refused',false,t4.ok);
  add('Extreme drug load','no tablet weight is produced',null,t4.tw);
  add('Extreme drug load','the refusal names the target loading',(t4.errors&&t4.errors[0]?'target':''),(t4.errors&&t4.errors[0]?t4.errors[0].code:''));
  add('Extreme drug load','the allowed interval is still shown',215.05,(t4.interval?t4.interval.lo:null),0.05,'mg');

  /* 5. unsatisfiable target: 500 mg of API in a 400 mg tablet */
  var t5=tablet({
    apis:[{name:'API E',dose:500,unit:'mg',factor:1}],
    excipients:[{name:'MCC',role:'Diluent',ref:30,lo:20,hi:40},{name:'Mg stearate',role:'Lubricant',ref:1,lo:1,hi:2}],
    basis:'weight',targetWeight:400,loadMin:5,loadMax:95,process:'dc'
  });
  add('Unsatisfiable target','500 mg of API in a 400 mg tablet is refused',false,t5.ok);
  add('Unsatisfiable target','no formula is printed',null,t5.tw);
  add('Unsatisfiable target','the refusal names the target weight',(t5.errors&&t5.errors[0]?'target':''),(t5.errors&&t5.errors[0]?t5.errors[0].code:''));

  /* 6. capsule: 280 mg fill at 0.60 g/mL = 0.4667 mL -> size 1 (0.48 mL) */
  var t6=capsule({
    apis:[{name:'API F',dose:250,unit:'mg',factor:1}],
    fillWeight:280,bulk:0.60,tapped:0.72,
    formula:[{name:'API F',role:'Active',pct:89.2857,mg:250},{name:'MCC',role:'Diluent',pct:9.6429,mg:27},
             {name:'Mg stearate',role:'Lubricant',pct:1.0714,mg:3}]
  });
  add('Capsule sizing','blend volume for 280 mg at 0.60 g/mL',0.4667,t6.volume,0.0005,'mL');
  add('Capsule sizing','smallest size that holds 0.4667 mL','1',t6.size);
  add('Capsule sizing','Carr index from 0.60 and 0.72 g/mL',16.7,t6.carr,0.05,'%');
  add('Capsule sizing','Hausner ratio from 0.60 and 0.72 g/mL',1.20,t6.hausner,0.005,'');
  add('Capsule sizing','mass balance closes on the fill',280.000,(t6.mb?t6.mb.sumMg:null),0.001,'mg');
  add('Capsule sizing','drug loading in the fill',89.29,t6.drug,0.01,'% w/w');

  /* 7. capsule with no density: no size is invented */
  var t7=capsule({apis:[{name:'API G',dose:100,unit:'mg',factor:1}],fillWeight:200});
  add('Capsule without a density','no size is estimated from an assumed density',null,t7.size);

  /* 9. the correction layer: assay, water, salt factor, overage.
     Every expected number below was worked out by hand before the code ran. */
  var cNeutral=corrections({claim:200,unit:'mg',factor:1,tabletWeight:360,storedApiMg:200});
  add('Correction chain','no correction entered: the API mass is the claim, unchanged',200.000,cNeutral.apiMg,0.001,'mg');
  var cSalt=corrections({claim:500,unit:'mg',factor:1.146,factorKind:'hydrate'});
  add('Correction chain','salt factor 1.146 on a 500 mg claim (500 x 1.146)',573.000,cSalt.apiMg,0.001,'mg');
  var cAssay=corrections({claim:500,unit:'mg',factor:1.146,factorKind:'hydrate',assay:{value:99,basis:'as-is'}});
  add('Correction chain','assay 99.0% as-is: 573.000 / 0.99',578.7879,cAssay.apiMg,0.001,'mg');
  var cBoth=corrections({claim:500,unit:'mg',factor:1.146,factorKind:'hydrate',assay:{value:99,basis:'dried'},moisture:{value:1.5,method:'LOD'}});
  add('Correction chain','dried assay 99.0% plus 1.5% water: 573.000 / 0.99 / 0.985',587.6019,cBoth.apiMg,0.001,'mg');
  var cTwice=corrections({claim:500,unit:'mg',factor:1.146,factorKind:'hydrate',assay:{value:99,basis:'as-is'},moisture:{value:1.5,method:'LOD'}});
  add('Correction chain','as-is assay plus a water entry: water is not applied twice',578.7879,cTwice.apiMg,0.001,'mg');
  add('Correction chain','the skipped water step is listed with its reason',1,cTwice.skipped.filter(function(s){return s.name==='Water content';}).length,0,'step');
  add('Correction chain','the double-count warning is raised',1,cTwice.warnings.filter(function(w){return w.code==='twice-moisture';}).length,0,'warning');
  var cOver=corrections({claim:500,unit:'mg',factor:1.146,factorKind:'hydrate',assay:{value:99,basis:'dried'},moisture:{value:1.5,method:'LOD'},overage:5});
  add('Correction chain','overage 5% on the corrected mass: 587.6019 x 1.05',616.982,cOver.apiMg,0.001,'mg');
  add('Correction chain','a hydrate plus a water entry warns about the water of crystallisation',1,cOver.warnings.filter(function(w){return w.code==='hydrate-lod';}).length,0,'warning');
  var cIU=corrections({claim:1000,unit:'IU',factor:0.01,factorKind:'potency-unit'});
  add('Correction chain','an IU claim converts through the premix strength: 1000 x 0.01',10.000,cIU.apiMg,0.001,'mg');
  add('Correction chain','0.5 g is the same claim as 500 mg',500.000,corrections({claim:0.5,unit:'g',factor:1}).apiMg,0.001,'mg');
  var cDup=corrections({claim:500,unit:'mg',factor:1.146,factorKind:'hydrate',storedApiMg:500});
  add('Correction chain','a claim equal to the stored substance mass raises the double-application warning',1,cDup.warnings.filter(function(w){return w.code==='twice-claim';}).length,0,'warning');
  var cBal=corrections({claim:500,unit:'mg',factor:1.146,factorKind:'hydrate',assay:{value:99,basis:'dried'},moisture:{value:1.5,method:'LOD'},tabletWeight:600});
  add('Correction chain','mass balance at 600 mg: excipient mass 600 - 587.6019',12.3981,(cBal.balance?cBal.balance.excipientMg:null),0.001,'mg');
  add('Correction chain','mass balance at 600 mg: API load 100 x 587.6019 / 600',97.9337,(cBal.balance?cBal.balance.loadPct:null),0.001,'%');
  add('Correction chain','an assay of 0 is refused',false,corrections({claim:500,unit:'mg',factor:1,assay:{value:0}}).ok);
  add('Correction chain','an assay of "abc" is refused',false,corrections({claim:500,unit:'mg',factor:1,assay:{value:'abc'}}).ok);
  add('Correction chain','a water content of 100% is refused',false,corrections({claim:500,unit:'mg',factor:1,moisture:{value:100}}).ok);
  add('Correction chain','a negative overage is refused',false,corrections({claim:500,unit:'mg',factor:1,overage:-1}).ok);
  add('Correction chain','an empty claim is refused',false,corrections({claim:'',unit:'mg',factor:1}).ok);
  add('Correction chain','a claim of zero is refused',false,corrections({claim:0,unit:'mg',factor:1}).ok);
  add('Correction chain','IU with no conversion factor is refused',false,corrections({claim:5,unit:'IU',factor:1}).ok);
  add('Correction chain','an API heavier than the tablet is refused',false,corrections({claim:600,unit:'mg',factor:1.146,factorKind:'hydrate',tabletWeight:600}).ok);
  /* every built-in row, at neutral inputs, has to come back to its own stored API mass.
     TWO RECORDS PRINT THEIR SOURCE'S FIGURE RATHER THAN THE CORRECTED MASS, and their
     own rows say so: levofloxacin's paper prints 530.5 mg of the hemihydrate for a
     500 mg tablet where the arithmetic gives 512.4 mg, and pregabalin's paper prints a
     60 mg active column under a 150 mg label claim. They are named here so this check
     explains itself instead of going red with no reason printed; a row that fails and
     is not named below still turns it red. */
  var PRINTED_AS_SOURCED={levofloxacin:1,pregabalin:1};
  var recBad=[],recNamed=[],recN=0;
  var _D=(typeof DATA!=='undefined'&&DATA)?DATA:[];
  _D.forEach(function(a){
    /* a gel has no unit dose: its rows are percentages of a batch, so the
       correction chain does not apply to it. Its own check is the percentage
       closure, asserted separately below. */
    if(a.gel) return;
    /* a documented composition with a published gap has no rows to correct:
       it prints no formula at all, so there is nothing here to check */
    if(a.kind==='docgap'||!a.formula||!a.formula.length||!a.formula[0]) return;
    var fk=(/trihydrate|dihydrate|monohydrate|hemihydrate|sesquihydrate|hyclate/i.test(a.formula[0][0])?'hydrate':((a.factor&&a.factor!==1)?'salt':'none'));
    var r=corrections({claim:a.refDose,unit:a.doseUnit,factor:a.factor,factorKind:fk,storedApiMg:a.formula[0][3]});
    recN++;
    if(!r.ok||Math.abs(r.apiMg-a.formula[0][3])>0.051){
      if(PRINTED_AS_SOURCED[a.id]) recNamed.push(a.id); else recBad.push(a.id);
    }
  });
  if(recN){
    var _recExpect=recN-recNamed.length;
    add('Correction chain','every built-in row returns its own stored API mass at neutral inputs, apart from the rows that print their source\u2019s figure instead',_recExpect+'/'+_recExpect,(_recExpect-recBad.length)+'/'+_recExpect);
    add('Correction chain','the rows that print their source\u2019s figure rather than the corrected mass are exactly the ones the engine names, and each says so in its own row',Object.keys(PRINTED_AS_SOURCED).sort().join(', '),recNamed.sort().join(', '));
  }
  /* a gel closes on 100% instead: its rows are percentages of a batch */
  var gelBad=[],gelN=0;
  _D.forEach(function(a){
    if(!a.gel) return;
    gelN++;
    var s=0; (a.formula||[]).forEach(function(r){ s+=r[2]||0; });
    if(Math.abs(s-100)>1e-6) gelBad.push(a.id+' '+s.toFixed(2));
  });
  if(gelN) add('Gel form','every gel row set closes on 100.00% of the batch',gelN+'/'+gelN,(gelN-gelBad.length)+'/'+gelN);

  /* the next trial sheet: a proposal is allowed, a proposal with an unstated
     basis is not, and no number may reach the sheet through prose */
  var tsN=0, tsBadBasis=[], tsBadProse=[], tsBadCite=[], tsRender=[];
  _D.forEach(function(a){
    var t=a&&a.trial; if(!t||!t.order||!t.order.length) return;
    tsN++;
    var prose=[t.head||'',t.limits||''];
    t.order.forEach(function(o){
      prose.push(o.variable||'',o.why||'',o.next||'',o.stop||'');
      [o.from,o.to].forEach(function(v){
        if(!v) { tsBadBasis.push(a.id+' missing value'); return; }
        if(['row','doc','proposal'].indexOf(v.basis)<0) tsBadBasis.push(a.id+' '+(v.text||'?')+' basis '+(v.basis||'none'));
        if(!v.cite) tsBadCite.push(a.id+' '+(v.text||'?'));
        if(/[0-9]/.test(String(v.text||''))&&!v.cite) tsBadCite.push(a.id+' numeric value without citation');
      });
      (o.measure||[]).forEach(function(x){
        if(['row','doc','proposal'].indexOf(x.basis)<0) tsBadBasis.push(a.id+' measure '+(x.what||'?'));
        if(!x.cite) tsBadCite.push(a.id+' measure '+(x.what||'?'));
        if(/[0-9]/.test(String(x.how||''))&&!x.cite) tsBadCite.push(a.id+' numeric method without citation');
      });
    });
    prose.forEach(function(x){ if(/[0-9]/.test(x)) tsBadProse.push(a.id+': '+x.slice(0,40)); });
    if(typeof trialSheet==='function'){
      var html=trialSheet(a);
      var blocks=(html.match(/class="trialblock"/g)||[]).length;
      if(blocks!==t.order.length) tsRender.push(a.id+' '+blocks+'/'+t.order.length);
    }
  });
  if(tsN) add('Next trial sheet','every value on the sheet names its basis','all stated',tsBadBasis.length?tsBadBasis.join('; '):'all stated');
  if(tsN) add('Next trial sheet','every value and method carries a citation','all cited',tsBadCite.length?tsBadCite.join('; '):'all cited');
  if(tsN) add('Next trial sheet','no number reaches the sheet through prose','no digits in prose',tsBadProse.length?tsBadProse.join('; '):'no digits in prose');
  if(tsN) add('Next trial sheet','the sheet renders one block per trial','one block each',tsRender.length?tsRender.join('; '):'one block each');

  /* the trial engine: partial input is refused, and the verdict follows the
     readings rather than a preference */
  var _gel=_D.filter(function(a){return a.id==='aescin-deas-gel';})[0];
  if(_gel&&typeof window!=='undefined'&&window.evalTrial){
    var base={n:1,batch:[],gelFormed:'no',ph:5.2,visc:1200,spindle:'RV sp 6',speed:20,temp:25,appearance:'hazy',separation:'no',notes:'ignored prose'};
    var inc=window.evalTrial(_gel,{n:1,batch:[],gelFormed:'no',ph:5.2,visc:1200,spindle:'',speed:null,temp:null,appearance:'hazy',separation:'no'});
    add('Trial engine','a viscosity without spindle, speed or temperature is not evaluated','incomplete',inc.status);
    add('Trial engine','the missing readings are named, not guessed',true,inc.missing.length>=1&&/spindle/.test(inc.missing.join(' ')));
    var low=window.evalTrial(_gel,base);
    var lowTxt=(low.verdicts||[]).map(function(v){return v.state+' '+v.text;}).join(' | ');
    add('Trial engine','a liquid batch at pH 5.2 names the neutralisation as the surviving cause',true,/neutralised/.test(lowTxt)&&/^survives/.test(lowTxt));
    add('Trial engine','a liquid batch at pH 5.2 leaves the other causes open instead of picking one',true,/Still open|open/.test(lowTxt)&&(low.verdicts||[]).filter(function(v){return v.state==='open';}).length>=1);
    add('Trial engine','a liquid batch at pH 5.2 sends the next trial back to the pH step',true,!!low.next&&/pH 7\.00/.test(low.next.to));
    var good=window.evalTrial(_gel,{n:2,batch:[],gelFormed:'yes',ph:7.0,visc:41000,spindle:'RV sp 6',speed:20,temp:25,appearance:'transparent',separation:'no'});
    var goodTxt=(good.verdicts||[]).map(function(v){return v.state+' '+v.text;}).join(' | ');
    add('Trial engine','a gel at the target pH rules the pH step out and moves to the placebo',true,/ruled out/.test(goodTxt)&&!!good.next&&/placebo/.test(good.next.to));
    var multi=window.evalTrial(_gel,{n:3,batch:[{name:'Carbomer (Carbopol 980 NF)',pct:1.0},{name:'Propylene glycol',pct:7.0}],gelFormed:'yes',ph:7.0,visc:41000,spindle:'RV sp 6',speed:20,temp:25,appearance:'transparent',separation:'no',prev:{batch:[{name:'Carbomer (Carbopol 980 NF)',pct:0.8},{name:'Propylene glycol',pct:5.0}]}});
    add('Trial engine','two levels changed since the last trial is flagged as unattributable',true,(multi.verdicts||[]).some(function(v){return /More than one level changed/.test(v.text);}));
  }

  if(typeof window!=='undefined'&&window.trialStamp){
    /* This case reads the clock, so its own result must not depend on what the
       clock said: the expected and actual values are the shape of the answer,
       not the minute it was taken. What it asserts is that the stamp's printed
       time is the local time of the offset the stamp prints beside it, which
       fails if the stamp is written in UTC, if the offset is dropped, or if the
       two disagree. The stamp itself still prints on the page wherever the
       reader meets it; it is simply not what this case compares. */
    var st=window.trialStamp();
    var sm=String(st).match(/^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}) \(([+-])(\d{2}):(\d{2}) local\)$/);
    var agrees=false;
    if(sm){
      var _y=+sm[1],_mo=+sm[2],_d=+sm[3],_h=+sm[4],_mi=+sm[5];
      var _off=(+sm[7])*60+(+sm[8]);
      if(sm[6]==='-') _off=-_off;
      var _utc=Date.UTC(_y,_mo-1,_d,_h,_mi)-_off*60000;
      agrees=Math.abs(Date.now()-_utc)<5*60000;
    }
    add('Trial engine','the stored entry is stamped in local time, not UTC: its printed time is the local time of the offset printed beside it',true,agrees);
    add('Trial engine','the stamp shows the offset it was taken at',true,/\([+-]\d{2}:\d{2} local\)$/.test(st));
  }

  /* what leaves the device, and what the person is told about it */
  if(_gel&&typeof window!=='undefined'&&window.cfPayload){
    var _e={n:1,batch:[{name:'Aescin',pct:1}],savedAt:'2026-12-22 22:00 (+02:00 local)',savedAtISO:'2026-12-22T20:00:00Z',
             gelFormed:'no',ph:5.2,visc:1200,spindle:'RV sp 6',speed:20,temp:25,appearance:'hazy',separation:'no',
             notes:'a company name and a batch number that must not leave the device',
             result:{verdicts:[{state:'survives',text:'x',basis:'doc'}],next:{to:'y',basis:'doc'}}};
    var _p=window.cfPayload(_gel,_e,'uid-test');
    add('Cloud upload','the notes field is never in the upload',false,Object.prototype.hasOwnProperty.call(_p,'notes'));
    add('Cloud upload','the upload carries the uid, the install id and the tool version',true,
        (_p.uid==='uid-test')&&!!_p.install&&!!_p.toolVersion);
    add('Cloud upload','the upload carries the readings and the verdict',true,
        (_p.ph===5.2)&&(_p.viscosity===1200)&&(_p.spindle==='RV sp 6')&&Array.isArray(_p.verdict)&&_p.verdict.length===1);
    var _keys=Object.keys(_p).join(',');
    add('Cloud upload','nothing identifying is in the upload',false,/name|email|company|user|author/i.test(_keys.replace('recordName','')));
  }

  /* the block at the top of the page: six statements, and it must not be
     quietly dropped or shortened by a later edit */
  if(typeof document!=='undefined'&&document.querySelector){
    var _blk=document.querySelector('[data-rely]');
    add('Before you rely on this','the block is present',true,!!_blk);
    var _items=_blk?Array.prototype.slice.call(_blk.querySelectorAll('[data-rely-item]')):[];
    add('Before you rely on this','it carries all six statements',6,_items.length);
    var _txt=_items.map(function(x){return x.textContent;}).join(' ');
    add('Before you rely on this','it keeps the six claims',true,
        /not validated software/.test(_txt)&&/carries its basis/.test(_txt)&&/does not predict stability/.test(_txt)&&
        /does not tell you the best formula/.test(_txt)&&/saved in this browser/.test(_txt)&&/copy is sent to this tool/.test(_txt)&&/saved trial is final/.test(_txt));
    /* This used to ask whether the block came before the search box in the
       document, which was the order on the page before the front door was
       rebuilt with the search in the middle. What has to stay true is that a
       reader meets the caveat on the first screen: the toggle is visible
       without scrolling, and opening it puts all six statements on screen. A
       closed panel is not evidence, so the test opens it and closes it again.
       The check fails if the toggle leaves the first screen, if the panel stops
       opening, or if any of the six statements stops rendering. */
    /* The six statements live in the Tools drawer: the landing page carries one
       line of header, so the caveat's own toggle sits in the menu rather than
       beside the search box. The test drives the route a reader takes and
       nothing less: the menu control has to be on the first screen unopened,
       opening it has to put the caveat's toggle on screen, and opening that has
       to show all six statements. It fails if a statement is deleted, if the
       toggle stops rendering, if the drawer stops opening, or if the block is
       moved somewhere the reader cannot reach it. */
    var _tb=document.getElementById('btnTools');
    var _onScreen=function(el){
      if(!el) return false;
      var r=el.getBoundingClientRect();
      return !!(r.width>0&&r.height>0&&r.top>=0&&r.top<window.innerHeight);
    };
    var _rb=document.getElementById('relyBtn');
    var _routeOpen=_onScreen(_tb);
    add('Before you rely on this','the menu that holds it is on the first screen, unopened',true,_routeOpen);
    var _reached=false,_openedShown=false,_openedItems=0;
    if(_routeOpen&&_rb&&_blk){
      try{ if(_tb.getAttribute('aria-expanded')!=='true') _tb.click(); }catch(e){}
      _reached=_onScreen(_rb);
      if(_reached){
        var _wasOpen=_blk.getBoundingClientRect().height>0;
        try{ if(!_wasOpen) _rb.click(); }catch(e){}
        var _br=_blk.getBoundingClientRect();
        var _vis=Array.prototype.slice.call(_blk.querySelectorAll('[data-rely-item]')).filter(function(x){
          var r=x.getBoundingClientRect(); return r.width>0&&r.height>0;
        }).length;
        _openedItems=_vis;
        _openedShown=!!(_br.width>0&&_br.height>0&&_vis===6);
        try{ if(!_wasOpen) _rb.click(); }catch(e){}
      }
      try{ if(_tb.getAttribute('aria-expanded')==='true') _tb.click(); }catch(e){}
    }
    add('Before you rely on this','opening the menu puts the caveat on screen, and opening it shows the six statements',true,_reached&&_openedShown);
    add('Before you rely on this','all six statements are visible when it is open',6,_openedItems);
  }

  /* 8. mass balance closure across the reference rows is checked in the app */
  /* 10. the capsule card renders a specification it is given.
     The card has two assembly paths. The capsule path once dropped the section
     silently, and a card that renders no specification is indistinguishable from
     a card whose monograph was never swept - a real absence and a rendering
     failure producing the same surface. */
  if(typeof capsuleResultHTML==='function'&&typeof specBlock==='function'&&typeof DATA!=='undefined'){
    var _withSpec=null;
    try{ _withSpec=DATA.filter(function(x){return !!x.spec;})[0]||null; }catch(e){ _withSpec=null; }
    var _cap={'id':'__spectest','name':'Test capsule','refDose':100,'doseMode':'fixed',
      'formula':[['API','active',50,50,'','','','','']],
      'capsule':{'state':'full','size':'2','kind':'hard gelatin','refDose':100,'ingredients':['API'],'fill':100},
      'spec':(_withSpec&&_withSpec.spec)?_withSpec.spec:null};
    var _html='';
    try{ _html=capsuleResultHTML(ENG.capsule(engCapsuleInput(_cap,100)),_cap); }catch(e){ _html=''; }
    add('Capsule card','a capsule record that carries a specification renders the section',true,/Specification/i.test(_html));
    add('Capsule card','the specification test is real: the record it is given has one',true,!!_cap.spec);
  }

  return out;
}

return {tablet:tablet,capsule:capsule,massBalance:massBalance,distribute:distribute,roundToSum:roundToSum,dispColumns:dispColumns,checkDisplay:checkDisplay,
        toMg:toMg,unitKind:unitKind,nf:nf,ORIGIN:ORIGIN,CAPS:CAPS,corrections:corrections,
        ciClass:ciClass,hrClass:hrClass,aorClass:aorClass,tests:tests,
        VERSION:'10.0'};
})();
if(typeof module!=='undefined'&&module.exports) module.exports=ENG;
