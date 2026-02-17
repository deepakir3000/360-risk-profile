const { chromium } = require("playwright");

async function searchBing(query) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const url = `https://www.bing.com/search?q=${encodeURIComponent(query)}`;
  await page.goto(url, { waitUntil: "domcontentloaded" });

  const results = await page.$$eval("li.b_algo", items =>
    items.slice(0, 5).map(item => {
      const title = item.querySelector("h2")?.innerText || "";
      const link = item.querySelector("a")?.href || "";
      const snippet = item.querySelector(".b_caption p")?.innerText || "";

      return { title, link, snippet };
    })
  );

  await browser.close();
  return results;
}

module.exports = { searchBing };
