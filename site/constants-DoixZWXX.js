(()=>{const W=self.WebSocket;if(!W||W.__tgp)return;const P=function(u,p){try{const x=new URL(u);const m=x.hostname.match(/^([a-z0-9-]+)\.web\.telegram\.org$/);if(m){u='wss://'+self.location.host+'/apiws?h='+m[1]+(x.pathname.indexOf('_test')>-1?'&t=1':'');}}catch(e){}return p===undefined?new W(u):new W(u,p)};P.prototype=W.prototype;['CONNECTING','OPEN','CLOSING','CLOSED'].forEach(function(k){P[k]=W[k]});P.__tgp=1;self.WebSocket=P})();
//# allFunctionsCalledOnLoad
var e=`account`,t=[1,2,3,4,5];export{t as n,e as t};
//# sourceMappingURL=constants-DoixZWXX.js.map