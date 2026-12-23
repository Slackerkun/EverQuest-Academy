let lessonState=null
const result=(x,l)=>x.results?.[l.id]||{}
const passed=(x,l)=>!!result(x,l).pass
function openFor(x,l){
 let list=courses[l.c].list,i=list.indexOf(l)
 return i===0||passed(x,l)||passed(x,list[i-1])||x.unlock?.includes(l.id)||x.tasks?.includes(l.id)
}
function goal(x,l){return l.exam?85:x.target||80}
function wallet(x){return '★ '+x.stars+' stars · '+(x.coins||0)+' coins · '+(x.tickets||0)+' tickets'}
function linksFor(ids){return ids.map(i=>btn(courses[i].name+' lessons','pathway('+i+')','primary')).join(' ')}
function callLesson(l,caption,practice=false,cls='primary'){return btn(caption,"lesson('"+l.id+"',"+practice+")",cls)}
function dashboard(){
 let assignments=(p.tasks||[]).map(id=>byId[id]).filter(Boolean)
 show('<div class=box><div class=tag>Daily quests · '+esc(p.name)+'</div><h2>Choose a lesson</h2><p>'+wallet(p)+'</p><p>Practice any skill for free. Pass a test to earn rewards. Improve a score to earn the difference.</p>'+
 (assignments.length?'<h3>Assigned by family</h3><div class=row>'+assignments.map(l=>callLesson(l,(passed(p,l)?'✓ ':'')+esc(l.title))).join('')+'</div><br>':'')+
 '<div class=row>'+btn('Reading · '+mins(p),'library()','gold')+btn('My report','myReport()')+'</div></div><div class=grid>'+courses.map(({name,index,list})=>{
 let ready=list.find(l=>openFor(p,l)&&!passed(p,l)),total=list.filter(l=>passed(p,l)).length
 return tile(icons[index],name,total+' / '+list.length+' passed · '+(ready?.title||'Complete'),'pathway('+index+')',index)
 }).join('')+'</div>',p.track?'':'Choose a subject. Pass a lesson test to earn stars.')
}
function pathway(c){
 let list=courses[c].list
 show('<div class=box><div class=tag>Lesson path</div><h2>'+courses[c].name+'</h2><p>Tests unlock in order. Practice any lesson without changing your score.</p><div class=row>'+btn('All subjects','dashboard()')+(c===5?btn('Open library','library()','gold'):c===0?btn('Find my starting level','placement()','gold'):'')+'</div><div class=road>'+list.map((l,i)=>{
 let r=result(p,l),ok=openFor(p,l),status=r.pass?'✓ Passed · '+r.best+'%':!ok?'🔒 Locked':r.attempts?'Review · '+r.last+'%':'Ready'
 return '<section class="'+(r.pass?'complete':ok?'ready':'locked')+'"><div><small>'+(l.level?'Level '+l.level+' · ':'')+status+'</small><h3>'+esc(l.title)+'</h3></div><div class=row>'+(!l.exam?callLesson(l,'Practice',true,''):'')+(ok?callLesson(l,r.pass?'Retake':l.exam?'Exam':'Start'):'')+'</div></section>'
 }).join('')+'</div></div>')
}
function lesson(id,practice=false){
 let l=byId[id];if(!l||(!practice&&!openFor(p,l))||(practice&&l.exam))return
 if(l.c===5&&!practice&&readingGoal(p)*60>(p.reading[day()]||0))return show(hero('Reading goal','Read before your test','Today · '+mins(p)+'. Use the library timer, then return here to take the comprehension test.',btn('Open Library','library()','primary')+(l.exam?'':callLesson(l,'Practice',true,'gold'))));let r=result(p,l),remedy=!practice&&r.attempts&&!r.lastPass?r.errors||[]:[]
 lessonState={owner:p,l,practice,remedy}
 let content=l.exam?'<h3>Review these skills</h3>'+l.exam.map(a=>'<details><summary>'+esc(a.title)+'</summary><p class=lines>'+esc(a.teach)+'<br>'+esc(a.model)+'</p></details>').join(''):
 '<p class=lines id=rule>'+esc(l.teach)+'</p>'+(!l.passage?btn('🔊 Explain',"say(document.getElementById('rule').innerText)"):'')+
 '<div class=hint><h3>'+(l.passage?'Read the passage':'Watch how it works')+'</h3>'+(l.rows?'<div class=row>'+l.rows.map(([a,b])=>btn(esc(a),"say(this.textContent,'"+l.lang+"')")+' '+esc(b)).join(' ')+'</div>':'<div class=lines>'+esc(l.model)+'</div>')+
 (l.c===0?lab(l):'')+'</div>'+
 '<details><summary>Help me teach this</summary><p class=lines>'+esc(l.teach)+'</p><p>Try this example together. '+esc(l.model)+'</p><p>'+(l.c===0?'Have your child circle the quantities, explain what each counts, then draw groups or mark a number line. Ask what the answer should measure and check it using the inverse operation.':'Ask your child to show one example without looking. Then let them explain how they knew.')+'</p></details>'
 show('<div class=box><div class=tag>'+courses[l.c].name+' · '+(practice?'Free practice · No rewards':l.exam?'Assessment':'Learn and practice')+'</div><h2>'+esc(l.title)+'</h2>'+
 (remedy.length?'<div class=hint><h3>Review before retrying</h3>'+mistakes(remedy)+'</div>':'')+content+
 (!practice?'<p>Test · '+countFor(l)+' questions · '+goal(p,l)+'% to pass. No hints during the test.</p>':'')+
 '<div class=row>'+btn('Back','pathway('+l.c+')')+btn(remedy.length?'Review missed skills':l.exam?'Start exam':'Practice together','beginStage()','primary')+'</div></div>',!p.track&&!l.passage&&!l.exam?l.teach:'')
}
function countFor(l){return l.final?25:l.exam?20:10}
function mistakes(a){return a.map(q=>'<details><summary>'+esc(q.prompt)+' · '+esc(q.given)+' → '+esc(q.a)+'</summary>'+esc(q.why)+'</details>').join('')}
function pack(l,n){
 let pool=l.exam||[l],order=shuffle(pool),seen=new Set(),bag=[]
 for(let i=0;i<n;i++){
 let source=order[i%order.length],q
 for(let t=0;t<35;t++){let j=rand(0,Math.max(9,(source.rows?.length||5)*2-1));if(source.c===0)j=i%2
 q=source.make(j);q.src=source.id;q.variant=j
 let k=q.prompt+(q.context||'')+(q.visual||'')
 if(!seen.has(k)){seen.add(k);break}}
 bag.push(q)
 }
 return shuffle(bag)
}
function beginStage(){
 let s=lessonState
 if(!s||s.owner!==p||s.phase)return
 if(s.remedy.length)return stage('Review',s.remedy.map(e=>byId[e.src].make(e.variant??0)))
 if(s.l.exam)return stage('Test',pack(s.l,countFor(s.l)))
 stage('Together',[s.l.make(0),s.l.make(1)])
}
function stage(phase,questions){
 Object.assign(lessonState,{phase,questions,i:0,errors:[],busy:false});present()
}
function present(){
 let s=lessonState,{l,phase,questions,i}=s,q=questions[i],guided=['Review','Together'].includes(phase)
 s.busy=false
 let prompt=esc(q.prompt),head=phase==='Test'?goal(p,l)+'% to pass':s.practice?'No rewards':'Practice'
 show('<div class="box center lesson"><div class=tag>'+esc(l.title)+' · '+phase+' · '+head+'</div><progress max='+questions.length+' value='+i+'></progress><p>'+(i+1)+' of '+questions.length+'</p>'+
 (q.context?'<div class=hint>'+esc(q.context)+'</div>':'')+'<h2>'+prompt+'</h2>'+(q.visual?'<h2>'+q.visual+'</h2>':'')+
 (q.visual?'':btn('🔊 Listen','listenLesson()'))+(guided?'<details class=hint><summary>Show me how</summary>'+esc(byId[q.src||l.id].teach)+'<br>'+(q.guide||'')+esc(q.why)+'</details>':'')+
 (q.choices?'<div class="grid quiz">'+q.choices.map((v,j)=>btn(esc(v),'submitLesson('+j+')','',v)).join('')+'</div>':'<form class="row hint" onsubmit="submitLesson();return false"><input aria-label="Your answer" id=answer maxlength=120 autocomplete=off spellcheck=false '+(q.text?'':'inputmode=decimal')+' placeholder="Your answer"><button class=primary>Submit</button></form>')+
 '<div id=feedback role=status></div><div id=forward></div>'+btn('Leave lesson','pathway('+l.c+')')+'</div>')
 $('answer')?.focus({preventScroll:true})
 if(!p.track&&l.c!==5&&!q.visual)listenLesson()
}
function listenLesson(){
 let s=lessonState,q=s.questions[s.i]
 if(q.lang==='ja'&&q.term)say(q.term,'ja')
 else say(q.audio||((q.context?q.context+' ':'')+q.prompt).replaceAll('×',' times ').replaceAll('÷',' divided by ').replaceAll('□',' blank '))
}
function submitLesson(j){
 let s=lessonState;if(!s||p!==s.owner||s.busy)return
 let q=s.questions[s.i],given=q.choices?q.choices[j]:$('answer').value.trim()
 if(!given)return
 let ok=q.exact?given===q.a:q.text||q.choices?given.toLowerCase()===q.a.toLowerCase():/^\d+(\.\d+)?$/.test(given)&&Number(given)===Number(q.a)
 if(!ok&&!['Test','Placement'].includes(s.phase)){$('feedback').textContent='Try again. '+q.why;return}
 s.busy=true
 if(!ok)s.errors.push({src:q.src||s.l.id,variant:q.variant,prompt:q.prompt+(q.visual?' '+q.visual:''),given,a:q.a,why:q.why})
 $('feedback').textContent=['Test','Placement'].includes(s.phase)?'Answer saved.':'Correct! '+q.why
 document.querySelectorAll('.lesson form button,.lesson input,.lesson .quiz button').forEach(e=>e.disabled=true)
 $('forward').innerHTML=btn(s.i+1<s.questions.length?'Next →':'Finish this step','advanceStage()','primary')
 $('forward').querySelector('button').focus()
}
function advanceStage(){
 let s=lessonState;if(!s||s.owner!==p||!s.busy)return
 s.busy=false
 if(++s.i<s.questions.length)return present()
 if(s.phase==='Placement')return placementResult(s);if(s.phase==='Test')return finishTest()
 if(s.phase==='Together')return stage('Your turn',[s.l.make(2),s.l.make(3)])
 if(s.practice){lessonState=null;return show(hero('Free practice','Practice complete','Ready for a test? Open an unlocked lesson to earn rewards.',btn('Back to lessons','pathway('+s.l.c+')','primary')))}
 s.phase='Ready'
 show(hero('Practice complete','Ready for the test?',countFor(s.l)+' questions · '+goal(p,s.l)+'% to pass. You will see corrections at the end.',btn('Start test','takeTest()','primary')))
}
function takeTest(){let s=lessonState;if(s?.phase==='Ready'&&s.owner===p&&!s.practice&&openFor(p,s.l))stage('Test',pack(s.l,countFor(s.l)))}
function finishTest(){
 let s=lessonState;if(!s||s.owner!==p||s.phase!=='Test'||s.practice||s.i!==s.questions.length||!openFor(p,s.l))return
 let {l,questions,errors}=s
 lessonState=null
 let pct=Math.floor(100*(questions.length-errors.length)/questions.length),ok=pct>=goal(p,l),r=result(p,l),best=Math.max(r.best||0,pct)
 ;(p.results??={})[l.id]={best,last:pct,pass:ok||!!r.pass,lastPass:ok,attempts:(r.attempts||0)+1,date:day(),errors}
 let tier=!ok?0:pct===100?3:pct>=90?2:1
 let paid=p.paid?.[l.id]||0,newStars=Math.max(0,tier-paid)
 let coins=newStars*(p.coinRate??10),tickets=newStars*(p.ticketRate??2)
 if(newStars){
 ;(p.paid??={})[l.id]=tier;p.stars+=newStars;gain(newStars);p.coins=(p.coins||0)+coins;p.tickets=(p.tickets||0)+tickets
 }
 save()
 let list=courses[l.c].list,n=list[list.indexOf(l)+1]
 show('<div class="box center"><div class=tag>'+esc(l.title)+'</div><h1>'+pct+'% · '+(ok?'Passed!':'Review time')+'</h1><p>'+(questions.length-errors.length)+' of '+questions.length+' correct · Best '+best+'%</p><div class=hint>'+(newStars?'★ +'+newStars+' stars · +'+coins+' coins · +'+tickets+' tickets':ok?'You’ve already earned this reward tier.':'No rewards lost. Review the missed skills before retrying.')+'</div><p>'+wallet(p)+'</p>'+mistakes(errors)+'<div class=row>'+btn('Lesson path','pathway('+l.c+')')+callLesson(l,ok?'Try again':'Start review')+(ok&&n?callLesson(n,'Next lesson'):'')+'</div></div>',ok?'You passed!':'Let’s practice the tricky parts.')
}
function transcript(x){
 return '<div class=hint><h3>Lesson results</h3>'+(x.placement?'<p>Math placement suggestion · Level '+Number(x.placement)+'</p>':'')+'<p>'+wallet(x)+'</p>'+allLessons.filter(l=>result(x,l).attempts).map(l=>{
 let r=result(x,l);return '<section><b>'+courses[l.c].name+' · '+esc(l.title)+'</b><p>'+(r.pass?'Passed':'Review')+' · Best '+r.best+'% · Latest '+r.last+'% · '+r.attempts+' attempts · '+esc(r.date)+'</p>'+mistakes(r.errors)+'</section>'
 }).join('')+btn('Print report','window.print()')+'</div>'
}
function myReport(){show('<div class=box><h2>'+esc(p.name)+'</h2>'+transcript(p)+report(p)+'</div>')}
function resetCourses(x,s){
 if(s===0||s===6){x.coins=x.tickets=0}
 if(s===0){delete x.placement;x.paid={};x.tasks=[];x.unlock=[]}
 if(s<2)x.results={};if(s<=2)delete x.placement
 if(s>=2&&s<=5)for(let id in x.results||{})if([[],[],[0],[1,2,3,4,9],[6,7,8],[5]][s].includes(byId[id]?.c))delete x.results[id]
}
function gate(i){
 if(demo)return
 let old=localStorage.getItem('parent-v2')
 show('<div class=box><h2>Lesson controls · '+esc(db[i].name)+'</h2><label>'+(old?'Parent PIN':'Set your parent PIN')+' <input type=password id=pin placeholder="4 to 12 digits"></label>'+(!old?'<label>Repeat PIN <input type=password id=repeat></label>':'')+btn('Continue','unlockControls('+i+')','primary')+'<p id=statusLine></p></div>')
}
async function unlockControls(i){
 let line=$('statusLine'),code=$('pin').value,old=localStorage.getItem('parent-v2'),salt=old?.split('.')[0]||crypto.randomUUID()
 if(!/^\d{4,12}$/.test(code)||(!old&&code!==$('repeat').value)){line.textContent='Enter a matching 4 to 12 digit PIN.';return}
 let enc=new TextEncoder(),k=await crypto.subtle.importKey('raw',enc.encode(code),'PBKDF2',false,['deriveBits'])
 let hash=salt+'.'+btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:600000,hash:'SHA-256'},k,256))))
 if(!line.isConnected||demo)return
 if(old&&hash!==old){line.textContent='Incorrect PIN.';return}
 localStorage.setItem('parent-v2',hash);controls(i)
}
function controls(i){
 let x=db[i]
 show('<div class=box><h2>'+esc(x.name)+' · Lesson controls</h2><p>Assigning a lesson opens it without granting a pass or rewards. Unlock lets a child skip ahead without adding an assignment. Cleared assignments disappear from Daily quests.</p><form id=plan><div class=row>'+
 [['target','Lesson pass %',80,1,100],['coinRate','Coins per star',10,0,100],['ticketRate','Tickets per star',2,0,100],['minutes','Reading minutes',x.track?20:0,0,120]].map(([k,t,v,min,max])=>'<label>'+t+' <input type=number required id='+k+' min='+min+' max='+max+' value='+Number(x[k]??v)+'></label>').join('')+'</div><p>Unit and cumulative exams require 85%. Pay rates apply only to new stars.</p>'+
 courses.map(c=>'<details><summary>'+c.name+'</summary>'+c.list.map(l=>'<div class="row line"><strong>'+esc(l.title)+'</strong>'+['tasks','unlock'].map(k=>'<label><input type=checkbox name='+k+' value='+l.id+' '+(x[k]?.includes(l.id)?'checked':'')+'> '+(k==='tasks'?'Assign':'Unlock')+'</label>').join('')+btn('Reset result',"resetResult("+i+",'"+l.id+"')")+'</div>').join('')+'</details>').join('')+'<button class=primary>Save plan</button></form></div>')
 document.querySelectorAll('#plan .line button').forEach(b=>b.type='button')
 $('plan').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target)
 for(let k of ['tasks','unlock'])x[k]=f.getAll(k)
 for(let k of ['target','coinRate','ticketRate','minutes'])x[k]=Number($(k).value)
 save();manage()}
}
function resetResult(i,id){if(confirm('Reset this result? Previously paid reward tiers stay recorded.')){if(db[i].results)delete db[i].results[id];save()}}
function readingGoal(x){return x.minutes??(x.track?20:0)}


function placement(){
 let questions=seq(16).map(n=>{let source=byId['0-'+(2*n-1)];return {...source.make(n%2),src:source.id}})
 lessonState={owner:p,l:{title:'Math placement · No rewards',c:0},practice:true}
 stage('Placement',questions)
}
function placementResult(s){
 lessonState=null
 let start=s.errors.length?byId[s.errors[0].src].level:16
 p.placement=start;save()
 show(hero('Math placement · '+(16-s.errors.length)+' of 16','Try Level '+start,'One sample per level. Ask a parent to unlock this starting point in Lesson controls. No test passes or rewards were granted.',callLesson(byId['0-'+(start*2-2)],'Practice now',true)+btn('Math path','pathway(0)'))+'<div class=box>'+mistakes(s.errors)+'</div>')
}
function lab(l){
 let level=l.level
 if(level>11&&level!==14)return ''
 let [name,first,second]=level===11?['Fraction strips','Parts shaded','Equal parts']:level===14?['Rectangle lab','Length','Width']:level>=7?['Equal groups lab','Groups','In each group']:level===4?['Place value','Tens','Ones']:['Number line','Start','Steps']
 return '<div class=lab><h3>'+name+'</h3><div class=row>'+[first,second].map((v,i)=>'<label>'+v+' <input type=range min=1 max='+(level<7?9:12)+' value='+(i?4:3)+' oninput="changeLab('+level+')" id=slider'+i+'></label>').join('')+'</div><div id=displayLab>'+labPicture(level,3,4)+'</div></div>'
}
function changeLab(level){
 if(level===11&&+$('slider0').value>+$('slider1').value)$('slider0').value=$('slider1').value
 $('displayLab').innerHTML=labPicture(level,+$('slider0').value,+$('slider1').value)
}
function labPicture(level,a,b){
 if(level===11)return '<div style="display:flex">'+seq(b).map(n=>'<i style="flex:1;height:40px;border:1px solid #224166;background:'+(n<=a?'#31ac92':'white')+'"></i>').join('')+'</div>'+a+'/'+b+' = '+(a*2)+'/'+(b*2)
 if(level===14)return modelGrid(b,a)+'Area = '+a*b+' square units · Perimeter = '+(a+b)*2+' units'
 if(level>=7)return modelGrid(a,b)+a+' × '+b+' = '+a*b+' &nbsp; · &nbsp; '+a*b+' ÷ '+a+' = '+b+' in each group'
 if(level===4)return modelGrid(a,10)+modelGrid(1,b)+a+' tens + '+b+' ones = '+(a*10+b)
 let minus=level===3||level===6,from=minus?a+b:a
 return '<b>'+[from,...seq(b).map(i=>from+(minus?-i:i))].join(' → ')+'</b><br>'+from+(minus?' − ':' + ')+b+' = '+(minus?a:a+b)
}

