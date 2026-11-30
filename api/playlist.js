'use strict';
module.exports = async function(req,res) {
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Content-Type','application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options','nosniff');
  if(req.method==='GET'){
    const cid=process.env.GOOGLE_CLIENT_ID||'';
    return res.status(200).json({readReady:!!process.env.YOUTUBE_API_KEY,clientId:/^[\w.-]+\.apps\.googleusercontent\.com$/.test(cid)?cid:''});
  }
  if(req.method!=='POST') return res.status(405).json({error:'지원하지 않는 요청입니다.'});
  const id=req.body?.id;
  if(typeof id!=='string'||!/^(PL|UU|OLAK5uy_)[A-Za-z0-9_-]{10,100}$/.test(id)) return res.status(400).json({error:'일반 공개 또는 일부 공개 재생목록 링크를 사용하세요. 자동 믹스는 지원하지 않습니다.'});
  const key=process.env.YOUTUBE_API_KEY;
  if(!key)return res.status(503).json({error:'서비스 운영자가 YouTube API 키를 설정해야 합니다.'});
  async function yt(path,params){
    const u=new URL('https://www.googleapis.com/youtube/v3/'+path);
    for(const [k,v] of Object.entries({...params,key}))u.searchParams.set(k,v);
    const r=await fetch(u,{cache:'no-store',signal:AbortSignal.timeout(8000)});
    const data=await r.json();
    if(!r.ok){const e=new Error('upstream');e.status=r.status; e.reason=data.error?.errors?.[0]?.reason;throw e;}
    return data;
  }
  try{
    const meta=await yt('playlists',{part:'snippet,status',id,fields:'items(snippet(title),status(privacyStatus))'});
    const p=meta.items?.[0];
    if(!p||!['public','unlisted'].includes(p.status?.privacyStatus))return res.status(404).json({error:'공개 또는 일부 공개 재생목록을 찾을 수 없습니다.'});
    const tracks=[]; let page; let skipped=0;let scanned=0;
    do {
      const d=await yt('playlistItems',{part:'snippet,contentDetails',playlistId:id,maxResults:'50',fields:'nextPageToken,items(snippet(title,videoOwnerChannelTitle,position),contentDetails(videoId))',...(page?{pageToken:page}:{})});
      for(const i of d.items||[]){
        scanned++;
        const v=i.contentDetails?.videoId,s=i.snippet||{};
        if(!/^[A-Za-z0-9_-]{11}$/.test(v||'')||!s.title||/^(private video|deleted video|비공개 동영상|삭제된 동영상)$/i.test(s.title)){skipped++;continue;}
        tracks.push({id:v,title:s.title,artist:s.videoOwnerChannelTitle||'',position:s.position??scanned-1});
      }
      page=d.nextPageToken;
    }while(page&&scanned<200);
    return res.status(200).json({title:p.snippet.title,tracks,skipped,truncated:!!page});
  }catch(e){
    const message=e.reason==='quotaExceeded'||e.reason==='dailyLimitExceeded'||e.status===429?'YouTube API 사용량이 초과되었습니다. 나중에 다시 시도하세요.':e.status===403||e.status===404?'목록에 접근할 수 없습니다. 공개 설정과 링크를 확인하세요.':'YouTube에서 정보를 가져오지 못했습니다. 운영자 설정 또는 잠시 후 다시 시도해 주세요.';
    return res.status(e.status===404?404:502).json({error:message});
  }
};
