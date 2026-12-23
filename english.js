const vocab=`cat|a small pet that purrs|🐈
dog|a pet that barks|🐕
hat|something you wear on your head|🧢
apple|a round fruit that grows on trees|🍎
rabbit|an animal with long ears that hops|🐇
moon|the round object that travels around Earth|🌙
sun|the star that gives Earth light and heat|☀️
frog|a jumping animal that begins life as a tadpole|🐸
boat|something that carries you across water|⛵
kite|a toy that flies on a string|🪁
tree|a tall plant with a wooden trunk|🌳
fish|an animal that swims using fins and breathes with gills|🐟
mouse|a small animal with whiskers and a thin tail|🐁
flower|the colorful part of a plant that can make seeds|🌸
horse|a large animal that people ride|🐴
house|a building where people live|🏠
book|pages joined together for reading|📖
bridge|a way to cross over a river or road|🌉
acorn|the seed of an oak tree
pond|a small body of still water
oak|a tree that grows acorns
stream|a small river
lonely|sad because you want company
company|someone to spend time with
branch|a woody arm of a tree
meadow|an open field of grass
garden|a place to grow plants
tiny|very small
enormous|very large
journey|a trip from one place to another
gentle|soft and careful
storm|weather with strong wind, rain or snow
curious|eager to learn about something
brave|ready to face something scary
prairie|a wide area of flat grassland
cyclone|a powerful storm with spinning winds
cellar|a room below ground
lumber|wood cut into boards for building
horizon|where the sky seems to meet the land
whirlwind|a fast spinning column of air
startled|suddenly surprised
glimpse|a very quick look
vanish|to disappear
fortunate|lucky
ancient|very old
cautious|careful to avoid danger
swift|very fast
discover|to find something for the first time
protect|to keep safe
exhausted|extremely tired
delighted|very happy
pebble|a small smooth stone
ridges|long raised lines on a surface
crease|a line left by a fold
bark|the outer covering of a tree trunk
sagged|bent down in the middle
downstream|in the direction water flows
prairies|wide areas of flat grassland
wizard|a person who does magic in stories
emerald|a bright green jewel
scarecrow|a figure used to keep birds away from crops
courage|the strength to face fear
wonderful|very good or amazing
adventure|an exciting experience
wonder|to think about something you want to know
stretched|reached across a distance
gray|a color between white and black
shelter|a safe place away from danger or bad weather
suddenly|quickly and without warning
direction|the way someone or something moves
clever|good at solving problems
tremble|to shake a little
pleasant|nice and enjoyable
whisper|to speak very quietly
splendid|especially fine or beautiful
gather|to bring things together
frightened|afraid
grateful|thankful
squirrel|a small animal with a bushy tail
kitten|a young cat`.split('\n').map(s=>s.split('|'))
const rules=`Nouns|A noun names a person, place, animal or thing.|Which word names an animal?|fox|jumps|soft
Nouns|A place can be a noun.|Which word names a place?|school|play|slowly
Verbs|An action verb tells what someone does.|What does the bird do in “The bird sings”?|sings|bird|the
Verbs|A verb can show movement.|Choose the action in “Jules runs home.”|runs|home|Jules
Adjectives|An adjective describes a noun.|Which word describes the cat in “a tiny cat”?|tiny|cat|a
Capital letters|Begin a sentence with a capital letter.|Which sentence starts correctly?|We play.|we play.|we Play.
Names|Start the name of a person with a capital letter.|Who has a name written correctly?|Alice|alice|alIce
Questions|Use a question mark when you ask something.|Which one asks a question correctly?|Can we go?|Can we go.|Can we go,
Plurals|Add s to most nouns to show more than one.|One book, two ___.|books|book|bookes
Pronouns|Use they instead of two names.|Mina and Jo play. ___ laugh.|They|He|She
Articles|Use an before a vowel sound.|She ate ___ apple.|an|a|many
Adverbs|An adverb can tell how an action happens.|The owl flew silently. How did it fly?|silently|owl|flew
Irregular verbs|The past tense of go is went.|Yesterday we ___ to the lake.|went|go|goed
Irregular verbs|The past tense of eat is ate.|Yesterday I ___ a pear.|ate|eated|eat
Contractions|An apostrophe shows letters left out.|Which means cannot?|can’t|cant|ca’nt
Plurals|Some plurals change the whole word.|One mouse, two ___.|mice|mouses|mouse
Commas|Commas separate items in a list.|Which list uses commas correctly?|red, blue, and gold|red blue and, gold|red blue, and gold
Agreement|A plural subject takes are.|The unicorns ___ in the garden.|are|is|am
Agreement|A singular subject like she takes an s on most present verbs.|Every morning she ___ to class.|walks|walk|walking
Future tense|Will plus a verb can show the future.|Tomorrow I ___ a kite.|will fly|flew|have flown
Possessives|Add apostrophe s to show one owner.|The tail belongs to one dragon. It is the ___ tail.|dragon’s|dragons’|dragons
Conjunctions|Because introduces a reason.|I wore boots ___ it was raining.|because|or|but
Compound sentences|Join two complete thoughts with a comma and a joining word.|Choose the complete compound sentence.|It rained, so we stayed in.|It rained we stayed in.|Because it rained.
Pronouns|Use I as part of the subject.|Alice and ___ read together.|I|me|my
Comparisons|Use better to compare two things.|This plan is ___ than mine.|better|gooder|best
Homophones|Their means belonging to them.|The twins packed ___ bags.|their|there|they’re
Tenses|Keep both actions in the past.|We opened the door and ___ inside.|stepped|step|will step
Adjectives|A describing word can tell which color.|The golden egg hatched. Which word describes the egg?|golden|hatched|egg
Contractions|It’s means it is.|___ time to read.|It’s|Its|Its’
Plural possessives|Add an apostrophe after the s for several owners.|The nest belongs to two birds. It is the ___ nest.|birds’|bird’s|birds`.split('\n').map(x=>x.split('|'))
function english(){
 show(hero('English Academy · Free practice','The word tree','Listen, build sentences and collect new words.',linksFor([1,2,3,4,9])+btn('My words · '+(p.collection||[]).length,'wordBank()','primary'))+'<div class=grid>'+tile('Aa','Letters','Look and listen','start(1)',0)+tile('📚','Vocabulary','Pictures and meanings','vMenu()',1)+tile('✍️','Grammar','Learn the rules','grammar()',2)+tile('🐝','Spelling','Listen and type','spell()',3)+'</div>','Choose letters, vocabulary, grammar or spelling.')
}
function grammar(){
 show('<div class=box><h2>Grammar workshop</h2>'+btn('Sentence builder','arrange()','gold')+'<div class=grid>'+['First words','Grade 1','Grade 2','Grade 3'].map((t,i)=>tile('✦',t,['Nouns and verbs','Sentences','Word forms','Agreement and more'][i],'ruleSet('+i+')',i)).join('')+'</div></div>')
}
function ruleSet(i){
 let a=rules.slice([0,5,11,17][i],[5,11,17,30][i])
 show('<div class=box><h2>Grammar guide</h2>'+btn('Practice five','ruleQuiz('+i+')','primary')+a.map(([t,r])=>'<p class=hint><b>'+t+'</b> · '+r+' '+btn('🔊','say(this.parentNode.textContent)')+'</p>').join('')+'</div>')
}
function ruleQuiz(i){drill(rules.slice([0,5,11,17][i],[5,11,17,30][i]).map(([t,r,q,a,...o])=>({key:'g:'+q,prompt:q,answer:a,others:o,why:r,clue:t})),'grammar()','Grammar')}
function dictionary(){return [...(p.custom||[]),...vocab]}
function lookup(w){let a=dictionary();return a.find(x=>x[0]===w)||a.find(x=>x[0]===w.replace(/s$/,''))}
function collect(w){if(!(p.collection??=[]).includes(w))p.collection.push(w);save()}
function vMenu(){
 let today=vocab[Math.floor(Date.now()/86400000)%(p.track?vocab.length:18)]
 show(hero('Word of the day',today[0],today[1],btn('🔊 Listen',"say('"+today[0]+"')",'primary'))+'<div class=grid>'+tile('🔎','Word detective','Opposites, word parts and clues','wordQuest()',4)+['Pictures','Grade 1','Grade 2','Grade 3','My words'].map((t,i)=>tile(['🐈','🌿','⛵','🔎','⭐'][i],t,'Learn and practice','wordBank('+i+')',i)).join('')+'</div>')
}
function bank(i){return i===4?[...new Set([...(p.collection||[]),...(p.custom||[]).map(x=>x[0])])].map(w=>[w,lookup(w)?.[1]||'']):vocab.slice([0,18,34,50][i],[18,34,50,vocab.length][i])}
function wordBank(i=4){
 let a=bank(i)
 show('<div class=box><h2>'+(i===4?'My words':'Word cards')+'</h2><div class=row>'+btn('Vocabulary','vMenu()')+(a.some(x=>x[1])?btn('Practice','vQuiz('+i+')','primary'):'')+'</div><p>Tap a word to hear it. Save words from any story. Family can add a missing meaning.</p><div class=grid>'+a.map(([w,d,pic])=>'<div class=hint><h3>'+(pic||'')+btn(esc(w),'say(this.textContent)')+'</h3>'+esc(d||'No definition yet')+'</div>').join('')+'</div></div>')
}
function vQuiz(i){
 drill(bank(i).filter(x=>x[1]).map(([w,d,pic])=>({key:'v:'+w,prompt:pic?'Find the '+w:'Which word means “'+d+'”?',clue:pic||'',answer:w,others:shuffle(vocab.filter(x=>x[0]!==w&&x[1]!==d)).slice(0,2).map(x=>x[0]),why:w+' means '+d+'.'})),'vMenu()','Vocabulary')
}
let spelling
function spell(){let a=bank(4);spelling=pick(a.length?a:vocab.slice(0,p.track?50:18))[0];show('<div class="box center"><h2>Spell the word</h2>'+btn('🔊 Hear it','say(spelling)')+' <input autocomplete=off spellcheck=false id=entry aria-label="Spell the word"> '+btn('Check','checkSpell(this)','primary')+'<div id=feedback></div>'+btn('Next word','spell()')+'</div>',spelling)}
function checkSpell(b){let ok=$('entry').value.trim().toLowerCase()===spelling;record('v:spell:'+spelling,ok&&!b.dataset.tried);b.dataset.tried=1;if(ok)b.disabled=true;save();$('feedback').textContent=ok?'Correct!':'Try again. It starts with '+spelling[0]+'.'}
function wordList(i){
 let x=db[i]
 show('<div class=box><h2>'+esc(x.name)+' · School words</h2><p>One word or phrase per line. Add a slash and a meaning to include it in quizzes. Words without meanings are available for spelling.</p><textarea id=custom rows=10 placeholder="glide / move smoothly">'+esc((x.custom||[]).map(([w,d])=>w+' / '+d).join('\n'))+'</textarea><p>Collected while reading · '+esc((x.collection||[]).join(', '))+'</p>'+btn('Save list','storeWords('+i+')','primary')+' '+btn('Cancel','manage()')+'</div>')
}
function storeWords(i){db[i].custom=$('custom').value.split('\n').map(x=>{let [w,...d]=x.split('/');return [w.trim().toLowerCase(),d.join('/').trim()]}).filter(x=>x[0]);save();manage()}
const buildLines=['The tiny cat sleeps.','My dog likes apples.','We swim in summer.','Three unicorns are playing outside.','Bolt hid behind the tree.','Yesterday we visited the library.','When it rains, we read indoors.','I brought a coat because it was cold.','The silver moon rose above the hills.','Tomorrow my family will visit the lake.']
let sentenceGame
function arrange(){
 let line=pick(buildLines.slice(p.track?3:0,p.track?10:4)),words=line.split(' ')
 sentenceGame={line,words,placed:[],miss:false}
 show('<div class="box center"><div class=tag>Sentence builder</div><h2>Put the words in order</h2>'+btn('🔊 Hear the sentence','say(sentenceGame.line)')+'<p id=built class=hint>Choose the first word.</p><div class=row>'+shuffle(words).map(w=>btn(esc(w),'placeWord(this)','gold',w)).join('')+'</div><div id=feedback></div><div id=next></div></div>',p.track?'':line)
}
function placeWord(b){
 let r=sentenceGame
 if(b.textContent!==r.words[r.placed.length]){r.miss=true;say(r.line);$('feedback').textContent='Listen again. Which word comes next?';return}
 r.placed.push(b.textContent);b.disabled=true;$('built').textContent=r.placed.join(' ');$('feedback').textContent=''
 if(r.placed.length===r.words.length){record('g:'+r.line,!r.miss);save();$('feedback').textContent='You built a sentence!';$('next').innerHTML=btn('Next sentence','arrange()','primary')}
}
const puzzles=[
['Which word means the same as huge?','enormous','tiny','slow','Huge and enormous both mean very big.'],
['Which word means the opposite of tiny?','enormous','little','small','Tiny is small. Enormous is very big.'],
['Which word means the same as fast?','swift','heavy','hidden','A swift runner moves quickly.'],
['Which word means the opposite of ancient?','new','old','early','Ancient things are very old.'],
['Which word means the same as afraid?','frightened','excited','lonely','A frightened animal feels afraid.'],
['Which word means the opposite of whisper?','shout','murmur','speak softly','A shout is loud. A whisper is quiet.'],
['Pip could barely keep his eyes open after the hike. He felt ___.','exhausted','curious','loud','His sleepy eyes tell us he was very tired.'],
['Prism had only a second to see the bird. She caught a ___ of it.','glimpse','garden','storm','A glimpse is a quick look.'],
['Bolt went slowly on the icy path. He was being ___.','cautious','careless','swift','Walking slowly helped him avoid slipping.'],
['The boat floated with the river, so it moved ___.','downstream','uphill','upstream','Downstream follows the flow of water.'],
['Which word means to read again?','reread','unread','reader','The prefix re- can mean again.'],
['Which word means full of hope?','hopeful','hopeless','hoping','The ending -ful means full of.'],
['Which word means without fear?','fearless','fearful','fearsome','The ending -less means without.'],
['Choose the word that fits. I can ___ the waves from here.','see','sea','seen','See is an action. The sea is water.'],
['Which word means the opposite of happy?','unhappy','happier','happily','The prefix un- can mean not.']]
function wordQuest(){drill(puzzles.map(([prompt,answer,b,c,why])=>({prompt,answer,others:[b,c],why,key:'v:'+prompt})),'vMenu()','Word detective')}



