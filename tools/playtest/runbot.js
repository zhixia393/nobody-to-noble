const {chromium}=require('/opt/node-tools/node_modules/playwright');
const guild=process.argv[2]||'craft',days=+(process.argv[3]||200),seed=process.argv[4]||'';
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));
await p.addInitScript(()=>{window.BOTMODE=true;localStorage.clear()});
await p.goto('file:///home/user/test/bot.html');await p.waitForTimeout(500);
await p.evaluate(g=>window.__bot.start({guild:g}),guild);
let r;for(let d=0;d<days;d+=5){r=await p.evaluate(()=>window.__bot.run(5));process.stdout.write(`day ${r.day} h ${r.hours} ${r.rank} c${r.coins} rep${r.rep} deep${r.deep}\n`);if(errs.length){console.log(errs.slice(0,5));break}if(r.rank==='Noble')break}
console.log(JSON.stringify(r,null,1));await b.close()})();
