// The page in Chromium: npm ci && node --test page.test.mjs
import {test,before,after} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import {chromium} from 'playwright';
import {preset,validate} from './web/profile.mjs';

let server,browser,page,errors;
before(async()=>{
 server=http.createServer((q,r)=>{
  const name=q.url.slice(1)||'index.html',file=new URL('web/'+name,import.meta.url);
  if(!/^(?!.*\.\.)[\w./-]+$/.test(name)||!fs.existsSync(file)){r.statusCode=404;r.end();return}
  r.setHeader('content-type',name.endsWith('.mjs')?'text/javascript':'text/html');r.end(fs.readFileSync(file));
 });
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 browser=await chromium.launch();
});
after(async()=>{await browser?.close();server?.close()});
const open=async options=>{
 page=await browser.newPage(options);errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
};
const close=async()=>{assert.deepEqual(errors,[]);await page.close()};
const status=()=>page.innerText('#status');
const saved=async id=>{const [file]=await Promise.all([page.waitForEvent('download'),page.click('#'+id)]);return fs.readFileSync(await file.path(),'utf8')};
const profile=(name,data)=>({name,mimeType:'application/json',buffer:Buffer.from(typeof data==='string'?data:JSON.stringify(data))});
const logo={name:'logo.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==','base64')};

test('a changed design comes back from its file',async()=>{
 await open();
 await page.selectOption('#name','Industrial');await page.fill('#header',"O'Brien & <Sons>");await page.fill('#size','12');
 await page.setInputFiles('#image',logo);await page.locator('#logo').waitFor();
 const json=await saved('json'),abap=await saved('abap'),data=JSON.parse(json);
 assert.deepEqual(validate(data),data);
 assert.deepEqual([data.name,data.header,data.size],['Industrial',"O'Brien & <Sons>",12]);
 assert.match(abap,/brand-header = 'O''Brien & <Sons>'\./);
 assert.equal(await page.innerText('#company'),"O'Brien & <Sons>");
 await page.selectOption('#name','Classic');await page.click('#clear');
 await page.setInputFiles('#open',profile('brand.json',json));
 await page.waitForFunction(()=>document.querySelector('#name').value==='Industrial');
 assert.equal(await saved('json'),json);
 await close();
});

test('a value outside its limits and a file that is no profile are named and change nothing',async()=>{
 await open();
 const before=await saved('json');
 for(const data of ['{',null,{...preset('Modern'),font:'Courier'}]){
  await page.setInputFiles('#open',profile('brand.json',data));
  await page.getByText('Invalid brand profile',{exact:true}).waitFor({timeout:5000});
  assert.equal(await saved('json'),before);
 }
 await page.setInputFiles('#image',{name:'logo.gif',mimeType:'image/gif',buffer:Buffer.from('GIF89a')});
 await page.getByText('Choose a small PNG or JPEG',{exact:true}).waitFor({timeout:5000});
 await page.fill('#margin','90');assert.equal(await status(),'Invalid brand profile');
 await page.fill('#margin','20');assert.equal(await status(),'');
 await close();
});

test('the page fits a phone',async()=>{
 await open({viewport:{width:360,height:740}});
 await page.fill('#header','W'.repeat(100));
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),360);
 await close();
});
