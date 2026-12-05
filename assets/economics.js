(function(root){'use strict';
const extras=[['structure','Estructuras y fijaciones',20000],['protection','Protecciones eléctricas',10000],['wiring','Cableado y canalización',8000],['labor','Instalación y puesta en marcha',25000],['other','Transporte y otros gastos',5000]];
const defaults=()=>({rate:3.5,capture:80,maintenance:2000,...Object.fromEntries(extras.map(([k,,v])=>[k,v]))});
function valid(v,min,max,name){if(!Number.isFinite(v)||v<min||v>max)throw Error(`${name}: introduce un valor entre ${min} y ${max}.`);return v;}
function calculate({consumption,pv,panel,inv,bat,bank,prices,factor,config}){
 if(!consumption||!pv||!panel||!inv||!bank||!bat)throw Error('Completa los módulos de consumo, paneles, inversor y baterías.');
 valid(factor,0.000001,1e8,'Tipo de cambio e IVA');
 const {rate,capture,maintenance}=config;valid(rate,0,1e5,'Tarifa');valid(capture,0,100,'Aprovechamiento');valid(maintenance,0,1e10,'Mantenimiento anual');
 const equipment=[[`${panel.brand} · ${panel.model}`,pv.count,panel.id],[`${inv.brand} · ${inv.model}`,pv.count||bank.count?1:0,inv.id],[`${bat.brand} · ${bat.model}`,bank.count,bat.id]].map(([name,quantity,id])=>{const unit=quantity?valid(prices[id],0,1e9,'Precio de '+name)*factor:0;return {name,quantity,unit,total:unit*quantity,kind:'Catálogo SYSCOM'};});
 const materials=extras.map(([key,name])=>{const unit=valid(config[key],0,1e10,name);return {name,quantity:1,unit,total:unit,kind:'Estimación editable'};});
 const rows=[...equipment,...materials],equipmentTotal=equipment.reduce((s,x)=>s+x.total,0),extrasTotal=materials.reduce((s,x)=>s+x.total,0),investment=equipmentTotal+extrasTotal;
 const dailyAvoided=Math.min(consumption.daily,pv.energy)*capture/100;
 const annualAvoided=consumption.daily?dailyAvoided*consumption.annual/consumption.daily:0, monthlyAvoided=consumption.daily?dailyAvoided*consumption.monthly/consumption.daily:0;
 const gross=annualAvoided*rate,monthlyGross=monthlyAvoided*rate,net=gross-maintenance,baseline=consumption.annual*rate,remaining=Math.max(0,baseline-gross);
 const payback=investment>0&&net>0?investment/net:null;
 const projection=Array.from({length:31},(_,year)=>({year,balance:year*net-investment}));
 if(![investment,annualAvoided,monthlyAvoided,gross,net,baseline,remaining].every(Number.isFinite))throw Error('Los resultados económicos exceden el rango numérico.');
 return {rows,equipmentTotal,extrasTotal,investment,dailyAvoided,annualAvoided,monthlyAvoided,gross,monthlyGross,net,baseline,remaining,payback,projection,annualGeneration:pv.energy*365,coverage:consumption.annual?annualAvoided/consumption.annual*100:0};
}
const api={calculate,defaults,extras};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.HLEconomics=api;
})(typeof globalThis!=='undefined'?globalThis:this);
