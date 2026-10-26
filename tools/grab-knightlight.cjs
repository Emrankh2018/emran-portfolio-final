const { chromium } = require("playwright");
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1440,height:810}});const p=await c.newPage();
await p.goto("https://knightlight.omrankhammash.workers.dev/",{waitUntil:"networkidle"});await new Promise(r=>setTimeout(r,1500));
await p.screenshot({path:process.argv[2]});console.log(await p.title());await b.close();})();
