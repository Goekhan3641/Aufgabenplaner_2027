/* IndexedDB persistence for Planner 5.5. No dependencies or network. */
'use strict';
const PlannerDB = (() => {
  const NAME = 'jahresplaner_2027_indexed_v55';
  const GROUPS = ['tasks','projects','notes','workRecords','productionRecords'];
  let db;
  const req = r => new Promise((resolve,reject) => { r.onsuccess=()=>resolve(r.result); r.onerror=()=>reject(r.error); });
  const done = tx => new Promise((resolve,reject) => { tx.oncomplete=resolve; tx.onabort=()=>reject(tx.error || Error('Transaktion abgebrochen')); tx.onerror=()=>{}; });
  function open() {
    return new Promise((resolve,reject) => {
      if (!globalThis.indexedDB) return reject(Error('IndexedDB ist nicht verfügbar.'));
      const r=indexedDB.open(NAME,1); let settled=false;
      r.onupgradeneeded=()=>{
        const d=r.result;
        d.createObjectStore('meta');
        const rows=d.createObjectStore('rows',{keyPath:['group','id']});
        rows.createIndex('group','group');
        d.createObjectStore('recovery',{keyPath:'id'});
        d.createObjectStore('originals');
      };
      r.onblocked=()=>{settled=true;reject(Error('Datenbank blockiert. Andere App-Fenster schließen.'));};
      r.onerror=()=>{settled=true;reject(r.error);};
      r.onsuccess=()=>{if(settled){r.result.close();return;} db=r.result; db.onversionchange=()=>{db.close();}; resolve();};
    });
  }
  async function read() {
    const tx=db.transaction(['meta','rows','recovery','originals'],'readonly'), end=done(tx);
    try {
      const [m, rows, recovery, original, rescue, legacyArchive]=await Promise.all([
        req(tx.objectStore('meta').get('current')),req(tx.objectStore('rows').getAll()),req(tx.objectStore('recovery').getAll()),
        req(tx.objectStore('originals').get('legacy')),req(tx.objectStore('originals').get('rescue')),req(tx.objectStore('originals').get('legacyArchive'))]);
      await end;
      if(!m && (rows.length || recovery.length || original != null || rescue != null || legacyArchive != null)) throw Error('Datenbank-Metadaten fehlen; keine automatische Neuerstellung.');
      let snapshot=null;
      if(m){
        if(!Number.isSafeInteger(m.rev)||m.rev<1||!m.counts) throw Error('Datenbank-Metadaten ungültig.');
        snapshot={version:5.5,shifts:m.shifts};
        for(const g of GROUPS){
          const group=rows.filter(x=>x.group===g).sort((a,b)=>a.pos-b.pos);
          if(group.length!==m.counts[g]||group.some((x,i)=>x.pos!==i||x.value?.id!==x.id))throw Error('Inkonsistente Datenbank: '+g);
          snapshot[g]=group.map(x=>x.value);
        }
        if(rows.some(x=>!GROUPS.includes(x.group)))throw Error('Unbekannte Datensatzgruppe.');
      }
      return {rev:m?.rev||0,snapshot,recovery:recovery.sort((a,b)=>b.at-a.at),original,rescue,legacyArchive,updated:m?.updated||0};
    } catch(e){await end.catch(()=>{});throw e;}
  }
  async function dump(){
    const tx=db.transaction(['meta','rows','recovery','originals'],'readonly'), end=done(tx);
    try{
      const entries=await Promise.all(['meta','rows','recovery','originals'].map(async name=>{
        const store=tx.objectStore(name);const [keys,values]=await Promise.all([req(store.getAllKeys()),req(store.getAll())]);
        return [name,keys.map((key,i)=>({key,value:values[i]}))];
      }));
      await end;return {format:'planner-db-diagnostic-v55',exportedAt:new Date().toISOString(),stores:Object.fromEntries(entries)};
    }catch(e){await end.catch(()=>{});throw e;}
  }
  function maps(s) {
    const out=new Map();
    for(const g of GROUPS){
      if(!Array.isArray(s[g]))throw Error('Ungültige Datensatzgruppe: '+g);
      s[g].forEach((value,pos)=>{
        if(typeof value?.id!=='string')throw Error('Datensatz ohne ID: '+g);
        const key=JSON.stringify([g,value.id]);
        if(out.has(key))throw Error('Doppelte Datensatz-ID: '+g);
        out.set(key,{group:g,id:value.id,pos,value});
      });
    }
    return out;
  }
  async function commit(expected, previous, next, oldBackups, backups, originals={}) {
    const before=previous?maps(previous):new Map(), after=maps(next);
    const tx=db.transaction(['meta','rows','recovery','originals'],'readwrite'), end=done(tx);
    let failure;
    const m=tx.objectStore('meta'), rows=tx.objectStore('rows'), rec=tx.objectStore('recovery'), o=tx.objectStore('originals');
    // All requests are queued inside the get callback: no Safari transaction inactivity gap.
    const r=m.get('current');
    r.onsuccess=()=>{
      try{
        if((r.result?.rev||0)!==expected)throw Error('Schreibkonflikt: Ein anderes App-Fenster hat neuere Daten gespeichert.');
        for(const [k,v] of before) if(!after.has(k))rows.delete([v.group,v.id]);
        for(const [k,v] of after) if(!before.has(k)||JSON.stringify(before.get(k))!==JSON.stringify(v))rows.put(v);
        const ids=new Set(backups.map(x=>x.id)), oldIds=new Set(oldBackups.map(x=>x.id));
        for(const b of oldBackups)if(!ids.has(b.id))rec.delete(b.id);
        for(const b of backups)if(!oldIds.has(b.id))rec.put(b);
        for(const [k,v] of Object.entries(originals))if(v!=null)o.put(v,k);
        m.put({rev:expected+1,shifts:next.shifts,counts:Object.fromEntries(GROUPS.map(g=>[g,next[g].length])),updated:Date.now()},'current');
      } catch(e){failure=e;tx.abort();}
    };
    try{await end;}catch(e){throw failure||e;}
    return expected+1;
  }
  return {open,read,commit,dump,GROUPS};
})();
