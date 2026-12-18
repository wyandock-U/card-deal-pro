/* Pure, dependency-free pricing and heuristic scoring. All currency in USD. */
(function(root){
const clamp=(x,a=0,b=100)=>Math.max(a,Math.min(b,x));
const cents=x=>Math.floor((x+1e-9)*100)/100;
function price(d){
 const tax=1+d.tax/100, extra=d.acq+(d.grade?d.gc:0), rawNet=d.comp*(1-d.fee/100)-d.fixed-d.ship;
 const net=v=>v*(1-d.fee/100)-d.fixed-d.ship;
 const buffer=1-d.decline/100;
 const expected=d.grade&&d.resell?net(buffer*(d.low*d.pl+d.mid*(100-d.pl-d.ph)+d.high*d.ph)/100):rawNet;
 const midNet=d.grade&&d.resell?net(d.mid*buffer):null;
 let limit=d.resell?(Math.min(expected/d.multiple,expected-d.minprofit)-extra)/tax:(d.comp*(1+d.premium/100)-d.acq)/tax;
 if(!d.resell&&d.budget!=null)limit=Math.min(limit,(d.budget-extra)/tax);
 if(d.resell&&d.grade&&d.protect)limit=Math.min(limit,(midNet-extra)/tax);
 const possible=limit>=0, cap=cents(Math.max(0,limit)), cost=d.ask*tax+extra, profit=d.resell?expected-cost:null;
 const ratio=d.resell&&cost>0?expected/cost:null;
 const savings=d.comp-(d.ask*tax+d.acq);
 const rawLimit=(Math.min(rawNet/d.multiple,rawNet-d.minprofit)-d.acq)/tax;
 return {cap,possible,cost,profit,ratio,expected,extra,tax,rawNet,rawLimit,midNet,savings,opening:cents(cap*.85),target:cents(cap*.95),pass:possible&&d.ask<=cap,downside:d.grade&&d.resell?net(d.low*buffer)-cost:null};
}
function score(d,p){
 const ratings=d.ratings||{}, pct=d.comp>0?d.ask/d.comp:null;
 const fair=pct==null?null:clamp(100-(pct-.65)*100);
 const liquidity={fast:95,normal:70,slow:35}[d.liq]??null;
 const returnScore=p.ratio==null?null:clamp(70+100*(p.ratio/d.multiple-1));
 const protection=d.grade&&p.midNet!=null?clamp(70+(p.midNet-p.cost)/Math.max(1,p.cost)*100):ratings.condition;
 const entries=d.resell?[
 ['Profit potential',30,returnScore],['Liquidity',20,liquidity],['Condition / downside',15,protection],['Market trend',10,ratings.trend],['Fair pricing',15,fair],['Scarcity',10,ratings.scarcity]
 ]:[
 ['Liquidity',5,liquidity],['Condition',20,ratings.condition],['Market trend',5,ratings.trend],['Fair pricing',25,fair],['Scarcity',20,ratings.scarcity],['Visual appeal',10,ratings.visual],['Personal desirability',15,ratings.desire]
 ];
 const known=entries.filter(e=>Number.isFinite(e[2])), coverage=known.reduce((a,e)=>a+e[1],0);
 const raw=coverage?Math.round(known.reduce((a,e)=>a+e[1]*e[2],0)/coverage):null;
 const now=new Date(),today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());const age=d.date?(today-Date.parse(d.date+'T00:00:00Z'))/86400000:null;
 const confidence=age==null||age<0||age>183||!d.sample?'Unknown / stale':age<=30&&d.sample>=5?'Higher':age<=90&&d.sample>=2?'Moderate':'Low';
 return {value:raw==null?null:Math.min(raw,p.pass?100:69,confidence==='Higher'||confidence==='Moderate'?100:79,coverage>=70?100:79),coverage,confidence,age,entries};
}
const api={price,score};if(typeof module!=='undefined')module.exports=api;else root.DealEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this);
