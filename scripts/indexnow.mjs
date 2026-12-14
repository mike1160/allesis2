// Meldt alle sitemap-URL's van allesis.nl bij IndexNow (Bing, Yandex, Seznam, Naver).
// Bing voedt ook ChatGPT Search en Copilot. Draaien NA een geslaagde deploy:
//   node scripts/indexnow.mjs
const HOST = "allesis.nl";
const KEY = "67e2af1b2f7d3c8655e1e2d57806de4e";

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).slice(0, 10000);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${urlList.length} URL's gemeld, status ${res.status}`);
