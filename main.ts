import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const Z={e:'#DIV/0!'},V={e:'#VALUE!'},Y={e:'#REF!'},J={e:'#N/A'},U={e:'#NUM!'},Q={e:'#CIRC!'},W={e:'#NAME?'};
const TH=e=>{throw e};
const cn=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>v?.e?TH(v):typeof v!='string'?+v:(m=>m?m[2]=='%'?m[1]/100:+m[1]:TH(V))(R.exec(v));
const T=v=>v?.e?TH(v):typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>v?.e?TH(v):typeof v=='boolean'?v:v==null?false:typeof v=='number'?!!v:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:TH(V);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{a=a??[0,'',false][rk(b)];b=b??[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!=y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const fin=x=>isFinite(x)?x:TH(U);
const cf=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
const TR=/\s*(?:(\d+(?:\.\d+)?|"(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tk(s){const o=[];let a=0,m;for(;(TR.lastIndex=a,m=TR.exec(s));){a=TR.lastIndex;o.push({t:m[1]?0:m[2]?1:m[3]?2:3,v:m[1]?(m[1][0]=='"'?m[1].slice(1,-1).replaceAll('""','"'):+m[1]):m[2]?m[2].replaceAll('$',''):m[3]?m[3].toUpperCase():m[4]})}return o}
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
let D;function ps(s){const T=tk(s);let i=0;const is=v=>T[i]?.t==3&&T[i].v==v;
const pr=()=>{const t=T[i++];if(!t.t)return{k:'l',v:t.v};if(t.t==1){const p=t.v.split(':'),a=cf(p[0]),b=cf(p[1]||p[0]),c1=Math.min(a.c,b.c),c2=Math.max(a.c,b.c),r1=Math.min(a.r,b.r),r2=Math.max(a.r,b.r);for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)D.add(r*32+c);return{k:p.length==1?'r':'g',c1,r1,c2,r2}}if(t.t==2){if(is('(')){i++;const a=[];for(;!is(')');){a.push(e2(1));if(!is(','))break;i++}i++;return{k:'f',n:t.v,a}}if(t.v=='TRUE'||t.v=='FALSE')return{k:'l',v:t.v=='TRUE'};return{k:'n',v:t.v}}if(t.v=='('){const e=e2(1);i++;return e}throw 0};
const un=()=>is('-')||is('+')?{k:'u',o:T[i++].v,a:un()}:pc();
const pc=()=>{let a=pr();while(is('%')){i++;a={k:'p',a}}return a};
const e2=m=>{let a=un();while(P[T[i]?.v]>=m){a={k:'b',o:T[i++].v,a:[a,e2(P[T[i-1].v]+1)]}}return a};
return e2(1)}
function evW(text){const cs=[],at={};for(const ln of text.split('\n')){if(!ln)continue;const q=ln.split('\t'),rf=q[0],c=rf.charCodeAt(0)-64,r=+rf.slice(1),ct=q[1],f=ct[0]=='=';D=new Set();const cl={rf,c,r,f,a:f&&ps(ct.slice(1)),k:D};if(!f)cl.v=cn(ct);cs.push(cl);at[r*32+c]=cl}
const F=cs.filter(x=>x.f);
for(const f of F)f.d=[...f.k].map(k=>at[k]).filter(g=>g&&g.f);
const circ=new Set();
for(const f of F){const s=new Set([f]),q=[f];let c=0;while(q.length&&!c)for(const y of q.pop().d)if(y===f)c=1;else s.has(y)||(s.add(y),q.push(y));if(c)circ.add(f)}
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(x.f){if(circ.has(x))return Q;if(x.v==null){try{x.v=ev(x.a)}catch(e){x.v=e.e?e:V}if(x.v==null)x.v=0}}return x.v};
const co=n=>{if(n.k!='g'&&n.k!='r')return null;const o=[];for(let r=n.r1;r<=n.r2;r++)for(let c=n.c1;c<=n.c2;c++)o.push(cv(c,r));return o};
const nu=a=>{const o=[];for(const x of a){for(const v of co(x)||[N(ev(x))]){if(v?.e)throw v;if(typeof v=='number')o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x==null||x?.e||rk(x)!=rk(v))continue;const d=ord(x,v);if(!t&&!d)return k;if(t&&(t<0?d>=0:d<=0))f=k;else if(t)break}return f};
const wi=(a,i)=>a[i]==null?1:Math.trunc(N(ev(a[i])));
const EP=Date.UTC(1899,11,30);
function sd(a,l){if(!a.length||a.length>2)throw V;const t=T(ev(a[0]));const n=wi(a,1);if(n<0)throw V;return l?t.slice(0,n):n?t.slice(-n):''}
function pt(a,k){if(a.length-1)throw V;let n=Math.trunc(N(ev(a[0])));if(n<61||n>2958465)throw U;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const ck=(f,l,h)=>a=>a.length<l||a.length>h?V:f(a);
const ag=(a,f,z)=>{const x=nu(a);return x.length?f(x):z};
const FN={
SUM:a=>ag(a,x=>fin(x.reduce((s,v)=>s+v)),0),
AVERAGE:a=>ag(a,x=>fin(x.reduce((s,v)=>s+v)/x.length),Z),
MIN:a=>ag(a,x=>Math.min(...x),0),
MAX:a=>ag(a,x=>Math.max(...x),0),
COUNT:a=>{let n=0;for(const x of a){const q=co(x);if(q){for(const v of q)n+=typeof v=='number';continue}try{const v=ev(x);if(v!=null){N(v);n++}}catch(e){}}return n},
IF:ck(a=>B(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false,2,3),
VLOOKUP:ck(a=>{const v=ev(a[0]);if(v?.e)throw v;if(v==null)throw J;const q=a[1];if(q.k!='g'&&q.k!='r')throw V;const col=wi(a,2);const ap=a.length<4||B(ev(a[3]));if(col<1)throw V;if(col+q.c1-1>q.c2)throw Y;const k=lk(v,co({...q,c2:q.c1}),ap?1:0);if(k<0)throw J;return cv(q.c1+col-1,q.r1+k)},3,4),
INDEX:ck(a=>{const q=a[0];if(q.k!='g'&&q.k!='r')throw V;let row=wi(a,1),col=1;if(a.length==3)col=wi(a,2);else if(q.r1==q.r2&&q.c2>q.c1)col=row,row=1;if(row<1||col<1)throw V;if(row+q.r1-1>q.r2||col+q.c1-1>q.c2)throw Y;return cv(q.c1+col-1,q.r1+row-1)},2,3),
MATCH:ck(a=>{const v=ev(a[0]);if(v?.e)throw v;if(v==null)throw J;const q=a[1];if(q.k!='g'&&q.k!='r')throw V;let t=Math.sign(wi(a,2));if(q.r1!==q.r2&&q.c1!==q.c2)throw J;const k=lk(v,co(q),t);if(k<0)throw J;return k+1},2,3),
CONCAT:a=>{let s='';for(const x of a){for(const v of co(x)||[ev(x)])s+=T(v)}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:ck(a=>T(ev(a[0])).length,1,1),
DATE:ck(a=>{const p=a.map((_,i)=>wi(a,i));if(p[0]<1900||p[0]>9999)throw U;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s>=61&&s<=2958465?s:TH(U)},3,3),
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function ev(n){switch(n.k){case'l':return n.v;case'r':return cv(n.c1,n.r1);case'g':throw V;case'n':throw W;case'u':return n.o=='+'?ev(n.a):-N(ev(n.a))||0;case'p':return N(ev(n.a))/100;case'f':return FN[n.n]?.(n.a)??W;case'b':return bn(n.o,ev(n.a[0]),ev(n.a[1]))}}
function bn(o,a,b){if(a?.e)throw a;if(b?.e)throw b;if(o=='&')return T(a)+T(b);if('<=>=<>'.includes(o)){const d=ord(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}const x=N(a),y=N(b);return o=='+'?fin(x+y):o=='-'?fin(x-y):o=='*'?fin(x*y):o=='/'?y===0?TH(Z):fin(x/y):(p=>x===0&&y===0?TH(U):x===0&&y<0?TH(Z):fin(p))(x**y)}
const fm=v=>v?.e?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
return F.map(x=>[x.rf,fm(cv(x.c,x.r))])}
for(const d of fs.readdirSync(I).sort()){const o=evW(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8'));fs.mkdirSync(O+'/'+d,{recursive:true});fs.writeFileSync(O+'/'+d+'/values.txt',o.map(x=>x.join('\t')+'\n').join(''))}
