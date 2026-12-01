// PSMS patient-record autosave. Each page writes only changes to its own section.
// Keep clinical defaults out of partially entered records until a clinician advances.
import { doc, getDocFromServer, runTransaction, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const RECORD_KEY = 'currentPatientRecord';
const OWNER_KEY = 'currentPatientRecordOwner';
const VERSION_KEY = 'psmsAutosaveContextV1';
const contextKey=(uid,id)=>JSON.stringify([uid,id]);
const migratedSections=['history','examination','previousInvestigations','investigation','treatment','legacyHistoryText','legacyInvestigationText','legacyTreatmentText'];
const MAX_RECORD_BYTES = 900000;
const LEGACY_NOTES = { history: 'legacyHistoryText', investigation: 'legacyInvestigationText', treatment: 'legacyTreatmentText' };
const plain = x => x !== null && typeof x === 'object' && !Array.isArray(x) && Object.getPrototypeOf(x) === Object.prototype;
const clean = x => JSON.parse(JSON.stringify(x));
const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
const sameTimestamp=(a,b)=>a&&b&&Number.isFinite(a.seconds)&&Number.isFinite(b.seconds)?a.seconds===b.seconds&&(a.nanoseconds??0)===(b.nanoseconds??0):same(a,b);
const safeKey = key => !['__proto__','prototype','constructor'].includes(key);

export function patientRef(db, appId, uid, id) {
    if (!uid || !id || id.includes('/') || id === '.' || id === '..' || id.length > 1500) throw new Error('Invalid patient context.');
    return doc(db, `artifacts/${appId}/doctors/${uid}/patients`, id);
}
function matchingSession(uid,id) {
    if (sessionStorage.getItem(OWNER_KEY) !== uid) return null;
    try { const r=JSON.parse(sessionStorage.getItem(RECORD_KEY)); return r?.patientId===id ? r : null; } catch { return null; }
}
function storeRecord(uid,id,record) {
    sessionStorage.setItem(RECORD_KEY,JSON.stringify({...record,patientId:id}));
    sessionStorage.setItem(OWNER_KEY,uid);
    sessionStorage.setItem(VERSION_KEY,contextKey(uid,id));
}
export function clearPatientSession() {
    sessionStorage.removeItem(RECORD_KEY); sessionStorage.removeItem(OWNER_KEY); sessionStorage.removeItem(VERSION_KEY);
}
export async function loadPatientSession({db,auth,appId,uid,patientId}) {
    if (auth?.currentUser?.uid !== uid) throw new Error('Patient session has changed.');
    const ref=patientRef(db,appId,uid,patientId);
    let snap=await getDocFromServer(ref);
    if (auth?.currentUser?.uid !== uid) throw new Error('Patient session has changed.');
    const previous=matchingSession(uid,patientId);
    const oldSession=previous && sessionStorage.getItem(VERSION_KEY)!==contextKey(uid,patientId);
    // Migrate an older open workflow before replacing its session snapshot.
    // Never overwrite a newer server record with a stale, unversioned draft.
    if(snap.exists()&&oldSession) {
        const current=snap.data(), pending={};
        for(const key of migratedSections)if(Object.prototype.hasOwnProperty.call(previous,key)&&!same(previous[key],current[key]))pending[key]=previous[key];
        if(Object.keys(pending).length) {
            if(!sameTimestamp(previous.lastUpdated,current.lastUpdated))throw new Error('An older draft conflicts with a newer patient record. Preserve that draft before reopening the record.');
            await runTransaction(db,async tx=>{
                if(auth.currentUser?.uid!==uid)throw new Error('Patient session changed.');
                const live=await tx.get(ref);
                if(auth.currentUser?.uid!==uid||!live.exists()||!sameTimestamp(live.data().lastUpdated,current.lastUpdated))throw new Error('Patient record changed. Reopen the record.');
                ensureSize({...live.data(),...pending});
                tx.update(ref,{...pending,lastUpdated:serverTimestamp()});
            });
            snap=await getDocFromServer(ref);
        }
    }
    // Older tabs may have a not-yet-registered new_* draft. Keep the same ID.
    if(!snap.exists()&&patientId.startsWith('new_')&&previous&&!previous.lastUpdated) {
        const name=previous.history?.demographics?.name||previous.name||'';
        if(typeof name==='string'&&name.trim()) {
            const value={...previous};delete value.patientId;
            ensureSize(value);
            await runTransaction(db,async tx=>{
                if(auth.currentUser?.uid!==uid)throw new Error('Patient session changed.');
                const live=await tx.get(ref);
                if(auth.currentUser?.uid!==uid)throw new Error('Patient session changed.');
                if(!live.exists())tx.set(ref,{...value,lastUpdated:serverTimestamp()});
            });
            snap=await getDocFromServer(ref);
        }
    }
    if(auth.currentUser?.uid!==uid)throw new Error('Patient session changed.');
    const legacy = patientId.startsWith('new_') && previous;
    if (!snap.exists() && (!legacy || legacy.lastUpdated)) throw new Error('Patient record not found.');
    const record=snap.exists()?snap.data():legacy;
    storeRecord(uid,patientId,record);
    return {...record,patientId};
}

// A path-level delta protects untouched fields, including data from other pages.
export function diffForm(before,after,path=[],out=[]) {
    if (same(before,after)) return out;
    if (plain(after) && (plain(before) || before===undefined)) {
        const old=plain(before)?before:{};
        for (const key of new Set([...Object.keys(old),...Object.keys(after)])) {
            if (!safeKey(key)) continue;
            if (!Object.prototype.hasOwnProperty.call(after,key)) out.push({path:[...path,key],remove:true});
            else diffForm(old[key],after[key],[...path,key],out);
        }
    } else out.push({path,value:after});
    return out;
}
export function applyFormDelta(stored,ops) {
    let root=plain(stored)||Array.isArray(stored)?clean(stored):undefined;
    for (const op of ops) {
        if (!op.path.length) { root=op.remove?undefined:clean(op.value); continue; }
        if (!plain(root)) root={};
        let p=root;
        for (const k of op.path.slice(0,-1)) {
            if (!plain(p[k])) p[k]={};
            p=p[k];
        }
        const key=op.path[op.path.length-1];
        if(op.remove) delete p[key]; else p[key]=clean(op.value);
    }
    return root;
}
function ensureSize(record) {
    if (new TextEncoder().encode(JSON.stringify(record)).byteLength > MAX_RECORD_BYTES)
        throw new Error('Record is too large. Remove or compress attachments, then retry.');
}

export async function createPatientAutosave({db,auth,appId,uid,patientId,section,read,delay=700,listen=true}) {
    const ref=patientRef(db,appId,uid,patientId);
    const valid=()=>auth?.currentUser?.uid===uid && !!matchingSession(uid,patientId);
    if(!valid()) throw new Error('Patient session is not ready.');
    const capture=async()=>{const value=await read();if(value===null||value===undefined)throw new Error('Unable to read the current form.');return clean(value);};
    let baseline=await capture();
    if(!valid())throw new Error('Patient session has changed.');

    let timer=null, flight=null, revision=0, savedRevision=0, disposed=false, navigating=false, failed=false;
    const status=document.createElement('div');
    status.id='patient-autosave-status';
    status.style.cssText='position:sticky;top:0;z-index:40;display:flex;align-items:center;justify-content:space-between;gap:.75rem;flex-wrap:wrap;padding:.65rem 1rem;margin:0 0 .8rem;border:1px solid #d1d5db;border-radius:.65rem;background:#f8fafc;color:#334155;font:500 13px/1.4 Inter,system-ui,sans-serif';
    const label=document.createElement('span');label.setAttribute('role','status');label.setAttribute('aria-live','polite');
    const retry=document.createElement('button');retry.type='button';retry.textContent='Retry save';retry.hidden=true;
    retry.style.cssText='border:1px solid currentColor;border-radius:.4rem;background:transparent;padding:.3rem .7rem;cursor:pointer;font:inherit';
    const actions=document.createElement('div');actions.style.cssText='display:flex;gap:.5rem;align-items:center;flex-wrap:wrap';
    const back=document.createElement('button');back.type='button';back.textContent='Save & Dashboard';
    back.style.cssText='border:1px solid currentColor;border-radius:.4rem;background:transparent;padding:.3rem .7rem;cursor:pointer;font:inherit';
    back.addEventListener('click',()=>{void go('cardiology-dashboard.html',{clear:true});});
    actions.append(retry,back);status.append(label,actions);
    const container=document.querySelector('.max-w-7xl')||document.querySelector('main')||document.body;
    container.prepend(status);
    function paint(state,message) {
        label.textContent=message;retry.hidden=state!=='error';
        status.style.background=state==='error'?'#fef2f2':state==='pending'?'#fffbeb':'#f0fdf4';
        status.style.color=state==='error'?'#991b1b':state==='pending'?'#92400e':'#166534';
    }
    if(patientId.startsWith('new_')&&!matchingSession(uid,patientId)?.lastUpdated)paint('pending','Auto-save · Enter the patient name to register.');
    else paint('saved','Auto-save · Saved to patient record');
    function schedule() {
        if(disposed||navigating||!valid())return;
        revision++;
        paint('pending','Auto-save · Changes pending…');
        clearTimeout(timer);timer=setTimeout(()=>{void flush();},delay);
    }
    async function persist(snapshot,complete) {
        const previous=baseline;
        let delta=diffForm(previous,snapshot);
        // A GCS change is one score; keep all three components with the total.
        if(section==='examination'&&delta.some(op=>op.path[0]==='generalSurvey'&&op.path[1]==='gcs')) {
            delta=delta.filter(op=>!(op.path[0]==='generalSurvey'&&op.path[1]==='gcs'));
            delta.push({path:['generalSurvey','gcs'],value:snapshot.generalSurvey.gcs});
        }
        // On explicit Next, preserve the original form-confirmation behaviour
        // without overwriting untouched fields changed by another session.
        const completeFields=complete?diffForm(undefined,snapshot):[];
        const session=matchingSession(uid,patientId);
        if(!session||!valid())throw new Error('Patient session changed. Reopen the record.');
        const legacyUnsaved=patientId.startsWith('new_')&&!session.lastUpdated;
        if(!delta.length&&!complete&&!legacyUnsaved)return;
        let committedRecord;
        await runTransaction(db,async tx=>{
            if(!valid())throw new Error('Patient session changed.');
            const snap=await tx.get(ref);
            if(!valid())throw new Error('Patient session changed.');
            if(!snap.exists()&&!legacyUnsaved)throw new Error('The patient record no longer exists.');
            const current=snap.exists()?snap.data():{...session};
            delete current.patientId;
            const old=current[section];
            const atPath=(obj,path)=>path.reduce((value,key)=>value?.[key],obj);
            const defaults=completeFields.filter(op=>atPath(old,op.path)===undefined);
            const ops=[...defaults,...delta];
            const next=applyFormDelta(old,ops);
            const changes={};
            if(ops.length&&next!==undefined)changes[section]=next;
            const legacyKey=LEGACY_NOTES[section];
            if(ops.length&&legacyKey&&typeof old==='string'&&old&&!current[legacyKey])changes[legacyKey]=old;
            const merged={...current,...changes};
            const name=merged.history?.demographics?.name||merged.name||'';
            if(typeof name!=='string'||!name.trim())throw new Error('Enter the patient name before saving.');
            ensureSize(merged);
            if(!snap.exists())tx.set(ref,{...merged,lastUpdated:serverTimestamp()});
            else if(Object.keys(changes).length)tx.update(ref,{...changes,lastUpdated:serverTimestamp()});
            committedRecord={...merged,lastUpdated:{seconds:Math.floor(Date.now()/1000),nanoseconds:0}};
        });
        if(!valid())throw new Error('Patient session changed.');
        storeRecord(uid,patientId,committedRecord);
    }
    async function flush({complete=false}={}) {
        if(disposed||!valid())return false;
        clearTimeout(timer);
        while(flight) {
            const ok=await flight;
            if(!ok)return false;
        }
        const planned=revision;
        const task=(async()=>{
            try {
                paint('pending','Auto-save · Saving…');
                const snapshot=await capture();
                if(!valid())throw new Error('Patient session changed.');
                await persist(snapshot,complete);
                baseline=snapshot;savedRevision=planned;failed=false;
                paint(revision===savedRevision?'saved':'pending',revision===savedRevision?'Auto-save · Saved to patient record':'Auto-save · Changes pending…');
                return true;
            } catch(error) {
                failed=true;
                // Do not report an unacknowledged write as saved.
                paint('error','Auto-save · Not saved. '+(error?.message||'Check the connection and retry.'));
                return false;
            }
        })();
        flight=task;
        try{return await task;}finally{
            if(flight===task)flight=null;
            if(!failed&&!navigating&&!disposed&&revision!==savedRevision){clearTimeout(timer);timer=setTimeout(()=>{void flush();},delay);}
        }
    }
    const warn=event=>{if(!disposed&&(flight||failed||revision!==savedRevision)){event.preventDefault();event.returnValue='';}};
    const hidden=()=>{if(document.visibilityState==='hidden'&&!disposed&&!navigating&&(revision!==savedRevision||failed))void flush();};
    function changed(event){if(!status.contains(event.target))schedule();}
    const events=['input','change','click'];
    if(listen)events.forEach(type=>document.addEventListener(type,changed,true));
    window.addEventListener('beforeunload',warn);
    document.addEventListener('visibilitychange',hidden);
    retry.addEventListener('click',()=>{void flush();});
    const online=()=>{if(failed||revision!==savedRevision)void flush();};
    window.addEventListener('online',online);
    function dispose() {
        disposed=true;clearTimeout(timer);
        if(listen)events.forEach(type=>document.removeEventListener(type,changed,true));
        window.removeEventListener('beforeunload',warn);
        document.removeEventListener('visibilitychange',hidden);
        window.removeEventListener('online',online);
        status.remove();
    }
    async function go(destination,{complete=false,clear=false}={}) {
        if(disposed||navigating)return false;
        navigating=true;clearTimeout(timer);
        // Prevent further editing while the final snapshot is being written.
        const root=container;
        const wasInert=root.inert;
        root.inert=true;
        try {
            if(!await flush({complete}))return false;
            if(revision!==savedRevision && !await flush())return false;
            dispose();
            if(clear)clearPatientSession();
            location.href=destination;
            return true;
        } finally {root.inert=wasInert;navigating=false;}
    }
    return {schedule,flush,go,dispose};
}

// Encode each selected File at most once; persisted attachments are already data URLs.
const fileCache=new WeakMap();
export function encodePatientFile(file) {
    if(typeof file?.data==='string')return Promise.resolve({name:file.name,type:file.type,size:file.size,data:file.data});
    if(!fileCache.has(file)) {
        fileCache.set(file,new Promise((resolve,reject)=>{
            const reader=new FileReader();
            reader.onload=()=>resolve({name:file.name,type:file.type,size:file.size,data:reader.result});
            reader.onerror=()=>reject(new Error('Unable to read an attachment.'));
            reader.readAsDataURL(file);
        }).catch(error=>{fileCache.delete(file);throw error;}));
    }
    return fileCache.get(file);
}

window.addEventListener('pageshow',event=>{if(event.persisted)location.reload();});
