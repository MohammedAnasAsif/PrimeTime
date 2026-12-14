import {NextRequest,NextResponse} from 'next/server';
export async function GET(req:NextRequest){
 const token=process.env.TMDB_READ_ACCESS_TOKEN;
 if(!token)return NextResponse.json({error:'Movie metadata provider is not configured'},{status:503});
 const trending=req.nextUrl.searchParams.get('feed')==='trending';
const q=(req.nextUrl.searchParams.get('q')||'').trim().slice(0,120);
 const lang=req.nextUrl.searchParams.get('language')||'';
 const params=new URLSearchParams({language:'en-US',include_adult:'false',page:'1'});
 if(q)params.set('query',q);else if(/^[a-z]{2}$/.test(lang))params.set('with_original_language',lang);
 try{const r=await fetch('https://api.themoviedb.org/3/'+(q?'search/movie':trending?'trending/movie/week':'discover/movie')+'?'+params,{headers:{Authorization:'Bearer '+token},next:{revalidate:300},signal:AbortSignal.timeout(8000)});
 if(!r.ok)return NextResponse.json({error:'Metadata provider unavailable'},{status:502});
 const data=await r.json();return NextResponse.json({results:(data.results||[]).filter((m:{original_language:string})=>!(m as {adult?:boolean}).adult&&(!lang||m.original_language===lang))});
 }catch{return NextResponse.json({error:'Metadata request failed'},{status:502})}
}