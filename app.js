let photoSource='',ignoredHandle='',photoJob=0
const questions=['How many times did you cry this year?','Which month humbled you the most?','How many existential crises did you have?','Did you heal or just get busy?','How many all-nighters did you pull?','How many times did you say “I’ll start tomorrow”?','What was your biggest obsession?','What was your most overused phrase?','How many new friends did you make?','Who was your person of the year?','What was your favorite memory?','What was your biggest win?','What did you finally let go of?','Which month would you relive?','Rate your 2026 out of 10.']
const labels=['Crying sessions','Toughest month','Existential crises','Healing status','All-nighters','“I’ll start tomorrow”','Biggest obsession','Most used phrase','New friends','Person of the year','Favorite memory','Biggest win','Finally let go of','Best month','Year rating']
questions.splice(14,0,'If your 2026 were a movie, what would you call it?','What was your most unnecessary side quest?','What percentage of your plans actually happened?')
labels.splice(14,0,'Movie title','Side quest','Plans completed')
const months='January February March April May June July August September October November December'.split(' ')
const choices={1:months,13:months,3:['I healed','Just got busy','A little of both','Still figuring it out']}
let answers=[],theme=0,page=0
function home(){if(location.hash)history.replaceState(null,"",location.pathname+location.search);app.innerHTML=landing.innerHTML}
if(!/^#r[12]=/.test(location.hash))home()
const order=[18,0,1,3,4,5,6,7,8,9,10,11,12,13,15,17]
questions[18]='Who are you?'
questions[7]='What words did you abuse this year?'
const ranges=['0','1–2','3–5','6–10','11–20','21+']
Object.assign(choices,{
 0:['0','1–2','3–5','6–11','12','13–20','21–30','31+'],4:ranges,5:['Never','Once or twice','A few times','Most weeks','Basically daily'],
 6:['Music','A TV show','Coffee','The gym','Scrolling','A new hobby'],
 8:ranges,9:['My best friend','My mom','My sibling','My dad','Myself','The group chat'],
 10:['A trip','A late-night talk','A random hangout','A family dinner','A celebration','A quiet morning'],
 11:['Passed my exams','Started something','Showed up for myself','Made new friends','Kept going','Took a risk'],
 12:['People pleasing','An old habit','A grudge','Perfectionism','Self-doubt','The five-year plan'],
 15:['A midnight walk','A new hobby','A deep dive online','A spontaneous trip','A DIY disaster','A group project'],
 17:Array.from({length:11},(_,i)=>String(i))
})
questions[6]='What were you obsessed with?'
questions[13]='Which months would you relive?'
choices[6]=['Music','Movies & TV','Coffee','The gym','Reading','Gaming','TikTok','Food','Photography','Coding','Fashion','Traveling','Sleeping','Studying','A new hobby']
let photo=null,words=[]
function quiz(step,dir=1){
 showProfile=false
 if(step===order.length)return reveal()
 const i=order[step],profile=i===18,tags=i===7,opts=choices[i]||[],custom=[9,10,11,12,15].includes(i)
 const limit=i===6?5:i===13?3:0
 const selected=limit?[...(answers[i]||[])]:[]
 const title=profile?'Your profile':i<4?'Emotional damage':i<8?'The chaos':i<11?'The people':'Character development'
 app.innerHTML=`<form class=panel style="--dir:${dir}"><small>${step+1} / 16 · ${title}</small><div class=meter role=progressbar aria-label="Quiz progress" aria-valuemin="0" aria-valuemax="16" aria-valuenow="${step+1}"><div style="--from:${Math.max(0,step+1-dir)/16};--to:${(step+1)/16}"></div></div><h2 id=question>${questions[i]}</h2>
 ${limit?'<div id=count></div>':''}<div class="picks q${i}">${opts.map((v,k)=>`<button type=button class=option style="--k:${k}" data-value="${v}">${i===0&&v==='12'?'Exactly 12':v}</button>`).join('')}</div>
 ${tags?'<div id=tags></div><small>On Highlights by default. Hide individual phrases in Customize. Up to 4 phrases. Press Enter, Tab or + to add.</small>':''}
 ${i===6?'<div id=extras></div><div class=entry><input id=other maxlength=30 placeholder="Add your own…" aria-label="Other obsession"><button type=button id=insert>+ Add</button></div>':''}
 ${profile||custom||tags?'<div class=entry><input id=typed aria-labelledby=question maxlength="'+(tags?22:profile?32:48)+'" placeholder="'+(profile?'Name or @channel':tags?'bruh, beka…':'Or write your own…')+'">'+(tags?'<button type=button id=plus aria-label="Add phrase">+</button>':'')+'</div>':''}
 ${profile?`<small>Optional · Private unless you turn on your profile on the cards</small><div class=entry><label class=upload><span id=photoLabel>Choose photo</span><input type=file accept="image/png,image/jpeg,image/webp" hidden></label></div><small id=notice>Entering an @handle automatically checks Telegram for a public photo. Only the handle is sent to Lore26 and Telegram.</small><button type=button id=noPhoto hidden>Continue without photo</button><div id=portrait></div>`:''}
 <div class=note role=status></div><div class=row><button type=button id=back>← Back</button><button type=button id=skip>Skip</button><button class=primary>${step===15?'Reveal →':'Next →'}</button></div></form>`
 const $=s=>app.querySelector(s),field=$('#typed'),form=$('form'),note=$('.note')
 let value=answers[i]||'',busy=false
 if(field&&!tags)field.value=opts.includes(value)?'':value
 function refresh(){
 if(limit){
 value=selected.length?[...selected]:''
 $('#count').textContent='Pick up to '+limit+'  ·  '+selected.length+' / '+limit
 if(i===6){
 $('#extras').replaceChildren(...selected.filter(x=>!opts.includes(x)).map(x=>{
 const b=document.createElement('button');b.type='button';b.textContent=x+' ×';b.onclick=()=>pick(x);return b
 }))
 $('#other').disabled=$('#insert').disabled=selected.length>=limit
 }
 }
 form.querySelectorAll('.option').forEach(b=>{
 const active=limit?selected.includes(b.dataset.value):value===b.dataset.value
 b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)
 b.disabled=!!limit&&!active&&selected.length>=limit
 })
 if(tags){
 $('#tags').replaceChildren(...words.map((w,k)=>{
 const b=document.createElement('button');b.type='button';b.textContent=w+' ×'
 b.onclick=()=>{words.splice(k,1);refresh()};return b
 }))
 field.disabled=words.length>=4
 value=[...words,field.value.trim()].filter(Boolean).join(' · ')
 }
 if(profile){
 $('#photoLabel').textContent=photo?'Change photo':'Choose photo'
 $('#noPhoto').hidden=!busy
 $('#portrait').replaceChildren()
 if(photo){const remove=document.createElement('button');remove.type='button';remove.textContent='Remove photo';remove.onclick=()=>form.removePhoto();$('#portrait').append(photo,remove)}
 }
 answers[i]=value
 const nextNote=profile?'Your year, your credits.':value?reaction(i,value):''
 if(note.textContent!==nextNote){
 note.textContent=nextNote
 note.classList.remove('reacting')
 if(nextNote){void note.offsetWidth;note.classList.add('reacting')}
 }
 $('.primary').disabled=busy||(!profile&&!value)
 }
 function pick(v){
 if(limit){
 const k=selected.indexOf(v)
 if(k>=0)selected.splice(k,1)
 else if(selected.length<limit)selected.push(v)
 }else value=v
 if(field)field.value=''
 refresh()
 }
 form.querySelectorAll('.option').forEach(b=>b.onclick=()=>pick(b.dataset.value))
 if(i===6){
 const input=$('#other')
 function insert(){
 const v=input.value.trim()
 if(v&&!selected.some(x=>x.toLowerCase()===v.toLowerCase()))pick(v)
 input.value='';refresh()
 }
 $('#insert').onclick=insert
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();insert()}}
 input.oninput=()=>$('.primary').disabled=!selected.length&&!input.value.trim()
 }
 if(field)field.oninput=()=>{value=field.value.trim();refresh()}
 function add(){
 const word=field.value.trim()
 if(word&&words.length<4&&!words.includes(word))words.push(word)
 field.value='';refresh();field.focus()
 }
 if(tags){
 $('#plus').onclick=add
 field.onkeydown=e=>{if(!e.isComposing&&['Enter','Tab',','].includes(e.key)&&field.value.trim()){e.preventDefault();add()}}
 }
 if(profile){
 let timer
 function stop(){
 clearTimeout(timer);photoJob++;busy=false
 }
 function clearPhoto(){
 stop();photo=null;photoSource='';ignoredHandle=value.toLowerCase();refresh()
 }
 async function load(source,key){
 const job=++photoJob
 busy=true;refresh();note.textContent='Getting your photo…'
 try{
 const blob=await source()
 if(!blob||blob.size>10000000||!/^image\/(jpeg|png|webp)$/.test(blob.type))throw Error()
 const img=new Image();img.src=URL.createObjectURL(blob)
 try{await img.decode()}finally{URL.revokeObjectURL(img.src)}
 if(job!==photoJob||!form.isConnected)return
 photo=img;photoSource=key;busy=false;refresh()
 }catch{
 if(job!==photoJob||!form.isConnected)return
 busy=false;refresh()
 note.textContent=key==='upload'?'Try a JPG or PNG under 10 MB.':'No photo found. Upload one or keep going.'
 }
 }
 $('#noPhoto').onclick=clearPhoto
 form.removePhoto=clearPhoto
 form.cancelPhoto=stop
 $('input[type=file]').onchange=e=>{
 const file=e.target.files[0]
 if(file){stop();load(()=>file,'upload');e.target.value=''}
 }
 function schedule(){
 stop()
 const key=value.toLowerCase()
 if(photoSource&&photoSource!=='upload'&&photoSource!==key){photo=null;photoSource=''}
 refresh()
 if(photo||ignoredHandle===key||!/^@\w{5,32}$/.test(key))return
 if(location.protocol==='file:'){note.textContent='Telegram lookup works on the hosted site. You can upload a photo here.';return}
 busy=true;refresh();note.textContent='Looking for your Telegram photo…'
 timer=setTimeout(()=>load(async()=>{
 const res=await fetch('/api/photo',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({handle:key.slice(1)}),signal:AbortSignal.timeout(8000)})
 if(!res.ok)throw Error()
 return res.blob()
 },key),750)
 }
 field.oninput=()=>{value=field.value.trim();schedule()}
 schedule()
 }
 refresh()
 window.scrollTo(0,0)
 function move(to,dir=1){
 if(form.inert)return
 if(profile)form.cancelPhoto()
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return quiz(to,dir)
 form.inert=true
 const exit=form.animate([{opacity:1,transform:'translateX(0)'},{opacity:0,transform:'translateX('+(-dir*24)+'px)'}],{duration:115,fill:'forwards'})
 exit.onfinish=()=>{if(form.isConnected)quiz(to,dir)}
 }
 form.onsubmit=e=>{e.preventDefault();if(!busy){if(i===6&&$('#other').value.trim())$('#insert').click();if(tags)add();move(step+1)}}
 $('#back').onclick=()=>{if(tags)add();step?move(step-1,-1):home()}
 $('#skip').onclick=()=>{answers[i]='';if(profile)form.removePhoto();if(tags)words=[];move(step+1)}
}
const styles=[['Scrapbook','#fffaed','#201e19','#db432c','B'],['Midnight','#14132c','#faf8ff','#baabff','B'],['Soft pink','#ffe1ef','#581434','#aa205b','D'],['Retro','#ffcf69','#462315','#a32c10','serif'],['Newspaper','#f4f2ef','#111','#444','serif']]
let showProfile=false
const visibility=new Map()
const fields=[
 [0,'Crying sessions'],[4,'All-nighters'],[8,'New friends'],[5,'“I’ll start tomorrow”'],
 [13,'Month to relive'],[11,'Biggest win'],[9,'Person of the year'],[10,'Favorite memory'],[7,'On repeat'],
 [6,'Obsession'],[15,'Side quest'],[17,'Year rating']
]
function publicFields(){
 return fields.flatMap(([id,label])=>{
 const raw=id===7?words:answers[id]
 const values=Array.isArray(raw)?raw:raw?[raw]:[]
 return values.map(value=>{
 const key=JSON.stringify([id,value])
 const safe=[4,5,7,8,13,17].includes(id)||[6,11,15].includes(id)&&choices[id].includes(value)
 return {id,label,value,key,visible:visibility.get(key)??safe}
 })
 })
}
function visibleAnswers(){
 const a=[]
 for(const {id,value,visible} of publicFields()){
 if(!visible)continue
 if([6,7,13].includes(id))(a[id]??=[]).push(value)
 else a[id]=value
 }
 return a
}
function customize(view,paint){
 const modal=document.createElement('dialog')
 modal.className='customize'
 modal.setAttribute('aria-label','Customize cards')
 modal.innerHTML=`<h2>Customize cards</h2><p>Checked answers can appear on your cards. Uncheck one to hide it everywhere, including awards.</p>
 <div class=choices></div><footer><button>Cancel</button><button class=primary>Done ✓</button></footer>`
 const list=modal.querySelector('.choices')
 const data=publicFields()
 const groups=[['In numbers',[0,4,8,5]],['Highlights',[13,11,9,10,7]],['Interests & side quests',[6,15]],['Movie rating',[17]]]
 const first=[2,0,0,1,2,3][page]
 for(const [heading,ids] of [...groups.slice(first),...groups.slice(0,first)]){
 const rows=data.filter(f=>ids.includes(f.id))
 if(!rows.length)continue
 const h=document.createElement('h3');h.textContent=heading;list.append(h)
 for(const f of rows){
 const row=document.createElement('label')
 row.innerHTML='<input type=checkbox><span><b></b><small></small></span>'
 row.querySelector('b').textContent=f.label
 row.querySelector('small').textContent=f.value
 f.input=row.querySelector('input');f.input.checked=f.visible
 list.append(row)
 }
 }
 if(!data.length)list.textContent='No answers to show yet. Use Edit answers to add some.'
 modal.querySelector('button').onclick=()=>modal.close()
 modal.querySelector('.primary').onclick=()=>{
 for(const f of data)visibility.set(f.key,f.input.checked)
 paint();modal.close()
 }
 modal.onclose=()=>modal.remove()
 view.append(modal);modal.showModal()
}
const titles=['Aesthetic','In numbers','Lore Awards','Highlights','Starter pack','My movie']
function results(){
 app.innerHTML=`<section class=viewer>
 <button id=custom>✎ Customize</button><details class=more><summary aria-label="More options">•••</summary><div>
 <label id=identity><input type=checkbox> Include my profile</label>
 <button id=single>Save current card</button><button id=personal>View private recap ♡</button>
 <button id=edit>Edit answers</button><button id=reset>Start over</button>
 </div></details>
 <div class=stage>
 <div class=steps>${titles.map((t,k)=>`<button aria-label="${t}" data-go="${k}"></button>`).join('')}</div>
 ${titles.map((t,k)=>`<canvas width=1080 height=1920 aria-label="${t}" data-go="${k}"></canvas>`).join('')}
 <button class="arrow left" aria-label="Previous card">‹</button>
 <button class="arrow right" aria-label="Next card">›</button>
 </div>
 <div class=swatches>${styles.map(([name],i)=>`<button title="${name}" aria-label="${name}" style="--color:${['#ffda54','#292748','#ffa7c8','#fb853e','#f4f2ef'][i]}"></button>`).join('')}</div>
 <div class=actions><button class=primary id=save>Save recap ↓</button><button id=share>Share ↗</button></div>
 <output id=status></output></section>`
 window.scrollTo(0,0)
 const view=app.querySelector('.viewer'),find=s=>view.querySelector(s)
 const cards=[...view.querySelectorAll('canvas')],dots=[...view.querySelectorAll('.steps button')]
 const menu=find('details'),stage=find('.stage'),status=find('output')
 let files=[],timer,ready=false
 function message(s){
 status.textContent=s;clearTimeout(timer);timer=setTimeout(()=>status.textContent='',3500)
 }
 function position(){
 cards.forEach((el,k)=>{
 const offset=(k-page+6)%6
 el.className=offset===0?'current':offset===1?'after':offset===5?'before':'away'
 el.setAttribute('aria-hidden',offset!==0)
 dots[k].setAttribute('aria-current',k===page)
 dots[k].classList.toggle('passed',k<=page)
 })
 find('.right').setAttribute('aria-label',page===5?'Open private recap':'Next card')
 find('.right').textContent=page===5?'♡':'›'
 find('.right').classList.toggle('last',page===5)
 }
 function go(k){
 menu.open=false
 if(k===6){
 const prompt=document.createElement('dialog')
 prompt.id='confirmPrivate'
 prompt.innerHTML='<h2>One last thing ♡</h2><p>Your private recap includes personal answers. Open it when you’re ready. It stays out of your downloads.</p><div class=row><button>Back</button><button class=primary>Open recap</button></div>'
 prompt.querySelector('button').onclick=()=>prompt.close()
 prompt.querySelector('.primary').onclick=()=>{prompt.close();ending()}
 prompt.onclose=()=>prompt.remove()
 view.append(prompt);prompt.showModal();return
 }
 page=(k+6)%6;position()
 }
 function paint(){
 if(!ready||!view.isConnected)return
 files=[]
 cards.forEach((el,k)=>draw(el,k))
 view.querySelectorAll('.swatches button').forEach((el,k)=>el.setAttribute('aria-pressed',theme===k))
 }
 const identity=find('#identity')
 identity.hidden=!photo&&!answers[18]
 const toggle=identity.querySelector('input')
 toggle.checked=showProfile
 toggle.onchange=()=>{showProfile=toggle.checked;paint()}
 find('#custom').onclick=()=>customize(view,paint)
 find('#edit').onclick=()=>quiz(0)
 find('#personal').onclick=ending
 find('#reset').onclick=()=>{if(confirm('Clear your answers?')){answers=[];words=[];photo=null;visibility.clear();photoSource=ignoredHandle='';showProfile=false;page=theme=0;home()}}
 view.onclick=e=>{if(!menu.contains(e.target))menu.open=false}
 view.querySelectorAll('.swatches button').forEach((el,k)=>el.onclick=()=>{theme=k;paint()})
 find('.left').onclick=()=>go(page-1)
 find('.right').onclick=()=>go(page+1)
 dots.forEach((el,k)=>el.onclick=()=>go(k))
 let touch,ignoreUntil=0
 stage.ontouchstart=e=>{touch=e.touches[0]}
 stage.ontouchend=e=>{
 if(!touch)return
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
 if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)){ignoreUntil=Date.now()+400;go(page+(dx<0?1:-1))}
 touch=null
 }
 cards.forEach((el,k)=>el.onclick=()=>{
 if(Date.now()<ignoreUntil)return
 if(k!==page)return go(k)
 const dialog=document.createElement('dialog')
 dialog.className='zoom'
 dialog.innerHTML='<img alt="Full size card"><button aria-label="Close preview">×</button>'
 dialog.querySelector('img').src=el.toDataURL()
 dialog.onclick=()=>dialog.close()
 dialog.onclose=()=>dialog.remove()
 view.append(dialog);dialog.showModal()
 })
 function file(k){
 if(!files[k])files[k]=new Promise((resolve,reject)=>cards[k].toBlob(blob=>{
 if(!blob)return reject(Error('PNG export failed'))
 resolve(new File([blob],'Lore26-0'+(k+1)+'.png',{type:'image/png'}))
 }))
 return files[k]
 }
 async function exportCards(mode){
 if(!ready)return
 menu.open=false
 const current=page
 try{
 if(mode==='one')return saveFile(await file(current))
 const images=await Promise.all(cards.map((_,k)=>file(k)))
 saveFile(await archive(images))
 }catch{message('Couldn’t save. Try saving one card from the menu.')}
 }
 find('#save').onclick=()=>exportCards('all')
 find('#single').onclick=()=>exportCards('one')
 function openShare(){
 const current=page
 const dialog=document.createElement('dialog')
 dialog.className='shareSheet'
 dialog.setAttribute('aria-labelledby','shareTitle')
 let link=''
 const icons=[
 '<path fill="#299fdb" d="M0 0h40v40H0z"/><path fill="white" d="M7 19L31 9Q33 8 32 13L28 31Q27 33 24 31L16 25L26 15Q27 14 25 15L13 23L7 21Q4 20 7 19"/>',
 '<path fill="#20bb63" d="M0 0h40v40H0z"/><path d="M10 26a12 12 0 1 1 5 5l-7 2z" stroke="white" fill="none" stroke-width="2"/><path fill="white" d="M15 13q2-1 3 4l-1 2q1 3 5 4l2-2 4 2q0 5-5 4-8-2-10-10 0-4 2-4"/>',
 '<path d="M9 22v9h22v-9M20 25V8m-8 8 8-8 8 8" fill="none" stroke="currentColor" stroke-width="2.6"/>'
 ]
 dialog.innerHTML=`<button class=closeSheet aria-label="Close">×</button>
 <h2 id=shareTitle>Share your recap</h2>
 <div class=scope><button aria-pressed=true>This card</button><button aria-pressed=false>Select cards</button><button aria-pressed=false>All 6 cards</button></div>
 <div class=miniatures></div>
 <p class=detail></p>
 <div class=destinations>${['Telegram','WhatsApp','More apps'].map((name,k)=>`<button><svg viewBox="0 0 40 40" aria-hidden=true>${icons[k]}</svg>${name}</button>`).join('')}</div>
 <p class=hint role=status></p>
 <div class=tools><button class=saveChoice></button><button class=copy>Copy recap link</button></div>
 <input class=manual readonly hidden aria-label="Recap link">`
 view.append(dialog)
 const $=s=>dialog.querySelector(s)
 const scopes=[...dialog.querySelectorAll('.scope button')]
 const targets=[...dialog.querySelectorAll('.destinations button')]
 const hint=$('.hint'),save=$('.saveChoice')
 let chosen=[]
 function close(){dialog.close()}
 $('.closeSheet').onclick=close
 dialog.onclose=()=>dialog.remove()
 dialog.onclick=e=>{if(e.target===dialog){
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()
 }}

 const picked=new Set([current])
 function choose(mode){
 const indices=mode===2?cards.map((_,i)=>i):mode===1?[...picked].sort():[current]
 const all=indices.length>1
 scopes.forEach((b,i)=>b.setAttribute('aria-pressed',i===mode))
 const strip=$('.miniatures')
 strip.classList.toggle('picking',mode===1)
 strip.replaceChildren(...(mode===1?cards.map((_,i)=>i):indices).map(i=>{
 const thumb=document.createElement('canvas')
 thumb.width=126;thumb.height=224
 thumb.getContext('2d').drawImage(cards[i],0,0,126,224)
 if(mode!==1)return thumb
 const b=document.createElement('button')
 b.setAttribute('aria-label',titles[i]);b.setAttribute('aria-pressed',picked.has(i))
 b.append(thumb)
 b.onclick=()=>{if(picked.has(i))picked.delete(i);else picked.add(i);choose(1);strip.children[i].focus()}
 return b
 }))
 $('.detail').textContent=indices.length?(all?indices.length+' cards':titles[indices[0]])+(showProfile?' · Profile included':' · Profile hidden'):'Tap a card to select it'
 save.textContent=all?'Save ZIP ↓':'Save PNG ↓'
 chosen=indices
 $('.manual').hidden=true
 link=''
 if(indices.length){
 try{link=recapLink(indices)}catch{}
 }
 save.disabled=!indices.length
 for(const b of [...targets,$('.copy')])b.disabled=!link
 hint.textContent=!indices.length?'Choose at least one card.':!link?'Try hiding the profile photo to make a link.':'Anyone with this link can view and forward the selected cards.'
 }
 scopes.forEach((b,k)=>b.onclick=()=>choose(k))
 save.onclick=async()=>{
 try{
 const images=await Promise.all(chosen.map(file))
 saveFile(images.length===1?images[0]:await archive(images))
 }catch{hint.textContent='Couldn’t download. Try one card at a time.'}
 }
 async function copyLink(){
 try{await navigator.clipboard.writeText(link);hint.textContent='Recap link copied!'}
 catch{
 const input=$('.manual')
 input.hidden=false;input.value=link;input.focus();input.select()
 hint.textContent='Copy the selected recap link below.'
 }
 }
 $('.copy').onclick=copyLink
 targets[0].onclick=()=>window.open('https://t.me/share/url?url='+encodeURIComponent(link),'_blank','noopener,noreferrer')
 targets[1].onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(link),'_blank','noopener,noreferrer')
 targets[2].onclick=async()=>{
 if(!navigator.share)return copyLink()
 try{await navigator.share({url:link,title:'My 2026 recap'})}
 catch(err){if(err.name!=='AbortError')await copyLink()}
 }
 dialog.showModal()
 choose(0)
 }
 find('#share').onclick=openShare
 view.navigate=go
 position()
 const actions=view.querySelectorAll('.actions button,#single')
 actions.forEach(b=>b.disabled=true)
 Promise.all([document.fonts.ready,...Object.values(stickers).map(img=>img.decode().catch(()=>{}))]).then(()=>{
 ready=true;paint();actions.forEach(b=>b.disabled=false)
 })
}
document.addEventListener('keydown',e=>{
 const view=document.querySelector('.viewer')
 if(!view||document.querySelector('dialog[open]'))return
 if(e.key==='Escape')view.querySelector('details').open=false
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
 e.preventDefault();view.navigate(page+(e.key==='ArrowRight'?1:-1))
 }
})
function saveFile(file){
 const a=document.createElement('a');a.download=file.name;a.href=URL.createObjectURL(file)
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
// ZIP store mode. PNGs are compressed already.
async function archive(files){
 const local=[],directory=[]
 let offset=0,size=0
 const table=Uint32Array.from({length:256},(_,n)=>{
 for(let bit=0;bit<8;bit++)n=(n>>>1)^((n&1)?0xedb88320:0)
 return n
 })
 for(const file of files){
 const name=new TextEncoder().encode(file.name)
 let crc=0xffffffff
 for(const byte of new Uint8Array(await file.arrayBuffer()))crc=(crc>>>8)^table[(crc^byte)&255]
 const record=new DataView(new ArrayBuffer(26))
 record.setUint16(0,20,true);record.setUint16(8,0x5d9f,true)
 record.setUint32(10,~crc,true)
 record.setUint32(14,file.size,true);record.setUint32(18,file.size,true)
 record.setUint16(22,name.length,true)
 local.push(Uint8Array.of(80,75,3,4),record,name,file)
 const tail=new DataView(new ArrayBuffer(14))
 tail.setUint32(10,offset,true)
 directory.push(Uint8Array.of(80,75,1,2,20,0),record,tail,name)
 offset+=30+name.length+file.size;size+=46+name.length
 }
 const end=new DataView(new ArrayBuffer(22))
 end.setUint32(0,0x06054b50,true)
 end.setUint16(8,files.length,true);end.setUint16(10,files.length,true)
 end.setUint32(12,size,true);end.setUint32(16,offset,true)
 return new File([...local,...directory,end],'Lore26.zip',{type:'application/zip'})
}
function draw(canvas,page,snapshot){
 const themeIndex=snapshot?.style??theme
 canvas.width=1080
 const c=canvas.getContext('2d'),[,bg,ink,accent,font]=styles[themeIndex]
 c.fillStyle=bg;c.fillRect(0,0,1080,1920)
 c.strokeStyle=ink;c.globalAlpha=.065
 for(let i=0;i<1920;i+=54){c.strokeRect(0,i,1080,1);if(theme!==4)c.strokeRect(i,0,1,1920)}
 c.globalAlpha=1
 function line(str,y,size,color=ink,f=font){
 c.fillStyle=color;c.textAlign='center';c.font='800 '+size+'px '+f;c.fillText(str,540,y,940)
 }
 const yellow=themeIndex===4?'#dedad3':themeIndex===2?'#ff9dc5':'#ffda54'
 const blue=themeIndex===4?'#efeee6':themeIndex===3?'#ff996c':'#b5dafa'
 const black='#201e19'
 function text(t,x,y,size,color=ink,width=900,f=font){
 c.fillStyle=color;c.font='800 '+size+'px '+f;c.textAlign='center';c.fillText(t,x,y,width)
 }
 function box(x,y,w,h,fill,r=35){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();c.strokeStyle=black;c.lineWidth=6;c.stroke()
 }
 function tilt(x,y,angle,fn){
 c.save();c.translate(x,y);c.rotate(angle);fn();c.restore()
 }
 function sticker(key,x,y,w,angle){
 const img=stickers[key]
 if(img.naturalWidth)tilt(x,y,angle,()=>{const h=w*img.naturalHeight/img.naturalWidth;c.drawImage(img,-w/2,-h/2,w,h)})
 }
 const a=snapshot?.a??visibleAnswers()
 const {mood,details:d,awards,pack}=snapshot??publicStory(a)
 function quiet(){
 sticker('star',540,998,445,.08)
 line('Off the record.',1434,115,accent,'C')
 }
 const coral=themeIndex===4?'#aaa':'#ff9785'
 const mint=themeIndex===4?'#ddd':'#98dabc'
 const palette=[yellow,blue,coral,mint,'#c7affa']
 function panel(x,y,w,h,color,angle,paint){
 tilt(x,y,angle,()=>{
 box(-w/2+10,-h/2+13,w,h,black)
 box(-w/2,-h/2,w,h,color)
 paint()
 })
 }
 function object(name,x,y,w,angle){
 if(stickers[name])return sticker(name,x,y,w,angle)
 tilt(x,y,angle,()=>{
 c.scale(w/300,w/300)
 c.lineJoin='round';c.lineCap='round'
 function path(shape,fill,stroke=black,width=9){
 const p=new Path2D(shape)
 if(fill){c.fillStyle=fill;c.fill(p)}
 c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)
 }
 const paper='#fffcf2'
 if(name==='phones'){
 path('M-116 31V-5 A116 116 0 0 1 116 -5V31',null,black,39)
 path('M-116 31V-5 A116 116 0 0 1 116 -5V31',null,blue,22)
 for(const side of [-1,1])tilt(104*side,59,side*.23,()=>{box(-38,-56,76,116,coral,26);box(-27,-46,54,96,black,22)})
 text('♫',0,43,84,ink)
 }else if(name==='moon'){
 path('M30 -129 A129 129 0 1 0 129 53 Q-56 70 30 -129Z',yellow)
 path('M-91 22q15 22 30 0 M-56 58q17 19 36 0',null)
 text('✦',93,-43,102,ink)
 }else if(name==='cup'){
 path('M81 -40C175 -61 150 69 75 65',null,black,39)
 path('M81 -40C175 -61 150 69 75 65',null,paper,21)
 path('M-119 -60L-94 86Q-12 146 70 86L96 -60Z',coral)
 path('M-119 -60a107.5 27 0 1 0 215 0a107.5 27 0 1 0 -215 0','#704738')
 text('♥',-10,64,91,paper)
 path('M-49 -103q-21 -12 0 -35 M7 -103q-22 -12 0 -35',null,ink)
 }else if(name==='list'){
 box(-108,-129,216,258,paper,10)
 box(-56,-143,112,43,mint,9)
 for(const y of [-55,10,75]){
 box(-81,y-14,31,31,yellow,3)
 if(y<75)path('M-84 '+y+'l16 15 32 -39',null)
 path('M-18 '+y+'h90',null)
 }
 }else if(name==='book'){
 path('M0 -81Q-56 -121 -139 -95V99Q-60 72 0 111Q60 72 139 99V-95Q56 -121 0 -81Z',paper)
 path('M0 -81V111 M-108 -44l71 10 M-108 -3l71 10 M-108 38l71 10 M108 -44l-71 10 M108 -3l-71 10',null)
 path('M56 -106V20L80 1L101 15V-108Z',coral)
 }else if(name==='game'){
 path('M-84 -91Q-132 -100 -147 71Q-146 147 -67 57H67Q146 147 147 71Q132 -100 84 -91Z',mint)
 path('M-102 -18h63 M-71 -49v63',null,black,20)
 box(51,-23,30,30,coral);box(90,-54,30,30,yellow)
 }else if(name==='weight'){
 box(-121,-17,242,34,paper)
 for(const x of [-127,-86,46,87])box(x,-85,40,170,blue,12)
 }else if(name==='phone'||name==='code'){
 const w=name==='phone'?82:133,h=name==='phone'?130:92
 box(-w,-h,w*2,h*2,blue,24)
 box(14-w,18-h,w*2-28,h*2-50,paper,12)
 text(name==='phone'?'♫':'</>',0,26,95,black)
 if(name==='code')box(-145,85,290,32,mint,11)
 }else if(name==='shirt'){
 path('M-42 -119Q0 -55 42 -119L138 -62L94 12L78 1V123H-78V1L-94 12L-138 -62Z',mint)
 text('✳',0,43,85,black)
 }else if(name==='plane'){
 path('M-139 -29L132 -114L52 123L-29 46L-72 83L-71 12Z',paper)
 path('M-71 12L132 -114L-29 46L-72 83Z',blue)
 }else{
 box(-127,-110,254,235,paper,22)
 box(-127,-110,254,68,blue,16)
 path('M-73 -135v45M73 -135v45',null,black,16)
 text('26',0,84,142,black)
 }
 })
 }
 text('✳ lore26.',207,145,72,accent,300,'B')
 const portrait=snapshot?snapshot.portrait:showProfile&&photo
 text((snapshot?snapshot.name:showProfile&&answers[18])||'CLASS OF 2026',portrait?674:740,137,47,ink,portrait?430:500,'D')
 if(portrait){
 c.save();c.beginPath();c.arc(949,115,72,0,Math.PI*2);c.clip()
 const w=portrait.naturalWidth,h=portrait.naturalHeight,size=Math.min(w,h)
 c.drawImage(portrait,(w-size)/2,(h-size)/2,size,size,877,43,144,144);c.restore()
 }
 c.fillStyle=ink;c.fillRect(63,210,954,5)
 function banner(t){
 panel(540,390,890,216,yellow,-.04,()=>text(t,0,46,135,black,820))
 }
 if(page===0){
 line('MY 2026 AESTHETIC',350,53,ink,'D')
 object(pack[0].icon,406,640,399,-.21)
 object(pack[1].icon,709,726,337,.22)
 line(d[0],1070,170,accent)
 line(d[1],1228,170)
 line(d[2],1376,62,ink,'D');line(d[3],1455,62,ink,'D')
 palette.forEach((_,i)=>tilt(224+i*158,1620,(i%2?.1:-.1),()=>box(-65,-65,130,130,palette[(i+mood)%5],15)))
 }else if(page===1){
 banner('In numbers')
 const stats=[
 [0,'Crying sessions',a[0]==='12'?'A monthly subscription.':'A year with feelings.'],
 [4,'All-nighters',a[4]==='0'?'My pillow thanks me.':'The sunrise knows me.'],
 [8,'New friends','An updated cast list.'],
 [5,'“I’ll start tomorrow”',a[5]==='Never'?'Already on it.':'Tomorrow is fully booked.']
 ].filter(([id])=>a[id])
 if(!stats.length)quiet()
 stats.forEach(([id,label,comment],i)=>{
 const span=1160/stats.length
 panel(540,580+span*(i+.5),899,Math.min(460,span-45),palette[i],i%2?.018:-.018,()=>{
 if(id===5&&a[id].includes(' ')){
 const [first,...rest]=a[id].split(' ')
 text(first,-255,-7,59,black,312)
 text(rest.join(' '),-255,55,59,black,312)
 }else text(a[id],-255,29,100,black,310)
 text(label,171,-8,54,black,468)
 text(comment,171,64,48,black,465,'C')
 })
 })
 }else if(page===2){
 banner('Lore Awards')
 sticker('star',920,504,218,.23)
 awards.forEach(([title,reason],k)=>{
 panel(540,580+1140*(k+.5)/awards.length,916,306,[blue,'#fffcf1',yellow][k],k%2?.032:-.024,()=>{
 text('✦',0,-72,54,black)
 text(title,0,24,87,black,837);text(reason,0,100,43,black,835,'D')
 })
 })
 }else if(page===3){
 banner('Highlights')
 const highlights=fields.filter(([id])=>[13,11,9,10,7].includes(id)&&a[id])
 if(!highlights.length)quiet()
 highlights.forEach(([id,label],i)=>{
 const span=1170/highlights.length,y=570+span*(i+.5)
 line(id===13?'MONTHS I’D RELIVE':label.toUpperCase(),y-54,39,accent,'D')
 const value=Array.isArray(a[id])?a[id].join(' · '):a[id]
 const chars=Array.from(value)
 if(chars.length>26){
 const middle=Math.ceil(chars.length/2)
 let cut=chars.findIndex((ch,k)=>k>=middle-4&&k<=middle+5&&ch===' ')
 if(cut===-1)cut=middle
 text(chars.slice(0,cut).join(''),540,y+13,56,ink,880)
 text(chars.slice(cut).join('').trim(),540,y+76,56,ink,880)
 }else text(value,540,y+44,77,ink,876)
 })
 }else if(page===4){
 banner('Starter pack')
 pack.forEach(({icon,label},k)=>{
 const x=k%2?760:316,y=716+Math.floor(k/2)*393
 object(icon,x,y,270,k%2?.14:-.14)
 text(label,x,y+187,54,ink,394,'C')
 })
 }else{
 const film=cinema.find(row=>row[0]===d[4]&&row[1]===d[5]&&row[2]===d[6])
 if(film){
 line('If my 2026 were',346,105)
 line('a movie',465,131,accent)
 const paper=themeIndex===1?'#f1edff':themeIndex===2?'#fff3f8':themeIndex===3?'#fff1cf':themeIndex===4?'#fffefa':'#fffdf4'
 const print=themeIndex===1?'#513e92':accent
 tilt(540,1010,-.033,()=>{
 const outline=new Path2D('M-420 -486 H420 Q452 -486 452 -454 V220 A35 35 0 0 0 452 290 V454 Q452 486 420 486 H-420 Q-452 486 -452 454 V290 A35 35 0 0 0 -452 220 V-454 Q-452 -486 -420 -486 Z')
 c.fillStyle=black;c.translate(10,14);c.fill(outline);c.translate(-10,-14)
 c.fillStyle=paper;c.fill(outline)
 c.save();c.clip(outline)
 c.fillStyle=black;c.fillRect(-452,-486,904,90)
 c.fillStyle=yellow
 for(let x=-422;x<420;x+=61)c.fillRect(x,-460,39,36)
 c.fillRect(-452,256,904,230)
 c.restore()
 c.lineWidth=7;c.strokeStyle=black;c.stroke(outline)
 text(d[4],0,-252,122,black,815)
 text(d[5],0,-158,79,print,772,'C')
 c.font='600 44px D'
 const lines=['']
 for(const word of film[3].split(' ')){
 const next=(lines.at(-1)+' '+word).trim()
 if(c.measureText(next).width>792)lines.push(word)
 else lines[lines.length-1]=next
 }
 const size=Math.min(44,148/lines.length)
 c.font='600 '+size+'px D';c.fillStyle=black
 lines.forEach((row,k)=>c.fillText(row,0,-22+(k-(lines.length-1)/2)*size*1.2,805))
 text('DIRECTED BY',0,134,32,print,760,'D')
 text(d[6],0,207,65,black,782)
 c.save();c.setLineDash([17,15]);c.lineWidth=5;c.beginPath();c.moveTo(-402,255);c.lineTo(402,255);c.stroke();c.restore()
 text('365 DAYS  ✳  ONE TAKE',-184,328,33,black,426,'D')
 c.fillStyle=black
 for(let x=-394,j=0;x<-8;j++){
 const w=[9,4,14,5,10,3,6][(j*5+cinema.indexOf(film))%7]
 c.fillRect(x,351,w,82);x+=w+4+j%4
 }
 text(a[17]?'MY RATING':'ADMIT ONE',222,328,33,black,357,'D')
 text(a[17]?a[17]+' / 10':'★',222,438,110,black,350)
 })
 line('MY 2027 ERA',1602,43,accent,'D')
 line(d[7],1707,96,ink,'C')
 }else{
 line('Final verdict',402,139)
 panel(540,894,883,804,yellow,-.025,()=>{
 text(d[4],0,-211,128,black,807)
 text(d[5],0,-88,84,black,795,'C')
 text('365 DAYS   ✳   ONE TAKE',0,39,49,black,810)
 text('DIRECTED BY',0,143,39,black)
 text(d[6],0,227,75,black,787)
 if(a[17])text(a[17]+' / 10',0,365,111,black)
 })
 sticker('cam',866,1288,239,.17)
 line('MY 2027 ERA',1510,53,accent,'D')
 line(d[7],1652,104,ink,'C')
 }
 }
 c.fillStyle=ink;c.fillRect(63,1775,954,5)
 text(location.host||'Every year has lore.',416,1860,50,ink,708,'C')
 text('0'+(page+1)+' / 06',898,1857,43,accent,202,'D')
}
const stickers={}
for(const svg of landing.content.querySelectorAll('.art')){
 const img=new Image(),clone=svg.cloneNode(true)
 clone.setAttribute('xmlns','http://www.w3.org/2000/svg')
 const [, ,w,h]=clone.getAttribute('viewBox').split(' ')
 clone.setAttribute('width',w*3);clone.setAttribute('height',h*3)
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(clone.outerHTML)
 stickers[svg.classList[1]]=img

}

// Share a snapshot of rendered content, never the quiz state.
function shareSnapshot(indices){
 const a=visibleAnswers()
 const {mood,details,pack,awards}=publicStory(a)
 const pick=ids=>Object.fromEntries(ids.filter(i=>a[i]).map(i=>[i,a[i]]))
 const cards=indices.map(id=>{
 switch(id){
 case 0:return [id,mood,details.slice(0,4),pack.slice(0,2).map(p=>p.icon)]
 case 1:return [id,pick([0,4,8,5])]
 case 2:return [id,awards]
 case 3:return [id,pick([13,11,9,10,7])]
 case 4:return [id,pack.map(p=>[p.icon,p.label])]
 case 5:return [id,details.slice(4,8),a[17]||'']
 }
 })
 return [theme,showProfile?answers[18]||'':'',cards]
}
// Version 2 stores only selected display values. Never reorder or edit this
// dictionary: existing links refer to its entries by byte index.
const vocabulary=[
"",
"0",
"1–2",
"3–5",
"6–11",
"12",
"13–20",
"21–30",
"31+",
"January",
"February",
"March",
"April",
"May",
"June",
"July",
"August",
"September",
"October",
"November",
"December",
"I healed",
"Just got busy",
"A little of both",
"Still figuring it out",
"6–10",
"11–20",
"21+",
"Never",
"Once or twice",
"A few times",
"Most weeks",
"Basically daily",
"Music",
"Movies & TV",
"Coffee",
"The gym",
"Reading",
"Gaming",
"TikTok",
"Food",
"Photography",
"Coding",
"Fashion",
"Traveling",
"Sleeping",
"Studying",
"A new hobby",
"My best friend",
"My mom",
"My sibling",
"My dad",
"Myself",
"The group chat",
"A trip",
"A late-night talk",
"A random hangout",
"A family dinner",
"A celebration",
"A quiet morning",
"Passed my exams",
"Started something",
"Showed up for myself",
"Made new friends",
"Kept going",
"Took a risk",
"People pleasing",
"An old habit",
"A grudge",
"Perfectionism",
"Self-doubt",
"The five-year plan",
"A midnight walk",
"A deep dive online",
"A spontaneous trip",
"A DIY disaster",
"A group project",
"1",
"2",
"3",
"4",
"5",
"6",
"7",
"8",
"9",
"10",
["Lifetime Achievement","For making it through 2026."],
["Keeper of the Lore","For knowing what stays off the record."],
["Best Leading Role","For starring in all 365 episodes."],
["Unscheduled","Adventure","Somehow the detours","got their own detours."],
["Well, That Happened.","Adventure comedy","a terrible sense of direction"],
"Taking the scenic route",
["cam",""],
"cam",
["star",""],
"star",
["calendar",""],
"calendar",
["list",""],
"list",
["moon",""],
"moon",
["tape",""],
"tape",
["Monthly Subscriber","Twelve cries. One for every month."],
["Bedtime Champion","Zero all-nighters. My pillow approves."],
["Sunrise Regular","3–5 all-nighters. The sun knows me by name."],
["Sunrise Regular","6–10 all-nighters. The sun knows me by name."],
["Sunrise Regular","11–20 all-nighters. The sun knows me by name."],
["Sunrise Regular","21+ all-nighters. The sun knows me by name."],
["Right on Schedule","Never promised to start tomorrow."],
["Small Wins","Feel-good comedy","a lucky streak"],
"Collecting good days",
["Take Two","Indie adventure","a borrowed camera"],
"On my own frequency",
["The Bonus Round","Action comedy","a spare life"],
"Making it up as I go",
["CEO of Tomorrow","“I’ll start tomorrow” · most weeks."],
["Beautiful","Chaos","Loose plans, strong opinions,","impeccable comic timing."],
["One More Chapter","Literary drama","a very late bookmark"],
"Taking my sweet time",
["CEO of Tomorrow","“I’ll start tomorrow” · basically daily."],
["Be There in Five","Road movie","the scenic route"],
"Following my curiosity",
["Casting Director","1–2 new friends joined the cast."],
["Casting Director","3–5 new friends joined the cast."],
["Casting Director","6–10 new friends joined the cast."],
["Casting Director","11–20 new friends joined the cast."],
["Casting Director","21+ new friends joined the cast."],
["Personal Best","For a win worth celebrating."],
["Side Quest Specialist","For the bonus episode · A midnight walk"],
["After","Hours","The best ideas turned up","after the lights went out."],
"Trying the weird idea",
["moon","A midnight walk"],
["fruit",""],
"fruit",
["Side Quest Specialist","For the bonus episode · A new hobby"],
["Slow","Bloom","A lot happened between","the before and after photos."],
["list","A new hobby"],
["Side Quest Specialist","For the bonus episode · A deep dive online"],
["Open","Tabs","Many interests.","One very tired laptop."],
"Out of office",
["phones","A deep dive online"],
"phones",
["Side Quest Specialist","For the bonus episode · A spontaneous trip"],
["Lucky","Detour","Wrong turn. Right place.","Would get lost again."],
["plane","A spontaneous trip"],
"plane",
["Side Quest Specialist","For the bonus episode · A DIY disaster"],
["First","Draft","I made it up as I went.","The edits can wait."],
"Making room for fun",
["star","A DIY disaster"],
["Side Quest Specialist","For the bonus episode · A group project"],
["Front Row","Energy","Somebody had to start","the standing ovation."],
["Some Assembly Required","DIY comedy","a missing instruction manual"],
["calendar","A group project"],
["Best Dialogue","For a catchphrase worth repeating."],
["Replay Director","For picking a highlight reel of 2 months."],
["Replay Director","For picking a highlight reel of 3 months."],
"In my creative era",
"Here for the good bits",
"Going off script",
["One Last Rabbit Hole","Mystery comedy","seventeen open tabs"],
["No Rush, Really","Slice of life","a very comfortable chair"],
["It Was in the Plan","Mockumentary","a calendar with trust issues"],
["Skip Intro? Never.","Coming-of-age musical","a suspiciously good playlist"],
["Just One More Photo","Indie comedy","the last 4% of my battery"],
["Playlist Curator","For giving music the starring role."],
["Deep","Cut","The best track was hiding","on the second side."],
["phones","Music"],
["Midnight","Mixtape","A different soundtrack","for every plot twist."],
["End Credits Expert","For a year of movies and TV."],
["Golden Hour","Club","Tiny moments, excellent lighting,","a camera roll with no storage."],
["tape","Movies & TV"],
["Pocket","Cinema","Even the walk to the bus","had a soundtrack."],
["Caffeine Critic","For a year fueled by coffee."],
["Little","Treats","Good things came in","very small paper bags."],
["cup","Coffee"],
"cup",
["Sunday","Morning","Slow scenes, warm light,","good things on a small scale."],
["Gym Regular","For making the gym a favorite place."],
["weight","The gym"],
"weight",
["In","Motion","A little momentum","went a very long way."],
["Page Turner","For a year spent between chapters."],
["Curious","By Nature","One quick question turned into","a whole documentary."],
["book","Reading"],
"book",
["Paperback","Summer","I kept losing my place","in the best possible way."],
["Certified Gamer","For making gaming a whole personality."],
["game","Gaming"],
"game",
["Bonus","Level","A few hidden shortcuts.","A lot of extra lives."],
["Scroll Scholar","For studying the TikTok algorithm."],
["phone","TikTok"],
"phone",
["Resident Foodie","For keeping food on the agenda."],
["fruit","Food"],
["Camera Roll Curator","For putting photography in focus."],
["cam","Photography"],
["Soft","Focus","The blurry photos","are the ones I kept."],
["Code Whisperer","For making coding a favorite hobby."],
["code","Coding"],
"code",
["Studio","Hours","A little trial and error,","a lot of making things."],
["Style Director","For a year of fashion experiments."],
["shirt","Fashion"],
"shirt",
["Color","Outside","The margins were always","the most interesting part."],
["Window Seat Club","For keeping travel on the wish list."],
["Weekend","Postcard","Wish you were here.","Bring better shoes."],
["plane","Traveling"],
["Window","Seat","I took the long way home","for the view."],
["Nap Ambassador","For treating sleep as an art form."],
["moon","Sleeping"],
["Off","Duty","The phone was on silent.","The snacks were within reach."],
["Study Club President","For making studying a whole event."],
["list","Studying"],
["Curiosity Club","For trying a new hobby."],
["star","A new hobby"],
["Everything Is Fine","Psychological thriller","the notes app"],
["Tomorrow, Probably","Time-loop comedy","the snooze button"],
["Some Assembly Required","Mockumentary","one missing screw"],
["The Art of Doing Nothing","Slice of life","a sunlit window"],
["365 Unread Messages","Mystery","the group chat"],
["Against My Better Judgment","Dark comedy","a suspiciously good idea"],
["The Unexpected Comeback","Sports drama","a second wind"],
["Somewhere Between Plans","Coming of age","a change of heart"],
["Running on 2%","Survival thriller","poor time management"],
["Side Quest Accepted","Fantasy adventure","a mysterious stranger"],
["In My Defense","Courtroom comedy","a very biased jury"],
["The Last Ten Minutes","Heist movie","a ticking clock"],
["Off the Map","Road movie","a missed exit"],
["One More Song","Musical","the shuffle button"],
["Proof of Life","Photo essay","the camera roll"],
["A Minor Bug","Science fiction","a missing bracket"],
["Table for Six","Ensemble comedy","the last slice"],
["The Midnight Shift","Noir","a streetlight"],
["The First Draft","Indie drama","a blank page"],
["Just Five More Minutes","Dream fantasy","a very soft pillow"],
["Unexplained Phenomena","Investigative documentary","seventeen open tabs"],
["The Usual, Please","Café comedy","a double espresso"],
["Best Dressed Extra","Fashion satire","the bedroom mirror"]
]
const codes=new Map(vocabulary.map((v,i)=>[JSON.stringify(v),i]))
const cardFields={1:[0,4,8,5],3:[13,11,9,10,7]}
function packRecap([style,name,cards]){
 const bytes=[style|(name?8:0),cards.reduce((bits,[id])=>bits|(1<<id),0)]
 function put(value){
 const code=codes.get(JSON.stringify(value))
 if(code!==undefined){bytes.push(code);return}
 if(Array.isArray(value)){
 bytes.push(254,value.length)
 value.forEach(put)
 }else{
 const text=new TextEncoder().encode(value)
 bytes.push(255,text.length>>8,text.length&255,...text)
 }
 }
 if(name)put(name)
 for(const [id,x,y,z] of cards){
 if(id===0){bytes.push(x);put(y);z.forEach(put)}
 else if(id===2||id===4)x.forEach(put)
 else if(id===5){put(x.slice(0,3));put(x[3]);put(y)}
 else for(const key of cardFields[id])put(x[key]||'')
 }
 return Uint8Array.from(bytes)
}
function unpackRecap(bytes){
 let pos=0
 function byte(){
 if(pos>=bytes.length)throw Error('Incomplete link')
 return bytes[pos++]
 }
 function get(depth=0){
 if(depth>3)throw Error('Invalid link')
 const code=byte()
 if(code<vocabulary.length)return vocabulary[code]
 if(code===254){
 const n=byte()
 if(n>6)throw Error('Invalid list')
 return Array.from({length:n},()=>get(depth+1))
 }
 if(code!==255)throw Error('Invalid reference')
 const length=byte()*256+byte()
 const start=pos
 pos+=length
 if(pos>bytes.length)throw Error('Incomplete text')
 return new TextDecoder('utf-8',{fatal:true}).decode(bytes.subarray(start,pos))
 }
 const flags=byte(),mask=byte(),name=flags&8?get():'',cards=[]
 if(flags>15||mask>63)throw Error('Invalid header')
 for(let id=0;id<6;id++){
 if(!(mask&(1<<id)))continue
 if(id===0)cards.push([id,byte(),get(),[get(),get()]])
 else if(id===2||id===4)cards.push([id,Array.from({length:id===2?3:6},()=>get())])
 else if(id===5)cards.push([id,[...get(),get()],get()])
 else{
 const fields={}
 for(const k of cardFields[id]){
 const value=get()
 if(value)fields[k]=value
 }
 cards.push([id,fields])
 }
 }
 if(pos!==bytes.length)throw Error('Extra data')
 return [flags&7,name,cards]
}

function recapLink(indices){
 const data=shareSnapshot(indices)
 const bytes=packRecap(data)
 const encode=s=>s.replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
 let token=encode(btoa(String.fromCharCode(...bytes)))
 if(showProfile&&photo){
 const el=document.createElement('canvas')
 const w=photo.naturalWidth,h=photo.naturalHeight,d=Math.min(w,h)
 for(const size of [64,48,32]){
 el.width=el.height=size
 el.getContext('2d').drawImage(photo,(w-d)/2,(h-d)/2,d,d,0,0,size,size)
 const img=el.toDataURL('image/webp',.46)
 if(!img.startsWith("data:image/webp;base64,"))throw Error("Photo format unsupported")
 const avatar=encode(img.split(',')[1])
 if(token.length+avatar.length<1850||size===32){token+='.'+avatar;break}
 }
 }
 const base=location.protocol==='file:'?'https://lore26.ruha.work/':location.origin+'/'
 return base+'#r2='+token
}
function parseCard([id,x,y,z]){
 const check=(ok)=>{if(!ok)throw Error('Invalid card')}
 const string=v=>typeof v==='string'&&v.length<=160
 const strings=(v,n)=>Array.isArray(v)&&v.length===n&&v.every(string)
 const icon=v=>string(v)&&/^[a-z]{2,12}$/.test(v)&&!Object.hasOwn(Object.prototype,v)
 const card={id,a:[]}
 if(id===0){
 check(Number.isInteger(x)&&x>=0&&x<24&&strings(y,4)&&strings(z,2)&&z.every(icon))
 Object.assign(card,{mood:x,details:y,pack:z.map(icon=>({icon}))})
 }else if(id===1||id===3){
 for(const k of id===1?[0,4,8,5]:[13,11,9,10,7]){
 const v=x[k]
 if(!v)continue
 check(string(v)||(id===3&&Array.isArray(v)&&v.length<=4&&v.every(string)))
 card.a[k]=v
 }
 }else if(id===2){
 check(Array.isArray(x)&&x.length===3&&x.every(pair=>strings(pair,2)))
 card.awards=x
 }else if(id===4){
 check(Array.isArray(x)&&x.length===6&&x.every(p=>strings(p,2)&&icon(p[0])))
 card.pack=x.map(([icon,label])=>({icon,label}))
 }else if(id===5){
 check(strings(x,4)&&string(y))
 card.details=[null,null,null,null,...x];card.a[17]=y
 }else throw Error('Unknown card')
 return card
}
async function readRecap(){
 const hash=location.hash
 if(!/^#r[12]=/.test(hash))return
 app.innerHTML='<p>Opening recap…</p>'
 try{
 if(hash.length>16000)throw Error()
 const [token,avatar]=hash.slice(4).split('.')
 const decode=s=>s.replaceAll('-','+').replaceAll('_','/')
 const bytes=Uint8Array.from(atob(decode(token)),c=>c.charCodeAt(0))
 const [style,name,data]=hash.startsWith("#r2=")?unpackRecap(bytes):JSON.parse(new TextDecoder().decode(bytes))
 if(!Number.isInteger(style)||!styles[style]||typeof name!=='string'||name.length>32||!Array.isArray(data)||!data.length||data.length>6)throw Error()
 const cards=data.map(parseCard)
 let portrait=null
 if(avatar){
 const image=new Image()
 image.src='data:image/webp;base64,'+decode(avatar)
 await image.decode()
 if(image.width>64||image.height>64)throw Error()
 portrait=image
 }
 await Promise.all([document.fonts.ready,...Object.values(stickers).map(s=>s.decode().catch(()=>{}))])
 if(location.hash!==hash)return
 app.innerHTML=`<section class="viewer shared"><div class=stage>
 <div class=steps></div><canvas width=1080 height=1920></canvas>
 <button class="arrow left" aria-label="Previous card">‹</button>
 <button class="arrow right" aria-label="Next card">›</button></div>
 <div class=actions><button class=primary onclick="home()">Make my own recap ↗</button></div></section>`
 const view=app.querySelector('.shared'),canvas=view.querySelector('canvas')
 let pos=0
 function show(k){
 pos=(k+cards.length)%cards.length
 const card=cards[pos]
 draw(canvas,card.id,{...card,style,name,portrait})
 canvas.setAttribute('aria-label',titles[card.id])
 view.querySelectorAll('.steps button').forEach((b,i)=>b.classList.toggle('passed',i<=pos))
 }
 cards.forEach(({id},i)=>{
 const b=document.createElement('button')
 b.setAttribute('aria-label',titles[id]);b.onclick=()=>show(i)
 view.querySelector('.steps').append(b)
 })
 if(cards.length===1)view.querySelectorAll('.arrow').forEach(b=>b.hidden=true)
 view.querySelector('.left').onclick=()=>show(pos-1)
 view.querySelector('.right').onclick=()=>show(pos+1)
 view.navigate=k=>show(pos+(k>page?1:-1))
 let start
 canvas.ontouchstart=e=>start=e.touches[0].clientX
 canvas.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>38)show(pos+(dx<0?1:-1))}
 show(0)
 }catch{
 if(location.hash===hash)app.innerHTML='<section class=panel><h2>Incomplete recap link</h2><p>Ask your friend to copy the full link again.</p><button class=primary onclick="home()">Make my own recap</button></section>'
 }
}
addEventListener('hashchange',()=>location.hash?readRecap():home())
readRecap()
