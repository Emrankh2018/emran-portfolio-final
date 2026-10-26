// With LANG_AR=1 every top-level document navigation gets ?lang=ar appended (via a 302), so existing scripts can run against the Arabic site unchanged.
const { chromium } = require("playwright");
if (process.env.LANG_AR) {
  const orig = chromium.launch.bind(chromium);
  chromium.launch = async (...a) => {
    const b = await orig(...a); const nc = b.newContext.bind(b);
    b.newContext = async (o) => {
      const c = await nc(o);
      await c.route("**/*", (route) => {
        const r = route.request();
        if (r.resourceType() === "document") { const u = new URL(r.url()); if (!u.searchParams.has("lang")) { u.searchParams.set("lang", "ar"); return route.fulfill({ status: 302, headers: { location: u.href } }); } }
        return route.continue();
      });
      return c;
    };
    return b;
  };
}
