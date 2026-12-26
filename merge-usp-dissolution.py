#!/usr/bin/env python3
"""merge-usp-dissolution.py - put the USP dissolution criteria into the built tool.

Re-based for the tree at 37f0fde, after the dissolution re-point.

Run from the repository root:

    python3 merge-usp-dissolution.py           # apply
    python3 merge-usp-dissolution.py --check    # say what would change, write nothing

What it does, in order:

  1. writes build/uspdiss.js from usp-dissolution.json (the file this script
     ships beside), so the data has one source and the build keeps reading a
     plain `var USPDISS=...`;
  2. replaces uspBlock() in build/app.js with a version that reads
     criterion_status, prints the reason for an entry with no criterion, and
     prints a profile as time points rather than as an empty Q;
  3. leaves everything else alone. uspEntry() is NOT replaced: the re-point's
     rule that an entry speaks only for the record ids it names, with no
     prefix pass, is the tree's decision and this patch keeps it. studio.js is
     not opened, and the reference and band blocks are not touched.

It is idempotent: running it twice changes nothing the second time.

It is guarded: step 2 refuses to run if uspBlock() in build/app.js is not the
one this script was written against, and exits 2 without writing anything.

Exit codes: 0 applied or already applied; 2 the block was not recognised, so
nothing was written; 1 a file it needs is missing.
"""
import json
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(ROOT, "usp-dissolution.json")
DISS = os.path.join(ROOT, "build", "uspdiss.js")
APP = os.path.join(ROOT, "build", "app.js")

MARK = "/* usp-dissolution v3: criterion_status */"

# uspBlock() runs from this line to the two window assignments that follow it.
# uspEntry() sits above and is deliberately left alone.
START = "function uspBlock(a){"
END = "window.uspEntry=uspEntry; window.uspBlock=uspBlock;"

NEW_BLOCK = MARK + r"""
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
  h+='<div class="uspmon">'+(mon&&!/^none/i.test(mon)?('Monograph: <b>'+esc(mon)+'</b>'+(off?(' \u00b7 official as of '+esc(off)):'')):('USP monograph: <b>'+esc(mon||'none')+'</b>'))+'</div>';
  if(e.__exact===false){
    h+='<div class="uspflag">This record\u2019s own dosage form is not named in the USP entry. The entry was read for '+
       esc(e.api||'this API')+' and is printed below as it stands, so the reason is visible rather than the block being left out.</div>';
  }
  var st=e.criterion_status||'q_from_monograph';
  var tests=e.tests||[];
  if(tests.length){
    h+='<table class="uspt"><thead><tr><th>Test</th><th>Medium</th><th>Apparatus</th><th>Time</th><th>Q</th></tr></thead><tbody>';
    tests.forEach(function(t){
      h+='<tr><td><b>'+esc(t.test||'')+'</b>'+(t.note?('<div class="uspnote">'+esc(t.note)+'</div>'):'')+'</td>'+
         '<td>'+esc(t.medium||'\u2013')+'</td><td>'+esc(t.apparatus||'\u2013')+'</td>'+
         '<td>'+(t.time_min!=null?esc(String(t.time_min))+' min':'\u2013')+'</td>'+
         '<td class="uspq">'+esc(uspQ(t.q_percent))+'</td></tr>';
    });
    h+='</tbody></table>';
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
"""


def load_data():
    if not os.path.exists(DATA):
        sys.stderr.write("missing %s\n" % DATA)
        sys.exit(1)
    with open(DATA, encoding="utf-8") as f:
        return json.load(f)


def write_diss(data, check):
    header = (
        "/* USP dissolution acceptance criteria, compiled %s from %s.\n"
        "   Each API carries its monograph, the date it was official as of, the records\n"
        "   it names, and either tests[] with a Q inside its named test, a profile[] of\n"
        "   time points, or a criterion_status saying why there is no criterion.\n"
        "   A test's q_percent is sometimes a string (metformin Test 2 is \"80 for 500 mg;\n"
        "   75 for 850 mg and 1000 mg\") and is never coerced to a float: the string is\n"
        "   the criterion, and a number would lose the strengths. Generated by\n"
        "   merge-usp-dissolution.py from usp-dissolution.json; edit the JSON, not this. */\n"
        % (data.get("generated", ""), data.get("source", {}).get("compilation", "USPNF"))
    )
    body = "var USPDISS=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
    text = header + body
    old = open(DISS, encoding="utf-8").read() if os.path.exists(DISS) else None
    if old == text:
        print("build/uspdiss.js: unchanged")
        return False
    if check:
        print("build/uspdiss.js: would be rewritten (%d entries)" % len(data.get("apis", {})))
        return True
    with open(DISS, "w", encoding="utf-8") as f:
        f.write(text)
    print("build/uspdiss.js: written (%d entries)" % len(data.get("apis", {})))
    return True


def patch_app(check):
    src = open(APP, encoding="utf-8").read()
    if MARK in src:
        print("build/app.js: uspBlock already at v3, unchanged")
        return False
    if src.count(START) != 1 or src.count(END) != 1:
        sys.stderr.write(
            "build/app.js: uspBlock() is not the one this script was written against\n"
            "(start %d, end %d). Nothing written. Re-base the patch on the block that is\n"
            "there now before applying it.\n" % (src.count(START), src.count(END))
        )
        sys.exit(2)
    i = src.index(START)
    j = src.index(END) + len(END)
    out = src[:i] + NEW_BLOCK.strip() + src[j:]
    if check:
        print("build/app.js: would replace uspBlock (%d -> %d bytes)" % (j - i, len(NEW_BLOCK)))
        return True
    with open(APP, "w", encoding="utf-8") as f:
        f.write(out)
    print("build/app.js: uspBlock replaced (%d -> %d bytes)" % (j - i, len(NEW_BLOCK)))
    return True


def main():
    check = "--check" in sys.argv
    data = load_data()
    a = write_diss(data, check)
    b = patch_app(check)
    if not (a or b):
        print("nothing to do: the tree already carries this data and this block")
    else:
        print("next: python3 build/assemble.py, then node build/check-usp-dissolution.mjs")
    return 0


if __name__ == "__main__":
    sys.exit(main())
