import*as F from"node:fs";
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
const a="#VALUE!",b="#DIV/0!",c="#NUM!",d="#N/A",f="#REF!",g="#NAME?",h="#CIRC!";
function N(v){let t=rk(v);if(t==0)return v;if(t==2)return v?1:0;if(t<0)return 0;let m=/^([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)(%)?$/i.exec(v.trim());if(!m)throw a;let n=+m[1];return m[4]?n/100:n}
function T(v){let t=rk(v);if(t==1)return v;if(t==2)return v?"TRUE":"FALSE";if(t<0)return"";return""+ +v.toPrecision(15)}
function B(v){let t=rk(v);if(t==2)return v;if(t==0)return v!==0;if(t<0)return false;if(/^(true|false)$/i.test(v))return/^true$/i.test(v);throw a}
const D0=Date.UTC(1899,11,30),Q=[["=","<>","<",">","<=",">="],["&"],["+","-"],["*","/"],["^"]],RR=/^\$?([A-Z])\$?(\d+)$/;
let S="",P=0,R=[];
function ws(){while(S[P]==" ")P++}
function wd(){ws();let m=/^[A-Za-z0-9$]+/.exec(S.slice(P));P+=m[0].length;return m[0].toUpperCase()}
function pe(k){let l=k>3?pu():pe(k+1);for(;;){let o=S[P];if(Q[k].includes(o+S[P+1])){o+=S[P+1];P++}if(!Q[k].includes(o))break;P++;let r=k>3?pu():pe(k+1);l=[0,o,l,r]}return l}
function pu(){ws();let w=S[P];if(w=="-"||w=="+"){P++;let v=pu();return w=="-"?[1,v]:v}let v=pr();while(ws(),S[P]=="%"){P++;v=[2,v]}return v}
function pr(){let w=S[P];if(w=='"'){let m=/^"((?:""|[^"])*)"/.exec(S.slice(P));P+=m[0].length;return[3,m[1].replace(/""/g,'"')]}if(w>="0"&&w<="9"){let m=/^\d+\.?\d*/.exec(S.slice(P));P+=m[0].length;return[3,+m[0]]}if(w=="("){P++;let v=pe(0);P++;return v}if(/[A-Za-z$]/.test(w)){let u=wd();ws();if(S[P]=="("){P++;ws();let x=[];if(S[P]!=")")for(;;){x.push(pe(0));if(S[P]!=",")break;P++}P++;return[6,u,x]}let m=RR.exec(u);if(m){let i=m[1].charCodeAt(0)-65,j=+m[2];ws();if(S[P]==":"){P++;let w2=wd(),q=RR.exec(w2),k=q[1].charCodeAt(0)-65,l=+q[2];for(let n=Math.min(i,k);n<=Math.max(i,k);n++)for(let y=Math.min(j,l);y<=Math.max(j,l);y++)R.push(n+","+y);return[5,i,j,k,l]}R.push(i+","+j);return[4,i,j,i,j]}return u=="TRUE"?[3,true]:u=="FALSE"?[3,false]:[7]}return[7]}
let C=new Map(),D=new Map();
function V(c,r){let k=c+","+r,l=C.get(k);if(!l)return null;if(!l.f)return l.v;let m=D.get(k);if(m!==undefined)return m;if(l.c)throw h;return D.set(k,Z(l.f)).get(k)}
function E(c,r){try{return V(c,r)}catch{return null}}
function su(k){return C.get(k).s.filter(y=>C.get(y)?.f)}
function cy(k){let s=[k],w=su(k);while(w.length){let x=w.pop();if(x==k)return 1;if(!s.includes(x)){s.push(x);w.push(...su(x))}}return 0}
function Y(x){let o=[], [i,j,k,m]=X(x);for(let r=k;r<=m;r++)for(let q=i;q<=j;q++)o.push([q,r]);return o}
function X(t){let[i,j,k,m]=[t[1],t[3],t[2],t[4]];if(i>j){let w=i;i=j;j=w}if(k>m){let w=k;k=m;m=w}return[i,j,k,m]}
const rk=v=>"nsb".indexOf((typeof v)[0]);
function K(x,y){let t=rk(y??0);if(x===null)x=t?t-1?"":false:0;if(y===null)y=rk(x)?rk(x)-1?"":false:0;let i=rk(x),j=rk(y);if(i!=j)return i<j?-1:1;if(i==1){let m=x.toLowerCase(),n=y.toLowerCase();return m<n?-1:m>n?1:0}if(i==0)return x<y?-1:x>y?1:0;return x===y?0:x?1:-1}
function L(v,l,t){let p=-1;for(let i=0;i<l.length;i++){let w=l[i][1];if(rk(w)!=rk(v))continue;let q=K(w,v);if(!t){if(!q)return i;continue}if(t<0?q<0:q>0)break;p=i}return p}
function M(x){return Math.trunc(N(Z(x)))}
function Z(n){let t=n[0];if(t==3)return n[1];if(t==7)throw g;if(t==4)return V(n[1],n[2]);if(t==5)throw a;if(t==1||t==2){let m=N(Z(n[1]));let r=t==1?-m:m/100;if(!isFinite(r))throw c;return r||0}if(t==0){let o=n[1],l=Z(n[2]),r=Z(n[3]);if(o=="&")return T(l)+T(r);if("=<><><=>=".includes(o)){let q=K(l,r);return o=="="?q==0:o=="<>"?q!=0:o=="<"?q<0:o==">"?q>0:o=="<="?q<=0:q>=0}let i=N(l),j=N(r),w;if(o=="+")w=i+j;else if(o=="-")w=i-j;else if(o=="*")w=i*j;else if(o=="/"){if(j==0)throw b;w=i/j}else{if(i==0&&j==0)throw c;if(i==0&&j<0)throw b;w=Math.pow(i,j);if(isNaN(w))throw c}if(!isFinite(w))throw c;return w||0}return J(n)}
function J(n){let u=n[1],x=n[2];
if(/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(u)){if(u=="COUNT"){let t=0;for(let y of x){if(y[0]>3&&y[0]<6){for(let q of Y(y)){let v=E(q[0],q[1]);if(typeof v=="number")t++}}else{let v;try{v=Z(y)}catch{continue}if(typeof v=="number"||typeof v=="boolean")t++;else if(typeof v=="string")try{N(v);t++}catch{}}}return t}let s=[],w="";for(let y of x){let r=y[0]>3&&y[0]<6,vs=r?Y(y).map(q=>V(q[0],q[1])):[Z(y)];for(let v of vs){if(u=="CONCAT"){w+=T(v);continue}if(r){if(typeof v=="number")s.push(v)}else s.push(N(v))}}if(u=="CONCAT")return w;if(u=="MIN")return s.length?Math.min(...s):0;if(u=="MAX")return s.length?Math.max(...s):0;let o=0;for(let v of s)o+=v;if(!isFinite(o))throw c;if(u=="SUM")return o;if(!s.length)throw b;return o/s.length}
if(u=="IF"){if(x.length<2||x.length>3)throw a;let k=B(Z(x[0]));return k?Z(x[1]):x.length>2?Z(x[2]):false}
if(u=="VLOOKUP"){if(x.length<3||x.length>4)throw a;let v=Z(x[0]);if(v===null)throw d;let t=x[1];if(t[0]!=4&&t[0]!=5)throw a;let o=M(x[2]),k=true;if(x.length==4)k=B(Z(x[3]));if(o<1)throw a;let[i,j,l,m]=X(t);if(o>j-i+1)throw f;let s=[];for(let r=l;r<=m;r++)s.push([r,E(i,r)]);let p=L(v,s,+k);if(p<0)throw d;return V(i+o-1,s[p][0])}
if(u=="INDEX"){if(x.length<2||x.length>3)throw a;let t=x[0];if(t[0]!=4&&t[0]!=5)throw a;let[i,j,l,m]=X(t),q=m-l+1,o=j-i+1,r=1,w=1;if(x.length==2){let y=M(x[1]);if(q==1&&o>1)w=y;else r=y}else{r=M(x[1]);w=M(x[2])}if(r<1||w<1)throw a;if(r>q||w>o)throw f;return V(i+w-1,l+r-1)}
if(u=="MATCH"){if(x.length<2||x.length>3)throw a;let v=Z(x[0]);if(v===null)throw d;let t=x[1];if(t[0]!=4&&t[0]!=5)throw a;let y=1;if(x.length==3){let o=M(x[2]);y=o>0?1:o<0?-1:0}let[i,j,l,m]=X(t);if(m-l+1>1&&j-i+1>1)throw d;let s=Y(t).map((q,o)=>[o,E(q[0],q[1])]);let p=L(v,s,y);if(p<0)throw d;return p+1}
if(u=="LEFT"||u=="RIGHT"){if(x.length<1||x.length>2)throw a;let s=T(Z(x[0])),o=1;if(x.length==2)o=M(x[1]);if(o<0)throw a;if(u=="LEFT")return s.slice(0,o);return o>=s.length?s:s.slice(s.length-o)}
if(u=="LEN"){if(x.length!=1)throw a;return T(Z(x[0])).length}
if(u=="DATE"){if(x.length!=3)throw a;let y=M(x[0]),m=M(x[1]),q=M(x[2]);if(y<1900||y>9999)throw c;let o=y*12+m-1,y2=Math.floor(o/12),m2=o-y2*12+1,s=(Date.UTC(y2,m2-1,1)+(q-1)*864e5-D0)/864e5;if(s<61||s>2958465)throw c;return s}
if(/^(YEAR|MONTH|DAY)$/.test(u)){if(x.length!=1)throw a;let s=Math.floor(N(Z(x[0])));if(s<61||s>2958465)throw c;let w=new Date(D0+s*864e5);return u=="YEAR"?w.getUTCFullYear():u=="MONTH"?w.getUTCMonth()+1:w.getUTCDate()}
throw g}
for(let id of F.readdirSync(I).sort()){let ls=F.readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n");C=new Map();D=new Map();let fo=[];for(let ln of ls){if(!ln)continue;let t=ln.indexOf("\t"),q=ln.slice(0,t),ct=ln.slice(t+1),k=q.charCodeAt(0)-65,r=+q.slice(1),y=k+","+r;if(ct[0]=="="){S=ct.slice(1);P=0;R=[];let o=pe(0);C.set(y,{f:o,s:R});fo.push([k,r,q])}else C.set(y,{f:0,v:ct[0]=="'"?ct.slice(1):ct=="TRUE"?true:ct=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct})}for(let[k,l]of C)if(l.f&&cy(k))l.c=1;let o="",z=O+"/"+id;F.mkdirSync(z,{recursive:true});for(let[k,r,q]of fo){let v,x=0;try{v=V(k,r)}catch(w){v=w;x=1}o+=q+"\t"+(x?v:v===null?0:typeof v=="string"?JSON.stringify(v):typeof v=="boolean"?v?"TRUE":"FALSE":v+"")+"\n"}F.writeFileSync(z+"/values.txt",o)}
