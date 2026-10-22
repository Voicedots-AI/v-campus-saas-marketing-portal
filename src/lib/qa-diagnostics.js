// Local QA only. Reports layout shifts in the DOM without recording user data.
// Open a local preview with ?qa=1, then inspect <html data-qa-cls="...">.
if(['localhost','127.0.0.1'].includes(location.hostname)&&new URLSearchParams(location.search).has('qa')){
 const root=document.documentElement;
 root.dataset.qaCls='0';
 root.dataset.qaClsSupported=String(typeof PerformanceObserver!=='undefined'&&PerformanceObserver.supportedEntryTypes.includes('layout-shift'));
 if(root.dataset.qaClsSupported==='true'){
  let max=0,session=0,start=0,last=0;
  new PerformanceObserver(list=>{
   for(const entry of list.getEntries()){
    if(entry.hadRecentInput)continue;
    if(entry.startTime-last<1000&&entry.startTime-start<5000)session+=entry.value;
    else{session=entry.value;start=entry.startTime}
    last=entry.startTime;max=Math.max(max,session);
   }
   root.dataset.qaCls=max.toFixed(5);
  }).observe({type:'layout-shift',buffered:true});
 }
}
