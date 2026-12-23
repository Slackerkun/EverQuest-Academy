const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
let browser=await chromium.launch({channel:'msedge',headless:true}),page=await browser.newPage({viewport:{width:1150,height:820}}),errors=[]
try{
page.on('pageerror',e=>{console.log(e);errors.push(e)})
page.setDefaultTimeout(3000)
await page.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href)
let click=s=>page.locator(s).first().click(),run=s=>page.evaluate(s)
await page.screenshot({path:'../screen.png'})
await click('.primary');await page.fill('#who','Alice');await click('button:has-text("Grade 3")');await click('.primary')
await page.mouse.move(5,5);await page.waitForTimeout(200);await page.screenshot({path:'../home.png'});await click('.tower');await click('.tile:nth-child(2)');await click('.primary')
for(let i=0;i<5;i++){
let index=await run('round.options.indexOf(round.answer)')
if(!i)await page.locator('.choice').nth((index+1)%4).click()
await page.locator('.choice').nth(index).click();await click('#next button')}
assert.equal(await run('round.score'),4)
await run('reader(0)');await click('#timer');await page.waitForTimeout(1200);await click('.primary');await page.reload();await click('.profile');assert.equal(await run('p.pages[0]'),1);assert(await run('p.reading[day()]>=1'))
await run('create()');await click('.primary');assert.equal(await run('p.stars'),0)
for(let i=1;i<5;i++){await run('start('+i+')');if(i!==2)await click('.primary');await run('hint()');await page.locator('.choice').nth(await run('round.options.indexOf(round.answer)')).click()}
await run('family()');let down=page.waitForEvent('download');await click('button:has-text("Export backup")');let file=await down,secret=await page.inputValue('#recovery input')
await click('.box:last-child summary');await page.locator('#file').setInputFiles(await file.path());await page.fill('#secret',Buffer.alloc(32).toString('base64'));await run('restore()');assert.equal(await run('db.length'),2)
await page.fill('#secret',secret);await run('restore()');assert.equal(await run('db.length'),4);assert.equal(await run('db[2].stars'),0);assert.equal(errors.length,0);console.log('PASS',await run('speechSynthesis.getVoices().filter(x=>x.localService).map(x=>x.lang)'))
await run('enter(0)');let before=await run('JSON.stringify(db)')
await run('tryDemo(0,0);p.stars=500;gain(10);addBook(6);profiles()')
assert.equal(await run('JSON.stringify(db)'),before)
await run('enter(0);library(true)');await click('.tile:nth-child(3)');assert(await run('p.shelf.includes(5)'))
console.log(await run("books.slice(3).map(a=>[a[2].slice(0,22),a.length-2])"))
await run('reader(4);page(1)');assert.equal(await run('p.pages[4]'),1)
let sibling=await run('JSON.stringify(db[1])')
await run('edit(0)');await page.fill('#pin','7654');await page.fill('#repeat','7654');page.on('dialog',d=>d.accept());await run('resetOne(0)')
assert.equal(await run('db[0].stars'),0);assert.equal(await run('JSON.stringify(db[1])'),sibling)
await run('edit(1)');await page.fill('#pin','1111');await run('resetOne(1)');assert.equal(await run('JSON.stringify(db[1])'),sibling)
await run('enter(1);gain(10);nest()');await click('.friend:nth-child(2)');assert(await run('p.buddy'))
assert.equal(errors.length,0)
}finally{await browser.close()}
})()






