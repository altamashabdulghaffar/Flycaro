// Isolated preview. Never attach test authentication to the normal database.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
if(process.env.RENDER||process.env.NODE_ENV==='production')throw Error('Use npm start for deployment.');
const dir=path.join(__dirname,'data','preview');
fs.mkdirSync(dir,{recursive:true});
const passwordFile=path.join(dir,'local-admin.txt');
if(!fs.existsSync(passwordFile))fs.writeFileSync(passwordFile,crypto.randomBytes(18).toString('base64url'),{flag:'wx',mode:0o600});
Object.assign(process.env,{HOST:'127.0.0.1',DATA_DIR:dir,LOCAL_TEST_OTP:'1',TRUST_PROXY:'0',
  TWILIO_ACCOUNT_SID:'',TWILIO_AUTH_TOKEN:'',TWILIO_VERIFY_SERVICE_SID:'',
  UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:'',
  ADMIN_EMAIL:'admin@preview.local',ADMIN_PASSWORD:fs.readFileSync(passwordFile,'utf8').trim()});
console.log('LOCAL PREVIEW ONLY | Use fictional details. No SMS will be sent.');
console.log('Admin: admin@preview.local | Initial password file: data/preview/local-admin.txt');
require('./serve');
