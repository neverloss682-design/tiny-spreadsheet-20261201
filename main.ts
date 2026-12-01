import{readFileSync as R,readdirSync as D,mkdirSync as M,writeFileSync as W}from"node:fs";
import{join as J}from"node:path";
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output";
const F=e=>({e:e}),ER=v=>v&&typeof v=="object"&&typeof v.e=="string";
const NR=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
function tn(v){if(typeof v=="number")return v;if(v==null)return 0;if(ER(v))return v;if(typeof v=="boolean")return v?1:0;let m=NR.exec(v);return m?m[5]=="%"?+m[1]/100:+m[1]:F("#VALUE!")}
function tt(v){if(typeof v=="string")return v;if(v==null)return"";if(ER(v))return v;if(typeof v=="boolean")return v?"TRUE":"FALSE";return v==0?"0":String(Number(v.toPrecision(15)))}
function tb(v){if(typeof v=="boolean")return v;if(ER(v))return v;if(v==null)return false;if(typeof v=="number")return v!=0;let u=v.toUpperCase();return u=="TRUE"?true:u=="FALSE"?false:F("#VALUE!")}
const rk=v=>typeof v=="number"?0:typeof v=="string"?1:2;
function od(a,b){if(a==null||b==null){if(a==null&&b==null)return 0;if(a==null)a=typeof b=="number"?0:typeof b=="string"?"":false;else b=typeof a=="number"?0:typeof a=="string"?"":false}let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a<b?-1:a>b?1:0}
const fin=x=>Number.isFinite(x)?x:F("#NUM!");
function bi(o,a,b){if(o=="&"){let s=tt(a);if(ER(s))return s;let t=tt(b);return ER(t)?t:s+t}if(o=="="||o=="<>"||o=="<"||o==">"||o=="<="||o==">="){if(ER(a))return a;if(ER(b))return b;let c=od(a,b);return o=="="?c==0:o=="<>"?c!=0:o=="<"?c<0:o==">"?c>0:o=="<="?c<=0:c>=0}let x=tn(a);if(ER(x))return x;let y=tn(b);if(ER(y))return y;if(o=="+")return fin(x+y);if(o=="-")return fin(x-y);if(o=="*")return fin(x*y);if(o=="/")return y==0?F("#DIV/0!"):fin(x/y);if(x==0&&y==0)return F("#NUM!");if(x==0&&y<0)return F("#DIV/0!");let p=Math.pow(x,y);return Number.isNaN(p)?F("#NUM!"):fin(p)}
function dfc(y,m,d){y-=m<=2;let e=Math.floor(y/400),o=y-e*400;return e*146097+o*365+Math.floor(o/4)-Math.floor(o/100)+Math.floor((153*(m+(m>2?-3:9))+2)/5)+d-1-719468}
function cfd(z){z+=719468;let e=Math.floor(z/146097),o=z-e*146097,y=Math.floor((o-Math.floor(o/1460)+Math.floor(o/36524)-Math.floor(o/146096))/365),d=o-(365*y+Math.floor(y/4)-Math.floor(y/100)),p=Math.floor((5*d+2)/153),dd=d-Math.floor((153*p+2)/5)+1,m=p+(p<10?3:-9);return[y+e*400+(m<=2?1:0),m,dd]}
const EP=dfc(1899,12,30);
function tk(s){let t=[],i=0,n=s.length;
while(i<n){let c=s[i];
if(c<=" "){i++;continue}
if(c>="0"&&c<="9"){let j=i;while(s[j]>="0"&&s[j]<="9")j++;if(s[j]=="."&&s[j+1]>="0"&&s[j+1]<="9"){j++;while(s[j]>="0"&&s[j]<="9")j++}t.push([0,+s.slice(i,j)]);i=j;continue}
if(c=='"'){let j=i+1,v="";for(;j<n;j++){if(s[j]=='"'){if(s[j+1]=='"'){v+='"';j++}else break}else v+=s[j]}t.push([0,v]);i=j+1;continue}
if(c=="$"||(c>="A"&&c<="Z")||(c>="a"&&c<="z")||c=="_"){let m=/^\$?[A-Z]\$?[1-9]\d{0,2}(:\$?[A-Z]\$?[1-9]\d{0,2})?/.exec(s.slice(i));if(m&&!/[A-Za-z0-9_.(]/.test(s[i+m[0].length]||"")){t.push([1,m[0].replaceAll("$","")]);i+=m[0].length;continue}let j=i;while(j<n&&/[A-Za-z0-9_.]/.test(s[j]))j++;if(j>i){t.push([2,s.slice(i,j).toUpperCase()]);i=j;continue}}
let o=s[i]+s[i+1];if(o=="<>"||o=="<="||o==">="){t.push([3,o]);i+=2;continue}
t.push([3,c]);i++}
return t}
let T=[],P=0;
const isOp=v=>T[P]&&T[P][0]==3&&T[P][1]==v;
const ex=v=>{if(!isOp(v))throw 0;P++};
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function pr(){let t=T[P++];if(!t)throw 0;if(t[0]==0)return[0,t[1]];if(t[0]==1){let p=t[1].split(":"),a=cc(p[0]);if(p[1]){let b=cc(p[1]);return[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}return[1,a[0],a[1]]}if(t[0]==2){if(isOp("(")){P++;let g=[];if(!isOp(")")){g.push(cp());while(isOp(",")){P++;g.push(cp())}}ex(")");return[6,t[1],g]}if(t[1]=="TRUE"||t[1]=="FALSE")return[0,t[1]=="TRUE"];return[3]}if(t[1]=="("){let e=cp();ex(")");return e}throw 0}
function un(){if(isOp("-")||isOp("+")){let o=T[P++][1];return[4,o,un()]}return pr()}
function pc(){let a=un();while(isOp("%")){P++;a=[5,a]}return a}
function bn(nx,ops){return()=>{let a=nx();while(T[P]&&T[P][0]==3&&ops.includes(T[P][1])){let o=T[P++][1];a=[7,o,a,nx()]}return a}}
const pw=bn(pc,["^"]),pd=bn(pw,["*","/"]),sm=bn(pd,["+","-"]),cn=bn(sm,["&"]),cp=bn(cn,["=","<>","<",">","<=",">="]);
function ps(s){T=tk(s);P=0;let t=cp();if(T[P])throw 0;return t}
let AT,FL,DP,CI;
function ns(n,s,q){if(n[0]==1)s.push(n);else if(n[0]==2)q.push(n);else if(n[0]==7){ns(n[2],s,q);ns(n[3],s,q)}else if(n[0]==4)ns(n[2],s,q);else if(n[0]==5)ns(n[1],s,q);else if(n[0]==6)for(let a of n[2])ns(a,s,q)}
const rs=v=>v==null?0:v===undefined?F("#VALUE!"):v;
function cv(c,r){let x=AT.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(CI.has(x))return F("#CIRC!");if(x.v===undefined)x.v=rs(ev(x.a));return x.v}
const rc=n=>n[0]==2?[n[1],n[2],n[3],n[4]]:n[0]==1?[n[1],n[2],n[1],n[2]]:null;
function cl(q){let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o}
const wh=v=>ER(v)?v:Math.trunc(v);
function nb(a){let o=[];for(let n of a){let q=rc(n);if(q){for(let v of cl(q)){if(ER(v))return v;if(typeof v=="number")o.push(v)}}else{let v=tn(ev(n));if(ER(v))return v;o.push(v)}}return o}
function lk(v,l,t){let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||ER(x)||rk(x)!=rk(v))continue;let o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
function sd(a,l){if(a.length<1||a.length>2)return F("#VALUE!");let t=tt(ev(a[0]));if(ER(t))return t;let n=a.length==2?wh(tn(ev(a[1]))):1;if(ER(n))return n;if(n<0)return F("#VALUE!");return l?t.slice(0,n):n==0?"":t.slice(-n)}
function pt(a,k){if(a.length!=1)return F("#VALUE!");let n=tn(ev(a[0]));if(ER(n))return n;n=Math.floor(n);if(n<61||n>2958465)return F("#NUM!");return cfd(n+EP)[k]}
const FN={
SUM:a=>{let x=nb(a);if(ER(x))return x;let s=0;for(let v of x)s+=v;return fin(s)},
AVERAGE:a=>{let x=nb(a);if(ER(x))return x;if(!x.length)return F("#DIV/0!");let s=0;for(let v of x)s+=v;return fin(s/x.length)},
MIN:a=>{let x=nb(a);if(ER(x))return x;let m=x.length?x[0]:0;for(let v of x)if(v<m)m=v;return m},
MAX:a=>{let x=nb(a);if(ER(x))return x;let m=x.length?x[0]:0;for(let v of x)if(v>m)m=v;return m},
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of cl(q))if(typeof v=="number")n++}else{let v=ev(x);if(typeof v=="number")n++;else if(typeof v=="boolean"||(typeof v=="string"&&!ER(tn(v))))n++}}return n},
IF:a=>{if(a.length<2||a.length>3)return F("#VALUE!");let c=tb(ev(a[0]));if(ER(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return F("#VALUE!");let v=ev(a[0]);if(ER(v))return v;if(v==null)return F("#N/A");let q=rc(a[1]);if(!q)return F("#VALUE!");let c=wh(tn(ev(a[2])));if(ER(c))return c;let p=a.length==4?tb(ev(a[3])):true;if(ER(p))return p;if(c<1)return F("#VALUE!");if(c>q[2]-q[0]+1)return F("#REF!");let k=lk(v,cl([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?F("#N/A"):cv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return F("#VALUE!");let q=rc(a[0]);if(!q)return F("#VALUE!");let r=wh(tn(ev(a[1])));if(ER(r))return r;let c=1;if(a.length==3){c=wh(tn(ev(a[2])));if(ER(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return F("#VALUE!");if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return F("#REF!");return cv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return F("#VALUE!");let v=ev(a[0]);if(ER(v))return v;if(v==null)return F("#N/A");let q=rc(a[1]);if(!q)return F("#VALUE!");let t=1;if(a.length==3){t=wh(tn(ev(a[2])));if(ER(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return F("#N/A");let k=lk(v,cl(q),t);return k<0?F("#N/A"):k+1},
CONCAT:a=>{let s="";for(let n of a){let q=rc(n);for(let v of q?cl(q):[ev(n)]){let t=tt(v);if(ER(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!=1)return F("#VALUE!");let t=tt(ev(a[0]));return ER(t)?t:t.length},
DATE:a=>{if(a.length!=3)return F("#VALUE!");let p=[];for(let n of a){let x=wh(tn(ev(n)));if(ER(x))return x;p.push(x)}let y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return F("#NUM!");let mo=y*12+m-1,yy=Math.floor(mo/12),s=dfc(yy,mo-yy*12+1,1)+d-1-EP;return s<61||s>2958465?F("#NUM!"):s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){
case 0:return n[1];
case 1:return cv(n[1],n[2]);
case 2:return F("#VALUE!");
case 3:return F("#NAME?");
case 4:{let v=ev(n[2]);if(n[1]=="+")return v;let x=tn(v);return ER(x)?x:x==0?0:-x}
case 5:{let x=tn(ev(n[1]));return ER(x)?x:x/100}
case 6:{let f=FN[n[1]];return typeof f=="function"?f(n[2]):F("#NAME?")}
case 7:return bi(n[1],ev(n[2]),ev(n[3]))}}
function cnst(s){if(s[0]=="'")return s.slice(1);if(s=="TRUE")return true;if(s=="FALSE")return false;if(/^-?\d+(\.\d+)?$/.test(s))return+s;return s}
function fv(v){if(ER(v))return v.e;if(typeof v=="boolean")return v?"TRUE":"FALSE";if(typeof v=="string")return JSON.stringify(v);return String(v==0?0:v)}
for(let id of D(I).sort()){try{
let tx=R(J(I,id,"workbook.txt"),"utf8");AT=new Map();FL=[];
for(let ln of tx.split("\n")){if(!ln)continue;let t=ln.indexOf("\t"),m=/^([A-Z])([1-9]\d{0,2})$/.exec(ln.slice(0,t)),c=m[1].charCodeAt(0)-64,r=+m[2],ct=ln.slice(t+1),f=ct[0]=="=",x={c:c,r:r,f:f,a:null,v:undefined};if(f){try{x.a=ps(ct.slice(1))}catch(e){x.a=[0,F("#VALUE!")]}}else x.v=cnst(ct);AT.set(r*32+c,x);if(f)FL.push(x)}
DP=new Map();for(let f of FL){let s=[],q=[];ns(f.a,s,q);let o=new Set();for(let n of s){let g=AT.get(n[2]*32+n[1]);if(g&&g.f)o.add(g)}for(let n of q)for(let g of FL)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g);DP.set(f,[...o])}
CI=new Set();let ix=new Map(),lw=new Map(),st=[],on=new Set(),nn=0;
const vs=v=>{ix.set(v,nn);lw.set(v,nn);nn++;st.push(v);on.add(v);for(let w of DP.get(v)){if(!ix.has(w)){vs(w);lw.set(v,Math.min(lw.get(v),lw.get(w)))}else if(on.has(w))lw.set(v,Math.min(lw.get(v),ix.get(w)))}if(lw.get(v)==ix.get(v)){let cp=[],x;do{x=st.pop();on.delete(x);cp.push(x)}while(x!=v);if(cp.length>1||DP.get(v).includes(v))for(let y of cp)CI.add(y)}};
for(let f of FL)if(!ix.has(f))vs(f);
let out=[];for(let f of FL)out.push(String.fromCharCode(64+f.c)+f.r+"\t"+fv(cv(f.c,f.r)));
M(J(O,id),{recursive:true});W(J(O,id,"values.txt"),out.join("\n")+"\n")}catch(e){}}
