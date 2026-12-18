const KEY='zen.chronicles.v1';
export const defaults={lang:'hinglish',theme:'dark',mode:'page',font:1.04,type:'classic',spacing:'balanced',page:1,bookmarks:[],favorites:[],history:[],speed:1};
export function load(){try{const st={...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')};for(const k of ['bookmarks','favorites','history']) if(!Array.isArray(st[k])) st[k]=[];return st}catch{return {...defaults}}}
export function save(state){try{localStorage.setItem(KEY,JSON.stringify(state))}catch{/* current session remains available */}}
export function toggle(state,key,id){state[key]=state[key].includes(id)?state[key].filter(i=>i!==id):[id,...state[key]];save(state)}
export function visit(state,id){state.page=id;state.history=[id,...state.history.filter(n=>n!==id)].slice(0,114);save(state)}
