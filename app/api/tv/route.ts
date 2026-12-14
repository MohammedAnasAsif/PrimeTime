import {NextRequest,NextResponse} from 'next/server';
export async function GET(req:NextRequest){
const token=process.env.TMDB_READ_ACCESS_TOKEN;
if(!token)return NextResponse.json({error:'Metadata not configured'},{status:503});
const trending=req.nextUrl.searchParams.get('feed')==='trending';
const q=(req.nextUrl.searchParams.get('q')||'').trim().slice(0,120);
const id=req.nextUrl.searchParams.get('id'),season=req.nextUrl.searchParams.get('season');
if(id!==null&&!/^\d{1,10}$/.test(id)||season!==null&&(!id||!/^\d{1,4}$/.test(season)))return NextResponse.json({error:'Invalid identifier'},{status:400});
const path=id?'tv/'+id+(season!==null?'/season/'+season:''):q?'search/tv':trending?'trending/tv/week':'discover/tv';
const params=new URLSearchParams({language:'en-US'});if(!id){params.set('include_adult','false');if(q)params.set('query',q);const lang=req.nextUrl.searchParams.get('language');if(lang&&/^[a-z]{2}$/.test(lang)&&!q)params.set('with_original_language',lang)}
try{const r=await fetch('https://api.themoviedb.org/3/'+path+'?'+params,{headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(8000),next:{revalidate:300}});if(!r.ok)return NextResponse.json({error:'Provider unavailable'},{status:502});const data=await r.json();const lang=req.nextUrl.searchParams.get('language');if(!id&&Array.isArray(data.results))data.results=data.results.filter((m:{adult?:boolean;original_language:string})=>!m.adult&&(!lang||m.original_language===lang));return NextResponse.json(data)}catch{return NextResponse.json({error:'Request failed'},{status:502})}
}