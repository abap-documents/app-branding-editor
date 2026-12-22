import {themes,preset,validate,code} from './web/profile.mjs';
import assert from 'node:assert/strict';
for(const name of Object.keys(themes)){
 const p=preset(name);
 assert.deepEqual(validate(JSON.parse(JSON.stringify(p))),p);
 p.header="O'Brien";assert.ok(code(p).includes("O''Brien"));
 p.primary='#xxx';assert.throws(()=>validate(p));
}
