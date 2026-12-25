export const themes={
 Classic:['#243653','#995427','Georgia','lined'],
 Modern:['#164758','#087867','Arial','striped'],
 Industrial:['#303947','#B54209','Verdana','lined'],
 Minimal:['#222222','#545454','Arial','plain'],
 Corporate:['#123476','#6040AC','Arial','lined']
};
export function preset(name){
 const [primary,accent,font,table_style]=themes[name];
 return {name,primary,accent,font,table_style,size:11,margin:18,header:'Example AG',footer:'Sample document',logo:''};
}
export function validate(p){
 if(!p||typeof p!=='object'||!Object.hasOwn(themes,p.name)||![p.primary,p.accent].every(c=>/^#[0-9a-f]{6}$/i.test(c))||
 !['Arial','Georgia','Verdana'].includes(p.font)||!['lined','striped','plain'].includes(p.table_style)||
 !Number.isInteger(p.size)||p.size<8||p.size>24||!Number.isInteger(p.margin)||p.margin<5||p.margin>40||
 ![p.header,p.footer].every(x=>typeof x==='string'&&x.length<=100&&!/[\r\n]/.test(x))||
 typeof p.logo!=='string'||p.logo.length>150000||p.logo&&!/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(p.logo))throw Error('Invalid brand profile');
 return Object.fromEntries(Object.keys(preset('Modern')).map(k=>[k,p[k]]));
}
export function code(p){
 const x=validate(p);
 return "DATA brand TYPE zabapdoc_cl_adoc_brand=>ty_profile.\n"+Object.entries(x).filter(([k])=>k!=='logo').map(([k,v])=>"brand-"+k+" = '"+String(v).replaceAll("'","''")+"'.").join("\n")+"\nASSERT zabapdoc_cl_adoc_brand=>valid( brand ) = abap_true.";
}
