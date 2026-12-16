// Public marketing pages only (corevodev.com). No credentials, no Referer.
// v04: actual click wiring (v03 shipped sendCount only, unattached).
export const FEATURED_HREF="https://links.corevodev.com/?utm_source=corevodev&utm_medium=homepage&utm_campaign=featured";
export function sendCount(event,product,placement,fetchFn=fetch){
 try{
  return fetchFn("https://links.corevodev.com/api/count",{
   method:"POST",credentials:"omit",referrerPolicy:"no-referrer",keepalive:true,
   headers:{"Content-Type":"application/json"},
   body:JSON.stringify({event,site:"corevo",product,placement}),
  }).catch(()=>{}); // offline: silent, never blocks navigation
 }catch{return Promise.resolve()}
}
// data-track values on the live homepage:
//   editlinks_featured_click            -> featured_click / editlinks / home
//   details_click  data-product=<app>   -> details_click / <app> / home
//   store_click    data-product=<app> data-placement=home|detail
const TRACK_MAP={
 editlinks_featured_click:()=>["featured_click","editlinks","home"],
 details_click:el=>["details_click",el.dataset.product,"home"],
 store_click:el=>["store_click",el.dataset.product,el.dataset.placement||"home"],
};
export function initCorevoTracking({document:doc,fetchFn=fetch,homeView=true}={}){
 if(!doc||typeof doc.querySelectorAll!=="function")return{attached:0};
 let attached=0;
 for(const el of doc.querySelectorAll("[data-track]")){
   const map=TRACK_MAP[el.dataset?.track];
   if(!map||typeof el.addEventListener!=="function")continue;
   el.addEventListener("click",()=>{const[e,p,pl]=map(el);if(p)sendCount(e,p,pl,fetchFn)});
   attached++;
 }
 if(homeView&&doc.body?.dataset?.page==="home")sendCount("home_view","none","home",fetchFn);
 return{attached};
}

// Offline candidate. Disabled pending production review.
const ENABLE_PUBLIC_COUNTS = false;
if(ENABLE_PUBLIC_COUNTS) initCorevoTracking({document});
