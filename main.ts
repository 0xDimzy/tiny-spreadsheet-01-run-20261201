import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[D,V,G,M,A,U,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(x=>({e:x})),
R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
K=s=>[s.charCodeAt(0)-64,+s.slice(1)],
X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|((\$?[A-Z]\$?[1-9]\d{0,2})(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
function P(s){let T=[];for(const m of s.matchAll(X)){const g=m.findIndex((v,j)=>j&&v);T.push(g==1?[0,+m[1]]:g==2?[0,m[2].slice(1,-1).replaceAll('""','"')]:g==3?[2,m[3].replaceAll('$','')]:g==5?[3,m[5].toUpperCase()]:[4,m[6]])}
let i=0;const L={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5,'%':6},q=v=>T[i]?.[1]==v;
const E=r=>{let a;const x=T[i++];
if(x[0]==4&&'+-'.includes(x[1]))a=[1,x[1],E(6)];
else if(x[0]==0)a=[3,x[1]];
else if(x[0]==2){const p=x[1].split(':');if(p.length<2)a=[4,...K(p[0])];else{const m1=K(p[0]),m2=K(p[1]);a=[5,Math.min(m1[0],m2[0]),Math.min(m1[1],m2[1]),Math.max(m1[0],m2[0]),Math.max(m1[1],m2[1])]}}
else if(x[0]==3){if(q('(')){i++;let A=[];if(!q(')'))do{A.push(E(0))}while(q(',')&&i++);i++;a=[6,x[1],A]}else a={TRUE:[3,!0],FALSE:[3,!1]}[x[1]]||[7,x[1]]}
else if(x[1]=='('){a=E(0);i++}
else throw 0;
while(T[i]&&T[i][0]==4){const o=T[i][1],p=L[o];if(!p||p<=r)break;i++;a=o=='%'?[2,0,a]:[0,o,a,E(p)]}
return a};
return E(0)}
const Z=c=>c[0]=="'"?c.slice(1):c=='TRUE'?!0:c=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(c)?+c:c,
e=v=>v&&typeof v.e=='string',
f=x=>isFinite(x)?x:U,
w=v=>e(v)?v:Math.trunc(v),
n=v=>{if(typeof v!='string')return v===+v?v:v==null?0:e(v)?v:+v;const m=R.exec(v);return m?m[2]?+m[1]/100:+m[1]:V},
t=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v==0?'0':''+ +v.toPrecision(15),
b=v=>{if(typeof v=='string'){v=v.toUpperCase();return{'TRUE':!0,'FALSE':!1}[v]??V}return typeof v=='boolean'?v:e(v)?v:!!v},
r=v=>v===+v?0:typeof v=='string'?1:2,
d=(v,x)=>v??(x===+x?0:typeof x=='string'?'':!1),
o=(a,b)=>{a=d(a,b);b=d(b,a);if(r(a)!=r(b))return r(a)<r(b)?-1:1;if(r(a)==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0},
F=v=>e(v)?v.e:v===!0?'TRUE':v===!1?'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
function H(cs){const at={},fs=[],vs=new Set();
for(const x of cs){const f=x[3][0]=='=';const g={e:x[0],c:x[1],r:x[2],a:f?P(x[3].slice(1)):0,v:f?null:Z(x[3])};at[x[2]*32+x[1]]=g;if(f)fs.push(g)}
const cv=(a,b)=>{const x=at[b*32+a];if(!x)return null;if(!x.a||x.v!=null)return x.v;if(vs.has(x))return C;vs.add(x);x.v=u(x.a)??0;vs.delete(x);return x.v},
J=q=>{for(const x of vs)if(x.c>=q[1]&&x.c<=q[3]&&x.r>=q[2]&&x.r<=q[4])return[C];const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o},
K=x=>x[0]==5?x:x[0]==4?[5,x[1],x[2],x[1],x[2]]:null,
S=a=>{const o=[];for(const x of a){const q=K(x);if(q)for(const v of J(q)){if(e(v))return v;v===+v&&o.push(v)}else{const v=n(u(x));if(e(v))return v;o.push(v)}}return o},
k=(v,l,t)=>{let f=-1;for(let i=0;i<l.length;i++){const x=l[i];if(x==null||e(x)||r(x)!=r(v))continue;const z=o(x,v);if(!t){if(!z)return i}else if(t==1?z<=0:z>=0)f=i;else break}return f},
c=(a,l,h)=>a.length>=l&&a.length<=h,
I=x=>w(n(u(x))),
j=(a,l)=>{if(!c(a,1,2))return V;const s=t(u(a[0]));if(e(s))return s;const n2=I(a[1]??[3,1]);if(e(n2))return n2;if(n2<0)return V;return l?s.slice(0,n2):n2?s.slice(-n2):''},
Y=(a,k)=>{if(!c(a,1,1))return V;const n2=I(a[0]);if(e(n2))return n2;if(n2<61||n2>2958465)return U;return new Date((n2-25569)*864e5).toISOString().slice(0,10).split('-').map(x=>+x)[k]},
H2=(a,g)=>{const x=S(a);return e(x)?x:g(x)},
FN={
SUM:a=>H2(a,x=>f(x.reduce((p,q)=>p+q,0))),
AVERAGE:a=>H2(a,x=>x.length?f(x.reduce((p,q)=>p+q,0)/x.length):D),
MIN:a=>H2(a,x=>x.length?Math.min(...x):0),
MAX:a=>H2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n2=0;for(const x of a){const q=K(x);if(q){for(const v of J(q))v===+v&&n2++;continue}const v=u(x);if(v===+v||typeof v=='boolean'||(typeof v=='string'&&R.test(v)))n2++}return n2},
IF:a=>{if(!c(a,2,3))return V;const d=b(u(a[0]));return e(d)?d:d?u(a[1]):a.length==3?u(a[2]):!1},
VLOOKUP:a=>{if(!c(a,3,4))return V;const v=u(a[0]);if(e(v))return v;if(v==null)return A;const q=K(a[1]);if(!q)return V;const d=I(a[2]);if(e(d))return d;const p=b(u(a[3]??[3,!0]));if(e(p))return p;if(d<1||d>q[3]-q[1]+1)return d<1?V:G;const k2=k(v,J([5,q[1],q[2],q[1],q[4]]),p);return k2<0?A:cv(q[1]+d-1,q[2]+k2)},
INDEX:a=>{if(!c(a,2,3))return V;const q=K(a[0]);if(!q)return V;let r2=I(a[1]);if(e(r2))return r2;let d=a[2]?I(a[2]):1;if(e(d))return d;if(!a[2]&&q[2]==q[4]&&q[3]>q[1]){d=r2;r2=1}if(r2<1||d<1)return V;return r2>q[4]-q[2]+1||d>q[3]-q[1]+1?G:cv(q[1]+d-1,q[2]+r2-1)},
MATCH:a=>{if(!c(a,2,3))return V;const v=u(a[0]);if(e(v))return v;if(v==null)return A;const q=K(a[1]);if(!q)return V;let t2=a[2]?I(a[2]):1;if(e(t2))return t2;t2=Math.sign(t2);if(q[2]!=q[4]&&q[1]!=q[3])return A;const k2=k(v,J(q),t2);return k2<0?A:k2+1},
CONCAT:a=>{let s='';for(const x of a){const q=K(x);for(const v of q?J(q):[u(x)]){const z=t(v);if(e(z))return z;s+=z}}return s},
LEFT:a=>j(a,1),RIGHT:a=>j(a,0),
LEN:a=>{if(!c(a,1,1))return V;const z=t(u(a[0]));return e(z)?z:z.length},
DATE:a=>{if(!c(a,3,3))return V;const p=a.map(I);if(p.some(e))return p.find(e);const[y,m,d]=p;if(y<1900||y>9999)return U;const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:U},
YEAR:a=>Y(a,0),MONTH:a=>Y(a,1),DAY:a=>Y(a,2)},
u=N=>{const k=N[0];
if(k>2&&k<6)return k==3?N[1]:k==4?cv(N[1],N[2]):V;
if(k==7)return M;
if(k==1){const a=u(N[2]);if(N[1]=='+')return a;const x=n(a);return e(x)?x:-x||0}
if(k==2){const x=n(u(N[2]));return e(x)?x:x/100}
if(k==6)return(FN[N[1]]||(()=>M))(N[2])
const p=N[1],a=u(N[2]),b=u(N[3]);
if(p=='&'){const s=t(a);if(e(s))return s;const z=t(b);return e(z)?z:s+z}
if('<=>'.includes(p[0])){if(e(a))return a;if(e(b))return b;const z=o(a,b);return{'=':z==0,'<>':z!=0,'<':z<0,'>':z>0,'<=':z<=0,'>=':z>=0}[p]}
const x=n(a);if(e(x))return x;const y2=n(b);if(e(y2))return y2;
if(p=='^'){const z=x**y2;return!x&&!y2?U:!x&&y2<0?D:isNaN(z)?U:f(z)}
return p=='/'?y2==0?D:f(x/y2):f(p=='+'?x+y2:p=='-'?x-y2:x*y2)};
return fs.map(x=>x.e+'\t'+F(cv(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){const cs=[];for(const l of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!l)continue;const p=l.split('\t');cs.push([p[0],...K(p[0]),p[1]])}
fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',H(cs))}
