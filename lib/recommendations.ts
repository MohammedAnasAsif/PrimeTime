export interface Title {id:number;language:string;genre:string}
export function recommend<T extends Title>(catalog:T[],current:T,history:T[]=[]):T[]{
 const preferred=new Map<string,number>();
 for(const item of history)preferred.set(item.language,(preferred.get(item.language)||0)+1);
 const score=(t:T)=>(t.language===current.language?100:0)+(t.genre===current.genre?15:0)+Math.min(preferred.get(t.language)||0,10);
 return catalog.filter(t=>t.id!==current.id).sort((a,b)=>score(b)-score(a)||a.id-b.id);
}