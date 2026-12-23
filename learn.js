function priority(k){let r=p.review?.[k];return r?r.due<=Date.now()?0:1+(r.due-Date.now())/8640000000:p.skills[k]??.5}
function record(k,ok){
 let before=p.review?.[k],level=ok?Math.min(5,(before?.level||0)+(before?.due>Date.now()?0:1)):0
 ;(p.review??={})[k]={level,due:Date.now()+[0,1,3,7,14,30][level]*86400000}
 p.skills[k]=ok?1:0
}
function report(x){
 let h='<h3>Review journal</h3>'
 for(let [c,t] of [['k','Kanji'],['v','Vocabulary'],['g','Grammar']]){
 let keys=Object.keys(x.skills).filter(k=>k.startsWith(c+':'))
 h+='<p>'+t+' · '+keys.filter(k=>x.skills[k]).length+' independent of '+keys.length+' tried · '+keys.filter(k=>x.review?.[k]?.due<=Date.now()).length+' due</p>'}
 let s=x.stats?.[day()]||[0,0]
 return h+'<p>Today’s timed reading · '+s[0]+' seconds without narration · '+s[1]+' seconds with narration. Earlier versions did not record this split.</p>'
}
let session
function drill(data,end,title){
 if(!data.length)return
 let list=shuffle(data).sort((a,b)=>priority(a.key)-priority(b.key)).slice(0,5)
 session={list,end,title,i:0,score:0};question()
}
function question(){
 let r=session,q=r.list[r.i]
 if(!q)return show(hero('Session complete',r.score+' of '+r.list.length+' independently','Free practice · Missed items will come back sooner.',btn('Continue',r.end,'primary')))
 r.miss=false;r.done=false;r.options=shuffle([q.answer,...q.others])
 show('<div class="box center"><div class=tag>'+esc(r.title)+' · '+(r.i+1)+' / '+r.list.length+'</div><progress value='+r.i+' max='+r.list.length+'></progress><h2>'+esc(q.prompt)+'</h2><p class=lesson>'+esc(q.clue||'')+'</p>'+btn('🔊 Listen','say(session.list[session.i].prompt)')+'<div class="grid quiz">'+r.options.map((v,i)=>btn(esc(v),'respond('+i+',this)','',v)).join('')+'</div><div id=feedback></div><div id=next></div></div>',p.track?'':q.prompt)
}
function respond(i,b){
 let r=session,q=r.list[r.i];if(r.done)return
 if(r.options[i]!==q.answer){r.miss=true;b.disabled=true;$('feedback').textContent=q.why;say(q.why);return}
 r.done=true;if(!r.miss)r.score++;record(q.key,!r.miss);save()
 document.querySelector('.badge').textContent='★ '+p.stars
 b.classList.add('selected');$('feedback').textContent=q.why;$('next').innerHTML=btn('Next →','session.i++;question()','primary');say('Good work!')
}
function garden(g){
 let a=kanji[g]
 show('<div class=box><div class=tag>Sakura Village · Kanji</div><h2>Grade '+(g+1)+' · '+a.length+' characters</h2><div class=row>'+kanji.map((k,i)=>btn('Grade '+(i+1),'garden('+i+')',g===i?'selected':'')).join('')+btn('Practice five','kQuiz('+g+')','primary')+'</div><p>Choose a character to hear an example and watch the strokes. Green means you answered independently last time.</p><div class=kanjilist>'+a.map(([c],i)=>btn(c,'study('+g+','+i+')',p.skills['k:'+c]?'known':'')).join('')+'</div><small>Stroke paths adapted from KanjiVG by Ulrich Apel and contributors · CC BY-SA 3.0. Readings, meanings and examples adapted from Kanji alive · CC BY 4.0. <br>github.com/KanjiVG/kanjivg · creativecommons.org/licenses/by-sa/3.0/ · github.com/kanjialive/kanji-data-media · creativecommons.org/licenses/by/4.0/</small></div>')
}
function kQuiz(g){
 let a=kanji[g]
 drill(a.map(([c,m])=>({key:'k:'+c,prompt:'Which kanji means “'+m+'”?',answer:c,others:shuffle(a.filter(x=>x[1]!==m)).slice(0,2).map(x=>x[0]),why:c+' means '+m+'.'})),'garden('+g+')','Kanji · Grade '+(g+1))
}
function study(g,i){
 let [c,m,on,kun,paths,examples]=kanji[g][i]
 let reading=t=>t.split(/[、,]/).map(v=>v&&v!=='n/a'?btn(esc(v),"say(this.textContent,'ja')"):'—').join(' ')
 show('<div class=box><div class=row>'+btn('← Grade '+(g+1),'garden('+g+')')+btn('Next character →','study('+g+','+((i+1)%kanji[g].length)+')','primary')+'</div><div class=split><section><div class=paper><svg viewBox="0 0 109 109">'+paths.map(d=>'<path d="'+d+'"/>').join('')+'</svg><canvas id=pad width=600 height=600></canvas></div><div class=row>'+btn('▶ Strokes','animateInk()','gold')+btn('Clear ink','clearInk()')+'</div><small>Trace with your mouse or finger. Compare your work with the guide.</small></section><section><div class=tag>'+paths.length+' strokes</div><h2>'+c+' · '+esc(m)+'</h2><p>On’yomi '+reading(on)+'</p><p>Kun’yomi '+reading(kun)+'</p><h3>Listen to a word</h3>'+examples.map(([term,meaning])=>'<p>'+btn(esc(term),"say(this.textContent.split('（').pop().replace('）',''),'ja')")+' '+esc(meaning)+'</p>').join('')+'</section></div></div>')
 let pad=$('pad'),ctx=pad.getContext('2d'),point=e=>{let r=pad.getBoundingClientRect();return [(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*600/r.height]}
 ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=16;ctx.strokeStyle='#0a887b'
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...point(e))}
 pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId)){ctx.lineTo(...point(e));ctx.stroke()}}
 animateInk()
}
function clearInk(){$('pad').getContext('2d').clearRect(0,0,600,600)}
function animateInk(){
 document.querySelectorAll('.paper path').forEach((path,i)=>{
 path.getAnimations().forEach(a=>a.cancel());let n=path.getTotalLength()
 path.animate([{strokeDasharray:n,strokeDashoffset:n,stroke:'#b53450'},{strokeDasharray:n,strokeDashoffset:0,stroke:'#b53450',offset:.9},{strokeDasharray:n,strokeDashoffset:0,stroke:'#243b63'}],{duration:620,delay:i*620,fill:'forwards'})
 })
}

