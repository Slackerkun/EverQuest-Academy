const courses=['Math','Letters','Grammar','Vocabulary','Spelling','Reading','Hiragana','Katakana','Kanji','Typing'].map((name,index)=>({name,index,list:[]}))
const icons=['✕','Aa','✎','📖','🐝','📚','あ','ア','漢','⌨']
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1))
function item(prompt,a,why,choices=null,extra={}){return {prompt,a:String(a),why,choices:choices&&shuffle([...new Set([a,...choices].map(String))]),...extra}}
function add(c,title,teach,model,make,extra={}){
 let list=courses[c].list
 list.push({c,id:c+'-'+list.length,title,teach,model,make,...extra})
}
const mathPlan=[
 ['Counting groups','Touch each object once. The last number you say is the total.','🍎 🍎 🍎 🍎 → 1, 2, 3, 4. Four apples.'],
 ['Compare amounts','Match the groups one for one. The group with leftovers has more.','7 is greater than 4 because three are left after matching.'],
 ['Add within 20','Join two parts. Start at the bigger number and count on.','8 + 5 → make ten with 2, then add 3. Total 13.'],
 ['Find the missing part','Start at the known part and count up to the total.','6 + □ = 11 → 11 − 6 = 5. Check that 6 + 5 = 11.'],
 ['Subtract within 20','Take away part of a group. Count what remains.','14 − 6 → take 4 to reach 10, then 2 more. Eight remain.'],
 ['Find the difference','Line up equal pairs. Count how many more the longer row has.','12 compared with 8 → 8 + 4 = 12. The difference is 4.'],
 ['Tens and ones','Trade ten ones for a ten. The left digit in a two-digit number counts tens.','4 tens and 7 ones → 40 + 7 = 47.'],
 ['Expanded form','A digit’s position tells its value. Combine hundreds, tens and ones.','300 + 20 + 6 = 326. The 2 is worth 20.'],
 ['Add with regrouping','Add the ones. Bundle ten ones as one extra ten. Then add the tens.','28 + 17 → 15 ones = 1 ten and 5 ones. 2 + 1 + 1 tens = 4 tens. Answer 45.'],
 ['Add hundreds','Line up place values. Add ones, then tens, then hundreds. Carry bundles to the next place.','245 + 176 → 11 ones, 12 tens after carrying, 4 hundreds. Answer 421.'],
 ['Subtract with regrouping','If there are too few ones, trade one ten for ten ones.','52 − 28 → 4 tens, 12 ones. Take 2 tens and 8 ones. Answer 24.'],
 ['Subtract hundreds','Regroup from the next place on the left. Check by adding back the amount removed.','432 − 158 → 12 − 8 = 4, 12 − 5 = 7, 3 − 1 = 2. Check 274 + 158 = 432.'],
 ['Equal groups','Multiplication counts groups of the same size. Add one equal amount per group.','3 groups of 4 → 4 + 4 + 4 = 12. Write 3 × 4 = 12.'],
 ['Rows and columns','An array is a rectangle of objects. Multiply the number of rows by the number in each row.','4 rows of 5 → 5 + 5 + 5 + 5 = 20. Turning the array gives 5 × 4.'],
 ['Tables 1 to 6','Use a fact you know and add another group.','6 × 7 = (5 × 7) + 7 = 35 + 7 = 42.'],
 ['Tables 7 to 12','Split the first factor into easy parts. Multiply each part and add.','12 × 8 = (10 × 8) + (2 × 8) = 80 + 16 = 96.'],
 ['Share equally','Give one to each friend, round by round. Each friend gets the same amount.','12 shared among 3 → four rounds. 12 ÷ 3 = 4 each.'],
 ['Make groups','You know the size of one group. Count how many groups fit in the total.','20 in groups of 5 → count 5, 10, 15, 20. Four groups.'],
 ['Division facts','Think of division as a missing multiplication factor.','42 ÷ 7 asks 7 × what = 42? Since 7 × 6 = 42, the answer is 6.'],
 ['Fact families','Use the same three numbers to write two multiplication and two division facts.','8 × 9 = 72, 9 × 8 = 72, 72 ÷ 8 = 9 and 72 ÷ 9 = 8.'],
 ['Equal parts','The bottom number tells how many equal parts make one whole. The top counts the parts you choose.','Three slices of an eight-slice pizza is 3/8. The numerator is 3.'],
 ['Equivalent fractions','Multiply the top and bottom by the same number. The size stays the same.','1/2 = 2/4. Cutting each half in two doubles both numbers.'],
 ['Measure length','One meter is 100 centimeters. Multiply meters by 100 to find centimeters.','3 meters = 3 × 100 = 300 cm.'],
 ['Mass and capacity','A kilogram is 1,000 grams. A liter is 1,000 milliliters. Multiply by 1,000 to convert to smaller units.','2 L = 2 × 1,000 = 2,000 mL.'],
 ['Elapsed time','Count forward in minutes. Trade 60 minutes for one hour.','From 2:45 to 3:15 is 15 minutes to 3:00 plus 15 more, or 30 minutes.'],
 ['Pay and make change','Work in cents. Subtract the cost from the amount paid.','A dollar is 100 cents. A 65-cent pencil leaves 100 − 65 = 35 cents.'],
 ['Perimeter','Walk around the outside. Add all four sides of a rectangle.','A 5 by 3 rectangle has perimeter 5 + 3 + 5 + 3 = 16 units.'],
 ['Area','Count the unit squares inside. Multiply length by width.','A 5 by 3 rectangle holds 5 × 3 = 15 square units.'],
 ['Groups then subtract','Find the starting total first. Then subtract the part that leaves.','4 packs of 6, then give away 5 → 4 × 6 − 5 = 19.'],
 ['Groups then share','Find the total. Remove what is given away before sharing the rest.','4 × 12 = 48. Give away 15 to leave 33. Share among 3 → 11 each.'],
 ['Long division','Divide from the left. Subtract the groups you used and bring down the next digit.','156 ÷ 3 → 15 tens ÷ 3 = 5 tens. Bring down 6 ones. 6 ÷ 3 = 2. Answer 52.'],
 ['Decimals and money','Line up decimal points. Add hundredths as cents, regrouping 100 cents as one dollar.','$1.75 + $2.50 → 175 + 250 = 425 cents, or $4.25.']
]
function modelGrid(r,n){return '<div class=dots style="grid-template-columns:repeat('+n+',1fr)">'+seq(r*n).map(i=>'<i class="'+(i>5*n?'alt':'')+'"></i>').join('')+'</div>'}
function mathItem(i,story){
 let a=rand(2,9),b=rand(2,9),n=rand(1,9),k=rand(2,5),who=pick(['Prism','Bolt','Sage','Sunny']),obj=pick(['gems','stickers','beads','shells']),v=rand(2,12)
 const q=(sum,text,result,why,extra={})=>item(story?text:sum,result,why,null,{story,...extra})
 if(i===0)n=rand(1,10);if(i===0)return q('How many apples?','Count the apples in the basket. How many are there?',n,'Count one at a time to '+n+'.',{visual:'🍎'.repeat(n)})
 if(i===1){if(b===a)b++;return q('Which is greater, '+a+' or '+b+'?',who+' sees two piles of '+obj+', one with '+a+' and one with '+b+'. How many are in the larger pile?',Math.max(a,b),'Match the groups. The larger number is '+Math.max(a,b)+'.')}
 if(i===3)return q(a+' + □ = '+(a+b),who+' has '+a+' '+obj+' and wants '+(a+b)+'. How many more are needed?',b,(a+b)+' − '+a+' = '+b)
 if(i===6||i===7){let h=i===7?n*100:0;return q((h?h+' + ':'')+a*10+' + '+b,'A box holds '+(h?n+' hundreds, ':'')+a+' tens and '+b+' single '+obj+'. How many '+obj+' in all?',h+a*10+b,[h,a*10,b].filter(Boolean).join(' + ')+' = '+(h+a*10+b))}
 if([2,4,5,8,9,10,11].includes(i)){
 let plus=[2,8,9].includes(i)
 if(i>=8){a=rand(2,5)*10+rand(6,9);b=rand(1,3)*10+rand(5,9);if(i%2){a+=rand(1,4)*100;b+=rand(1,4)*100}}
 let total=a+b
 return plus?q(a+' + '+b,who+' has '+a+' '+obj+' and finds '+b+' more. How many now?',total,a+' + '+b+' = '+total):q(total+' − '+a,i===5?who+' has '+total+' '+obj+'. A friend has '+a+'. How many more does '+who+' have?':who+' starts with '+total+' '+obj+' and gives away '+a+'. How many are left?',b,total+' − '+a+' = '+b+'. Check '+b+' + '+a+' = '+total)
 }
 if(i<=19){
 a=i<14?k:i===14?rand(1,6):i===15?rand(7,12):rand(2,12);b=i<14?n:v;let t=a*b
 if(i<=15)return q(a+' × '+b,who+' makes '+a+' rows of '+obj+' with '+b+' in each row. How many '+obj+' in all?',t,a+' × '+b+' = '+t,{guide:modelGrid(a,b)})
 if(i===17)return q(t+' ÷ '+b,who+' packs '+t+' '+obj+' into bags of '+b+'. How many full bags?',a,a+' groups of '+b+' make '+t+'.',{guide:modelGrid(a,b)})
 return q(i===19?a+' × □ = '+t:t+' ÷ '+a,who+' shares '+t+' '+obj+' equally among '+a+' friends. How many does each get?',b,t+' ÷ '+a+' = '+b+'. Check '+a+' × '+b+' = '+t+'.',{guide:modelGrid(a,b)})
 }
 if(i===20||i===21){b=rand(3,10);a=rand(1,b-1)
 return i===20?q('What is the numerator of '+a+'/'+b+'?',a+' of '+b+' equal slices are eaten. What is the top number of the fraction eaten?',a,a+' slices out of '+b+' means '+a+'/'+b+'.'):q(a+'/'+b+' = □/'+b*k,'A bar has '+b+' equal pieces. '+a+' are blue. Each piece is split into '+k+' equal parts. How many new parts are blue?',a*k,a+'/'+b+' = '+a*k+'/'+b*k)}
 if(i===22||i===23){let [u,z,f]=i===22?['meters','centimeters',100]:pick([['kilograms','grams',1000],['liters','milliliters',1000]])
 return q(a+' '+u+' = ? '+z,who+' measures '+a+' '+u+' for a science project. How many '+z+' is that?',a*f,a+' × '+f+' = '+a*f)}
 if(i===24){let m=k*10,l=n*5;return q('Minutes from '+a+':'+m+' to '+(a+1)+':'+String(l).padStart(2,'0')+'?',who+' reads from '+a+':'+m+' to '+(a+1)+':'+String(l).padStart(2,'0')+'. How many minutes pass?',60-m+l,'To the hour is '+(60-m)+' minutes. Add '+l+' minutes.')}
 if(i===25){let cost=rand(11,99);return q('100¢ − '+cost+'¢ = ? cents',who+' pays $1 for a pen costing '+cost+' cents. How many cents in change?',100-cost,'100 − '+cost+' = '+(100-cost))}
 if(i<28){let ar=i===27;return q((ar?'Area':'Perimeter')+' of a '+a+' by '+b+' rectangle?', 'A garden is '+a+' feet long and '+b+' feet wide. '+(ar?'How many square feet of grass cover it?':'How many feet of fence surround it?'),ar?a*b:2*(a+b),ar?a+' × '+b+' = '+a*b:'2 × ('+a+' + '+b+') = '+2*(a+b))}
 if(i<30){let t=a*b,remove=i===28?rand(1,t-1):a*rand(1,b-1),d=i===28?1:a
 return q('('+a+' × '+b+' − '+remove+')'+(d===1?'':' ÷ '+d),who+' opens '+a+' packs of '+b+' '+obj+' each and gives away '+remove+'. '+(d===1?'How many remain?':'The rest are split equally among '+d+' friends. How many per friend?'),(t-remove)/d,'Start with '+t+'. After giving, '+(t-remove)+' remain.'+(d>1?' Divide by '+d+' to get '+(t-remove)/d+'.':''))}
 if(i===30){let m=rand(51,110);return q(a*m+' ÷ '+a,who+' puts '+a*m+' '+obj+' equally in '+a+' boxes. How many in each?',m,'Check by multiplying '+m+' × '+a+' = '+a*m)}
 a=rand(105,599);b=rand(110,420);let money=x=>(x/100).toFixed(2)
 return q('$'+money(a)+' + $'+money(b)+' = ? dollars','A book costs $'+money(a)+' and a pen costs $'+money(b)+'. How many dollars altogether?',money(a+b),a+' + '+b+' cents = $'+money(a+b))
}
mathPlan.forEach(([t,r,e],i)=>add(0,t,r,e,j=>mathItem(i,j%2===1),{level:1+Math.floor(i/2)}))
function chunks(a,n){let out=[];for(let i=0;i<a.length;i+=n)out.push(a.slice(i,i+n));if(out.length>1&&out.at(-1).length<4)out.at(-2).push(...out.pop());return out}
function pairs(c,t,rule,rows,lang='en'){
 let model=rows.map(x=>x[0]+' → '+x[1]).join('\n')
 add(c,t,rule,model,j=>{
 let rev=Math.floor(j/rows.length)%2===1,row=rows[j%rows.length],idx=rev?0:1,options=shuffle(rows.filter(x=>x[0]!==row[0]&&x[1]!==row[1])).slice(0,2)
 return item('Find the match for '+row[1-idx],row[idx],row[0]+' → '+row[1],options.map(x=>x[idx]),{lang:rev?'en':lang,term:row[1-idx],key:row[0]})
 },{rows,lang})
}
chunks([...sets[1]],5).forEach(a=>pairs(1,a[0]+' to '+a.at(-1),'Match each capital letter to its small letter and the beginning of a word. Say the first sound, then the whole word.',a.map(c=>[c,c.toLowerCase()+' · '+words[sets[1].indexOf(c)]])))
for(let i=0;i<4;i++){
 let rows=rules.slice([0,5,11,17][i],[5,11,17,30][i])
 add(2,['Naming and action words','Writing sentences','Word forms and commas','Agreement, tense and ownership'][i],rows.map(x=>x[0]+' · '+x[1]).join('\n'),rows[0][2]+' → '+rows[0][3],j=>{
 let [t,r,q,a,b,c]=rows[j%rows.length]
 return j<rows.length?item(q,a,r,[b,c]):item('Which example fits this rule? '+r,a,r+' '+q+' → '+a,[b,c],{context:q})
 })
}
chunks(vocab,8).forEach((a,i)=>{
 pairs(3,'Word set '+(i+1)+' · '+a[0][0]+' to '+a.at(-1)[0],'Say each word, picture its meaning, then use it in a sentence. Practice matching in both directions.',a.map(([w,d,e])=>[w,(e?e+' ':'')+d]))
 add(4,'Spell set '+(i+1)+' · '+a[0][0],'Look at each word, say it, cover it, then type it from memory. Listen again if you need to.',a.map(x=>x[0]).join(' · '),j=>{
 let [w,d]=a[j%a.length];return item(j<a.length?'Spell the word for “'+d+'”.':'Complete this spelling. Type the whole word. '+w[0]+' _ '+w.slice(2),w,w+' means '+d,null,{audio:w,text:true})})
})
const passages=[
['A Red Hat','Find who did each action. Read the first sentence, then look at the last one.','A cat sat on a mat. A red hat fell on the cat. A dog ran up. “Is that my hat?” asked the dog. “Yes,” said the cat. “But it fits me!”',[
'Who sat down?|cat|dog|bird','Where did the cat sit?|mat|bed|car','What fell?|hat|cup|toy','What color was the hat?|red|blue|green','Who ran up?|dog|cat|mouse','Who owned the hat?|dog|cat|bird','Who wore the hat?|cat|dog|fox','What happened first?|The cat sat down|The dog ran up|The hat fell','What rhymes with cat?|hat|dog|run','Who said the hat fit?|cat|dog|bird']],
['Moon Mail','Put events in order. Use what the character does to infer how they feel.','Pip wrote a letter to the moon. “Are you lonely up there?” He tied it to a kite, but the wind dropped. At the pond Pip saw the moon reflected in the water. He folded the letter into a boat. Two frogs climbed aboard. Pip laughed. The moon had company after all.',[
'Who wrote the letter?|Pip|A frog|The moon','Who was the letter for?|The moon|Pip|The frogs','What did Pip worry about?|The moon was lonely|The pond was dry|The frogs were hungry','What did he try first?|A kite|A boat|A bird','Why did the kite fail?|The wind died down|It was wet|It broke','Where did Pip see the reflection?|The pond|A window|A mirror','What became a boat?|The letter|A lily pad|The kite string','How many frogs climbed on?|Two|Three|Four','What does company mean here?|Friends nearby|A store|A job','How did Pip feel at the end?|Amused|Angry|Afraid']],
['The Bridge Test','Look for a problem, the evidence, and the solution. Check what changed after the first try.','Rain washed away the bridge. Kit needed to carry six acorns across a stream. A flat sheet of bark sagged and the first acorn slipped into the water. Kit saw ridges in a leaf and folded fresh bark into a zigzag. A pebble stayed on it. Five acorns crossed. In spring a tiny oak grew downstream.',[
'What ruined the bridge?|Rain|Fire|A cart','What did Kit carry?|Acorns|Rocks|Apples','How many at first?|Six|Five|Four','What happened to the flat bark?|It bent down|It flew away|It broke in half','How many acorns fell?|One|Two|Six','What gave Kit an idea?|A leaf|A fish|A bird','How did Kit change the bark?|Folded it|Painted it|Cut it in half','What tested the new bridge?|A pebble|A frog|An apple','How many acorns crossed on the bridge?|Five|Six|One','What likely grew into the oak?|The lost acorn|The pebble|The leaf']]
]
passages.forEach(([t,r,story,qs])=>add(5,t,r,story,j=>{let [q,a,...o]=qs[j%qs.length].split('|');return item(q,a,'The passage supports “'+a+'”.',o,{context:story})},{passage:true}))
for(let c of [6,7]){
 let chars=[...sets[c-3]]
 chunks(chars,5).forEach(a=>pairs(c,a[0]+' to '+a.at(-1),'Read from the symbol to its sound, then cover the symbols and work backward. Tap a character to hear it.',a.map(x=>[x,sounds[chars.indexOf(x)]]),'ja'))
}
kanji.forEach((grade,g)=>chunks(grade,10).forEach((a,i)=>pairs(8,'Grade '+(g+1)+' · Set '+(i+1)+' · '+a[0][0][0]+'–'+a.at(-1)[0],'Match each character to its meaning. Tap a character for the Japanese pronunciation. Use Japanese → Kanji to trace it before testing.',a.map(x=>[x[0],x[1]]),'ja')))
;[['Home row','Rest your fingers on ASDF and JKL;. Return to those keys after each word.','asdf jkl; sad ask dad lad fall flask salad add'],['Reach and return','Reach up for QWERTY and down for ZXCV. Tap the space bar with a thumb.','cat dog tree book jump quiet zebra vixen world puppy'],['Sentences','Hold Shift for the first letter and finish with a period. Match spaces exactly.','We can run.|I see a cat.|The sun is up.|It is red.|We can jump.|Open the book.|She has a kite.|Birds can fly.|He ran home.|I like math.']].forEach(([t,r,txt],i)=>{
 let a=txt.split(i===2?'|':' ');add(9,t,r,a.slice(0,3).join('  '),j=>item('Type exactly: '+a[j%a.length],a[j%a.length],'Compare each key, space and capital letter.',null,{text:true,exact:true}))
})
for(let c of courses){
 let orig=c.list.slice(),out=[],size=c.index===0?4:c.index===8?8:5
 orig.forEach((l,i)=>{
 out.push(l)
 if((i+1)%size===0&&i+1<orig.length)out.push({id:c.index+'-unit'+i,c:c.index,title:'Unit '+Math.floor((i+1)/size)+' test',exam:orig.slice(i+1-size,i+1)})
 })
 out.push({id:c.index+'-final',c:c.index,title:'Cumulative exam',exam:orig,final:true})
 c.list=out
}
const allLessons=courses.flatMap(x=>x.list),byId=Object.fromEntries(allLessons.map(x=>[x.id,x]))


