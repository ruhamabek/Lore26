const questions=['How many times did you cry this year?','Which month humbled you the most?','How many existential crises did you have?','Did you heal or just get busy?','How many all-nighters did you pull?','How many times did you say “I’ll start tomorrow”?','What was your biggest obsession?','What was your most overused phrase?','How many new friends did you make?','Who was your person of the year?','What was your favorite memory?','What was your biggest win?','What did you finally let go of?','Which month would you relive?','Rate your 2026 out of 10.']
const labels=['Crying sessions','Toughest month','Existential crises','Healing status','All-nighters','“I’ll start tomorrow”','Biggest obsession','Most used phrase','New friends','Person of the year','Favorite memory','Biggest win','Finally let go of','Best month','Year rating']
questions.splice(14,0,'If your 2026 were a movie, what would you call it?','What was your most unnecessary side quest?','What percentage of your plans actually happened?')
labels.splice(14,0,'Movie title','Side quest','Plans completed')
const months='January February March April May June July August September October November December'.split(' ')
const choices={1:months,13:months,3:['I healed','Just got busy','A little of both','Still figuring it out']}
let answers=[],theme=0,page=0
function home(){app.innerHTML=landing.innerHTML}
home()
function quiz(i){
 if(i===18)return reveal()
 const list=choices[i],numeric=[0,2,4,5,8,16,17].includes(i)
 app.innerHTML=`<form class=panel><small>${i+1} / 18 · ${i<4?'Emotional damage':i<8?'The chaos':i<11?'The people':'Character development'}</small><progress max=18 value=${i+1}></progress><h2 id=question>${questions[i]}</h2>
 ${i===3?list.map(x=>`<button type=button class="option ${answers[i]===x?'active':''}">${x}</button>`).join(''):list?`<select required><option value="">Choose a month</option>${list.map(x=>'<option>'+x+'</option>').join('')}</select>`:numeric?`<input required type=number min=0 max=${i===17?10:i===16?100:999999} step=${i===17?0.1:1} placeholder="${i===17?'0 to 10':i===16?'0 to 100':'Your best guess'}">`:'<input required maxlength=48 placeholder="Your answer…">'}
 <div class=note role=status></div><div class=row><button type=button id=back>← Back</button><button type=button id=skip>Skip</button><button class=primary>${i===17?"Reveal →":"Next →"}</button></div></form>`
 const field=app.querySelector('input,select')
 function next(value){answers[i]=value;quiz(i+1)}
 const note=app.querySelector('.note')
 function react(v){note.textContent=v?reaction(i,v):''}
 react(answers[i])
 if(field){
 field.setAttribute('aria-labelledby','question')
 field.value=answers[i]||''
 field.oninput=()=>{answers[i]=field.value;react(field.validity.valid?field.value.trim():'')}
 app.querySelector('form').onsubmit=e=>{e.preventDefault();next(field.value.trim())}
 }else {
 const buttons=app.querySelectorAll('.option'),submit=app.querySelector('.primary')
 submit.disabled=!answers[i]
 buttons.forEach(b=>b.onclick=()=>{
 buttons.forEach(x=>x.classList.toggle('active',x===b))
 answers[i]=b.textContent;react(answers[i]);submit.disabled=false
 })
 app.querySelector('form').onsubmit=e=>{e.preventDefault();if(answers[i])next(answers[i])}
 }
 document.querySelector('#back').onclick=()=>i?quiz(i-1):home()
 document.querySelector('#skip').onclick=()=>next('')
}
const styles=[['Scrapbook','#fffaed','#201e19','#db432c','B'],['Midnight','#14132c','#faf8ff','#baabff','B'],['Soft pink','#ffe1ef','#581434','#aa205b','D'],['Retro','#ffcf69','#462315','#a32c10','serif'],['Newspaper','#f4f2ef','#111','#444','serif']]
const titles=['Complete recap','In numbers','My 2026 lore','Character arc','Final verdict','Lore Awards']
function results(){
 app.innerHTML=`<section class=results><div style="margin-bottom:15px"><select aria-label="Card">${titles.map(x=>'<option>'+x+'</option>').join('')}</select> <select aria-label="Theme">${styles.map(x=>'<option>'+x[0]+'</option>').join('')}</select></div><canvas width=1080 height=1920></canvas><nav><button id=prev>← Previous</button><button id=forward></button></nav><div class=row><button id=edit>Edit</button><button class=primary id=save>Save PNG ↓</button><button id=share>Share ↗</button></div><small id=status></small><button id=reset>Start over</button></section>`
 const forward=app.querySelector('#forward')
 function caption(){forward.textContent=page===4?'One last thing ♡':titles[(page+1)%6]+' →'}
 caption()
 app.querySelector('#prev').onclick=()=>{page=(page+5)%6;results()}
 forward.onclick=()=>{if(page===4)return ending();page=(page+1)%6;results()}
 app.querySelectorAll('select').forEach((s,i)=>{s.selectedIndex=i?theme:page;s.onchange=()=>{if(i)theme=s.selectedIndex;else page=s.selectedIndex;caption();draw()}})
 document.querySelector('#edit').onclick=()=>quiz(17)
 document.querySelector('#reset').onclick=()=>{if(confirm('Clear your answers?')){answers=[];page=theme=0;home()}}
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
 line('✳ lore26.',135,74,accent)
 line('2026  /  '+titles[page],290,96)
 if(page===5)podium(c,line,accent,ink)
 else {
 const arc=+a[8]>=6?['The Social Butterfly','You turned strangers into regulars.']:+a[4]>=10?['The Night Owl','You saw more sunrises than you planned.']:a[3]==='I healed'||a[11]?['The Comeback','You gave yourself another shot.']:+a[5]>15?['The Tomorrow Expert','Your plans have very flexible deadlines.']:+a[2]>4?['The Overthinker','You explored every possible ending.']:['The Quiet Survivor','You made it to the last page.']
 const quote=!a[17]?'Some chapters stay private.':+a[17]>=8?'Would replay the highlights on loop.':+a[17]>=5?'A few plot holes. Still worth the watch.':'The credits could not roll fast enough.'
 const ids=[[0,2,4,5,8,6,7,9,10,11,12,13,1,3,14,15,16,17],[0,2,4,5,8],[6,7,9,10,14,15],[3,11,12],[1,13,16,17]][page].filter(i=>a[i])
 if(!page||page===3)line(arc[0],425,80,accent)
 if(page===3)line(arc[1],525,52)
 if(page===4)line(quote,1610,64,accent,'C')
 if(!ids.length)line('Classified.',1040,96,accent,'C')
 const gap=Math.min(page?355:158,(page===1?1250:page?960:1230)/ids.length)
 ids.forEach((id,j)=>{
 const y=(page===3?1160:page?990:1100)+(j-(ids.length-1)/2)*gap
 const value=a[id]+(id===17?' / 10':id===16?'%':'')
 if(gap<145){
 c.textAlign='left';c.fillStyle=accent;c.font='700 34px D';c.fillText(labels[id],65,y,350)
 c.textAlign='right';c.fillStyle=ink;c.font='700 40px D';c.fillText(value,1015,y,580)
 }else{
 line(labels[id],y-38,42,accent,'D')
 const size=page===1?120:gap>200?80:55
 if(value.length>25&&gap>200){const cut=value.lastIndexOf(' ',25)>10?value.lastIndexOf(' ',25):24;line(value.slice(0,cut),y+40,58);line(value.slice(cut),y+108,58)}
 else line(value,y+size*.85,size)
 }
 })
 }
 line(location.hostname&&!['localhost','127.0.0.1'].includes(location.hostname)?'Get yours at '+location.host:'Every year has lore.',1840,49,accent,'C')
}
