'use strict';
(() => {
const ID='oyo.desire.vault.v1:'+location.pathname.replace(/index\.html$/,'');
const legacy=['dd_cart_v5','dd_orders_v5','dd_settings_v5','dd_checkins_v5','dd_journal_v1','dd_custom_products_v1','dd_wishlist_v1','dd_auth_v1','dd_sizes_v1','dd_day_task_cache_v1','dd_oyo_disclaimer_2026_v1'];
const enc=new TextEncoder(), dec=new TextDecoder();
const b64=a=>btoa(String.fromCharCode(...new Uint8Array(a))); // used only for small keys and IVs
const pack=a=>{let s='';const u=new Uint8Array(a);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s);};
const un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const random=n=>crypto.getRandomValues(new Uint8Array(n));
const key=raw=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);
async function derive(p,s){const k=await crypto.subtle.importKey('raw',enc.encode(p),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt:un(s),iterations:600000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);}
async function seal(k,bytes){const iv=random(12);return {iv:b64(iv),ct:pack(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,bytes))};}
async function open(k,o){return crypto.subtle.decrypt({name:'AES-GCM',iv:un(o.iv)},k,un(o.ct));}
async function wrap(p,raw){const salt=b64(random(16));return {salt,...await seal(await derive(p,salt),raw)};}
async function unwrap(p,w){return new Uint8Array(await open(await derive(p,w.salt),w));}
let saving=0;
let record, raw, dataKey, data={}, pending=Promise.resolve(), failed=false, active=false, locking=false, timer, last=Date.now(), release;
const gate=document.getElementById('vaultGate'), shell=document.getElementById('depotShell'), controls=document.getElementById('vaultControls'), status=document.getElementById('vaultStatus');
const msg=s=>status.textContent=s;
function read(){const s=localStorage.getItem(ID);return s?JSON.parse(s):null;}
function write(r){localStorage.setItem(ID,JSON.stringify(r));record=r;}
function validate(r){if(!r||r.version!==1||!r.password||!r.recovery||!r.payload)throw Error('Invalid backup');return r;}
async function decode(r,p,recover){validate(r);const bytes=await unwrap(p,recover?r.recovery:r.password);const k=await key(bytes);const d=JSON.parse(dec.decode(await open(k,r.payload)));if(!d||typeof d!=='object'||Array.isArray(d))throw Error('Invalid data');return {bytes,k,d};}
function password(p){if(p.length<12)throw Error('Use at least 12 characters.');return p;}
function queue(){const snapshot=JSON.stringify(data);saving++;pending=pending.then(async()=>{if(failed){saving--;return;}try{const payload=await seal(dataKey,enc.encode(snapshot));write({...record,payload});}catch(e){failed=true;alert('Encrypted save failed. Keep this page open and export a backup using Privacy & security.');}finally{saving--;}});return pending;}
window.DepotVault={get:(k,f)=>Object.hasOwn(data,k)?JSON.parse(JSON.stringify(data[k])):f,set:(k,v)=>{if(!active||locking)throw Error('Vault locked');data[k]=JSON.parse(JSON.stringify(v));queue();}};
function resetTimer(){last=Date.now();clearTimeout(timer);timer=setTimeout(lock,300000);}
async function lock(){if(!active||locking)return;locking=true;clearTimeout(timer);shell.hidden=true;controls.hidden=true;gate.hidden=false;msg('Locking…');await pending;if(failed){locking=false;shell.hidden=false;controls.hidden=false;gate.hidden=true;alert('Save failed. Export a backup before locking.');return;}location.reload();}
async function start(){active=true;gate.hidden=true;shell.hidden=false;controls.hidden=false;resetTimer();const script=document.createElement('script');script.src='app.js';script.onerror=()=>{alert('Application could not load.');lock();};document.body.append(script);}
function recoveryCode(){return Array.from(random(32),x=>x.toString(16).padStart(2,'0')).join('');}
const recoveryInput=s=>s.replace(/\s/g,'').toLowerCase();
const form=document.getElementById('vaultForm'), pass=document.getElementById('vaultPassword'), confirm=document.getElementById('vaultConfirm'), recover=document.getElementById('vaultRecover');
function showMode(){const exists=!!record;document.getElementById('vaultHeading').textContent=exists?'Unlock your Depot':'Create your private Depot';confirm.hidden=exists;confirm.required=!exists;recover.hidden=!exists;document.getElementById('vaultSubmit').textContent=exists?'Unlock':'Create encrypted vault';}
async function exclusive(){if(!navigator.locks)throw Error('This browser does not support safe single-tab access. Use a current supported browser.');let resolve;const acquired=new Promise(r=>resolve=r);navigator.locks.request(ID,{ifAvailable:true},l=>{resolve(!!l);if(l)return new Promise(r=>release=r);});if(!await acquired)throw Error('Close the other Desire Depot tab and reload.');}
async function init(){try{if(!crypto.subtle)throw Error('Open using HTTPS or localhost.');await exclusive();record=read();showMode();form.hidden=false;document.getElementById('vaultRestore').disabled=false;}catch(e){msg(e.message);}}
form.onsubmit=async e=>{e.preventDefault();const submit=document.getElementById('vaultSubmit');submit.disabled=true;try{if(record){const v=await decode(record,pass.value,false);raw=v.bytes;dataKey=v.k;data=v.d;}else{const p=password(pass.value);if(p!==confirm.value)throw Error('Passwords do not match.');raw=random(32);dataKey=await key(raw);for(const k of legacy){const s=localStorage.getItem(k);if(s!==null){try{data[k]=JSON.parse(s);}catch{data[k]=s;}}}const code=recoveryCode();const r={version:1,password:await wrap(p,raw),recovery:await wrap(code,raw),payload:await seal(dataKey,enc.encode(JSON.stringify(data)))};write(r);for(const k of legacy)localStorage.removeItem(k);alert('Save this recovery key somewhere safe, separate from your device. OYO cannot recover it.\n\n'+code); }pass.value=confirm.value='';await start();}catch(e){msg(record?'Could not unlock or save. Check your password and browser storage.':e.message);}finally{submit.disabled=false;}};
recover.onclick=async()=>{if(!record)return;const code=prompt('Enter your recovery key');if(!code)return;try{const v=await decode(record,recoveryInput(code),true);const p=prompt('New password (12+ characters)');if(p===null)return;password(p);if(prompt('Confirm new password')!==p)throw Error('Passwords do not match');write({...record,password:await wrap(p,v.bytes)});msg('Password reset. Unlock using your new password.');}catch(e){msg('Recovery failed. Check the key and new password.');}};
document.getElementById('vaultLock').onclick=lock;
document.getElementById('vaultChange').onclick=async()=>{const old=prompt('Current password');if(old===null)return;try{await unwrap(old,record.password);const p=prompt('New password (12+ characters)');if(p===null)return;password(p);if(prompt('Confirm new password')!==p)throw Error('Passwords do not match');await pending;const w=await wrap(p,raw);await pending;write({...record,password:w});alert('Password changed. Existing backups retain their original credentials.');}catch(e){alert('Password change failed: '+e.message);}};
document.getElementById('vaultBackup').onclick=async()=>{try{await pending;const r={...record,payload:await seal(dataKey,enc.encode(JSON.stringify(data)))};const url=URL.createObjectURL(new Blob([JSON.stringify(r)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='desire-depot-encrypted-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(e){alert('Backup failed.');}};
document.getElementById('vaultRestore').onclick=()=>document.getElementById('vaultFile').click();
document.getElementById('vaultFile').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;const r=validate(JSON.parse(await f.text()));const p=prompt('Password used when this backup was created');if(p===null)return;await decode(r,p,false);if(record&&!confirmRestore())return;write(r);for(const k of legacy)localStorage.removeItem(k);showMode();msg('Backup restored. Unlock with its password.');}catch(err){msg('Restore failed. Existing data was not intentionally changed. Check backup and password.');}finally{e.target.value='';}};
function confirmRestore(){return window.confirm('Replace current vault with this backup? Current progress will be overwritten.');}
for(const event of ['pointerdown','keydown','touchstart','input'])document.addEventListener(event,()=>{if(active&&!locking)resetTimer();},{passive:true});
document.addEventListener('visibilitychange',()=>{if(active&&Date.now()-last>=300000)lock();});
window.addEventListener('pagehide',()=>{if(active){shell.hidden=true;controls.hidden=true;}});window.addEventListener('pageshow',e=>{if(e.persisted&&active)location.reload();});
window.addEventListener('beforeunload',e=>{if(failed||saving>0){e.preventDefault();e.returnValue='';}});
init();
})();
