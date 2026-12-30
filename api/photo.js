module.exports = async (req,res)=>{
 const handle=req.body?.handle
 if(req.method!=='POST'||typeof handle!=='string'||!/^\w{5,32}$/.test(handle))return res.status(400).end()
 const options={redirect:'error',signal:AbortSignal.timeout(6500)}
 try{
  const page=await fetch('https://t.me/'+handle,options)
  const html=await page.text()
  const src=html.match(/<meta property="og:image" content="([^"]+)"/i)?.[1]
  const url=new URL(src)
  if(url.protocol!=='https:'||!/^cdn\d*\.telesco\.pe$/.test(url.host)||!url.pathname.startsWith('/file/'))throw Error()
  const image=await fetch(url,options)
  if(!image.ok||image.headers.get('content-type')!=='image/jpeg')throw Error()
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Content-Type','image/jpeg')
  res.end(Buffer.from(await image.arrayBuffer()))
 }catch{res.status(404).end()}
}
