#!/usr/bin/env python3
"""SUPERSEDED - DO NOT RUN. This script must not be run.

It wrote build/refprod.js in an older shape: flat state, trade, strength and
applicant keys, with no per-record source entries. build/refprod.js has since
been merged by hand into a different and larger shape, and running this script
would overwrite it with the old one. Its input, /downloads/eda_reference_products-
74b7c859.json, is no longer in the tree either, so it cannot complete.

It is kept, not deleted, because it records what the file used to look like.
"""

src=json.load(open('/downloads/eda_reference_products-74b7c859.json'))
recs=src['records']

def find(api, strength_sub):
    for r in recs:
        if r['api'].lower()==api.lower() and strength_sub.lower() in r['strength_requested'].lower():
            return r
    raise SystemExit('no EDA record for %s / %s'%(api,strength_sub))

# the tool record id -> (EDA api, strength substring). Every mapping is asserted below.
MAP={
 'metformin':('Metformin','immediate release'),
 'metformin-xr':None,
 'atorvastatin':('Atorvastatin','20 mg'),
 'atorvastatin-80':('Atorvastatin','80 mg'),
 'losartan':('Losartan','50 mg'),
 'losartan-100':('Losartan','100 mg'),
 'letrozole':('Letrozole','2.5 mg'),
 'aescin-deas-gel':('Aescin with diethylamine salicylate','gel'),
 'metronidazole':('Metronidazole','400 mg'),
 'metronidazole-200':None,
 'metronidazole-50ec':None,
 'omeprazole':('Omeprazole','20 mg'),
 'ciprofloxacin':('Ciprofloxacin','500 mg'),
 'amoxicillin':('Amoxicillin','500 mg'),
 'berberine':('Berberine','500 mg'),
 'berberine-500':('Berberine','500 mg'),
 'berberine-100-marketed':('Berberine','500 mg'),
 'berberine-300':('Berberine','500 mg'),
 'berberine-combo':('Berberine','500 mg'),
}

def licensor(rp):
    out=[]
    for c in (rp.get('companies') or []):
        if str(c.get('role','')).lower().startswith('licensor'):
            out.append(c['name']+(' ('+c['country'].title()+')' if c.get('country') else ''))
    if out: return out
    # only a positive statement; "no Licensor Holder row: ..." must not be read as one
    m=re.search(r'(?<!no )Licensor Holder (?:is|rows:)\s*([^.;]+)', str(rp.get('notes') or ''))
    if m:
        t=m.group(1).strip()
        return [x.strip() for x in re.split(r'\s+and\s+|,\s*', t) if x.strip()]
    # the same fact stated the other way round: "N.V. Organon is the Licensor Holder"
    m=re.search(r'([A-Z][^.;:]{2,70}?)\s+is the Licensor Holder', str(rp.get('notes') or ''))
    if m:
        t=re.sub(r'^(and|but|while|whereas)\s+','',m.group(1)).strip()
        if t: return [t]
    return []

def exc_list(txt):
    """turn the leaflet sentence into groups of names, keeping the leaflet's own headings"""
    if not txt: return []
    t=re.sub(r'^(Inactive Ingredients:|The other ingredients are:|Other ingredients:)\s*','',txt.strip(),flags=re.I)
    groups=[]; cur={'group':'','items':[]}
    # a heading is a short phrase followed by a colon
    parts=re.split(r'(?<=[.;])\s+|;\s*', t)
    for part in parts:
        part=part.strip().rstrip('.')
        if not part: continue
        m=re.match(r'^([A-Za-z][A-Za-z /\-]{2,24}):\s*(.*)$', part)
        if m:
            if cur['items']: groups.append(cur)
            cur={'group':m.group(1).strip(),'items':[]}
            part=m.group(2)
        for it in re.split(r',\s*', part):
            it=it.strip().rstrip('.')
            it=re.sub(r'\s*\(complete evaporation during the manufacture\)','',it,flags=re.I)
            if it and not re.match(r'^and\b',it,re.I): cur['items'].append(it)
    if cur['items']: groups.append(cur)
    return groups

byId={}
for rid,key in MAP.items():
    if key is None:
        continue
    r=find(*key)
    if not r.get('reference_product_found'):
        byId[rid]={'state':'none','api':r['api'],'strength':r['strength_requested'],'finding':r.get('finding',''),
                   'sources':[s['url'] for s in r.get('sources',[])],'retrieved':r['sources'][0]['retrieved'] if r.get('sources') else ''}
        continue
    rp=r['reference_product']
    byId[rid]={'state':'found','api':r['api'],'strengthRequested':r['strength_requested'],
      'trade':rp.get('trade_name',''),'strength':rp.get('strength_as_printed',''),
      'form':rp.get('dosage_form',''),'applicant':rp.get('applicant',''),
      'licensor':licensor(rp),'reg':rp.get('registration_no',''),
      'regType':rp.get('registration_type',''),'mktType':rp.get('marketing_type',''),
      'mkt':rp.get('marketing_status',''),'status':rp.get('status_fields_after_marketing_status') or [],
      'excipients':exc_list((rp.get('leaflet_excipients') or {}).get('english')),
      'excipNote':(rp.get('leaflet_excipients') or {}).get('note') or '',
      'leaflet':rp.get('leaflet_pdf_url',''),'retrieved':(r.get('sources') or [{}])[-1].get('retrieved',''),
      'caution':rp.get('notes','')}

# two records have no EDA row of their own: say what is true for them
byId['metronidazole-200']={'state':'none','api':'Metronidazole','strength':'200 mg',
  'finding':'The EDA search covered metronidazole 400 mg and 500 mg only, so no reference is recorded for the 200 mg strength.',
  'sources':['https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx'],'retrieved':'2026-12-24'}
byId['metronidazole-50ec']={'state':'none','api':'Metronidazole','strength':'50 mg',
  'finding':'The EDA search covered metronidazole 400 mg and 500 mg only, so no reference is recorded for this enteric-coated pellet capsule.',
  'sources':['https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx'],'retrieved':'2026-12-24'}

# the no-registration finding for berberine applies to every berberine record, not just the 500
b=byId['berberine-500']
for rid in ('berberine','berberine-500','berberine-100-marketed','berberine-300','berberine-combo'):
    byId[rid]=dict(b)

meta={'title':src['title'],'generated':src['generated'],'market':src['market'],
      'source':src['source_of_truth'],'caveats':src['caveats']}
js='/* EDA reference products, generated from the 2026-12-24 EDA pull by tools/gen_refprod.py.\n'\
   '   One block per tool record, mapped by API AND strength: a 500 mg reference is never\n'\
   '   attached to a 400 mg card, and a different release is never attached to the IR card. */\n'\
   'var REFPROD=' + json.dumps({'meta':meta,'byId':byId}, ensure_ascii=False, indent=1) + ';\n'
open('build/refprod.js','w',encoding='utf-8').write(js)
print('wrote build/refprod.js', len(js), 'bytes; ids:', len(byId))
for k,v in byId.items():
    print(' ',k,v['state'],v.get('trade',''),v.get('reg',''))
