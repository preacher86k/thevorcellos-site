const fs=require('fs'),path=require('path');
fs.mkdirSync('assets',{recursive:true});
const groups={};
for(const f of fs.readdirSync('assets-src').sort()){
  const m=f.match(/^(.*)\.(\d+)\.b64$/); if(!m) continue;
  (groups[m[1]]=groups[m[1]]||[]).push(f);
}
for(const [name,parts] of Object.entries(groups)){
  const b64=parts.sort().map(p=>fs.readFileSync(path.join('assets-src',p),'utf8')).join('');
  fs.writeFileSync(path.join('assets',name),Buffer.from(b64,'base64'));
  console.log(name,'written');
}
