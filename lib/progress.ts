export interface Progress {id:string;seconds:number;duration:number;updatedAt:number}
const key='primetime-progress-v1';
export function readProgress():Progress[]{try{const data=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(data)?data.filter(p=>p&&typeof p.id==='string'&&Number.isFinite(p.seconds)&&Number.isFinite(p.duration)&&Number.isFinite(p.updatedAt)):[]}catch{return []}}
export function saveProgress(id:string,seconds:number,duration:number){if(!Number.isFinite(seconds)||!Number.isFinite(duration)||duration<=0)return;try{const rows=readProgress().filter(p=>p.id!==id);localStorage.setItem(key,JSON.stringify([{id,seconds:Math.max(0,Math.min(seconds,duration)),duration,updatedAt:Date.now()},...rows].slice(0,100)))}catch{}}
export function continueWatching(){return readProgress().filter(p=>p.seconds>0&&p.seconds/p.duration<.95).sort((a,b)=>b.updatedAt-a.updatedAt)}
