export const formatBytes = n => n < 1024 ? `${n} B` : n < 1048576 ? `${(n/1024).toFixed(1)} KB` : `${(n/1048576).toFixed(2)} MB`;
export const basename = name => name.replace(/\.[^.]+$/,'');
export const allPages = count => Array.from({length:count},(_,i)=>i);
export function pageRange(input,count){
  const str=String(input||'').trim(); if (!str || str.toLowerCase()==='all') return allPages(count);
  const seen=new Set(); const out=[];
  for(const item of str.split(',')){
    const m=item.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if(!m)throw new Error('Use a page range such as 1, 3-5.');
    const from=Number(m[1]),to=Number(m[2]||m[1]);
    if(from<1||to<from||to>count) throw new Error(`Page range must be between 1 and ${count}.`);
    for(let i=from-1;i<to;i++)if(!seen.has(i)){seen.add(i);out.push(i);}
  }
  return out;
}
export function reorder(items,from,to){
  const list=[...items];if(from===to||from<0||to<0||from>=list.length||to>=list.length)return list;
  list.splice(to,0,list.splice(from,1)[0]);return list;
}
export const fit=(w,h,W,H)=>{ const r=Math.min(W/w,H/h);return {width:w*r,height:h*r,x:(W-w*r)/2,y:(H-h*r)/2}; };
export function smallerResult(original,processed){return processed.byteLength<original.byteLength?{bytes:processed,usedOriginal:false}:{bytes:original,usedOriginal:true};}
export const validFile=(file,kind)=>kind==='image'?/\.(jpe?g|png)$/i.test(file.name)||['image/jpeg','image/png'].includes(file.type):/\.pdf$/i.test(file.name)||file.type==='application/pdf';
