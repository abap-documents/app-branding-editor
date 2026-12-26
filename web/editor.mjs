import {themes,preset,validate,code} from './profile.mjs';
const el=id=>document.getElementById(id);
let profile;
const run=fn=>async()=>{try{el('status').textContent='';await fn()}catch(e){el('status').textContent=e.message}};
for(const name of Object.keys(themes))el('name').add(new Option(name,name));
function paint(p){
 profile=validate(p);
 for(const [k,v] of Object.entries(profile))if(k!=='logo')el(k).value=v;
 Object.assign(el('paper').style,{color:p.primary,fontFamily:p.font,fontSize:p.size+'pt',padding:p.margin+'mm',borderTop:'6px solid '+p.accent});
 el('company').textContent=p.header;el('note').textContent=p.footer;el('title').style.color=p.accent;
 el('logo').hidden=!p.logo;if(p.logo)el('logo').src=p.logo;
 document.querySelector('table').className=p.table_style;
}
function read(){
 const p={...profile};
 for(const k in p)if(k!=='logo')p[k]=typeof p[k]==='number'?Number(el(k).value):el(k).value;
 return validate(p);
}
el('settings').onsubmit=e=>e.preventDefault();
el('name').oninput=()=>paint({...preset(el('name').value),header:profile.header,footer:profile.footer,logo:profile.logo});
el('settings').oninput=run(()=>paint(read()));
el('image').onchange=run(async()=>{
 const f=el('image').files[0];if(!f)return;
 // the same logo can be chosen again after a profile without it was loaded
 el('image').value='';
 if(!['image/png','image/jpeg'].includes(f.type)||f.size>100000)throw Error('Choose a small PNG or JPEG');
 const img=await createImageBitmap(f);img.close();
 const reader=new FileReader();reader.onload=()=>paint({...profile,logo:reader.result});reader.readAsDataURL(f);
});
el('clear').onclick=()=>{paint({...profile,logo:''})};
el('open').onchange=run(async()=>{
 const f=el('open').files[0];if(!f)return;
 // without this, choosing the same file again after editing fires no event and loads nothing
 el('open').value='';
 if(f.size>160000)throw Error('Profile too large');
 let p;try{p=JSON.parse(await f.text())}catch{throw Error('Invalid brand profile')}
 paint(p);
});
for(const k of ['json','abap'])el(k).onclick=run(()=>{
 const x=read(),a=document.createElement('a');a.download='brand.'+k;
 a.href=URL.createObjectURL(new Blob([k==='json'?JSON.stringify(x,null,2):code(x)]));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
});
paint(preset('Modern'));
