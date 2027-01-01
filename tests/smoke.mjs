import fs from 'node:fs';
const h=fs.readFileSync('index.html','utf8')+fs.readFileSync('src/game.js','utf8');
const required=[
 'RIFTBOUND','ASHES OF THE NINTH WINTER','admin-check.js','© Ronee Medhi',
 'HRIMFELL','CINDERREACH','MISTMERE','STARFALL HOLLOW',
 'Winterfang','throwOrRecallAxe','companionArrow','BRIMJAW',
 'dodge','blockHeld','travelGate','bossWrap','touchBtns','lang'
];
for(const s of required)if(!h.includes(s))throw new Error('missing: '+s);
const banned=/God of War|Ragnarök|Ragnarok|Kratos|Atreus|Leviathan Axe|Marvel|Wakanda|Asgard|Avengers/i;
if(banned.test(h))throw new Error('copied IP term found');
console.log('smoke ok');
