import{readFileSync as R,readdirSync as D,mkdirSync as M,writeFileSync as W}from"node:fs";
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output";
const[V,Q,F,N,A,U,C]=["#VALUE!","#DIV/0!","#REF!","#NAME?","#N/A","#NUM!","#CIRC!"].map(e=>({e}));
const ER=v=>v&&v.e;
const NR=/^\s*([+-]?[\d.]+(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function tn(v){if(v!==v+"")return v==null?0:ER(v)?v:+v;let m=NR.exec(v);if(!m)return V;let n=+m[1];return isNaN(n)?V:m[2]=="%"?n/100:n}
function tt(v){if(v===v+"")return v;if(v==null)return"";if(ER(v))return v;if(v===!!v)return v?"TRUE":"FALSE";return v==0?"0":""+ +v.toPrecision(15)}
function tb(v){if(v!==v+"")return ER(v)?v:v==null?false:!!v;let u=v.toUpperCase();return u=="TRUE"?true:u=="FALSE"?false:V}
const rk=v=>v===+v?0:v===v+""?1:2;
function od(a,b){if(a==null)a=b===+b?0:b===b+""?"":false;if(b==null)b=a===+a?0:a===a+""?"":false;let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const fin=x=>isFinite(x)?x:U;
function bi(o,a,b){if(o=="&"){let s=tt(a),t=tt(b);return ER(s)?s:ER(t)?t:s+t}if("=<><><=>=".includes(o)){if(ER(a))return a;if(ER(b))return b;let c=od(a,b);return o=="="?c==0:o=="<>"?c!=0:o=="<"?c<0:o==">"?c>0:o=="<="?c<=0:c>=0}let x=tn(a),y=tn(b);if(ER(x))return x;if(ER(y))return y;if(o=="^"){if(!x&&!y)return U;if(!x&&y<0)return Q;let p=x**y;return Number.isNaN(p)?U:fin(p)}return o=="/"?y==0?Q:fin(x/y):fin(o=="+"?x+y:o=="-"?x-y:x*y)}
function dfc(y,m,d){return Date.UTC(y,m-1,d)/864e5+25569}
function cfd(s){let d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]}
let S="",P=0,NM=[];
function ws(){while(S[P]<=" ")P++}
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const dg=c=>c>="0"&&c<="9";
function pr(){let c=S[P];
if(dg(c)){let j=P;while(dg(S[j]))j++;if(S[j]=="."&&dg(S[j+1])){j++;while(dg(S[j]))j++}let v=+S.slice(P,j);P=j;return[0,v]}
if(c=='"'){let j=P+1,v="";for(;j<S.length;j++){if(S[j]=='"'){if(S[j+1]=='"'){v+='"';j++}else break}else v+=S[j]}P=j+1;return[0,v]}
if(/[A-Za-z_$]/.test(c)){let m=/^\$?[A-Z]\$?\d+(:\$?[A-Z]\$?\d+)?(?![\w.(])/.exec(S.slice(P));if(m){P+=m[0].length;let p=m[0].replaceAll("$","").split(":"),a=cc(p[0]),n;if(p[1]){let b=cc(p[1]);n=[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}else n=[1,a[0],a[1]];NM.push(n);return n}let j=P;while(j<S.length&&/[\w.]/.test(S[j]))j++;if(j==P)throw 0;let w=S.slice(P,j).toUpperCase();P=j;ws();if(S[P]=="("){P++;let g=[];if(S[P]!=")"){g.push(cp());while(S[P]==","){P++;g.push(cp())}}if(S[P]!=")")throw 0;P++;return[6,w,g]}if(w=="TRUE"||w=="FALSE")return[0,w=="TRUE"];return[3]}
if(c=="("){P++;let e=cp();if(S[P]!=")")throw 0;P++;return e}
throw 0}
function pc(){let a;ws();if("+-".includes(S[P])){let o=S[P++];a=[4,o,pc()]}else a=pr();while(ws(),S[P]=="%"){P++;a=[5,a]}return a}
function bn(nx,ops){return()=>{let a=nx();for(;;){ws();let o=ops.find(q=>S.startsWith(q,P));if(!o)break;P+=o.length;a=[7,o,a,nx()]}return a}}
const pw=bn(pc,["^"]),pd=bn(pw,["*","/"]),sm=bn(pd,["+","-"]),cn=bn(sm,["&"]),cp=bn(cn,["<>","<=",">=","=","<",">"]);
function ps(s){S=s;P=0;let t=cp();if(P<S.length)throw 0;return t}
let AT,FL;
function cv(c,r){let x=AT[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.cy)return C;if(x.v===undefined)x.v=ev(x.a)??0;return x.v}
const rc=n=>n[0]==1?[n[1],n[2],n[1],n[2]]:n[0]==2?n.slice(1):null;
function cl(q){let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o}
const wh=v=>ER(v)?v:Math.trunc(v);
const wi=a=>wh(tn(ev(a)));
function nb(a){let o=[];for(let n of a){let q=rc(n);if(q){for(let v of cl(q)){if(ER(v))return v;if(v===+v)o.push(v)}}else{let v=tn(ev(n));if(ER(v))return v;o.push(v)}}return o}
function lk(v,l,t){let f=-1,w=rk(v);for(let k=0;k<l.length;k++){let x=l[k];if(x==null||ER(x)||rk(x)!=w)continue;let o=od(x,v);if(!t){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
const ar=(f,l,h)=>a=>a.length<l||a.length>h?V:f(a);
function sd(a,l){let t=tt(ev(a[0]));if(ER(t))return t;let n=a.length==2?wi(a[1]):1;if(ER(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?"":t.slice(-n)}
function pt(a,k){let n=tn(ev(a[0]));if(ER(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;return cfd(n)[k]}
const ag=f=>a=>{let x=nb(a);return ER(x)?x:f(x)};
const FN={
SUM:ag(x=>fin(x.reduce((s,v)=>s+v,0))),
AVERAGE:ag(x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):Q),
MIN:ag(x=>x.length?Math.min(...x):0),
MAX:ag(x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of cl(q))if(v===+v)n++}else{let v=ev(x);if(v!=null&&!ER(tn(v)))n++}}return n},
IF:ar(a=>{let c=tb(ev(a[0]));if(ER(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},2,3),
VLOOKUP:ar(a=>{let v=ev(a[0]);if(ER(v))return v;if(v==null)return A;let q=rc(a[1]);if(!q)return V;let c=wi(a[2]);if(ER(c))return c;let p=a.length==4?tb(ev(a[3])):true;if(ER(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return F;let k=lk(v,cl([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:cv(q[0]+c-1,q[1]+k)},3,4),
INDEX:ar(a=>{let q=rc(a[0]);if(!q)return V;let r=wi(a[1]);if(ER(r))return r;let c=1;if(a.length==3){c=wi(a[2]);if(ER(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return F;return cv(q[0]+c-1,q[1]+r-1)},2,3),
MATCH:ar(a=>{let v=ev(a[0]);if(ER(v))return v;if(v==null)return A;let q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=wi(a[2]);if(ER(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A;let k=lk(v,cl(q),t);return k<0?A:k+1},2,3),
CONCAT:a=>{let s="";for(let n of a){let q=rc(n);for(let v of q?cl(q):[ev(n)]){let t=tt(v);if(ER(t))return t;s+=t}}return s},
LEFT:ar(a=>sd(a,1),1,2),
RIGHT:ar(a=>sd(a,0),1,2),
LEN:ar(a=>{let t=tt(ev(a[0]));return ER(t)?t:t.length},1,1),
DATE:ar(a=>{let p=[];for(let n of a){let x=wi(n);if(ER(x))return x;p.push(x)}let[y,m,d]=p;if(y<1900||y>9999)return U;let mo=y*12+m-1,yy=Math.floor(mo/12),s=dfc(yy,mo-yy*12+1,1)+d-1;return s<61||s>2958465?U:s},3,3),
YEAR:ar(a=>pt(a,0),1,1),
MONTH:ar(a=>pt(a,1),1,1),
DAY:ar(a=>pt(a,2),1,1)};
function ev(n){switch(n[0]){
case 0:return n[1];
case 1:return cv(n[1],n[2]);
case 2:return V;
case 3:return N;
case 4:{let v=ev(n[2]);if(n[1]=="+")return v;let x=tn(v);return ER(x)?x:x==0?0:-x}
case 5:{let x=tn(ev(n[1]));return ER(x)?x:x/100}
case 6:{let f=FN[n[1]];return typeof f=="function"?f(n[2]):N}
case 7:return bi(n[1],ev(n[2]),ev(n[3]))}}
function cnst(s){if(s[0]=="'")return s.slice(1);if(s=="TRUE")return true;if(s=="FALSE")return false;if(/^-?\d+(\.\d+)?$/.test(s))return+s;return s}
function fv(v){if(ER(v))return v.e;if(v===!!v)return v?"TRUE":"FALSE";if(v===v+"")return JSON.stringify(v);return String(v==0?0:v)}
for(let id of D(I)){try{
let tx=R(I+"/"+id+"/workbook.txt","utf8");AT={};FL=[];
for(let ln of tx.split("\n")){if(!ln)continue;let p=ln.split("\t"),c=p[0].charCodeAt(0)-64,r=+p[0].slice(1),ct=p[1],f=ct[0]=="=",x={c,r,f,n:p[0]};if(f){NM=[];try{x.a=ps(ct.slice(1))}catch(e){x.a=[0,V];NM=[]}x.nm=NM}else x.v=cnst(ct);AT[r*32+c]=x;if(f)FL.push(x)}
for(let f of FL){let o=new Set();for(let n of f.nm){if(n[0]==1){let g=AT[n[2]*32+n[1]];if(g&&g.f)o.add(g)}else for(let g of FL)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}f.d=[...o]}
for(let f of FL){let sn=new Set([f]),st=[...f.d],cy=0;while(st.length){let x=st.pop();if(x==f){cy=1;break}if(!sn.has(x)){sn.add(x);for(let y of x.d)st.push(y)}}if(cy)f.cy=1}
M(O+"/"+id,{recursive:true});W(O+"/"+id+"/values.txt",FL.map(f=>f.n+"\t"+fv(cv(f.c,f.r))).join("\n")+"\n")}catch(e){}}
