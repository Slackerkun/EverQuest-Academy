const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
let b=await chromium.launch({channel:'msedge',headless:true}),t=await b.newPage({viewport:{width:1180,height:830}})
try{
let errors=[],run=s=>t.evaluate(s),click=s=>t.locator(s).first().click()
t.on('pageerror',e=>{console.log(e);errors.push(e)})
t.setDefaultTimeout(4000)
await t.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href)
await t.waitForFunction(()=>speechSynthesis.getVoices().length>0)
await run('window.queue=[];speechSynthesis.speak=u=>{queue.push(u);u.onstart?.()};create();join()')
for(let track of [0,1]){
await run('p.track='+track+';queue.length=0;library();reader(0);page(1);page(-1)')
assert.equal(await run('queue.length'),0)
await click('.word:has-text("cat")');await click('#wordPopup button')
assert(await run("p.collection.includes('cat')"))
await click('#timer');await click('.playback button');await t.waitForTimeout(1150)
assert(await run('p.stats[day()][1]>0'))
await click('#pause');await click('#pause');await click('button:has-text("Stop")')
await run('queue.length=0;page(1)');assert.equal(await run('queue.length'),0)
await run('home()')
}
await click('.jp');await click('.tile:nth-child(3)')
assert.deepEqual(await run('kanji.map(x=>x.length)'),[80,160,200])
await run('garden(2)');assert.equal(await t.locator('.kanjilist button').count(),200)
await click('.kanjilist button');await t.waitForTimeout(1500)
await t.screenshot({path:'../study.png'})
let box=await t.locator('canvas').boundingBox();await t.mouse.move(box.x+50,box.y+60);await t.mouse.down();await t.mouse.move(box.x+210,box.y+60,{steps:5});await t.mouse.up()
assert(await run("document.querySelector('canvas').getContext('2d').getImageData(0,0,600,600).data.some(x=>x>0)"))
for(let test of ['kQuiz(1)','ruleQuiz(3)','vQuiz(1)']){
 await run(test)
 for(let i=0;i<5;i++){
 let idx=await run('session.options.indexOf(session.list[session.i].answer)')
 await t.locator('.quiz button').nth(idx).click();await click('#next button')}
 assert.equal(await run('session.score'),5)
}
await run('home()');await click('.abc');await click('.tile:nth-child(3)');await click('.tile:nth-child(2)');await click('.primary')
await run('manage()');await click('button:has-text("Word list")');await t.fill('textarea','orbit / a path around a planet');await click('.primary');await t.reload();await click('.profile')
assert.equal(await run('lookup("orbit")[1]'),'a path around a planet')
assert.equal(await run('Object.keys(p.review).length'),15)
await run('reader(4)');await t.screenshot({path:'../reading.png'})
await run('arrange()')
while(await run('sentenceGame.placed.length<sentenceGame.words.length')){
 let word=await run('sentenceGame.words[sentenceGame.placed.length]')
 await t.getByRole('button',{name:word,exact:true}).first().click()
}
await run('vMenu()');await click('.tile');assert.equal(await run('session.title'),'Word detective')
await run('family()');await click('.box summary');assert(await t.getByText('Review journal').isVisible())
await run('enter(0);garden(0);study(0,kanji[0].findIndex(x=>x[0]==="山"))')
await t.waitForTimeout(2100);await t.screenshot({path:'../kanji-preview.png'})
assert.equal(errors.length,0);console.log('0.3 tests passed')
}finally{await b.close()}
})()

