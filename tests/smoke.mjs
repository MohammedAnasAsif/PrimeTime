import assert from 'node:assert/strict';
const base=process.env.BASE_URL||'http://127.0.0.1:3000';
let ready=false;
for(let i=0;i<30;i++){try{const r=await fetch(base);if(r.ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,1000))}
assert.ok(ready,'Production server did not start');
const home=await fetch(base);
assert.equal(home.status,200);
assert.match(await home.text(),/PrimeTime/i);
for(const path of ['/api/discover','/api/tv','/api/anime']){
 const r=await fetch(base+path);
 assert.ok([200,502,503].includes(r.status),path+' unexpected status '+r.status);
 const body=await r.json();
 if(r.ok)assert.ok(Array.isArray(body.results),path+' missing results');
 else assert.equal(typeof body.error,'string');
 console.log(path,r.status,r.ok?'catalogue response':'provider unavailable (degraded mode)');
}
console.log('HTTP smoke checks passed; live provider availability is reported separately.');
