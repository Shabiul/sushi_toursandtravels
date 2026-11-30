// Pings Bing/Yandex/etc. (IndexNow) with every URL in sitemap-pages.xml. Run after deploy: node scripts/indexnow.mjs
import { readFileSync } from 'node:fs';
const KEY = '1e69644d917e4764bd3739de17bb2800', HOST = 'www.sushitravels.com';
const urls = [...readFileSync('public/sitemap-pages.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(res.status, res.statusText, urls.length + ' URLs submitted');
