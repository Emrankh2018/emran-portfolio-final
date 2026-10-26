// Social preview (1200x630) from the real hero. Run with the dev server up; converts to JPEG with ffmpeg.
const { chromium } = require("playwright"); require("./lang-patch.cjs"); const path = require("path"), { execFileSync } = require("child_process");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1200, height: 630 } })).newPage();
  await p.goto("http://127.0.0.1:5188/?nointro&testhooks"); await wait(2200);
  await p.addStyleTag({ content: ".nav{display:none!important}.scrollcue{display:none!important}" });
  const png = path.join(__dirname, "..", "screenshots", "social-source.png");
  await p.screenshot({ path: png }); await b.close();
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", png, "-q:v", "3", path.join(__dirname, "..", "public", "social.jpg")]);
  console.log("social.jpg written");
})();
