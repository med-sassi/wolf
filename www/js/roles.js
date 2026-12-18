// Built-in role database. src: official (base game) | expansion (official extension, edition mapping to be verified) | community (variant, NOT official).
// prio: night wake-up order (null = never wakes). first: only wakes on night 1. uses: 0 = unlimited/passive. min: required copies (2 sisters, 3 brothers).
const B='Thiercelieux (base)',X='Official expansions',C='Community variant';
const R=(id,fr,en,ar,team,cat,src,prio,uses,ic,desc,x={})=>({id,names:{fr,en,ar},team,cat,src,exp:x.exp||(src==='official'?B:src==='expansion'?X:C),prio,uses,ic,desc,
 first:!!x.first,day:!!x.day,passive:!!x.passive,min:x.min||1,death:x.death||'',alt:x.alt||[],wolf:team==='wolves'||!!x.wolf,builtin:true});
export const ROLES=[
R('villageois','Villageois','Villager','القروي','village','basic','official',null,0,'🧑‍🌾','No power. Finds the wolves through discussion and the vote.',{passive:1}),
R('voyante','Voyante','Seer','العرّافة','village','investigator','official',20,0,'🔮','Each night secretly learns the true role of one player.'),
R('sorciere','Sorcière','Witch','الساحرة','village','support','official',40,2,'🧪','Owns one healing potion and one poison, each usable once in the game.'),
R('chasseur','Chasseur','Hunter','الصياد','village','revenge','official',null,1,'🏹','When eliminated, immediately shoots one player who dies too.',{death:'Shoots one player on death'}),
R('cupidon','Cupidon','Cupid','كيوبيد','village','linker','official',2,1,'💘','On the first night links two players as lovers; if one dies, the other dies of grief.',{first:1}),
R('petite-fille','Petite Fille','Little Girl','الفتاة الصغيرة','village','passive','official',null,0,'👧','May secretly peek at the wolves during their turn, at the risk of being caught.',{passive:1}),
R('voleur','Voleur','Thief','اللص','village','transform','official',1,1,'🗝️','On the first night may swap his card with one of two unused role cards.',{first:1}),
R('capitaine','Capitaine','Captain','القائد','village','day','official',null,0,'🎖️','Elected by the village; his vote counts double and he names his successor on death.',{day:1,passive:1}),
R('salvateur','Salvateur','Savior','الحامي','village','protector','expansion',10,0,'🛡️','Protects one player each night from the wolves; cannot protect the same player two nights in a row.',{alt:['Protecteur']}),
R('ancien','Ancien','Elder','الشيخ','village','passive','expansion',null,0,'👴','Survives the first wolf attack. If the village kills him, villagers lose their powers.',{passive:1}),
R('bouc','Bouc Émissaire','Scapegoat','كبش الفداء','village','day','expansion',null,0,'🐐','If the vote ends in a tie, he is eliminated.',{passive:1,day:1}),
R('idiot','Idiot du Village','Village Idiot','أحمق القرية','village','day','expansion',null,0,'🤪','If voted out he survives, but can no longer vote.',{passive:1,day:1}),
R('soeurs','Sœurs','Two Sisters','الأختان','village','passive','expansion',4,0,'👭','Two players who wake together on the first night and know each other.',{first:1,min:2}),
R('freres','Frères','Three Brothers','الإخوة الثلاثة','village','passive','expansion',4,0,'👬','Three players who wake together on the first night and know each other.',{first:1,min:3}),
R('renard','Renard','Fox','الثعلب','village','investigator','expansion',25,0,'🦊','Each night points at a player; learns if that player or a neighbour is a wolf, and loses the power if none is.'),
R('chevalier','Chevalier à l\'Épée Rouillée','Rusty Sword Knight','الفارس ذو السيف الصدئ','village','revenge','expansion',null,0,'🗡️','If killed by the wolves, the first wolf to his left dies the next night.',{passive:1,death:'Wolf to his left dies next night'}),
R('montreur','Montreur d\'Ours','Bear Tamer','مروّض الدب','village','passive','expansion',null,0,'🐻','The moderator growls each morning when a neighbour of the Bear Tamer is a wolf.',{passive:1}),
R('corbeau','Corbeau','Raven','الغراب','village','support','expansion',60,0,'🐦‍⬛','Each night marks a player who starts the vote with two extra votes.',{day:1}),
R('enfant-sauvage','Enfant Sauvage','Wild Child','الطفل المتوحّش','village','transform','expansion',3,1,'🧒','Chooses a role model on the first night; becomes a wolf if the model dies.',{first:1}),
R('comedien','Comédien','Comedian','الممثل','village','support','expansion',6,0,'🎭','Each night may use a different power from a small set of face-up role cards.'),
R('chien-loup','Chien-Loup','Dog-Wolf','الكلب-الذئب','village','transform','expansion',5,1,'🐕','On the first night chooses to play as a villager or as a werewolf.',{first:1}),
R('ange','Ange','Angel','الملاك','solo','independent','expansion',null,0,'😇','Wins alone if eliminated by the vote in the very first round.',{passive:1}),
R('flute','Joueur de Flûte','Pied Piper','عازف الناي','solo','independent','expansion',50,0,'🪈','Enchants two players each night; wins when every living player is enchanted.'),
R('loup-garou','Loup-Garou','Werewolf','المستذئب','wolves','basic','official',30,0,'🐺','Wakes with the pack each night and agrees on one victim.'),
R('grand-mechant-loup','Grand Méchant Loup','Big Bad Wolf','الذئب الكبير الشرير','wolves','killer','expansion',34,0,'😈','While no wolf has died, devours a second victim each night.'),
R('infect','Infect Père des Loups','Infect Father of Wolves','أبو الذئاب المُعدي','wolves','transform','expansion',33,1,'🧬','Once per game, instead of killing the victim, turns them into a wolf.',{alt:['Père des Loups']}),
R('loup-blanc','Loup Blanc','White Werewolf','الذئب الأبيض','solo','killer','expansion',36,0,'🤍','Plays with the wolves but wins alone; every other night may kill a wolf.',{wolf:1}),
R('protecteur','Protecteur','Protector (self-protect)','الحارس','village','protector','community',10,0,'🔰','Table variant of the Savior who may also protect himself. Agree this rule before play.'),
R('voyante-bavarde','Voyante Bavarde','Chatty Seer','العرّافة الثرثارة','village','investigator','community',20,0,'🗣️','Seer variant who must pass what she saw to the village in a pre-agreed code during the day.'),
R('loup-bavard','Loup Bavard','Talkative Wolf','الذئب الثرثار','wolves','day','community',null,0,'📢','Werewolf who is given a secret word each game and must work it into the day discussion.',{passive:1,day:1}),
R('loup-noir','Loup-Garou Noir','Black Werewolf','المستذئب الأسود','wolves','transform','community',33,1,'🖤','Variant: once per game turns the wolves\' victim into a wolf instead of killing them.'),
R('assassin','Assassin','Assassin','القاتل','solo','killer','community',45,0,'🔪','Independent killer who murders one player each night and wins as the last survivor.')
];
