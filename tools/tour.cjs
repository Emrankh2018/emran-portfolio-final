// Full-page tour at desktop size: screenshots at many scroll positions + console errors.
const { chromium } = require("playwright"); const path=require("path"), fs=require("fs");
const out=path.join(__dirname,"..","screenshots","v3"); fs.mkdirSync(out,{recursive:true});
const W=+process.argv[2]||1440,H=+process.argv[3]||900; const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ const b=await chromium.launch(); const c=await b.newContext({viewport:{width:W,height:H}}); const p=await c.newPage();
 const errs=[]; p.on("console",m=>m.type()==="error"&&errs.push(m.text())); p.on("pageerror",e=>errs.push(String(e)));
 await p.goto("http://127.0.0.1:5188/?nointro"); await wait(1800);
 const total=await p.evaluate(()=>document.documentElement.scrollHeight); console.log("scrollHeight",total, "pins", await p.evaluate(()=>ScrollTriggerCount=document.querySelectorAll('.pin-spacer').length));
 const anchors=await p.evaluate(()=>{const g=id=>document.getElementById(id).getBoundingClientRect().top+scrollY; return {about:__preview.st.end,cap:g('capabilities'),work:g('work'),show:g('show'),more:g('more'),lab:g('lab'),approach:g('approach'),contact:g('contact')};});
 console.log(JSON.stringify(anchors));
 const stops=[["cap0",anchors.cap+30],["cap50",anchors.cap+H*.6],["cap100",anchors.cap+H*1.2],["work-intro",anchors.work+80],["show0",anchors.show+10],["show1",anchors.show+H*1.2],["show2",anchors.show+H*2.4],["more",anchors.more+40],["lab",anchors.lab+40],["approach0",anchors.approach+40],["approach1",anchors.approach+H*.55],["contact0",anchors.contact+40],["contact-end",total-H]];
 for (const [n,y] of stops){ await p.evaluate(y=>__preview.lenis.scrollTo(y,{immediate:true}),y); await wait(1500); await p.screenshot({path:path.join(out,`${W}-${n}.png`)}); }
 const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth); console.log("overflowX",ov,"errors",errs);
 await b.close(); })();
