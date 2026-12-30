function reaction(i,v){
 const n=Number(v)
 return [
 n===0?'Dry eyes club.':n===12?'A monthly subscription.':n>=100?'Sending you a very big hug.':n>30?'Oh, we’ve been THROUGH it.':n===1?'One tearful cameo.':'The soundtrack was probably incredible.',
 v+', you owe us an apology.',
 n===0?'Please teach a class.':n===1?'One very long episode?':'And somehow the Earth kept spinning.',
 ['Look at you growing.','Booked, busy, emotionally buffering.','Multitasking at its finest.','Take all the time you need.'][choices[3].indexOf(v)],
 n===0?'Your pillow thanks you.':n>=10?'You and the sunrise are coworkers.':'A moment of silence for your sleep schedule.',
 n===0?'Suspiciously productive.':n>20?'Tomorrow is fully booked.':'Tomorrow has entered the chat.',
 'New personality unlocked.',
 'I can hear it in your voice.',
 n===0?'Small circles count too.':n===1?'One new character just dropped.':n>=6?'You collected a whole cast.':'The group chat got bigger.',
 'They deserve a little thank-you text.',
 'Can we bottle that feeling?',
 'Hold on. Give yourself some credit here.',
 'A little more room to breathe.',
 v===answers[1]?'Best AND worst? That month had range.':v+' gets an encore.',
 'Roll the opening credits!',
 'This deserves its own spin-off.',
 n===100?'Even the backup plans?!':n>=70?'Look at you following through.':n>=30?'Some plans became lore.':'You left room for improvisation.',
 n>=9?'Standing ovation.':n>=7?'Would renew for another season.':n>=5?'Mixed reviews. Iconic cast.':'Glad you’re here on the other side.'
 ][i]
}
function awards(a){
 const pool=[]
 function add(score,title,reason){pool.push({score,title,reason})}
 if(+a[5]>=5)add(+a[5]+8,'CEO of Tomorrow',a[5]+' plans postponed with confidence.')
 if(+a[4]>=1)add(+a[4]+10,'Sunrise Regular',a[4]+' all-nighter'+(+a[4]===1?'':'s')+'. The sun knows you by name.')
 if(+a[8]>=2)add(+a[8]+11,'Casting Director',a[8]+' new faces in this season’s cast.')
 if(+a[2]>=3)add(+a[2]+6,'Certified Overthinker',a[2]+' existential crises. Still curious.')
 if(a[16]&&+a[16]>=75)add(19,'The Closer',a[16]+'% of plans actually happened.')
 if(a[15])add(16,'Side Quest Specialist','The detour got its own episode.')
 if(a[1]&&a[1]===a[13])add(23,'Plot Twist Collector',a[1]+' won best AND toughest month.')
 if(a[3]==='I healed'||a[12])add(12,'Best Character Growth','For making space for something new.')
 if(a[4]==='0')add(11,'Defender of Bedtime','Zero all-nighters. A pillow’s best friend.')
 if(a[14])add(10,'Screenwriter of the Year','You gave the year a movie title.')
 if(a[7])add(9,'Best Original Dialogue','For a line worth repeating all year.')
 if(a[6])add(8,'Fan Club President','For commitment to the obsession.')
 if(+a[0]>0)add(7,'Big Feelings Medal','For letting yourself feel it all.')
 if(a[11])add(6,'Comeback Kid','For a win worth remembering.')
 add(0,'Lifetime Achievement','For making it through 2026.')
 add(-1,'Keeper of Secrets','Some stories stay off the record.')
 add(-2,'Best Mystery','For keeping the audience guessing.')
 return pool.sort((x,y)=>y.score-x.score).slice(0,3)
}
function reveal(){
 page=5
 app.innerHTML='<section class="panel"><div class=mascot></div><h2 aria-live=polite></h2><button id=jump>Skip reveal →</button></section>'
 const heading=app.querySelector('h2')
 app.querySelector('.mascot').append(landing.content.querySelector('.star').cloneNode(true))
 const lines=['Reviewing questionable decisions…','Finding evidence of character development…','And the awards go to…']
 let i=0
 function tick(){
 if(!heading.isConnected)return
 if(i===lines.length)return results()
 heading.textContent=lines[i++]
 setTimeout(tick,950)
 }
 app.querySelector('#jump').onclick=results
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)results()
 else tick()
}
function ending(){
 app.innerHTML=`<section class=panel><div class=tag>One last thing ♡</div><h2>Hey, you made it.</h2><p id=memory></p><p>Through the long months and the little wins nobody saw, you kept going. I hope you give yourself credit for that.</p><p class=note>See you in 2027. ♡</p><button class=primary onclick="results()">Back to my cards</button></section>`
 app.querySelector('#memory').textContent=answers[10]?'When you think back on 2026, I hope you remember this part, too. “'+answers[10]+'”':'Take a second to remember a moment you’d like to keep.'
}
function podium(c,line,accent,ink){
 c.fillStyle='#ffcf4d';c.strokeStyle=ink;c.lineWidth=12
 const cup=new Path2D('M450 395 H355 Q355 535 465 535 M630 395 H725 Q725 535 615 535 M440 360 H640 Q640 550 560 568 V625 H615 V660 H465 V625 H520 V568 Q440 550 440 360Z')
 c.fill(cup);c.stroke(cup)
 line('★',500,87,'#292116')
 awards(answers).forEach(({title,reason},i)=>{
 const y=810+i*345
 line('✳  0'+(i+1)+'  ✳',y,46,accent)
 line(title,y+100,82,ink)
 line(reason,y+179,44,ink,'D')
 })
}
