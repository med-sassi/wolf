// Role database (12 roles). src: official (base game) | expansion (official extension; exact edition mapping to be verified) | community (variant, never official).
// prio: night wake-up order (null = never wakes). first: only wakes on night 1. uses: 0 = unlimited/passive. min: required copies.
const B='Thiercelieux (base)',X='Official expansions',C='Community variant';
const R=(id,fr,en,ar,team,cat,src,prio,uses,desc,x={})=>({id,names:{fr,en,ar},team,cat,src,exp:x.exp||(src==='official'?B:src==='expansion'?X:C),prio,uses,desc,
 first:!!x.first,day:!!x.day,passive:!!x.passive,min:x.min||1,death:x.death||'',alt:x.alt||[],wolf:team==='wolves'||!!x.wolf,builtin:true});
export const ROLES=[
R('villageois','Villageois','Villager','القروي','village','basic','official',null,0,'No power. Finds the wolves through discussion and the vote.',{passive:1}),
R('voyante','Voyante','Seer','العرّافة','village','investigator','official',20,0,'Each night secretly learns the true role of one player.'),
R('sorciere','Sorcière','Witch','الساحرة','village','support','official',40,2,'Owns one healing potion and one poison, each usable once in the game.'),
R('chasseur','Chasseur','Hunter','الصياد','village','revenge','official',null,1,'When eliminated, immediately shoots one player who dies too.',{death:'Shoots one player on death'}),
R('ancien','Ancien','Elder','الشيخ','village','passive','expansion',null,0,'Survives the first wolf attack. If the village kills him, villagers lose their powers.',{passive:1}),
R('salvateur','Salvateur','Savior','الحامي','village','protector','expansion',10,0,'Protects one player each night from the wolves; cannot protect the same player two nights in a row.',{alt:['Protecteur']}),
R('enfant-sauvage','Enfant Sauvage','Wild Child','الطفل المتوحّش','village','transform','expansion',3,1,'Chooses a role model on the first night; becomes a wolf if the model dies.',{first:1}),
R('comedien','Comédien','Comedian','الممثل','village','support','expansion',6,0,'Each night may use a different power from a small set of face-up role cards.'),
R('flute','Joueur de Flûte','Pied Piper','عازف الناي','solo','independent','expansion',50,0,'Enchants two players each night; wins when every living player is enchanted.'),
R('loup-garou','Loup-Garou','Werewolf','المستذئب','wolves','basic','official',30,0,'Wakes with the pack each night and agrees on one victim.'),
R('grand-mechant-loup','Grand Méchant Loup','Big Bad Wolf','الذئب الكبير الشرير','wolves','killer','expansion',34,0,'While no wolf has died, devours a second victim each night.'),
R('infect','Infect Père des Loups','Infect Father of Wolves','أبو الذئاب المُعدي','wolves','transform','expansion',33,1,'Once per game, instead of killing the victim, turns them into a wolf.',{alt:['Père des Loups']})
];
