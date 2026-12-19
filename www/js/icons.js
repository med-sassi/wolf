// Original vector artwork for every role (no emoji, no copied card art). Each icon is drawn in a 64x64 box.
const W='<path class="k" d="M10 8 24 22Q32 19 40 22L54 8 52 36Q47 54 32 58 17 54 12 36Z"/><path class="y" d="M17 33 28 36 18 40ZM47 33 36 36 46 40Z"/><path class="c" d="M32 46 28 51 36 51Z"/>';
const WH='M10 8 24 22Q32 19 40 22L54 8 52 36Q47 54 32 58 17 54 12 36Z';
const EYE='<path class="c o" d="M4 32Q32 6 60 32 32 58 4 32Z"/><circle class="k" cx="32" cy="32" r="12"/><circle class="y" cx="32" cy="32" r="6"/><circle class="k" cx="32" cy="32" r="3"/>';
const SH='<path class="c o" d="M32 5 54 13V32Q54 50 32 59 10 50 10 32V13Z"/>';
const ICONS={
villageois:'<path class="s" d="M32 58V24M18 10v14q0 9 14 9t14-9V10"/><path class="s" d="M32 24V6"/>',
voyante:EYE,
sorciere:'<path class="c o" d="M26 6h12v18l14 28q3 8-6 8H18q-9 0-6-8L26 24Z"/><path class="k" d="M19 44h26l7 12H12Z"/><circle class="y" cx="28" cy="49" r="2.5"/><circle class="y" cx="38" cy="53" r="2"/>',
chasseur:'<circle class="s" cx="32" cy="32" r="19"/><path class="s" d="M32 5v15M32 44v15M5 32h15M44 32h15"/><circle class="r" cx="32" cy="32" r="5"/>',
cupidon:'<path class="c o" d="M32 57 7 30Q1 18 13 11q13-4 19 9 6-13 19-9 12 7 6 19Z"/><path class="s" d="M5 59 59 5M59 5H45M59 5V19"/>',
'petite-fille':'<path class="k" d="M32 5a21 21 0 0 0-8 40l-5 14h26l-5-14A21 21 0 0 0 32 5Z"/><path class="c" d="M17 24Q32 10 47 24 32 38 17 24Z"/><circle class="y" cx="32" cy="24" r="6"/><circle class="k" cx="32" cy="24" r="2.5"/>',
voleur:'<circle class="c o" cx="20" cy="22" r="13"/><circle class="k" cx="20" cy="22" r="4"/><path class="s" d="M30 31 57 58M45 46l9-9M51 52l7-7"/>',
capitaine:'<path class="c o" d="M32 4 39 24 60 24 43 36 50 57 32 45 14 57 21 36 4 24 25 24Z"/><circle class="k" cx="32" cy="34" r="5"/>',
salvateur:SH+'<path class="k" d="M28 19h8v9h9v8h-9v9h-8v-9h-9v-8h9Z"/>',
protecteur:SH+'<path class="k" d="M32 17 37 28 49 28 39 35 43 47 32 40 21 47 25 35 15 28 27 28Z"/>',
ancien:'<circle class="c o" cx="32" cy="24" r="19"/><path class="k" d="M28 59 29 36 19 26 23 23 30 31V21H34V31L41 23 45 26 35 36 36 59Z"/>',
bouc:'<path class="s" d="M17 22Q3 10 8 3 27 5 25 25M47 22Q61 10 56 3 37 5 39 25"/><path class="c o" d="M18 24Q32 17 46 24L41 47 32 59 23 47Z"/><circle class="k" cx="26" cy="33" r="3"/><circle class="k" cx="38" cy="33" r="3"/><path class="s" d="M32 42v9"/>',
idiot:'<path class="c o" d="M8 44 11 9 24 27 32 6 40 27 53 9 56 44Z"/><circle class="y o" cx="11" cy="8" r="4"/><circle class="y o" cx="32" cy="5" r="4"/><circle class="y o" cx="53" cy="8" r="4"/><rect class="k" x="6" y="44" width="52" height="13" rx="4"/>',
soeurs:'<circle class="c o" cx="20" cy="22" r="10"/><circle class="c o" cx="44" cy="22" r="10"/><path class="k" d="M3 59Q3 39 20 37 36 39 36 59ZM28 59Q28 39 44 37 61 39 61 59Z"/>',
freres:'<circle class="c o" cx="32" cy="15" r="9"/><circle class="c o" cx="13" cy="27" r="9"/><circle class="c o" cx="51" cy="27" r="9"/><path class="k" d="M1 59Q1 39 13 38 26 39 26 59ZM38 59Q38 39 51 38 63 39 63 59ZM19 56Q19 31 32 30 45 31 45 56Z"/>',
renard:'<path class="k" d="M5 5 24 20Q32 18 40 20L59 5 54 36Q48 55 32 59 16 55 10 36Z"/><path class="c" d="M16 37Q32 29 48 37 44 55 32 59 20 55 16 37Z"/><circle class="y" cx="22" cy="30" r="3.5"/><circle class="y" cx="42" cy="30" r="3.5"/><circle class="k" cx="32" cy="51" r="3.5"/>',
chevalier:'<path class="c o" d="M32 3 39 14V42H25V14Z"/><path class="k" d="M13 42h38v7H13ZM28 49h8v11h-8Z"/><path class="r" d="M29 18l4 6-4 6z"/>',
montreur:'<ellipse class="k" cx="32" cy="43" rx="19" ry="14"/><ellipse class="k" cx="13" cy="23" rx="6" ry="8"/><ellipse class="k" cx="26" cy="12" rx="6" ry="8"/><ellipse class="k" cx="40" cy="12" rx="6" ry="8"/><ellipse class="k" cx="53" cy="23" rx="6" ry="8"/><path class="sc" d="M23 45q9-9 18 0"/>',
corbeau:'<path class="k" d="M3 23 20 18Q28 5 41 11 52 18 47 33L61 49 44 45Q38 59 22 55 11 47 14 34Z"/><path class="y" d="M3 23 17 25 8 31Z"/><circle class="c" cx="30" cy="22" r="3.5"/>',
'enfant-sauvage':'<circle class="c o" cx="32" cy="37" r="19"/><rect class="k" x="23" y="33" width="5" height="5"/><rect class="k" x="36" y="33" width="5" height="5"/><path class="s" d="M25 47q7 5 14 0"/><path class="k" d="M12 24Q7 6 23 7 24 20 12 24ZM52 24Q57 6 41 7 40 20 52 24ZM25 12Q32-1 39 12 32 19 25 12Z"/>',
comedien:'<path class="c o" d="M7 8Q32 2 57 8 60 40 32 59 4 40 7 8Z"/><path class="k" d="M15 24q7-7 14 0-7 5-14 0ZM35 24q7-7 14 0-7 5-14 0Z"/><path class="s" d="M19 39Q32 54 45 39"/>',
'chien-loup':'<path class="k" d="M11 34Q6 5 21 13 27 8 35 20L53 6 53 36Q48 56 32 59 16 56 11 34Z"/><path class="y" d="M17 33 28 36 18 40ZM47 33 36 36 46 40Z"/><path class="c" d="M32 46 28 51 36 51Z"/>',
ange:'<path class="c o" d="M30 24Q17 8 1 15 5 36 22 41 14 47 12 56 27 56 32 41ZM34 24Q47 8 63 15 59 36 42 41 50 47 52 56 37 56 32 41Z"/><ellipse class="s" cx="32" cy="9" rx="10" ry="3.5"/>',
flute:'<path class="c o" d="M5 52 45 12 52 19 12 59Z"/><circle class="k" cx="19" cy="42" r="2.5"/><circle class="k" cx="28" cy="33" r="2.5"/><circle class="k" cx="37" cy="24" r="2.5"/><path class="s" d="M52 35V14l8-2V30"/><circle class="k" cx="49" cy="37" r="4"/><circle class="k" cx="57" cy="32" r="4"/>',
'loup-garou':W,
'grand-mechant-loup':W+'<path class="c o" d="M19 47 23 58 28 51 32 60 36 51 41 58 45 47Z"/>',
infect:W+'<path class="g o" d="M53 38Q45 50 53 59 61 50 53 38Z"/>',
'loup-blanc':'<path class="c o" d="'+WH+'"/><path class="k" d="M17 33 28 36 18 40ZM47 33 36 36 46 40Z"/><path class="k" d="M32 46 28 51 36 51Z"/>',
'loup-noir':'<path class="k" d="'+WH+'"/><path class="r" d="M17 33 28 36 18 40ZM47 33 36 36 46 40Z"/><path class="c" d="M32 46 28 51 36 51Z"/><path class="sc" d="M26 56q6 4 12 0"/>',
'loup-bavard':'<g transform="translate(0 10) scale(.85)">'+W+'</g><path class="c o" d="M34 3h26v16H50l-7 7v-7h-9Z"/><path class="s" d="M40 11h14"/>',
'voyante-bavarde':'<g transform="translate(0 14) scale(.8)">'+EYE+'</g><path class="c o" d="M30 3h30v15H50l-7 7v-7H30Z"/><path class="s" d="M36 10h18"/>',
assassin:'<path class="c o" d="M32 2 41 36H23Z"/><path class="k" d="M16 36h32v7H16ZM29 43h6v12h-6Z"/><path class="r o" d="M32 56Q25 62 32 64 39 62 32 56Z"/>'
};
const PAL={village:['#dba02c','#2f8a80','#3b63ae','#c9542c','#7f9a3a','#cf6f93'],wolves:['#9e1218','#74101a','#86151f'],solo:['#6b2d96','#8e2f7a','#3a2f8f']};
const hash=s=>[...s].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);
export const bgFor=r=>{const p=PAL[r.team]||PAL.village;return p[hash(r.id)%p.length]};
/** Square card tile for a role object. */
export const tile=(r,px=56)=>`<svg class="tile" viewBox="0 0 64 64" width="${px}" height="${px}" role="img" aria-label="${r.names.en}"><rect x="1.5" y="1.5" width="61" height="61" rx="9" fill="${bgFor(r)}" stroke="#111" stroke-width="3"/><rect x="1.5" y="1.5" width="61" height="61" rx="9" filter="url(#grain)" opacity=".5"/><rect x="5.5" y="5.5" width="53" height="53" rx="6" fill="none" stroke="#f4ead2" stroke-opacity=".55" stroke-width=".8"/><g transform="translate(7 7) scale(.78)">${ICONS[r.id]||W}</g></svg>`;
/** Card back used for hidden roles: crescent moon over a claw swirl (original design). */
export const back=(px=56)=>`<svg class="tile" viewBox="0 0 64 64" width="${px}" height="${px}"><rect x="1.5" y="1.5" width="61" height="61" rx="9" fill="#14141a" stroke="#111" stroke-width="3"/><rect x="1.5" y="1.5" width="61" height="61" rx="9" filter="url(#grain)" opacity=".5"/><rect x="5.5" y="5.5" width="53" height="53" rx="6" fill="none" stroke="#c4161c" stroke-width="1"/><path d="M42 44A17 17 0 1 1 30 15 13 13 0 0 0 42 44Z" fill="#c4161c" stroke="#f4ead2" stroke-width="1.5"/><circle cx="43" cy="22" r="2.2" fill="#f4ead2"/><circle cx="48" cy="32" r="1.4" fill="#f4ead2"/></svg>`;
const UI={roles:'<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9h6M9 13h4"/>',presets:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',history:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',eye:'<path d="M2 12Q12 3 22 12 12 21 2 12Z"/><circle cx="12" cy="12" r="3"/>',flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',dice:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/>',play:'<path d="M7 4l13 8-13 8Z"/>',plus:'<path d="M12 5v14M5 12h14"/>'};
export const ico=(n,px=20)=>`<svg class="ico" viewBox="0 0 24 24" width="${px}" height="${px}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${UI[n]}</svg>`;
export{ICONS};
