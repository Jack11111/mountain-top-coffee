// Optional standalone Cloudflare Worker for live Google Places data.
// Configure GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID as Worker secrets.
// Set ALLOWED_ORIGIN to the Pages origin, e.g. https://jack11111.github.io.
// Do not store the API key in GitHub Pages or commit credentials.
const json=(data,status,origin)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store','Access-Control-Allow-Origin':origin,'Vary':'Origin','X-Content-Type-Options':'nosniff'}});
export default {async fetch(request,env){
 const origin=env.ALLOWED_ORIGIN;
 if(!origin||request.headers.get('Origin')!==origin)return new Response('Origin not allowed',{status:403});
 if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, OPTIONS','Access-Control-Allow-Headers':'Accept','Vary':'Origin'}});
 if(request.method!=='GET')return json({error:'Method not allowed'},405,origin);
 const key=env.GOOGLE_PLACES_API_KEY,id=env.GOOGLE_PLACE_ID;
 if(!key||!id)return json({configured:false,source:'Google Maps'},200,origin);
 const reviews=new URL(request.url).searchParams.get('view')==='reviews';
 const mask=reviews?'currentOpeningHours,businessStatus,googleMapsUri,rating,userRatingCount,reviews':'currentOpeningHours,businessStatus,googleMapsUri';
 try{
  const response=await fetch('https://places.googleapis.com/v1/places/'+encodeURIComponent(id)+'?languageCode=en',{headers:{'X-Goog-Api-Key':key,'X-Goog-FieldMask':mask,Accept:'application/json'}});
  if(!response.ok)return json({configured:true,available:false,source:'Google Maps'},503,origin);
  const d=await response.json();let h=d.currentOpeningHours;
  if(d.businessStatus==='CLOSED_TEMPORARILY'||d.businessStatus==='CLOSED_PERMANENTLY')h={openNow:false,weekdayDescriptions:h?.weekdayDescriptions||[]};
  const result={configured:true,available:true,source:'Google Maps',hours:h?{openNow:h.openNow,weekdayDescriptions:h.weekdayDescriptions,nextOpenTime:h.nextOpenTime,nextCloseTime:h.nextCloseTime}:null,googleMapsUri:d.googleMapsUri};
  if(reviews)Object.assign(result,{rating:d.rating,userRatingCount:d.userRatingCount,reviews:(d.reviews||[]).map(r=>({rating:r.rating,text:r.text?.text||r.originalText?.text||'',authorName:r.authorAttribution?.displayName,authorUri:r.authorAttribution?.uri,relativeTime:r.relativePublishTimeDescription}))});
  return json(result,200,origin);
 }catch{return json({configured:true,available:false,source:'Google Maps'},503,origin)}
}};
