// Pure game logic (no DOM). Everything the UI needs for setup, role distribution and the dynamic night sequence.
const byId=r=>Object.fromEntries(r.map(x=>[x.id,x]));
export const wolvesFor=n=>Math.max(1,Math.round(n/4));
export const shuffle=(a,rng=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const PRE={beginner:['voyante','sorciere','chasseur'],classic:['voyante','sorciere','chasseur','cupidon','petite-fille'],
 advanced:['voyante','sorciere','chasseur','cupidon','petite-fille','salvateur','ancien','idiot','bouc','corbeau','renard','montreur','chevalier','comedien','ange']};
export const PRESETS=['classic','beginner','advanced','chaos'];
/** Role map {id:count} for a built-in preset and player count. Always sums to n. */
export function presetMap(name,n,roles,rng=Math.random){
 const w=name==='beginner'?Math.max(1,Math.floor(n/4)):wolvesFor(n),m={};
 let sp=name==='chaos'?shuffle(roles.filter(r=>r.min===1&&!r.wolf&&r.id!=='villageois'),rng).slice(0,Math.max(0,Math.min(n-w-1,Math.ceil(n*.6)))).map(r=>r.id):(PRE[name]||PRE.classic);
 sp=sp.slice(0,Math.max(0,n-w));sp.forEach(id=>m[id]=1);
 m['loup-garou']=w;
 if(name==='advanced'&&n>=10&&w>=2){m['loup-garou']--;m['grand-mechant-loup']=1}
 if(name==='advanced'&&n>=12&&w>=3){m['loup-garou']--;m['infect']=1}
 if(name==='chaos'&&w>=2&&rng()<.6){const s=shuffle(roles.filter(r=>r.team==='wolves'&&r.id!=='loup-garou'),rng)[0];m['loup-garou']--;m[s.id]=(m[s.id]||0)+1}
 const used=Object.values(m).reduce((a,b)=>a+b,0);if(n>used)m.villageois=n-used;
 return m;
}
/** Returns {errors:[{c,a}], warnings:[{c,a}]} for a setup draft {players,map,rules}. */
export function validate(d,roles){
 const by=byId(roles),E=[],W=[],n=d.players.length,names=d.players.map(p=>p.trim());
 if(n<4)E.push({c:'few',a:[4]});
 if(names.some(x=>!x))E.push({c:'name'});
 if(d.rules.unique&&new Set(names.map(x=>x.toLowerCase())).size!==names.length)E.push({c:'dupname'});
 let tot=0,wolves=0;
 for(const[id,c]of Object.entries(d.map||{})){if(!c)continue;const r=by[id];if(!r){E.push({c:'unknown',a:[id]});continue}
  tot+=c;if(r.wolf)wolves+=c;
  if(r.min>1&&c!==r.min)E.push({c:'min',a:[r.names.en,r.min]});
  if(r.min===1&&c>1&&!['villageois','loup-garou'].includes(id))E.push({c:'dup',a:[r.names.en]})}
 if(tot!==n)E.push({c:'count',a:[tot,n]});
 if(wolves<1)E.push({c:'wolf'});else if(wolves*2>=n)W.push({c:'wolves'});
 return{errors:E,warnings:W};
}
/** Assign roles randomly to player names. */
export function assign(names,map,rng=Math.random){
 const pool=shuffle(Object.entries(map).flatMap(([id,c])=>Array(c).fill(id)),rng);
 return names.map((name,i)=>({id:i,name,role:pool[i],alive:true,hist:[]}));
}
/** Dynamic night order from the roles actually in play. g.order (optional) is the moderator's manual ordering. */
export function nightSequence(g,roles){
 const by=byId(roles),seen=new Map(),o=g.order||[];
 for(const p of g.players){const r=by[p.role];if(!r||r.prio==null||(r.first&&g.turn>1))continue;
  const s=seen.get(r.id)||{role:r.id,players:[],alive:false};s.players.push(p);s.alive=s.alive||p.alive;seen.set(r.id,s)}
 const k=s=>o.includes(s.role)?o.indexOf(s.role):1000+by[s.role].prio;
 return[...seen.values()].sort((a,b)=>k(a)-k(b)).map(s=>({role:s.role,players:s.players,dead:!s.alive}));
}
/** Indicator only (full victory resolution arrives with the V1.1 engine). */
export function victory(players,roles){
 const by=byId(roles),al=players.filter(p=>p.alive);if(!al.length)return'none';
 const w=al.filter(p=>by[p.role]?.team==='wolves').length,s=al.filter(p=>by[p.role]?.team==='solo').length,o=al.length-w-s;
 if(w===0&&s===0)return'village';if(o===0&&s===0&&w>0)return'wolves';if(al.length===1&&s===1)return'solo';return null;
}
