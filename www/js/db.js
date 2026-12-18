// IndexedDB wrapper. Stores: roles, presets, games (active + finished), settings (language, setup draft).
const STORES=['roles','presets','games','settings'];let db;
export const DB={
 open(){return new Promise((ok,ko)=>{const r=indexedDB.open('wolf',1);
  r.onupgradeneeded=()=>STORES.forEach(s=>r.result.objectStoreNames.contains(s)||r.result.createObjectStore(s,{keyPath:'id'}));
  r.onsuccess=()=>{db=r.result;ok()};r.onerror=()=>ko(r.error)})},
 _(s,m,f){return new Promise((ok,ko)=>{const t=db.transaction(s,m),q=f(t.objectStore(s));t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>ko(t.error)})},
 all:s=>DB._(s,'readonly',o=>o.getAll()),get:(s,k)=>DB._(s,'readonly',o=>o.get(k)),
 put:(s,v)=>DB._(s,'readwrite',o=>o.put(v)),del:(s,k)=>DB._(s,'readwrite',o=>o.delete(k)),clear:s=>DB._(s,'readwrite',o=>o.clear()),
 async dump(){const d={app:'wolf',version:1,date:Date.now()};for(const s of STORES)d[s]=await DB.all(s);return d},
 async restore(d){if(!d||d.app!=='wolf')throw new Error('bad backup');for(const s of STORES){await DB.clear(s);for(const v of d[s]||[])await DB.put(s,v)}},
 async reset(){for(const s of STORES)await DB.clear(s)},
 STORES};
