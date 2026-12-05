const assert=require('node:assert/strict');
const m=require('../assets/model.js');
const close=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} != ${b}`);
let d=m.demo(),r=m.calculate(d);
close(r.peak,3.766);close(r.daily,22.278);close(r.monthly,445.56);close(r.annual,4455.6);
d.devices[0].n=10;close(m.calculate(d).daily,21.99);
d.devices=[];close(m.calculate(d).daily,0);
d=m.demo();d.devices.push({name:'Prueba',n:2,w:100,h:3});close(m.calculate(d).daily,22.878);
for(const [key,value] of [['h',25],['h',-1],['n',1.5],['w',-5],['w',NaN]]){d=m.demo();d.devices[0][key]=value;assert.throws(()=>m.calculate(d));}
d=m.demo();d.daysYear=366;assert.throws(()=>m.calculate(d));
console.log('Pruebas del modelo de consumo: OK');
