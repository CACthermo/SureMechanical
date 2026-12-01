import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';

const root = resolve(process.env.TEST_STATIC_DIR || 'out');
const mimeTypes = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = process.env.TEST_BASE_URL ? null : createServer(async (request, response) => {
  try {
    let path = resolve(root, '.' + decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
    if (path !== root && !path.startsWith(root + sep)) throw new Error('Invalid path');
    if ((await stat(path)).isDirectory()) path += '/index.html';
    response.setHeader('Content-Type', mimeTypes[extname(path)] || 'application/octet-stream');
    response.end(await readFile(path));
  } catch { response.writeHead(404); response.end('Not found'); }
});
if (server) await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));

const browser = await chromium.launch({executablePath: process.env.BROWSER_EXECUTABLE_PATH, args:['--no-sandbox','--disable-dev-shm-usage']});
const base = process.env.TEST_BASE_URL || `http://127.0.0.1:${server.address().port}`;
try {
 const routes=['/','/services/','/projects/','/our-story/','/contact/'];
 for(const width of [390,1440]) {
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
  await context.route('https://formspree.io/**',r=>r.abort());
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const targets=new Set();
  for(const route of routes) {
   await page.goto(base+route,{waitUntil:'networkidle'});
   assert.equal(await page.locator('main h1').count(),1,route+' one main heading');
   assert.equal(await page.locator('header[role=banner]').count(),1);
   assert.equal(await page.locator('footer').count(),1);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,route+' overflow');
   const links=await page.locator('a[href]').evaluateAll(es=>es.map(e=>new URL(e.href)).filter(u=>u.origin===location.origin).map(u=>u.pathname+u.hash));
   links.forEach(h=>targets.add(h));
   if(route==='/') {
    assert.equal(await page.locator('.foundation-track').count(),0);
    await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await page.waitForTimeout(150);
    assert.equal(await page.locator('footer').isVisible(),true);
    await page.screenshot({path:`docs/qa/pages-${width}-home-bottom.png`});
   }
   if(route==='/projects/') {
    assert.equal(await page.locator('#project-cards button').count(),9);
    await page.getByRole('button',{name:'Regular view',exact:true}).click();assert.equal(await page.locator('#project-cards button').count(),6);
    await page.getByRole('button',{name:'View More',exact:true}).click();assert.equal(await page.locator('#project-cards button').count(),9);
    await page.getByRole('button',{name:'View Less',exact:true}).click();assert.equal(await page.locator('#project-cards button').count(),6);
   }
   if(route==='/our-story/') {
    assert.equal(await page.locator('.foundation-track').count(),1);
    assert.match(await page.locator('.foundation-iso').getAttribute('src'),/controller-isometric/);
    assert.equal(await page.locator('#our-story h4').count(),7);
   }
   if(route==='/contact/')assert.equal(await page.locator('#cta details[open]').count(),0);
   await page.screenshot({path:`docs/qa/pages-${width}-${route.replaceAll('/','')||'home'}.png`});
  }
  for(const target of targets) {
    const u=new URL(target,base);const response=await context.request.get(u.origin+u.pathname);assert.equal(response.status(),200,target);
    if(u.hash){const html=await response.text();assert.equal(await page.evaluate(({html,id})=>!!new DOMParser().parseFromString(html,'text/html').getElementById(id),{html,id:decodeURIComponent(u.hash.slice(1))}),true,target+' missing anchor');}
  }
  await page.goto(base+'/contact/#hr-form',{waitUntil:'networkidle'});assert.equal(await page.locator('#hr-form').getAttribute('open'),'');
  await page.locator('#hr-form summary').click();assert.equal(await page.locator('#hr-form').getAttribute('open'),null);
  if(width===390){await page.getByRole('button',{name:'Open menu'}).click();await page.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:'Careers / HR'}).click();}
  else await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Careers / HR'}).click();
  await page.waitForTimeout(250);assert.equal(await page.locator('#hr-form').getAttribute('open'),'');
  await page.goto(base+'/#sure-system',{waitUntil:'networkidle'});await page.waitForURL('**/our-story/#sure-system');
  await page.goto(base+'/#project-form',{waitUntil:'networkidle'});await page.waitForURL('**/contact/#project-form');assert.equal(await page.locator('#project-form').getAttribute('open'),'');
  if(width===390){await page.getByRole('button',{name:'Open menu'}).click();await page.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:'Services',exact:true}).click();}
  else await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Services',exact:true}).click();
  await page.waitForURL('**/services/');
  assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
  assert.deepEqual(errors,[]);console.log(`PASS ${width}: all five routes/anchors, one h1, no homepage timeline, portfolio expansion, form deeplinks/reopen, old hash bookmarks and navigation.`);await context.close();
 }
 const noJS=await browser.newPage({javaScriptEnabled:false});
 for(const route of routes){await noJS.goto(base+route);assert.equal(await noJS.locator('main h1').isVisible(),true);}
 await noJS.close();console.log('PASS static page entries without JavaScript.');
}finally{await browser.close();server?.close();}
