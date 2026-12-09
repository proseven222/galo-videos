const { chromium } = require('playwright');
(async()=>{const [html,out,...ts]=process.argv.slice(2);const b=await chromium.launch({args:['--no-sandbox']});const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('PAGEERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CERR',m.text())});
await p.goto('file://'+html);await p.waitForFunction('window.READY===true',null,{timeout:30000});
for(const t of ts){await p.evaluate(t=>window.drawFrame(Math.round(t*30)),+t);await p.screenshot({path:`${out}_${t}.jpg`,type:'jpeg',quality:82})}
console.log('total',await p.evaluate('window.TOTAL'));await b.close()})();
