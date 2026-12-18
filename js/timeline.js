export function entries(pages,min=1939,max=2026){
 const years=new Map(Array.from({length:max-min+1},(_,i)=>[min+i,[]]));
 for(const p of pages)for(const y of new Set(p.timelineYears??[p.year]))if(years.has(y))years.get(y).push(p);
 return years;
}
