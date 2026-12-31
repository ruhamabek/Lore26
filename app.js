const questions=['How many times did you cry this year?','Which month humbled you the most?','How many existential crises did you have?','Did you heal or just get busy?','How many all-nighters did you pull?','How many times did you say “I’ll start tomorrow”?','What was your biggest obsession?','What was your most overused phrase?','How many new friends did you make?','Who was your person of the year?','What was your favorite memory?','What was your biggest win?','What did you finally let go of?','Which month would you relive?','Rate your 2026 out of 10.']
const labels=['Crying sessions','Toughest month','Existential crises','Healing status','All-nighters','“I’ll start tomorrow”','Biggest obsession','Most used phrase','New friends','Person of the year','Favorite memory','Biggest win','Finally let go of','Best month','Year rating']
questions.splice(14,0,'If your 2026 were a movie, what would you call it?','What was your most unnecessary side quest?','What percentage of your plans actually happened?')
labels.splice(14,0,'Movie title','Side quest','Plans completed')
const months='January February March April May June July August September October November December'.split(' ')
const choices={1:months,13:months,3:['I healed','Just got busy','A little of both','Still figuring it out']}
let answers=[],theme=0,page=0
function home(){app.innerHTML=landing.innerHTML}
home()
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
let photo=null,words=[]
function quiz(step){
 if(step===order.length)return reveal()
 const i=order[step],profile=i===18,tags=i===7,opts=choices[i]||[],custom=[6,9,10,11,12,15].includes(i)
 const title=profile?'Your profile':i<4?'Emotional damage':i<8?'The chaos':i<11?'The people':'Character development'
 app.innerHTML=`<form class=panel><small>${step+1} / 16 · ${title}</small><progress max=16 value=${step+1}></progress><h2 id=question>${questions[i]}</h2>
 <div class="picks q${i}">${opts.map(v=>`<button type=button class=option data-value="${v}">${i===0&&v==='12'?'Exactly 12':v}</button>`).join('')}</div>
 ${tags?'<div id=tags></div><small>Up to 4 phrases. Press Enter, Tab or + to add.</small>':''}
 ${profile||custom||tags?'<div class=entry><input id=typed aria-labelledby=question maxlength="'+(tags?22:profile?32:48)+'" placeholder="'+(profile?'Name or @channel':tags?'bruh, beka…':'Or write your own…')+'">'+(tags?'<button type=button id=plus aria-label="Add phrase">+</button>':'')+'</div>':''}
 ${profile?`<small>Optional · Shown on all six cards</small><div class=entry><label class=upload>Choose photo<input type=file accept="image/png,image/jpeg,image/webp" hidden></label><button type=button id=lookup hidden>Get Telegram photo</button></div><small id=notice hidden>Lookup sends only your public handle to Lore26 and Telegram.</small><div id=portrait></div>`:''}
 <div class=note role=status></div><div class=row><button type=button id=back>← Back</button><button type=button id=skip>Skip</button><button class=primary>${step===15?'Reveal →':'Next →'}</button></div></form>`
 const $=s=>app.querySelector(s),field=$('#typed'),form=$('form'),note=$('.note')
 let value=answers[i]||'',busy=false
 if(field&&!tags)field.value=opts.includes(value)?'':value
 function refresh(){
 form.querySelectorAll('.option').forEach(b=>{b.classList.toggle('active',value===b.dataset.value);b.setAttribute('aria-pressed',value===b.dataset.value)})
 if(tags){
 $('#tags').replaceChildren(...words.map((w,k)=>{
 const b=document.createElement('button');b.type='button';b.textContent=w+' ×'
 b.onclick=()=>{words.splice(k,1);refresh()};return b
 }))
 field.disabled=words.length>=4
 value=[...words,field.value.trim()].filter(Boolean).join(' · ')
 }
 if(profile){
 const valid=/^@[a-zA-Z0-9_]{5,32}$/.test(value)
 $('#lookup').hidden=$('#notice').hidden=!valid
 $('#portrait').replaceChildren()
 if(photo){const remove=document.createElement('button');remove.type='button';remove.textContent='Remove photo';remove.onclick=()=>{photo=null;refresh()};$('#portrait').append(photo,remove)}
 }
 answers[i]=value
 note.textContent=profile?'Your year, your credits.':value?reaction(i,value):''
 $('.primary').disabled=busy||(!profile&&!value)
 }
 form.querySelectorAll('.option').forEach(b=>b.onclick=()=>{value=b.dataset.value;if(field)field.value='';refresh()})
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
 async function load(source){
 busy=true;refresh();note.textContent='Getting your photo…'
 try{
 const blob=await source()
 if(!blob||blob.size>10000000||!/^image\/(jpeg|png|webp)$/.test(blob.type))throw Error()
 const img=new Image();img.src=URL.createObjectURL(blob)
 try{await img.decode()}finally{URL.revokeObjectURL(img.src)}
 if(!form.isConnected)return;photo=img
 busy=false;refresh()
 }catch{if(!form.isConnected)return;busy=false;refresh();note.textContent='Couldn’t load it. Try a JPG or PNG under 10 MB.'}
 }
 $('input[type=file]').onchange=e=>{const file=e.target.files[0];if(file&&!busy)load(()=>file)}
 $('#lookup').onclick=()=>{if(!busy)load(async()=>{
 const res=await fetch('/api/photo',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({handle:value.slice(1)})})
 if(!res.ok)throw Error()
 return res.blob()
 })}
 }
 refresh()
 form.onsubmit=e=>{e.preventDefault();if(!busy){if(tags)add();quiz(step+1)}}
 $('#back').onclick=()=>{if(tags)add();step?quiz(step-1):home()}
 $('#skip').onclick=()=>{answers[i]='';if(profile)photo=null;if(tags)words=[];quiz(step+1)}
}
const styles=[['Scrapbook','#fffaed','#201e19','#db432c','B'],['Midnight','#14132c','#faf8ff','#baabff','B'],['Soft pink','#ffe1ef','#581434','#aa205b','D'],['Retro','#ffcf69','#462315','#a32c10','serif'],['Newspaper','#f4f2ef','#111','#444','serif']]
const titles=['Yearbook','The stats','On repeat','Character arc','Final verdict','Lore Awards']
function results(){
 app.innerHTML=`<section class=results><div style="margin-bottom:15px"><select aria-label="Card">${titles.map(x=>'<option>'+x+'</option>').join('')}</select> <select aria-label="Theme">${styles.map(x=>'<option>'+x[0]+'</option>').join('')}</select></div><canvas width=1080 height=1920></canvas><nav><button id=prev>← Previous</button><button id=forward></button></nav><div class=row><button id=edit>Edit</button><button class=primary id=save>Save PNG ↓</button><button id=share>Share ↗</button></div><small id=status></small><button id=reset>Start over</button></section>`
 const forward=app.querySelector('#forward')
 function caption(){forward.textContent=page===4?'One last thing ♡':titles[(page+1)%6]+' →'}
 caption()
 app.querySelector('#prev').onclick=()=>{page=(page+5)%6;results()}
 forward.onclick=()=>{if(page===4)return ending();page=(page+1)%6;results()}
 app.querySelectorAll('select').forEach((s,i)=>{s.selectedIndex=i?theme:page;s.onchange=()=>{if(i)theme=s.selectedIndex;else page=s.selectedIndex;caption();draw()}})
 document.querySelector('#edit').onclick=()=>quiz(0)
 document.querySelector('#reset').onclick=()=>{if(confirm('Clear your answers?')){answers=[];words=[];photo=null;page=theme=0;home()}}
 document.querySelector('#save').onclick=()=>download(false)
 document.querySelector('#share').onclick=()=>download(true)
 document.fonts.ready.then(draw)
}
function download(share){
 const name='Lore26-'+titles[page]+'.png'
 app.querySelector('canvas').toBlob(async blob=>{
 const files=[new File([blob],name,{type:'image/png'})]
 if(share&&navigator.canShare?.({files})){
 try{await navigator.share({files});return}catch(e){if(e.name==='AbortError')return}
 }
 if(share)document.querySelector('#status').textContent='Sharing unavailable here. Send the downloaded image instead.'
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 })
}
function draw(){
 const canvas=app.querySelector('canvas');if(!canvas)return
 const c=canvas.getContext('2d'),[,bg,ink,accent,font]=styles[theme],a=answers
 c.fillStyle=bg;c.fillRect(0,0,1080,1920)
 c.strokeStyle=ink;c.globalAlpha=.065
 for(let i=0;i<1920;i+=54){c.strokeRect(0,i,1080,1);if(theme!==4)c.strokeRect(i,0,1,1920)}
 c.globalAlpha=1
 function line(str,y,size,color=ink,f=font){
 c.fillStyle=color;c.textAlign='center';c.font='800 '+size+'px '+f;c.fillText(str,540,y,940)
 }
 const yellow=theme===4?'#dedad3':theme===2?'#ff9dc5':'#ffda54'
 const blue=theme===4?'#efeee6':theme===3?'#ff996c':'#b5dafa'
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
 function wrap(t,y,width,size,color=ink){
 if(t.length>22){
 let mid=Math.floor(t.length/2)
 const spaces=Array.from(t.matchAll(/ /g),m=>m.index)
 if(spaces.length)mid=spaces.sort((a,b)=>Math.abs(a-mid)-Math.abs(b-mid))[0]
 text(t.slice(0,mid),540,y-27,59,color,width);text(t.slice(mid),540,y+39,59,color,width)
 }else text(t,540,y,size,color,width)
 }
 function items(ids,start,end){
 const rows=ids.filter(i=>a[i])
 if(!rows.length)return line('Off the record ♡',(start+end)/2,88,accent,'C')
 rows.forEach((id,k)=>{
 const y=start+(end-start)*(k+.5)/rows.length
 line(labels[id].toUpperCase(),y-70,39,accent,'D')
 wrap(a[id],y+37,860,88)
 })
 }
 const story=yearStory(a)
 // Fit complete sentences to the actual font metrics for each theme.
 function prose(sentences,top,bottom){
  let size=64,blocks,height
  do{
   c.font='650 '+size+'px D'
   blocks=sentences.map(sentence=>{
    const lines=['']
    for(const word of sentence.split(' ')){
     const next=(lines.at(-1)+' '+word).trim()
     if(c.measureText(next).width>874)lines.push(word)
     else lines[lines.length-1]=next
    }
    return lines
   })
   height=blocks.flat().length*size*1.19+(blocks.length-1)*26
   if(height<=bottom-top)break
   size-=2
  }while(size>=24)
  let y=top+(bottom-top-height)/2+size
  c.textAlign='center'
  c.fillStyle=ink
  for(const block of blocks){
   for(const row of block){
    c.fillText(row,540,y)
    y+=size*1.19
   }
   y+=26
  }
 }
 text('✳ lore26.',207,145,72,accent,300,'B')
 text(a[18]||'CLASS OF 2026',photo?674:740,137,47,ink,photo?430:500,'D')
 if(photo){
 c.save();c.beginPath();c.arc(949,115,72,0,Math.PI*2);c.clip()
 const w=photo.naturalWidth,h=photo.naturalHeight,d=Math.min(w,h)
 c.drawImage(photo,(w-d)/2,(h-d)/2,d,d,877,43,144,144);c.restore()
 }
 c.fillStyle=ink;c.fillRect(63,210,954,5)
 function banner(t){
 tilt(540,390,-.04,()=>{box(-445,-108,890,216,yellow,12);text(t,0,46,135,black,820)})
 }
 if(page===5){
 banner('Lore Awards')
 sticker('star',920,504,218,.23)
 awards(a).forEach(({title,reason},k)=>{
 tilt(540,760+381*k,k%2?.032:-.024,()=>{
 box(-450,-145,916,306,black);box(-460,-160,916,306,[blue,'#fffcf1',yellow][k])
 text(['★  GOLD  ·  01','✳  SILVER  ·  02','✦  BRONZE  ·  03'][k],0,-78,42,black)
 text(title,0,24,87,black,837);text(reason,0,100,43,black,835,'D')
 })
 })
 }else if(page===0){
 line('My year in',396,114)
 line('2026',722,365,accent)
 sticker('cam',842,751,320,.23)
 tilt(540,936,-.06,()=>{box(-452,-91,904,182,yellow,5);text(story.title,0,31,97,black,840,'C')})
 prose(story.yearbook,1080,1710)
 }else if(page===1){
 banner('The stats')
 ;[0,4,8,5].forEach((id,k)=>{
 const x=k%2?774:306,y=k<2?870:1430
 tilt(x,y,k%2?.05:-.05,()=>{
 box(-216,-247,432,494,[blue,yellow,'#fffdf7','#ff9987'][k])
 if(id===5&&a[id]?.includes(' ')){const parts=a[id].split(' ');text(parts.shift(),0,-59,85,black,380);text(parts.join(' '),0,35,85,black,380)}else text(a[id]||'—',0,15,158,black,382)
 text(['Good cries','All-nighters','New friends','“Tomorrow”'][k],0,139,57,black,384,'D')
 })
 })
 sticker('star',542,1156,216,.15)
 }else if(page===2){
 line('On repeat',424,166)
 sticker('tape',535,674,461,-.08)
 const list=words.length?words:['[ redacted ]']
 list.forEach((v,k)=>tilt(540,940+144*k,k%2?.045:-.04,()=>{
 box(-385,-58,770,122,k%2?blue:yellow,60);text('“'+v+'”',0,26,76,black,699)
 }))
 items([6],1510,1760)
 }else if(page===3){
 banner('My arc')
 sticker('fruit',904,473,219,.19)
 line('A note to myself',687,105,accent,'C')
 prose(story.arc,770,1520)
 line('I’m proud of you. ♡',1660,89,accent,'C')
 }else{
 line('Final verdict',428,136)
 tilt(540,762,-.065,()=>{
 box(-427,-230,854,460,yellow)
 text(a[17]?a[17]+' / 10':'Unrated',0,54,219,black,780)
 text('✳   2026   ✳',0,171,63,black)
 })
 sticker('star',918,960,219,.18)
 prose(story.review,1060,1580)
 line(story.verdict,1700,77,accent,'C')
 }
 c.fillStyle=ink;c.fillRect(63,1775,954,5)
 text(location.host||'Every year has lore.',416,1860,50,ink,708,'C')
 text('0'+(page===5?1:page+2)+' / 06',898,1857,43,accent,202,'D')
}
const stickers={}
for(const svg of landing.content.querySelectorAll('.art')){
 const img=new Image(),clone=svg.cloneNode(true)
 clone.setAttribute('xmlns','http://www.w3.org/2000/svg')
 const [, ,w,h]=clone.getAttribute('viewBox').split(' ')
 clone.setAttribute('width',w*3);clone.setAttribute('height',h*3)
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(clone.outerHTML)
 stickers[svg.classList[1]]=img
 img.onload=draw
}
