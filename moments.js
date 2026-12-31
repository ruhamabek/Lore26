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
 i===13&&v.includes(answers[1])?'Best AND worst? That month had range.':['','That good, huh?','A little highlight reel.','Okay, we have a whole season.'][v.length],
 'Roll the opening credits!',
 'This deserves its own spin-off.',
 n===100?'Even the backup plans?!':n>=70?'Look at you following through.':n>=30?'Some plans became lore.':'You left room for improvisation.',
 n>=9?'Standing ovation.':n>=7?'Would renew for another season.':n>=5?'Mixed reviews. Iconic cast.':'Glad you’re here on the other side.'
 ][i]
}
// Called with only the answers approved for public display.
function publicStory(a){
 const option=id=>choices[id].indexOf(a[id])+1
 const hobbies=choices[6].map((x,k)=>(a[6]||[]).includes(x)?k+1:0).filter(Boolean)
 const detour=option(15),plans=option(5)
 const seed=hobbies.reduce((n,h)=>n*19+h,0)*17+detour*11+plans*7
 const moods=[
  ['Unscheduled','Adventure','Somehow the detours','got their own detours.','Well, That Happened.','Adventure comedy','a terrible sense of direction','Taking the scenic route','Unexpected invitations','Overplanning'],
  ['Golden Hour','Club','Tiny moments, excellent lighting,','a camera roll with no storage.','Just One More Photo','Indie comedy','the last 4% of my battery','Collecting good days','Little celebrations','Waiting for a special occasion'],
  ['Midnight','Mixtape','A different soundtrack','for every plot twist.','Skip Intro? Never.','Coming-of-age musical','a suspiciously good playlist','On my own frequency','Kitchen concerts','Playing it safe'],
  ['Beautiful','Chaos','Loose plans, strong opinions,','impeccable comic timing.','It Was in the Plan','Mockumentary','a calendar with trust issues','Making it up as I go','Excellent detours','Unnecessary meetings'],
  ['Sunday','Morning','Slow scenes, warm light,','good things on a small scale.','No Rush, Really','Slice of life','a very comfortable chair','Taking my sweet time','Long breakfasts','Rushing the good parts'],
  ['Curious','By Nature','One quick question turned into','a whole documentary.','One Last Rabbit Hole','Mystery comedy','seventeen open tabs','Following my curiosity','Oddly specific hobbies','Unopened bookmarks']
 ]
 const more=[
 ['Paperback','Summer','I kept losing my place','in the best possible way.'],
 ['Bonus','Level','A few hidden shortcuts.','A lot of extra lives.'],
 ['Little','Treats','Good things came in','very small paper bags.'],
 ['Window','Seat','I took the long way home','for the view.'],
 ['Studio','Hours','A little trial and error,','a lot of making things.'],
 ['Off','Duty','The phone was on silent.','The snacks were within reach.'],
 ['First','Draft','I made it up as I went.','The edits can wait.'],
 ['Front Row','Energy','Somebody had to start','the standing ovation.'],
 ['After','Hours','The best ideas turned up','after the lights went out.'],
 ['Pocket','Cinema','Even the walk to the bus','had a soundtrack.'],
 ['Slow','Bloom','A lot happened between','the before and after photos.'],
 ['Open','Tabs','Many interests.','One very tired laptop.'],
 ['Weekend','Postcard','Wish you were here.','Bring better shoes.'],
 ['Color','Outside','The margins were always','the most interesting part.'],
 ['In','Motion','A little momentum','went a very long way.'],
 ['Deep','Cut','The best track was hiding','on the second side.'],
 ['Soft','Focus','The blurry photos','are the ones I kept.'],
 ['Lucky','Detour','Wrong turn. Right place.','Would get lost again.']
 ]
 const looks=[...moods.map(row=>row.slice(0,4)),...more]
 const match=[[2,21],[15,1],[4,8],[20,16],[6,5],[7,3],[17,3],[8,4],[22,1],[10,17],[19,10],[9,18],[11,4],[12,14],[5,19]]
 const routes=[0,14,16,17,23,12,13]
 const focus=hobbies[(plans+detour)%hobbies.length]
 const mood=detour&&(!focus||seed%4===0)?routes[detour]:focus?match[focus-1][(plans+detour+hobbies.length)%2]:plans>=4?3:0
 const forecasts=[...moods.map(row=>row.slice(7)),
 ['Trying the weird idea','First attempts','Second guessing'],['Out of office','Long weekends','Alarm clocks'],['Making room for fun','Unplanned adventures','Calendar clutter'],['In my creative era','Finished projects','Blank pages'],['Here for the good bits','Inside jokes','Group chat logistics'],['Going off script','New traditions','Predictable endings']]
 const details=[...looks[mood],...movieFor(a,seed).slice(0,3),...forecasts[(Math.floor(seed/7)+detour*5)%forecasts.length]]
 const awards=[]
 const add=(name,reason)=>awards.push([name,reason])
 if(plans>=4)add('CEO of Tomorrow','“I’ll start tomorrow” · '+a[5].toLowerCase()+'.')
 if(parseInt(a[4])>=3)add('Sunrise Regular',a[4]+' all-nighters. The sun knows me by name.')
 const badges=[
 ['Playlist Curator','For giving music the starring role.'],['End Credits Expert','For a year of movies and TV.'],
 ['Caffeine Critic','For a year fueled by coffee.'],['Gym Regular','For making the gym a favorite place.'],
 ['Page Turner','For a year spent between chapters.'],['Certified Gamer','For making gaming a whole personality.'],
 ['Scroll Scholar','For studying the TikTok algorithm.'],['Resident Foodie','For keeping food on the agenda.'],
 ['Camera Roll Curator','For putting photography in focus.'],['Code Whisperer','For making coding a favorite hobby.'],
 ['Style Director','For a year of fashion experiments.'],['Window Seat Club','For keeping travel on the wish list.'],
 ['Nap Ambassador','For treating sleep as an art form.'],['Study Club President','For making studying a whole event.'],
 ['Curiosity Club','For trying a new hobby.']]
 for(const h of hobbies.slice(0,1))add(...badges[h-1])
 if(parseInt(a[8])>0)add('Casting Director',a[8]+' new friends joined the cast.')
 if(a[0]==='12')add('Monthly Subscriber','Twelve cries. One for every month.')
 if(a[4]==='0')add('Bedtime Champion','Zero all-nighters. My pillow approves.')
 if(detour)add('Side Quest Specialist','For the bonus episode · '+a[15])
 if(plans===1)add('Right on Schedule','Never promised to start tomorrow.')
 if(a[11])add('Personal Best','For a win worth celebrating.')
 if(a[13])add('Replay Director','For picking a highlight reel of '+a[13].length+(a[13].length===1?' month.':' months.'))
 if(a[7])add('Best Dialogue','For a catchphrase worth repeating.')
 add('Lifetime Achievement','For making it through 2026.')
 add('Keeper of the Lore','For knowing what stays off the record.')
 add('Best Leading Role','For starring in all 365 episodes.')

 const icons=['phones','tape','cup','weight','book','game','phone','fruit','cam','code','shirt','plane','moon','list','star']
 const pack=(a[6]||[]).map(label=>({label,icon:icons[choices[6].indexOf(label)]||'star'}))
 const extras=['cam','star','calendar','list','moon','tape','fruit']
 if(detour)pack.push({label:a[15],icon:['star','moon','list','phones','plane','star','calendar'][detour]})
 for(let i=0;pack.length<6;i++){
 const icon=extras[(seed+i)%extras.length]
 if(!pack.some(o=>o.icon===icon))pack.push({icon,label:''})
 }
 return {mood,details,awards:awards.slice(0,3),pack}
}
function reveal(){
 page=0
 app.innerHTML='<section class="panel"><div class=mascot></div><h2 aria-live=polite></h2><button id=jump>Skip reveal →</button></section>'
 const heading=app.querySelector('h2')
 app.querySelector('.mascot').append(landing.content.querySelector('.star').cloneNode(true))
 const lines=['Reviewing questionable decisions…','Finding evidence of character development…','Packing your starter pack…']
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
 const story=yearStory(answers)
 app.innerHTML=`<section class="panel letter"><div class=tag>Just for you ♡</div>
 <h2>My private recap</h2><small>Only in this tab · Never included in your cards</small>
 <div id=journal></div><button class=primary onclick="results()">Back to my cards</button></section>`
 const journal=app.querySelector('#journal')
 function entry(title,lines){
 const section=document.createElement('section')
 const h=document.createElement('h3');h.textContent=title;section.append(h)
 for(const value of lines){const p=document.createElement('p');p.textContent=value;section.append(p)}
 journal.append(section)
 }
 if(photo)journal.prepend(photo)
 if(order.slice(1).some(i=>answers[i])){
 entry(story.title, [story.yearbook.join(' ')])
 entry('A note to myself',story.arc)
 const keepsakes=[[6,'On repeat'],[9,'My person'],[10,'The moment I’d keep'],[7,'Things I kept saying'],[11,'A win worth remembering'],[12,'What I let go of']]
 const details=keepsakes.filter(([i])=>answers[i]).map(([i,label])=>label+' — '+(Array.isArray(answers[i])?answers[i].join(', '):answers[i]))
 if(details.length)entry('For the record',details)
 entry('If I could replay it',[story.review.join(' '),story.verdict])
 }
 entry(answers[18]?'Hey, '+answers[18]+' ♡':'Hey, you made it ♡',['Before you turn the page, give yourself a little credit for the parts of this year only you know about. See you in 2027.'])
 window.scrollTo(0,0)
}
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
 const [low,high]=[a[1],(a[13]||[]).join(', ')]
 const monthsReview=low&&low===high?low+' humbled me and stole the show. I’d watch it twice.':
  [low&&'I’d cut '+low+' down to a trailer.',high&&'Give '+high+' a whole season.'].filter(Boolean).join(' ')
 const review=[monthsReview,lookup(10,scenes)||lookup(9,people),lookup(15,detours)].filter(Boolean)
 if(!review.length)review.push(a[17]?'The score says it all. I’m keeping the outtakes.':'No spoilers. The director declined to comment.')
 const verdict=!a[17]?'Unrated by request.':+a[17]>=9?'Run it back. Same cast.':+a[17]>=7?'Worth the price of admission.':+a[17]>=5?'Mixed reviews. Iconic cast.':'Very glad the credits rolled.'
 return {title,yearbook,arc,review,verdict}
}

// Title, genre, director, and logline. The three credits identify a film in shared links.
const cinema=[
 ['Well, That Happened.','Adventure comedy','a terrible sense of direction','A wrong turn on the way to a perfectly ordinary year becomes the entire itinerary.'],
 ['Everything Is Fine','Psychological thriller','the notes app','A perfectly calm narrator keeps a list called Things to Panic About Later. It has chapters.'],
 ['Tomorrow, Probably','Time-loop comedy','the snooze button','Every morning, our hero wakes up one day away from starting a very important project.'],
 ['Some Assembly Required','Mockumentary','one missing screw','A ten-minute tutorial turns into a three-day investigation into who threw away the box.'],
 ['The Art of Doing Nothing','Slice of life','a sunlit window','A reader clears an entire afternoon for one more chapter. The kettle has a supporting role.'],
 ['365 Unread Messages','Mystery','the group chat','Someone replies “wait, WHAT?” and a detective must scroll back eleven months for context.'],
 ['Against My Better Judgment','Dark comedy','a suspiciously good idea','One little “why not?” sets off a chain of events that makes a very good story much later.'],
 ['The Unexpected Comeback','Sports drama','a second wind','Just as the crowd starts packing up, the underdog asks how much time is left on the clock.'],
 ['Somewhere Between Plans','Coming of age','a change of heart','Two versions of the future meet at a bus stop. Neither one has the right fare.'],
 ['Running on 2%','Survival thriller','poor time management','A student repeatedly mistakes a deadline for a start date. The laptop has other plans.'],
 ['Side Quest Accepted','Fantasy adventure','a mysterious stranger','A small favor turns into a cross-country quest. The main mission is still on the loading screen.'],
 ['In My Defense','Courtroom comedy','a very biased jury','The accused presents a compelling case for one more episode. The evidence is autoplay.'],
 ['The Last Ten Minutes','Heist movie','a ticking clock','An unlikely crew races to submit a group project. Only one person has the password.'],
 ['Off the Map','Road movie','a missed exit','A day trip runs out of directions just in time for the best stop of the year.'],
 ['One More Song','Musical','the shuffle button','An ordinary walk home turns into a sold-out concert for an audience of one.'],
 ['Proof of Life','Photo essay','the camera roll','A stray photograph leads to a year of small moments nobody remembered posing for.'],
 ['A Minor Bug','Science fiction','a missing bracket','A programmer fixes one tiny error and opens a portal to seventeen new ones.'],
 ['Table for Six','Ensemble comedy','the last slice','Six friends try to agree on dinner. By the time they decide, the breakfast menu is out.'],
 ['The Midnight Shift','Noir','a streetlight','The city goes quiet. One familiar street looks different enough to follow all the way home.'],
 ['The First Draft','Indie drama','a blank page','An amateur finally begins the project they’ve been planning. The opening line changes everything.'],
 ['Just Five More Minutes','Dream fantasy','a very soft pillow','A nap lasts exactly five minutes in one universe and an entire afternoon in another.'],
 ['Unexplained Phenomena','Investigative documentary','seventeen open tabs','A harmless search for one fact ends at 3 a.m. with a new area of expertise.'],
 ['The Usual, Please','Café comedy','a double espresso','A regular tries to change their order. The entire café has already started making it.'],
 ['Best Dressed Extra','Fashion satire','the bedroom mirror','A background character arrives overdressed for a quick errand and steals the whole scene.']
]
function movieFor(a,seed){
 const loves=v=>a[6]?.includes(v)
 const late=parseInt(a[4])>=6, delays=choices[5].indexOf(a[5])>=3
 const quest=choices[15].indexOf(a[15])
 if(late&&delays)return cinema[9]
 if(loves('Gaming')&&quest>=0)return cinema[10]
 if(loves('Reading')&&a[10]==='A quiet morning')return cinema[4]
 if(+a[17]>=8&&a[11])return cinema[7]
 const candidates=new Set()
 const add=id=>candidates.add(id)
 const filmsByHobby=[14,11,22,7,4,10,5,17,15,16,23,13,20,12,19]
 choices[6].forEach((h,k)=>{if(loves(h))add(filmsByHobby[k])})
 if(quest>=0)add([18,19,21,13,3,12][quest])
 if(delays)add(2)
 if(late)add(18)
 if(a[11]==='Took a risk')add(6)
 if(a[11]==='Started something')add(19)
 if(a[11]==='Made new friends'||parseInt(a[8])>=6)add(17)
 if(a[11]==='Kept going')add(7)
 if(a[10]==='A family dinner')add(17)
 if(a[10]==='A trip')add(13)
 if(a[10]==='A quiet morning')add(4)
 if(a[10]==='A late-night talk')add(18)
 if(a[9]==='The group chat')add(5)
 if(a[17]&&+a[17]<5)add(1)
 if(a[13]?.length)add(8)
 if(!candidates.size)return cinema[0]
 const tie=seed+(parseInt(a[4])||0)+(parseInt(a[8])||0)+(+a[17]||0)+(a[13]?.length||0)
 return cinema[[...candidates][tie%candidates.size]]
}
