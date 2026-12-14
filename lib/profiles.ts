export type Profile={id:string;name:string};
const key='primetime-profiles';
export function profiles():Profile[]{try{const p=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(p)&&p.length)return p.filter(x=>typeof x.id==='string'&&typeof x.name==='string')}catch{}return [{id:'default',name:'Guest'}]}
export function addProfile(name:string):Profile[]{const p=profiles();const clean=name.trim().slice(0,30);if(!clean||p.length>=5)return p;const next=[...p,{id:crypto.randomUUID(),name:clean}];localStorage.setItem(key,JSON.stringify(next));return next}
