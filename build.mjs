import {mkdirSync, readFileSync, writeFileSync, copyFileSync, readdirSync} from 'node:fs'
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
if (!host) throw Error('Enable Vercel system environment variables for this build.')
const origin = new URL('https://' + host).origin
mkdirSync('dist', {recursive:true})
for (const file of readdirSync('.')) {
  if (/\.(woff2|txt)$/.test(file) || ['app.js','moments.js','favicon.svg','preview.png'].includes(file))
    copyFileSync(file, 'dist/' + file)
}
const html = readFileSync('index.html','utf8')
  .replaceAll('content="preview.png"', 'content="' + origin + '/preview.png"')
  .replace('<!-- deployment -->', `<meta property="og:url" content="${origin}/">
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments) }</script>
<script defer src="/_vercel/insights/script.js"></script>`)
writeFileSync('dist/index.html', html)
