let demo=false
const theme=x=>x.theme||(x.track?'unicorn':'spark')
const companions=['unicorn','spark','gold','mint'],names=['Prism the unicorn','Bolt the storm griffin','Sunny the dragon','Sage the scholar']
function hero(k,t,d,b=''){return '<div class=hero><section><div class=tag>'+k+'</div><h1>'+t+'</h1><p>'+d+'</p><div class=row>'+b+'</div></section><img src="'+(p?theme(p):'gold')+'.png" alt=""></div>'}
function profiles(){
 demo=false;p=null
 show(hero('EverQuest Academy  •  0.4','Who’s playing?','Choose your explorer or start a new adventure.',btn('＋ Create profile','create()','primary')+btn('Try Demo','tryDemo(1)','gold'))+
 '<div class=grid>'+db.map((x,i)=>btn('<img src='+theme(x)+'.png alt=""><div><h3>'+esc(x.name)+'</h3>'+tracks[x.track]+' · ★ '+x.stars+'</div>','enter('+i+')','profile')).join('')+'</div>')
}
function tryDemo(t,i){demo=true;p=i==null?{name:'Explorer',stars:0,pet:2,track:t,skills:{},pages:{},reading:{}}:structuredClone(db[i]);home()}
function gain(n){p.energy=(p.energy||0)+n}
function home(){
 let n=Math.floor((p.reading[day()]||0)/60)
 show('<div class=village>'+[['Math Tower','subjects(0)','tower'],['Library','library()','lib'],['Japanese','subjects(1)','jp'],['English','english()','abc']].map(([t,f,c])=>btn('<span>'+t+'</span>',f,'place '+c,t)).join('')+
 btn('<img src='+(p.buddy||theme(p))+'.png alt=""><span>🥚 '+Math.min(3,Math.floor((p.energy||0)/10))+' / 3 hatched</span>','nest()','mascot','Mystery eggs')+
 '<div class=quest><strong>'+esc(p.name)+'</strong><div>'+(readingGoal(p)?n+' / '+readingGoal(p)+' min read':n+' min read')+'</div>'+btn('Daily quests','dashboard()','gold','Daily quests')+' '+btn('Open Library','library()','primary','Open library')+'</div></div>',p.track?'':'Choose the tree house for letters, or the pink trees for Japanese.')
 document.body.classList.add('world')
}
function subjects(j){show(hero('Lessons & free practice',j?'Sakura Village':'Math Tower',j?'Listen to each sound, then find its symbol.':'Count apples or build groups of numbers.',j?linksFor([6,7,8]):linksFor([0]))+'<div class=grid>'+(j?tile('あ','Hiragana','46 symbols','start(3)',3)+tile('ア','Katakana','46 symbols','start(4)',2)+tile('山','Kanji','Grades 1 to 3 · 440 characters','garden(0)',0):tile('🍎','Counting','1 to 10','start(2)',0)+tile('✖️','Multiplication','Tables 1 to 12','math()',1))+'</div>',j?'Choose Hiragana, Katakana or Kanji.':'Choose counting or multiplication.')}
function nest(){
 let e=p.energy||0,first=theme(p)
 let order=[first,...companions.filter(x=>x!==first).sort((a,b)=>a=== (first==='unicorn'?'mint':'gold')?-1:b===(first==='unicorn'?'mint':'gold')?1:0)]
 show(hero('Companion collection',e>=30?'Everyone hatched!':(10-e%10)+' stars to hatch','Pass lesson tests to earn stars. Each new star warms your egg. Free practice and timers do not earn rewards.')+'<div class=grid>'+order.map((a,i)=>e>=10*i?btn('<img src='+a+'.png alt=""><br>'+names[companions.indexOf(a)]+(p.buddy===a?' ✓':''),"p.buddy='"+a+"';save();home()",'friend'):tile('🥚','Mystery egg',10*i-e+' more stars','say(\'Pass a lesson test to hatch this egg.\')',i)).join('')+'</div>')
}
function manage(){
 show('<div class=box><h2>Manage profiles</h2><p>Preview uses a temporary copy. Changes in Demo Mode disappear when you exit.</p>'+db.map((x,i)=>'<div class="row hint"><b>'+esc(x.name)+' · '+tracks[x.track]+'</b>'+btn('Preview','tryDemo(0,'+i+')')+btn('Lesson controls','gate('+i+')','primary')+btn('Word list','wordList('+i+')')+btn('Edit or reset','edit('+i+')','gold')+'</div>').join('')+btn('Back','family()')+'</div>')
}
function edit(i){
 let x=db[i]
 show('<div class=box><h2>'+esc(x.name)+'</h2><label>Name <input id=nickname maxlength=20 value="'+esc(x.name)+'"></label><label>Path <select id=path>'+tracks.map((v,n)=>'<option '+(n===x.track?'selected':'')+'>'+v+'</option>').join('')+'</select></label><label>World <select id=world>'+['Unicorn kingdom','Creature trainers'].map((v,n)=>'<option '+(n===Number(theme(x)==='spark')?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'+btn('Save changes','updateProfile('+i+')','primary')+' '+btn('Cancel','manage()')+'<hr><h3>Reset only this explorer</h3><p>These changes cannot be undone. Export a backup from Family first.</p><select id=scope>'+['All progress and rewards','Learning results','Math','English','Japanese','Reading minutes and bookmarks','All rewards and eggs','Delete this profile'].map(s=>'<option>'+s+'</option>').join('')+'</select><p></p><label>'+(localStorage.getItem('parent-v2')?'Parent PIN':'First use · Create a parent PIN')+' <input type=password inputmode=numeric id=pin placeholder="4 to 12 digits"></label>'+(!localStorage.getItem('parent-v2')?'<label>Repeat PIN <input type=password id=repeat></label>':'')+btn('Review reset','resetOne('+i+')','gold')+'<p role=status id=statusLine></p></div>')
}
function updateProfile(i){let x=db[i];x.name=$('nickname').value.trim()||x.name;x.track=$('path').selectedIndex;let t=['unicorn','spark'][$('world').selectedIndex];if(theme(x)!==t)delete x.buddy;x.theme=t;save();manage()}
async function resetOne(i){
 let x=db[i],s=$('scope').selectedIndex,line=$('statusLine'),code=$('pin').value,old=localStorage.getItem('parent-v2'),salt=old?.split('.')[0]||crypto.randomUUID()
 if(!/^\d{4,12}$/.test(code)||(!old&&code!==$('repeat').value)){line.textContent='Enter a matching 4 to 12 digit PIN.';return}
 let enc=new TextEncoder(),k=await crypto.subtle.importKey('raw',enc.encode(code),'PBKDF2',false,['deriveBits'])
 let hash=salt+'.'+btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:600000,hash:'SHA-256'},k,256))))
 if(!line.isConnected||demo||db[i]!==x||$('scope').selectedIndex!==s)return
 if(old&&hash!==old){line.textContent='Incorrect PIN.';return}
 if(!confirm(x.name+' — '+$('scope').selectedOptions[0].text+'? This cannot be undone.'))return
 localStorage.setItem('parent-v2',hash)
 resetCourses(x,s);if(s===7)db.splice(i,1)
 if(s<2){x.skills={};x.review={}};if(s===0||s===3){x.collection=[];x.custom=[]}
 if(s>=2&&s<=4)for(let k in x.skills)if(['','','02','1vg','34k'][s].includes(k[0])){delete x.skills[k];if(x.review)delete x.review[k]}
 if(s===0||s===5){x.stats={};x.reading={};x.pages={};delete x.last;delete x.finished}
 if(s===0||s===6){x.stars=x.energy=0;delete x.buddy}
 p=null;save();manage()
}

const shelf=[
 [14838,'The Tale of Peter Rabbit','🐇','Once upon a time'],
 [55,'The Wonderful Wizard of Oz','🌪️','Dorothy lived'],
 [14837,'The Tale of Tom Kitten','🐈','Once upon a time'],
 [11,'Alice’s Adventures in Wonderland','🕰️','Alice was beginning'],
 [14848,'The Story of Miss Moppet','🐁','This is a Pussy'],
 [14814,'Jemima Puddle-Duck','🦆','What a funny sight'],
 [14872,'Squirrel Nutkin','🐿️','This is a Tale'],
 [14877,'Ginger and Pickles','🐾','Once upon a time'],
 [113,'The Secret Garden','🌹','When Mary Lennox'],
 [16,'Peter Pan','🧚','All children, except'],
 [236,'The Jungle Book','🐅','Now Rann']
]
for(let [id,title,art,first] of shelf){
 let body=texts[id].split(/\*\*\* END OF /)[0].replace(/\r/g,'').replace(/\[Illustration[^\]]*\]/gi,'').replaceAll('|',' ')
 body=body.slice(Math.max(0,body.indexOf(first))).replace(/\n{2,}/g,'¶').replace(/\s+/g,' ').replaceAll('¶','\n\n').trim()
 let pages=[],limit=id>1000?310:630
 while(body){let end=body.length
 if(end>limit){let i=body.slice(limit-130,limit+110).search(/[.!?][”’"]?\s/);end=i<0?body.indexOf(' ',limit):limit-130+i+1;if(end<1)end=limit;if(/[”’"]/.test(body[end]))end++}
 pages.push(art+'|'+body.slice(0,end).trim());body=body.slice(end).trim()}
 books.push([title,art,...pages])
}
function library(more=false){
 let ids=books.map((_,i)=>i).filter(i=>more?i>=3:i<5||p.shelf?.includes(i))
 let last=p.last,minutes=Math.floor((p.reading[day()]||0)/60)
 show('<div class=box><div class=tag>Enchanted Library · '+mins(p)+'</div><h2>'+(more?'Get More Books':'My bookshelf')+'</h2>'+(readingGoal(p)?'<progress value='+minutes+' max='+readingGoal(p)+'></progress>':'')+'<p>'+(more?'These text editions are included offline. Some older stories contain dated language and stereotypes. Preview them together.':'Pick a story or time a book from home.')+'</p><div class=row>'+btn(more?'My bookshelf':'Get More Books',more?'library()':'library(true)','primary')+(more?'':linksFor([5])+btn('Paper book timer','reader(-1)','gold')+(books[last]?btn('Continue · '+esc(books[last][0]),'reader('+last+')') :''))+'</div></div><div class=grid>'+ids.map(i=>{
 let [title,icon,...pages]=books[i],owned=i<5||p.shelf?.includes(i)
 return tile(icon,title,(more?(owned?'Read now':'＋ Add to shelf'):(p.finished?.[i]?'Finished · Read again':'Page '+((p.pages[i]||0)+1)))+' · '+pages.length+' pages',owned?'reader('+i+')':'addBook('+i+')',i)
 }).join('')+'</div><div class=box><details><summary>Project Gutenberg · Authors, original texts and licenses</summary><p>These ebooks are for use at no cost in the United States. Check local copyright laws elsewhere. The reader reflows the stories. Open a title below for its complete original text and license.</p>'+shelf.map(([id,t])=>'<details><summary>'+t+' · '+esc(texts[id].match(/Author: (.+)/)?.[1]||'')+'</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(texts[id])+'</pre></details>').join('')+'</details></div>')
}
function addBook(i){(p.shelf??=[]).push(i);save();library()}
window.speechSynthesis?.getVoices();profiles()
function validProfile(x){
 let integer=n=>Number.isSafeInteger(n)&&n>=0
 let counts=v=>v&&typeof v==='object'&&Object.values(v).every(integer)
 return x&&typeof x.name==='string'&&integer(x.pet)&&x.pet<6&&[0,1].includes(x.track)&&integer(x.stars)&&counts(x.reading)&&counts(x.skills)&&counts(x.pages)&&Object.entries(x.pages).every(([i,j])=>books[i]&&j<books[i].length-2)&&(!x.theme||companions.includes(x.theme))&&(!x.buddy||companions.includes(x.buddy))&&(!x.energy||integer(x.energy))&&(!x.last||integer(x.last))&&(!x.shelf||Array.isArray(x.shelf))
}

