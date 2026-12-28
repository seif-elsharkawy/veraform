/* ================= one store document -> one draft =================
   The store keeps a draft as a document whose id is the draft's slug, and whose
   "record" field is the record.json the lookup wrote. That file has no slug of
   its own: the slug was the folder it sat in, and it did not survive being
   parsed back. So the page has to put it back from the document, before
   anything reads it.

   This is its own file because it went wrong once and nobody noticed: the
   approve link was built from a record with no slug, the issue came out as
   "Approve draft:" with an empty Draft: line, and the workflow had nothing to
   work on. Keeping it here, loadable in node as well as in the page, is what
   lets a test hold it still. */

function draftFromStoreDoc(doc){
  if(!doc || typeof doc!=='object') return null;
  var d=null;
  try{ d=JSON.parse(String(doc.record==null?'{}':doc.record)); }catch(e){ return null; }
  if(!d || typeof d!=='object' || Array.isArray(d)) return null;
  if(!d.slug) d.slug=String(doc.slug||doc.id||'');
  return d;
}

if(typeof module!=='undefined'&&module.exports) module.exports={draftFromStoreDoc:draftFromStoreDoc};
