let runId=0,talking=false,paused=false,settings={},sentence=0,parts=[],running=false,selected='',lastSpoken=0
function voices(lang='en'){return window.speechSynthesis?.getVoices().filter(v=>v.localService&&v.lang.startsWith(lang))||[]}
function quiet(){
 runId++;talking=paused=false
 if(window.speechSynthesis){speechSynthesis.cancel();if(speechSynthesis.paused)speechSynthesis.resume()}
 document.querySelectorAll('.speaking,.spoken').forEach(e=>e.classList.remove('speaking','spoken'))
 if($('pause'))$('pause').textContent='Pause'
}
function sound(s,lang,done,boundary,story=false){
 let a=voices(lang),v=a.find(x=>x.name===p?.voices?.[lang])||a.find(x=>/natural|neural/i.test(x.name))||a.find(x=>/zira|haruka/i.test(x.name))||a[0]
 if(!v||!voice){if($('soundMessage'))$('soundMessage').textContent=!voice?'Turn on sound in the top bar to listen.':'No offline voice available. Try again after voices load.';return}
 if($('soundMessage'))$('soundMessage').textContent=''
 let token=runId,u=new SpeechSynthesisUtterance(s)
 u.lang=v.lang;u.voice=v;u.rate=story?Number(p.speed||.97):.88;u.pitch=story&&s.trim().endsWith('?')?1.06:1
 u.onstart=()=>{if(token===runId)talking=true}
 u.onboundary=e=>{if(token===runId)boundary?.(e.charIndex)}
 u.onend=()=>{if(token===runId){talking=false;done?.()}}
 u.onerror=()=>{if(token===runId){quiet();if($('soundMessage'))$('soundMessage').textContent='Playback stopped. Try another local voice.'}}
 speechSynthesis.speak(u)
}
function say(s,lang='en'){quiet();if(voice)sound(s,lang)}
function voiceOptions(lang){
 return '<option value="">Automatic</option>'+voices(lang).map(v=>'<option '+(p.voices?.[lang]===v.name?'selected':'')+'>'+esc(v.name)+'</option>').join('')
}
function chooseVoice(lang,e){quiet();(p.voices??={})[lang]=e.value;save()}
function voicePanel(){return '<details><summary>Offline voices</summary>'+['en','ja'].map(l=>'<label>'+(l==='ja'?'Japanese':'English')+' <select id=voice'+l+' onchange="chooseVoice(\''+l+'\',this)">'+voiceOptions(l)+'</select></label>').join('')+'</details>'}
window.speechSynthesis?.addEventListener('voiceschanged',()=>{for(let l of ['en','ja'])if($('voice'+l))$('voice'+l).innerHTML=voiceOptions(l)})
function playPart(i,one=false){
 quiet()
 if(i>=parts.length||!voice){if(!voice)$('soundMessage').textContent='Turn on sound to listen.';return}
 sentence=i;let el=$('s'+i),token=runId
 el.classList.add('speaking')
 if(el.getBoundingClientRect().bottom>innerHeight-120||el.getBoundingClientRect().top<70)el.scrollIntoView({block:'center'})
 sound(parts[i],'en',()=>{
 if(one||i===parts.length-1){quiet();return}
 setTimeout(()=>{if(token===runId)playPart(i+1)},/[?!]/.test(parts[i])?370:225)
 },pos=>{
 let node=[...el.querySelectorAll('.word')].reverse().find(x=>Number(x.dataset.start)<=pos)
 el.querySelector('.spoken')?.classList.remove('spoken');node?.classList.add('spoken')
 },true)
}
function pausePage(){
 if(!talking)return
 if(paused)speechSynthesis.resume();else speechSynthesis.pause()
 paused=!paused;$('pause').textContent=paused?'Resume':'Pause'
}
function selectWord(b){
 selected=b.textContent.toLowerCase().replaceAll('’',"'")
 let match=lookup(selected)
 $('wordPopup').innerHTML='<b>'+esc(selected)+'</b> · '+esc(match?.[1]||'No local definition yet. Save it for spelling practice.')+' '+btn('★ Save word','collect(selected);this.textContent=\'Saved ✓\'')+' '+btn('Close',"document.getElementById('wordPopup').hidden=true")
 $('wordPopup').hidden=false;say(selected)
}
function textPage(line){
 parts=[...new Intl.Segmenter('en',{granularity:'sentence'}).segment(line)].map(x=>x.segment).filter(x=>x.trim())
 return parts.map((s,i)=>'<span class=sentence id=s'+i+'>'+[...new Intl.Segmenter('en',{granularity:'word'}).segment(s)].map(x=>x.isWordLike?'<button class=word data-start='+x.index+' onclick="selectWord(this)">'+esc(x.segment)+'</button>':esc(x.segment)).join('')+'<button class=readOne title="Read this sentence" onclick="playPart('+i+',true)">🔊</button></span> ').join('')
}
function reader(i){
 if(i>=0){p.last=i;save()}
 let a=books[i],j=p.pages[i]||0,[icon,line]=a?a[j+2].split('|'):['📖','Open your book and start the timer.']
 running=false;sentence=0
 show('<div class="box center reader"><div class=tag>'+(a?esc(a[0])+' · '+(j+1)+' / '+(a.length-2):'Paper book')+'</div><div class="row tools">'+btn('Bookshelf','library()')+'<b id=time>'+mins(p)+'</b><button id=timer class=gold>▶ Start timer</button></div>'+(a?'<div class="row playback">'+btn('🔊 Read to Me','playPart(0)')+'<button id=pause onclick="pausePage()">Pause</button>'+btn('Stop','quiet()')+btn('Repeat','playPart(sentence,true)')+'<select aria-label="Reading speed" onchange="quiet();p.speed=Number(this.value);save()">'+[.7,.85,.97,1.1,1.25].map((v,k)=>'<option value='+v+' '+((p.speed||.97)===v?'selected':'')+'>'+['Slowest','Slow','Normal','Brisk','Fast'][k]+'</option>').join('')+'</select></div>'+voicePanel()+'<div id=soundMessage role=status></div><div id=wordPopup hidden></div>':'')+'<div class=big>'+icon+'</div><div class=story>'+(a?textPage(line):line)+'</div><div class="row pages">'+(a?(j?btn('← Back','page(-1)'):'')+btn(j<a.length-3?'Next →':'Finish ✓','page(1)','primary'):'')+'</div><small>Tap a word to hear it. Pause the timer for breaks.</small></div>')
 window.page=d=>{let resume=running;p.pages[i]=j+d<a.length-2?j+d:0;save();if(j+d===a.length-2){delete p.last;(p.finished??={})[i]=true;save();library()}else{reader(i);if(resume)$('timer').click()}}
 $('timer').onclick=()=>{
 running=!running;$('timer').textContent=running?'Ⅱ Pause timer':'▶ Start timer';clearInterval(interval)
 if(running)interval=setInterval(()=>{
 let k=day();p.reading[k]=(p.reading[k]||0)+1
 let stats=((p.stats??={})[k]??=[0,0]);stats[talking&&!paused?1:0]++
 save();$('time').textContent=mins(p)
 },1000)}
}
