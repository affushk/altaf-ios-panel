export const normalize=s=>String(s??'').normalize('NFC').toLocaleLowerCase().replace(/[–—]/g,'-').trim();
export function search(pages,{query='',year='',kind='',character=''}={}){
 const words=normalize(query).split(/\s+/).filter(Boolean);
 return pages.filter(p=>{
  const yrs=p.timelineYears??(p.year?[p.year]:[]);
  if(year&&!yrs.includes(Number(year)))return false;
  if(kind&&p.type!==kind)return false;
  const doc=normalize([p.title,...Object.values(p.titles??{}),p.year,...yrs,...Object.values(p.facts??{}),...p.en,...p.hi,...p.hinglish].flat().join(' '));
  return (!character||doc.includes(normalize(character)))&&words.every(w=>doc.includes(w));
 });
}
