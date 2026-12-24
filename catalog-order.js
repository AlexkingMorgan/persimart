'use strict';
const PMCatalogOrder=(()=>{
 const metric={
  best:r=>Number.isInteger(r.completedUnitsNet)&&r.completedUnitsNet>=0?r.completedUnitsNet:null,
  popular:r=>Number.isInteger(r.uniqueCustomerRequests)&&r.uniqueCustomerRequests>=0?r.uniqueCustomerRequests:null,
  newest:r=>typeof r.listedAt==='string'&&Number.isFinite(Date.parse(r.listedAt))?Date.parse(r.listedAt):null
 };
 const available=r=>!r.availabilityUnverified&&Number.isInteger(r.confirmedStock)&&r.confirmedStock>0;
 function order(rows,mode,inStock){
  const filtered=inStock?rows.filter(available):rows.slice();
  const score=Object.hasOwn(metric,mode)?metric[mode]:null;
  if(!score)return {rows:filtered,missing:false};
  const ranked=filtered.map((row,index)=>({row,index,score:score(row)}));
  const missing=ranked.length>0&&ranked.every(x=>x.score===null);
  ranked.sort((a,b)=>a.score===null?(b.score===null?a.index-b.index:1):b.score===null?-1:b.score-a.score||a.index-b.index);
  return {rows:ranked.map(x=>x.row),missing};
 }
 return Object.freeze({order,available});
})();
