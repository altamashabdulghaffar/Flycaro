// Build an upload archive with Windows bsdtar. Keep local data and Git history out.
const fs=require('node:fs'),cp=require('node:child_process');
process.chdir(__dirname);
const files=[
  '.env.example','.gitattributes','.gitignore','.github/workflows/ci.yml',
  'index.html','js/practice.js','practice-server.js','js/launcher.js','TESTING.md','app.html','admin.html','offline.html','manifest.webmanifest','sw.js','pwa.js','maps.js',
  'package.json','package-lock.json','render.yaml','serve.js','dev.js','sync.js','js/connect.js',
  'README.md','GITHUB-SETUP.md','GOOGLE_MAPS_SETUP.md','REVIEW.md','LUXURY_IMAGE_PROMPTS.md',
  'package-github.js','vendor/qrcode.min.js'
];
for(const folder of ['js/app','js/admin','css','assets','lib','test']){
  for(const entry of fs.readdirSync(folder,{withFileTypes:true})){
    if(entry.isFile()&&/^[a-z0-9.-]+\.(js|css|webp|png|svg)$/.test(entry.name))files.push(folder+'/'+entry.name);
  }
}
for(const file of files){
  if(!fs.lstatSync(file).isFile())throw Error('Check '+file);
  if(!/\.(webp|png)$/.test(file)&&/AIza[\w-]{35}|-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(fs.readFileSync(file,'utf8')))throw Error('Check credentials in '+file);
}
const name='FlyCaro-Final.zip';
if(fs.existsSync(name))throw Error('Move the existing ZIP elsewhere before building another copy.');
const tar=process.platform==='win32'?'tar.exe':'bsdtar';
cp.execFileSync(tar,['--format','zip','-cf',name,...files]);
const paths=cp.execFileSync(tar,['-tf',name],{encoding:'utf8'}).trim().split(/\r?\n/);
if(paths.length!==files.length||files.some(f=>!paths.includes(f)))throw Error('Archive verification failed.');
console.log('Verified '+paths.length+' files in '+name);
