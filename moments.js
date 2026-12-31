function reaction(i,v){
 const n=i===5?[0,2,5,22,365][choices[5].indexOf(v)]:parseInt(v)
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
 if(choices[5].indexOf(a[5])>=2)add(12+choices[5].indexOf(a[5])*3,"CEO of Tomorrow","The calendar would like a word.")
 if(parseInt(a[4]))add(parseInt(a[4])+10,"Sunrise Regular","The sun knows you by name.")
 if(parseInt(a[8]))add(parseInt(a[8])+11,"Casting Director",a[8]+" new faces in this season’s cast.")
 if(a[15])add(16,'Side Quest Specialist','The detour got its own episode.')
 if(a[1]&&a[1]===a[13])add(23,'Plot Twist Collector',a[1]+' won best AND toughest month.')
 if(a[3]==='I healed'||a[12])add(12,'Best Character Growth','For making space for something new.')
 if(a[4]==='0')add(11,'Defender of Bedtime','Zero all-nighters. A pillow’s best friend.')
 if(a[7])add(9,'Best Original Dialogue','For a line worth repeating all year.')
 if(a[6])add(8,'Fan Club President','For commitment to the obsession.')
 if(parseInt(a[0]))add(7,'Big Feelings Medal','For letting yourself feel it all.')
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

// Only known choices get specific interpretations. Keep free text off these cards.
function yearStory(a){
 const friends=parseInt(a[8]), nights=parseInt(a[4]), later=choices[5].indexOf(a[5])
 const people={
  'My best friend':'My best friend deserves a co-writing credit.',
  'My mom':'My mom gets the first thank-you in the credits.',
  'My sibling':'My sibling knows which scenes we had to cut.',
  'My dad':'Dad gets a standing ovation from me.',
  'Myself':'Turns out I’m pretty good company.',
  'The group chat':'The group chat has the director’s cut.'
 }
 const habits={
  Music:'My headphones worked overtime.',
  'A TV show':'“One more episode” was legally meaningless.',
  Coffee:'Coffee deserves a producer credit.',
  'The gym':'I paid to pick things up and put them back down.',
  Scrolling:'My thumb ran a marathon.',
  'A new hobby':'I picked up a hobby and a very specific shopping list.'
 }
 const late=nights>=6
 const title=late&&friends<=2?'Selective Night Owl':late&&friends>=6?'After-Hours Socialite':
  late?'Sunrise Regular':later>=3?'CEO of Tomorrow':friends>=6?'Social Butterfly':
  a[6]==='Coffee'?'Caffeine Enthusiast':a[0]==='12'?'Monthly Subscriber':
  a[15]?'Side Quest Specialist':a[8]==='0'?'Inner Circle Loyalist':'Quiet Legend'
 const intro=late&&friends<=2?'I saw more of the moon than I did of new people.':
  late&&friends>=6?'Somehow I kept adding friends and subtracting sleep.':
  late?'The sun kept catching me at the end of my day.':
  later>=3?'I gave tomorrow a full-time job.':
  friends>=6?'I met enough people to need a seating chart.':
  nights===0?'My pillow and I had perfect attendance.':
  friends<=2?'I kept the guest list short this year.':'A few scenes from this year are staying in the vault.'
 const punch=a[0]==='12'?'Even my tears had a monthly subscription.':
  late&&later>=3?'I stayed up all night to start tomorrow.':
  parseInt(a[0])>=21?'My tissues deserve a thank-you speech.':
  a[0]==='0'?'The tear budget went untouched.':''
 const lookup=(id,map)=>Object.hasOwn(map,a[id])?map[a[id]]:''
 const yearbook=[intro,punch,lookup(6,habits),lookup(9,people)].filter(Boolean)
 if(yearbook.length===1)yearbook.push('For the rest, you had to be there.')

 const growth={
  'I healed':'Some things hurt less than they used to.',
  'Just got busy':'I filled my days. I’m still learning to leave myself a little room.',
  'A little of both':'Some days I felt lighter. Some days I just kept moving.',
  'Still figuring it out':'I’m giving myself more time to figure things out.',
  'Passed my exams':'I wish I could tell the version of me who was studying that we passed.',
  'Started something':'There was a day I finally went from thinking about it to trying it.',
  'Showed up for myself':'I got better at keeping promises to myself.',
  'Made new friends':'People I didn’t know in January are part of my life now.',
  'Kept going':'There were days when trying again took everything I had.',
  'Took a risk':'I found out what happens when I say yes before I feel ready.',
  'People pleasing':'I stopped treating everyone else’s approval like homework.',
  'An old habit':'I made room in my routine for a different version of me.',
  'A grudge':'I got some of my headspace back.',
  Perfectionism:'I let a few things be good enough.',
  'Self-doubt':'I started trusting my own voice a little more.',
  'The five-year plan':'I gave myself permission to change the plan.'
 }
 const arc=[
  lookup(3,growth),
  a[11]&&(lookup(11,growth)||'There’s a win I want to remember, even if I keep it to myself.'),
  a[12]&&(lookup(12,growth)||'I know what it took to let that go.')
 ].filter(Boolean)
 if(!arc.length)arc.push('Some changes are easier to see with a little distance. Ask me again next year.')
 const scenes={
  'A trip':'Best scene? The one where I got out of town.',
  'A late-night talk':'I’d replay the conversation that went way past bedtime.',
  'A random hangout':'The best scene wasn’t even on the calendar.',
  'A family dinner':'I’d pull up a chair at that table again.',
  'A celebration':'Keep the scene where we got to celebrate.',
  'A quiet morning':'My favorite scene barely had any dialogue.'
 }
 const detours={
  'A midnight walk':'Shot on location while everyone else slept.',
  'A new hobby':'The hobby montage deserves a sequel.',
  'A deep dive online':'The research alone could fill a documentary.',
  'A spontaneous trip':'Bonus footage from an unscheduled getaway.',
  'A DIY disaster':'The blooper reel comes with assembly instructions.',
  'A group project':'An ensemble production, in theory.'
 }
 const [low,high]=[a[1],a[13]]
 const monthsReview=low&&low===high?low+' humbled me and stole the show. I’d watch it twice.':
  [low&&'I’d cut '+low+' down to a trailer.',high&&'Give '+high+' a whole season.'].filter(Boolean).join(' ')
 const review=[monthsReview,lookup(10,scenes)||lookup(9,people),lookup(15,detours)].filter(Boolean)
 if(!review.length)review.push(a[17]?'The score says it all. I’m keeping the outtakes.':'No spoilers. The director declined to comment.')
 const verdict=!a[17]?'Unrated by request.':+a[17]>=9?'Run it back. Same cast.':+a[17]>=7?'Worth the price of admission.':+a[17]>=5?'Mixed reviews. Iconic cast.':'Very glad the credits rolled.'
 return {title,yearbook,arc,review,verdict}
}
