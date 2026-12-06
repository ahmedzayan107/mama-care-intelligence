/* Exploratory statistics, not clinical predictions. */
(function(root){
"use strict";
function ranks(a){const s=a.map((v,i)=>({v,i})).sort((a,b)=>a.v-b.v),r=[];for(let i=0;i<s.length;){let j=i+1;while(j<s.length&&s[j].v===s[i].v)j++;for(let k=i;k<j;k++)r[s[k].i]=(i+j+1)/2;i=j;}return r;}
function spearman(pairs){const p=pairs.filter(p=>p.every(Number.isFinite));const n=p.length;if(n<10)return {n,rho:null};const x=ranks(p.map(p=>p[0])),y=ranks(p.map(p=>p[1])),m=(n+1)/2;let a=0,b=0,c=0;for(let i=0;i<n;i++){a+=(x[i]-m)*(y[i]-m);b+=(x[i]-m)**2;c+=(y[i]-m)**2;}return {n,rho:b&&c?a/Math.sqrt(b*c):null};}
function shift(date,days){const d=new Date(date+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10);}
function association(rows,exposure,outcome,lag=0){const byDate=new Map(rows.map(r=>[r.date,r]));return spearman(rows.map(r=>[r[exposure],byDate.get(shift(r.date,lag))?.[outcome]]));}
const api={spearman,association};if(typeof module!=="undefined")module.exports=api;else root.CareAnalytics=api;
})(typeof window!=="undefined"?window:globalThis);
