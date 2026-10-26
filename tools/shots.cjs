const { chromium } = require("playwright"); const path=require("path"), fs=require("fs");
const out=path.join(__dirname,"..","screenshots","v2"); fs.mkdirSync(out,{recursive:true});
const base="http://127.0.0.1:5188"; const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch();
 for (const [n,o,rm] of [["desktop",{viewport:{width:1440,height:900}},false],["mobile",{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2},false],["desktop-reduced",{viewport:{width:1440,height:900}},true],["mobile-reduced",{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2},true]]) {
  const c=await b.newContext({...o,reducedMotion:rm?"reduce":"no-preference"}); const p=await c.newPage();
  await p.goto(base+"/"); const t0=Date.now();
  if(!rm){ for (const t of [1200,1800,2400]) { await wait(Math.max(0,t-(Date.now()-t0))); await p.screenshot({path:path.join(out,`${n}-entrance-${t}.png`)}); } await wait(1800); }
  else await wait(600);
  await p.screenshot({path:path.join(out,`${n}-settled.png`)});
  if(!rm){ const end=await p.evaluate(()=>__preview.st.end);
   for (const f of [.35,.7,1]) { await p.evaluate(y=>__preview.lenis.scrollTo(y,{immediate:true}),end*f); await wait(1300); await p.screenshot({path:path.join(out,`${n}-scroll-${Math.round(f*100)}.png`)}); } }
  else { await p.evaluate(()=>document.getElementById("about").scrollIntoView()); await wait(300); await p.screenshot({path:path.join(out,`${n}-about.png`)}); }
  await c.close(); }
 await b.close(); })();
