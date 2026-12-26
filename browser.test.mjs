import {themes,preset,validate,code} from './web/profile.mjs';
import assert from 'node:assert/strict';
for(const name of Object.keys(themes)){
 const p=preset(name);
 assert.deepEqual(validate(JSON.parse(JSON.stringify(p))),p);
 p.header="O'Brien";assert.ok(code(p).includes("O''Brien"));
 p.primary='#xxx';assert.throws(()=>validate(p));
}
// A JSON file that holds no object - null, a number, a text - is an invalid profile like any other.
const invalid=p=>assert.throws(()=>validate(p),{message:'Invalid brand profile'});
for(const bad of [null,undefined,7,'Modern'])invalid(bad);
// One value outside its limits is enough.
for(const [key,values] of Object.entries({
 name:['Other','toString',''],accent:['#12345','red'],font:['Courier'],table_style:['boxed'],
 size:[7,25,11.5,'11'],margin:[4,41,18.5,'18'],header:['x'.repeat(101),'two\nlines',null],footer:['x'.repeat(101),'two\rlines'],
 logo:[null,'https://example.invalid/logo.png','data:image/svg+xml;base64,AAAA','data:image/png;base64,'+'A'.repeat(150000)]
}))for(const value of values)invalid({...preset('Modern'),[key]:value});
// The limits themselves are valid, and fields the profile does not know are dropped.
for(const p of [{size:8,margin:5},{size:24,margin:40},{header:'x'.repeat(100),footer:''},{logo:'data:image/jpeg;base64,AAAA'}]){
 const full={...preset('Modern'),...p};
 assert.deepEqual(validate({...full,extra:1}),full);
}
// The ABAP snippet names every field but the logo.
const snippet=code({...preset('Modern'),logo:'data:image/png;base64,AAAA'});
for(const key of Object.keys(preset('Modern')))assert.equal(snippet.includes('brand-'+key+' = '),key!=='logo',key);
