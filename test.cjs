const c=require('./engineering/calc.js'),assert=require('node:assert/strict');
for(const [k,a,b,x,d,expected] of [[0,8,4,30,15,11.9232],[1,8,15,120,20,144],[2,8,6,2,25,120],[0,1,1,1,0,.0108],[1,1,12.5,15,0,12.5]])assert(Math.abs(c(k,a,b,x,d)[1]-expected)<1e-8);
for(const n of [-1,0,1.5,NaN,Infinity])assert.equal(c(0,n,4,30,15),null);
console.log('10 checks passed');
