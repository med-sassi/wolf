import{DB}from'./db.js';import{ROLES}from'./roles.js';import*as E from'./engine.js';import{LANGS,makeT}from'./i18n.js';import{tile,back,ico}from'./icons.js';
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C=window.Capacitor,native=!!(C&&C.isNativePlatform&&C.isNativePlatform()),plug=n=>native&&C.registerPlugin?C.registerPlugin(n):null;
const S={lang:'en',roles:[],rb:{},presets:[],game:null,hist:[],d:null,nt:'players',dt:'players',q:'',f:{},show:false};let t=makeT('en');
const TC={village:'t-v',wolves:'t-w',solo:'t-s'},rn=id=>S.rb[id]?.names[S.lang]||id;
const mkDraft=()=>({players:Array.from({length:8},(_,i)=>t('player')+' '+(i+1)),preset:'classic',manual:false,map:null,rules:{unique:true,tie:'revote',difficulty:'normal'}});
const regen=()=>{const d=S.d;d.map=E.presetMap(d.preset,d.players.length,S.roles);d.manual=false};
const sd=()=>DB.put('settings',{id:'draft',...S.d}),sg=()=>DB.put('games',S.game);
const lg=x=>{S.game.log.unshift({turn:S.game.turn,phase:S.game.phase,txt:x,ts:Date.now()});};
async function load(){await DB.open();
 // (re)seed built-in roles; user-created roles (V1.2) are never touched
 for(const r of ROLES)await DB.put('roles',r);
 S.roles=await DB.all('roles');S.rb=Object.fromEntries(S.roles.map(r=>[r.id,r]));
 const l=await DB.get('settings','lang');if(l){S.lang=l.v;t=makeT(S.lang)}
 const d=await DB.get('settings','draft');if(d){delete d.id;S.d=d}else{S.d=mkDraft();regen()}
 S.presets=await DB.all('presets');const g=await DB.all('games');
 S.game=g.find(x=>x.status==='active')||null;S.hist=g.filter(x=>x.status==='finished').sort((a,b)=>b.ended-a.ended)}
const hdr=(title,back=true)=>`<div class="top">${back?'<a class="bk" href="#/">←</a>':''}<h1>${title}</h1></div>`;
const badge=r=>`<span class="badge ${TC[r.team]}">${t(r.team)}</span> <span class="badge s-${r.src}">${t(r.src)}</span>`;
const VIL='<svg class="vil" viewBox="0 0 400 70" preserveAspectRatio="none"><path fill="#060608" d="M0 70V50L16 36 32 50V44H48V30L60 16 72 30V46H92L106 32 120 46V38H138V8L142 2 146 8V38H164V48L184 34 204 48V40H226L240 26 254 40V52H272L290 36 308 52V46H330L344 30 358 46V50H376L390 38 400 50V70Z"/><g fill="#e8b84a" opacity=".85"><rect x="24" y="50" width="4" height="5"/><rect x="100" y="48" width="4" height="5"/><rect x="141" y="20" width="3" height="5"/><rect x="196" y="50" width="4" height="5"/><rect x="284" y="50" width="4" height="5"/><rect x="352" y="48" width="4" height="5"/></g></svg>';
function home(){const ids=S.roles.map(r=>r.id),mq=[...ids,...ids].map(id=>`<div class="mi">${tile(S.rb[id],104)}</div>`).join('');
 const mc=(h,ic,k,n='')=>`<a class="mc" href="${h}">${ico(ic,26)}<b>${t(k)}</b>${n!==''?`<small>${n}</small>`:''}</a>`;
 return`<div class="hero3"><div class="stars"></div><div class="moon2"></div><div class="lg"><img src="logo.png" alt="WOLF"></div><h1 class="wm">WOLF</h1><p class="tag">${t('sub')}</p>${VIL}</div>
 <div class="mq"><div class="mqt">${mq}</div></div>
 ${S.game?`<a class="btn big" href="${S.game.deal?'#/deal':'#/dash'}">${ico('play',22)} ${t('cont')} <small>${S.game.players.length} ${t('players')}</small></a>`:''}
 <a class="btn ${S.game?'g':'big'}" href="#/new">${ico('plus',22)} ${t('new')}</a>
 <div class="mg">${mc('#/roles','cards','roles',S.roles.length)}${mc('#/presets','presets','presets')}${mc('#/history','history','history',S.hist.length)}${mc('#/settings','settings','settings')}</div><p class="mu" style="text-align:center;margin-top:18px">v1.0.4</p>`}
function errs(){const v=E.validate(S.d,S.roles);return{v,html:v.errors.map(e=>`<div class="err">! ${t('e_'+e.c,...(e.a||[]))}</div>`).join('')+v.warnings.map(e=>`<div class="wrn">• ${t('w_'+e.c)}</div>`).join('')}}
function newGame(){const d=S.d,{v,html}=errs(),tab=S.nt;
 const tabs=['players','roles','rules'].map(k=>`<span role="button" class="${tab===k?'on':''}" data-a="nt" data-id="${k}">${t(k)}</span>`).join('');let body='';
 if(tab==='players')body=d.players.map((p,i)=>`<div class="row" style="margin:6px 0"><input data-a="pn" data-i="${i}" value="${esc(p)}" maxlength="24"><button class="sq" data-a="prm" data-i="${i}" ${d.players.length<=4?'disabled':''}>✕</button></div>`).join('')+`<button class="btn g" data-a="padd">${t('add')}</button>`;
 if(tab==='roles'){const tot=Object.values(d.map).reduce((a,b)=>a+b,0);
  body=`<div class="row"><select class="grow" data-a="preset">${[...E.PRESETS,'custom'].map(k=>`<option value="${k}" ${(d.manual?'custom':d.preset)===k?'selected':''}>${t(k)}</option>`).join('')}</select><button class="btn g sm" data-a="reroll">${ico('dice',18)} ${t('reroll')}</button></div>
  <h2>${t('tot')}: ${tot} / ${d.players.length}</h2>`+['village','wolves','solo'].map(tm=>`<h2><span class="badge ${TC[tm]}">${t(tm)}</span></h2>`+S.roles.filter(r=>r.team===tm).map(r=>`<div class="card row">${tile(r,46)}<div class="grow"><a href="#/role/${r.id}"><b>${esc(rn(r.id))}</b></a><br><span class="badge s-${r.src}">${t(r.src)}</span>${r.min>1?` <small>×${r.min}</small>`:''}</div><div class="stp"><button data-a="rc" data-id="${r.id}" data-d="-1">−</button><b>${d.map[r.id]||0}</b><button data-a="rc" data-id="${r.id}" data-d="1">+</button></div></div>`).join('')).join('')+`<button class="btn g" data-a="savep" ${v.errors.length?'disabled':''}>${t('savep')}</button>`}
 if(tab==='rules')body=`<div class="card"><label class="row"><input type="checkbox" style="width:24px" data-a="ru" data-id="unique" ${d.rules.unique?'checked':''}><span>${t('unique')}</span></label></div>
  <div class="card"><label>${t('tie')}</label><select data-a="ru" data-id="tie">${['revote','random','none'].map(k=>`<option value="${k}" ${d.rules.tie===k?'selected':''}>${t(k)}</option>`).join('')}</select></div>
  <div class="card"><label>${t('diff')}</label><select data-a="ru" data-id="difficulty">${['easy','normal','hard'].map(k=>`<option value="${k}" ${d.rules.difficulty===k?'selected':''}>${t(k)}</option>`).join('')}</select></div>`;
 return hdr(t('new'))+`<div class="tabs">${tabs}</div>${body}<div style="margin-top:14px">${html}</div><div class="bar"><button class="btn" data-a="go" ${v.errors.length?'disabled':''}>${t('start')}</button></div>`}
const match=r=>{const q=S.q.toLowerCase(),f=S.f;
 if(q&&!(Object.values(r.names).concat(r.alt,r.desc).join(' ').toLowerCase().includes(q)))return 0;
 if(f.team&&r.team!==f.team)return 0;if(f.src&&r.src!==f.src)return 0;
 if(f.kind==='night'&&r.prio==null)return 0;if(f.kind==='day'&&!r.day)return 0;if(f.kind==='passive'&&!r.passive)return 0;return 1};
const fillRoles=()=>{const l=S.roles.filter(match);$('#rl').innerHTML=l.length?`<div class="grid">${l.map(r=>`<a href="#/role/${r.id}" class="card rc t-${r.team}">${tile(r,150)}<b>${esc(rn(r.id))}</b><span><span class="badge ${TC[r.team]}">${t(r.team)}</span> <span class="badge s-${r.src}">${t(r.src)}</span></span></a>`).join('')}</div>`:`<p class="mu">${t('empty')}</p>`};
function rolesView(){const chip=(k,v,l)=>`<span class="chip ${S.f[k]===v?'on':''}" data-a="f" data-k="${k}" data-v="${v}">${l}</span>`;
 return hdr(t('roles'))+`<input id="q" data-a="q" placeholder="${t('search')}" value="${esc(S.q)}"><div class="chips">${['village','wolves','solo'].map(v=>chip('team',v,t(v))).join('')}</div>
 <div class="chips">${[...new Set(S.roles.map(r=>r.src))].map(v=>chip('src',v,t(v))).join('')}</div><div class="chips">${[['night','nightF'],['day','dayF'],['passive','passiveF']].map(([v,k])=>chip('kind',v,t(k))).join('')}</div><small>${t('nonote')}</small><div id="rl"></div>`}
function roleView(id){const r=S.rb[id];if(!r)return hdr('?')+`<p>${t('empty')}</p>`;
 const row=(k,v)=>v?`<div class="card row"><small class="grow">${t(k)}</small><span>${esc(v)}</span></div>`:'';
 return hdr(esc(rn(id)))+`<div class="detail">${tile(r,190)}<h2 class="dn">${esc(rn(id))}</h2><p>${badge(r)}</p><p class="mu">${esc(r.names.fr)} · ${esc(r.names.en)} · ${esc(r.names.ar)}</p></div>
 <div class="card">${esc(r.desc)}</div>${row('alt',r.alt.join(', '))}${row('edition',r.exp)}${row('cat',r.cat)}${row('nprio',r.prio==null?'—':r.prio+(r.first?' ('+t('first')+')':''))}${row('uses',r.uses?String(r.uses):t('unl'))}${row('deathb',r.death)}${r.min>1?row('players','×'+r.min):''}`}
function presetsView(){return hdr(t('presets'))+`<h2>${t('builtin')}</h2>`+E.PRESETS.map(k=>`<button class="btn g" data-a="bp" data-id="${k}">${t(k)}</button>`).join('')+`<h2>${t('saved')}</h2>`+(S.presets.map(p=>`<div class="card row"><div class="grow"><b>${esc(p.name)}</b><br><small>${Object.entries(p.map).filter(e=>e[1]).map(([i,c])=>esc(rn(i))+(c>1?'×'+c:'')).join(', ')}</small></div><button class="btn sm" data-a="ap" data-id="${p.id}">${t('apply')}</button><button class="sq" data-a="dp" data-id="${p.id}">✕</button></div>`).join('')||`<p class="mu">${t('empty')}</p>`)}
function dealView(){const g=S.game;if(!g||!g.deal)return home();const D=g.deal,n=g.players.length,p=g.players[D.cur]||{},v=D.view;let b='';
 const prog=`<div class="prog"><i style="width:${Math.round(D.cur/n*100)}%"></i></div>`;
 if(v==='pass')b=`<div class="deal"><p class="mu">${t('passto')}</p><h1 class="dname">${esc(p.name)}</h1><div class="backcard">${back(190)}</div><p class="mu">${t('keepsecret')}</p><button class="btn big" data-a="dr">${t('imready',esc(p.name))}</button><small class="mu">${D.cur+1} / ${n}</small></div>`;
 if(v==='pick'){b=`<div class="deal"><h2 class="dn">${esc(p.name)}</h2><p class="mu">${t('pickcard')}</p><div class="cards">${D.deck.map((_,i)=>D.taken[i]!==undefined?'<div class="ck gone"></div>':`<button class="ck" data-a="dp" data-i="${i}">${back(90)}<span>${i+1}</span></button>`).join('')}</div><button class="btn g" data-a="drest">${t('dealrest')}</button></div>`}
 if(v==='reveal'){const r=S.rb[p.role];b=`<div class="deal"><div class="flip"><div class="fc"><div class="face fb">${back(260)}</div><div class="face ff">${tile(r,260)}</div></div></div><h2 class="dn">${esc(rn(r.id))}</h2><p>${badge(r)}</p><div class="card">${esc(r.desc)}</div><button class="btn" data-a="dh">${t('hidepass')}</button></div>`}
 if(v==='done')b=`<div class="deal"><h2 class="dn">${t('alldone')}</h2><div class="backcard">${back(150)}</div><button class="btn big" data-a="dgo">${ico('moon',22)} ${t('startnight')}</button></div>`;
 return hdr(t('new'))+prog+b}
function dash(){const g=S.game;if(!g)return home();if(g.deal)return dealView();const vic=E.victory(g.players,S.roles),tab=S.dt;
 const tabs=['players','night','log'].map(k=>`<span role="button" class="${tab===k?'on':''}" data-a="dt" data-id="${k}">${t(k==='night'?'order':k)}</span>`).join('');let body='';
 const rl=p=>S.show?esc(rn(p.role)):'<span class="hide">••••••</span>';
 if(tab==='players')body=`<button class="btn g sm" data-a="show">${ico('eye',18)} ${t(S.show?'hide':'show')}</button>`+g.players.map((p,i)=>{const r=S.rb[p.role];return`<div class="card ${p.alive?'':'dead'}"><div class="row">${S.show||!p.alive?tile(r,46):back(46)}<div class="grow"><b class="nm" data-a="ren" data-i="${i}">${esc(p.name)}</b><br>${rl(p)} ${S.show||!p.alive?`<span class="badge ${TC[r.team]}">${t(r.team)}</span>`:''}</div><button class="btn sm ${p.alive?'':'g'}" data-a="tog" data-i="${i}">${t(p.alive?'kill':'revive')}</button></div>
  <select data-a="crole" data-i="${i}" style="margin-top:8px">${S.roles.map(x=>`<option value="${x.id}" ${x.id===p.role?'selected':''}>${esc(rn(x.id))}</option>`).join('')}</select></div>`}).join('');
 if(tab==='night'){const sq=E.nightSequence(g,S.roles);body=`<small>${t('tgt')}<br>${t('dim')}</small>`+sq.map((s,i)=>`<div class="card row ${g.done[s.role+g.turn]?'done':''} ${s.dead?'dim':''}"><button class="sq" data-a="nd" data-id="${s.role}">${g.done[s.role+g.turn]?'✓':i+1}</button>${tile(S.rb[s.role],46)}<div class="grow"><b>${esc(rn(s.role))}</b><br><small>${S.show?s.players.map(p=>esc(p.name)).join(', '):'•••'}</small></div><button class="sq" data-a="mv" data-id="${s.role}" data-d="-1">↑</button><button class="sq" data-a="mv" data-id="${s.role}" data-d="1">↓</button></div>`).join('')||`<p class="mu">${t('empty')}</p>`}
 if(tab==='log')body=g.log.map(l=>`<div class="log">${t(l.phase==='night'?'ev_n':'ev_d')} ${l.turn} — ${esc(l.txt)}</div>`).join('');
 const al=g.players.filter(p=>p.alive).length;
 return hdr(t('players')+` ${al}/${g.players.length}`)+`<div class="phase ${g.phase}">${ico(g.phase==='night'?'moon':'sun',24)} ${t(g.phase==='night'?'nightL':'dayL')} ${g.turn}</div>${vic?`<div class="card" style="border-color:var(--red)">${ico('flag',20)} ${t('vic')}: <b>${t(vic==='village'?'vwin':vic==='wolves'?'wwin':'swin')}</b></div>`:''}<div class="tabs">${tabs}</div>${body}
 <div class="bar"><div class="row"><button class="btn" style="margin:0" data-a="nx">${t('next')}</button><button class="btn g" style="margin:0;width:auto" data-a="fin">${t('end')}</button></div></div>`}
function history(){return hdr(t('history'))+(S.hist.map(g=>`<div class="card"><b>${new Date(g.ended).toLocaleString(S.lang)}</b><br>${g.players.length} ${t('players')} · ${t('winner')}: ${g.winner==='manual'?t('manual'):t({village:'vwin',wolves:'wwin',solo:'swin',none:'manual'}[g.winner])} · ${Math.max(1,Math.round((g.ended-g.created)/60000))} min · ${g.turn}<br><small>${g.players.map(p=>esc(p.name)+' ('+esc(rn(p.role))+(p.alive?'':' †')+')').join(', ')}</small></div>`).join('')||`<p class="mu">${t('empty')}</p>`)}
function settings(){return hdr(t('settings'))+`<div class="card"><label>${t('lang')}</label><select data-a="lang">${Object.entries(LANGS).map(([k,v])=>`<option value="${k}" ${k===S.lang?'selected':''}>${v}</option>`).join('')}</select></div>
 <button class="btn g" data-a="exp">${t('exp')}</button><label class="btn g" style="cursor:pointer">${t('imp')}<input type="file" accept=".json,application/json" data-a="imp" hidden></label><button class="btn g" data-a="rst" style="color:#ff8a8d">${t('reset')}</button><p class="mu" style="text-align:center">WOLF v1.0.4</p>`}
function view(){const h=location.hash.slice(2).split('/'),r=h[0]||'home';document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==='ar'?'rtl':'ltr';
 const m={home,deal:dealView,new:newGame,roles:rolesView,role:()=>roleView(h[1]),presets:presetsView,dash,history,settings};$('#app').innerHTML=(m[r]||home)();if(r==='roles')fillRoles();window.scrollTo(0,0);if(r==='deal')setTimeout(()=>{const f=document.querySelector('.fc');f&&f.classList.add('on')},150)}
const re=()=>{const y=scrollY;view();scrollTo(0,y)};
function startGame(){const d=S.d,names=d.players.map(p=>p.trim()),deck=E.shuffle(Object.entries(d.map).flatMap(([id,c])=>Array(c).fill(id)));
 S.game={id:'g'+Date.now(),status:'active',created:Date.now(),players:names.map((name,i)=>({id:i,name,role:null,alive:true,hist:[]})),rules:{...d.rules},phase:'night',turn:1,order:null,done:{},log:[],deal:{deck,taken:{},cur:0,view:'pass'}};
 sg();location.hash='#/deal'}
async function exportBackup(){const name='wolf-backup-'+new Date().toISOString().slice(0,10)+'.json',json=JSON.stringify(await DB.dump());
 const SH=plug('Share');
 if(SH){try{await SH.share({title:name,text:json,dialogTitle:name});return}catch(e){if(/cancel/i.test(String(e&&e.message||e)))return}}
 const u=document.createElement('a');u.href=URL.createObjectURL(new Blob([json],{type:'application/json'}));u.download=name;u.click()}
function backButton(){const A=plug('App');if(!A)return;
 A.addListener('backButton',()=>{const h=location.hash;if(!h||h==='#/'||h==='#')return A.exitApp();if(h==='#/dash')location.hash='#/';else if(history.length>1)history.back();else location.hash='#/'})}
function intro(){const d=document.createElement('div');d.id='intro';
 d.innerHTML=`<div class="stars"></div><div class="im"></div><div class="fog"></div><div class="fog f2"></div><div class="flip big"><div class="fc auto"><div class="face fb">${back(210)}</div><div class="face ff"><img class="art" src="logo.png" width="210" height="210" alt=""></div></div></div><h1>${[...'WOLF'].map((c,i)=>`<span style="animation-delay:${1.9+i*.16}s">${c}</span>`).join('')}</h1><p>${t('sub')}</p>`;
 document.body.appendChild(d);const x=()=>{d.classList.add('out');setTimeout(()=>d.remove(),600)};d.onclick=x;setTimeout(x,4200)}
async function setLang(l){S.lang=l;t=makeT(l);await DB.put('settings',{id:'lang',v:l});re()}
document.addEventListener('click',async e=>{const el=e.target.closest('[data-a]');if(!el||el.tagName==='SELECT'||el.tagName==='INPUT')return;const a=el.dataset.a,id=el.dataset.id,i=+el.dataset.i,d=S.d,g=S.game;
 if(a==='nt'){S.nt=id}
 else if(a==='padd'){d.players.push(t('player')+' '+(d.players.length+1));if(!d.manual)regen();sd()}
 else if(a==='prm'){d.players.splice(i,1);if(!d.manual)regen();sd()}
 else if(a==='rc'){const v=(d.map[id]||0)+ +el.dataset.d;if(v<0)return;d.map[id]=v;d.manual=true;sd()}
 else if(a==='reroll'){regen();sd()}
 else if(a==='savep'){const n=prompt(t('pname'));if(!n)return;const p={id:'p'+Date.now(),name:n.slice(0,40),map:{...d.map},rules:{...d.rules}};await DB.put('presets',p);S.presets.push(p)}
 else if(a==='go'){if(E.validate(d,S.roles).errors.length)return;if(g&&!confirm(t('sure')))return;if(g){g.status='finished';g.ended=Date.now();g.winner='manual';await sg();S.hist.unshift(g)}return startGame()}
 else if(a==='dr'){g.deal.view='pick';await sg()}
 else if(a==='dp'){const D=g.deal;g.players[D.cur].role=D.deck[i];D.taken[i]=D.cur;D.view='reveal';await sg()}
 else if(a==='dh'){const D=g.deal;D.cur++;D.view=D.cur>=g.players.length?'done':'pass';await sg()}
 else if(a==='drest'){const D=g.deal,left=E.shuffle(D.deck.map((_,k)=>k).filter(k=>D.taken[k]===undefined));for(let k=D.cur;k<g.players.length;k++){const c=left.pop();g.players[k].role=D.deck[c];D.taken[c]=k}D.cur=g.players.length;D.view='done';await sg()}
 else if(a==='dgo'){delete g.deal;lg(t('ev_start'));await sg();location.hash='#/dash';return}
 else if(a==='f'){const k=el.dataset.k,v=el.dataset.v;S.f[k]=S.f[k]===v?'':v}
 else if(a==='bp'){d.preset=id;d.rules={...d.rules};regen();S.nt='roles';sd();location.hash='#/new';return}
 else if(a==='ap'){const p=S.presets.find(x=>x.id===id),n=Object.values(p.map).reduce((x,y)=>x+y,0);while(d.players.length<n)d.players.push(t('player')+' '+(d.players.length+1));d.players.length=Math.max(4,n);d.map={...p.map};d.rules={...p.rules};d.manual=true;S.nt='roles';sd();location.hash='#/new';return}
 else if(a==='dp'){if(!confirm(t('sure')))return;await DB.del('presets',id);S.presets=S.presets.filter(x=>x.id!==id)}
 else if(a==='dt'){S.dt=id}else if(a==='show'){S.show=!S.show}
 else if(a==='tog'){const p=g.players[i];p.alive=!p.alive;p.hist.push({turn:g.turn,alive:p.alive});lg(`${p.name} ${t(p.alive?'ev_r':'ev_k')} (${rn(p.role)})`);await sg()}
 else if(a==='ren'){let n=prompt(t('rename'),g.players[i].name);if(!n||!n.trim())return;n=n.trim().slice(0,24);if(g.rules.unique&&g.players.some((p,j)=>j!==i&&p.name.toLowerCase()===n.toLowerCase()))return alert(t('e_dupname'));g.players[i].name=n;await sg()}
 else if(a==='nd'){const k=id+g.turn;g.done[k]=!g.done[k];await sg()}
 else if(a==='mv'){const sq=E.nightSequence(g,S.roles).map(s=>s.role),x=sq.indexOf(id),y=x+ +el.dataset.d;if(y<0||y>=sq.length)return;[sq[x],sq[y]]=[sq[y],sq[x]];g.order=sq;await sg()}
 else if(a==='nx'){if(g.phase==='night')g.phase='day';else{g.phase='night';g.turn++}g.done={};lg(t(g.phase==='night'?'ev_n':'ev_d')+' '+g.turn);await sg()}
 else if(a==='fin'){if(!confirm(t('sure')))return;g.status='finished';g.ended=Date.now();g.winner=E.victory(g.players,S.roles)||'manual';await sg();S.hist.unshift(g);S.game=null;location.hash='#/history';return}
 else if(a==='exp'){await exportBackup();return}
 else if(a==='rst'){if(!confirm(t('sure')))return;await DB.reset();localStorage.clear();location.hash='#/';location.reload();return}
 else return;re()});
document.addEventListener('input',e=>{if(e.target.dataset.a==='q'){S.q=e.target.value;fillRoles()}});
document.addEventListener('change',async e=>{const el=e.target,a=el.dataset.a,i=+el.dataset.i,d=S.d;
 if(a==='pn'){d.players[i]=el.value;sd();return re()}
 if(a==='preset'){if(el.value==='custom'){d.manual=true}else{d.preset=el.value;regen()}sd()}
 else if(a==='ru'){d.rules[el.dataset.id]=el.type==='checkbox'?el.checked:el.value;sd()}
 else if(a==='crole'){const p=S.game.players[i];p.role=el.value;lg(`${p.name}: ${t('ev_c')} ${rn(el.value)}`);await sg()}
 else if(a==='lang')return setLang(el.value);
 else if(a==='imp'){try{const f=el.files[0];await DB.restore(JSON.parse(await f.text()));location.hash='#/';location.reload()}catch(x){alert('Invalid backup')}return}
 else return;re()});
window.addEventListener('hashchange',view);
load().then(()=>{view();intro();backButton();if(!native&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})});
