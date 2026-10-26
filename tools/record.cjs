const { chromium } = require("playwright"); const path=require("path"), fs=require("fs");
const out=path.join(__dirname,"..","recordings"); fs.mkdirSync(out,{recursive:true});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch();
 for (const [n,o] of [["desktop",{viewport:{width:1440,height:900}}],["mobile",{viewport:{width:390,height:844},isMobile:true,hasTouch:true}]]) {
  const c=await b.newContext({...o,recordVideo:{dir:out,size:o.viewport}}); const p=await c.newPage();
  await p.goto("http://127.0.0.1:5188/"); await wait(4200);
  const end=await p.evaluate(()=>__preview.st.end);
  for(let y=0;y<=end;y+=end/30){ await p.evaluate(y=>__preview.lenis.scrollTo(y,{immediate:true}),y); await wait(55);} await wait(1800);
  for(let y=end;y>=0;y-=end/30){ await p.evaluate(y=>__preview.lenis.scrollTo(y,{immediate:true}),y); await wait(55);} await wait(1200);
  const v=p.video(); await c.close(); fs.renameSync(await v.path(), path.join(out,`${n}-entrance-and-about.webm`)); }
 await b.close(); })();
