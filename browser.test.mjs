import {themes,preset,validate,code} from './web/profile.mjs';
import assert from 'node:assert/strict';
for(const name of Object.keys(themes)){
 const p=preset(name);
 assert.deepEqual(validate(JSON.parse(JSON.stringify(p))),p);
 p.header="O'Brien";assert.ok(code(p).includes("O''Brien"));
 p.primary='#xxx';assert.throws(()=>validate(p));
}
// A JSON file that holds no object - null, a number, a text - is an invalid profile like any other.
for(const bad of [null,undefined,7,'Modern'])assert.throws(()=>validate(bad),{message:'Invalid brand profile'});
