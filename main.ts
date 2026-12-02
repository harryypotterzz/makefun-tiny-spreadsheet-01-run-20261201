import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const A={e:'#DIV/0!'},B={e:'#VALUE!'},C={e:'#REF!'},D={e:'#NAME?'},E={e:'#N/A'},F={e:'#NUM!'},G={e:'#CIRC!'};
const ie=v=>v&&v.e;
const ep=-25569;
const NR=/^\s*([+-]?(\d*\.?\d+)(e[+-]?\d+)?)(%?)\s*$/i;
const nu=v=>{if(typeof v==='number')return v;if(v===true)return 1;if(v===false||v===null)return 0;if(ie(v))throw v;const m=NR.exec(v);if(!m)throw B;const x=Number(m[1]);return m[4]?x/100:x};
const tx=v=>{if(typeof v==='string')return v;if(v===null)return'';if(v===true)return'TRUE';if(v===false)return'FALSE';if(ie(v))throw v;return''+ +v.toPrecision(15)};
const bo=v=>{if(typeof v==='boolean')return v;if(typeof v==='number')return v!==0;if(v==null)return false;if(ie(v))throw v;const s=v.toLowerCase();if(s!=='true'&&s!=='false')throw B;return s==='true'};
const zn=v=>Math.trunc(nu(v));
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const vc=(a,b)=>{if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;const t=rk(a),u=rk(b);if(t!==u)return t-u;if(t===1){a=a.toLowerCase();b=b.toLowerCase();return(a>b)-(a<b)}return a-b};
const TK=/\s*(?:(\d*\.?\d+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let ts=[],ti=0;
const op=v=>ts[ti]?.[5]===v;
function ps(s){ts=[];ti=0;let m;while(m=TK.exec(s))ts.push(m);return cm()}
function pr(){const t=ts[ti++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];if(t[3]){const p=t[3].replaceAll('$','').split(':').map(a=>[a.charCodeAt(0)-64,+a.slice(1)]),q=p[1]||p[0];return['g',[Math.min(p[0][0],q[0]),Math.min(p[0][1],q[1]),Math.max(p[0][0],q[0]),Math.max(p[0][1],q[1])],p.length<2]}if(t[4]){const w=t[4].toUpperCase();if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];if(!op('('))return['l',D];ti++;const a=[];for(;!op(')');){a.push(cm());if(op(','))ti++}ti++;return['f',w,a]}const e=cm();ti++;return e}
function un(){let s=1;while(op('-')||op('+'))if(ts[ti++][5]==='-')s=-s;let a=pr();while(op('%'))ti++,a=['p',a];return s<0?['n',a]:a}
const bn=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[ti]?.[5]))a=['b',ts[ti++][5],a,nx()];return a};
const pw=bn(un,'^'),ml=bn(pw,'*/'),ad=bn(ml,'+-'),cc=bn(ad,'&'),cm=bn(cc,'<>=>=<=');
let cl=new Map(),st=[],or=[];
function gt(c,r){const k=r*32+c,x=cl.get(k);if(!x)return null;if('v'in x){if(ie(x.v))throw x.v;return x.v}if(x.b){for(const j of st.slice(st.indexOf(k)))cl.get(j).v=G;throw G}st.push(k);x.b=1;try{x.v=ev(x.ast)}catch(e){x.v=e}x.b=0;st.pop();if(ie(x.v))throw x.v;return x.v}
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g'){if(!n[2])throw B;return gt(n[1][0],n[1][1])}if(k==='n')return -nu(ev(n[1]))||0;if(k==='p')return nu(ev(n[1]))/100;if(k==='f')return fn(n[1],n[2]);return bp(n[1],ev(n[2]),ev(n[3]))}
function bp(o,a,b){if(o==='&')return tx(a)+tx(b);if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){const d=vc(a,b);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}const x=nu(a),y=nu(b);let v;if(o==='+')v=x+y;else if(o==='-')v=x-y;else if(o==='*')v=x*y;else if(o==='/'){if(y===0)throw A;v=x/y}else{if(x===0&&y===0)throw F;if(x===0&&y<0)throw A;v=Math.pow(x,y);if(Number.isNaN(v))throw F}if(!Number.isFinite(v))throw F;return v}
const vs=(q,t)=>{if(st.some(k=>k%32>=q[0]&&k%32<=q[2]&&(k>>5)>=q[1]&&(k>>5)<=q[3]))throw G;const a=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){try{a.push(gt(c,r))}catch(e){if(t)throw e;a.push(e)}}return a};
function lk(v,l,t){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||ie(x)||rk(x)!==rk(v))continue;const c=vc(x,v);if(!t){if(!c)return k}else if(t>0){if(c<=0)f=k;else break}else{if(c>=0)f=k;else break}}return f}
function ag(f,a){AC(a,1,99);const ns=[];for(const n of a){if(n[0]==='g'){for(const x of vs(n[1],1))if(typeof x==='number')ns.push(x)}else ns.push(nu(ev(n)))}if(f==='SUM'||f==='AVERAGE'){let s=0;for(const x of ns){s+=x;if(!Number.isFinite(s))throw F}if(f==='SUM')return s;if(!ns.length)throw A;return s/ns.length}return ns.length?(f==='MIN'?Math.min(...ns):Math.max(...ns)):0}
const CK=s=>{if(s<61||s>2958465)throw F;return s};
const AC=(a,l,h)=>{if(a.length<l||a.length>h)throw B};
function fn(f,a){const e=i=>ev(a[i]),y=i=>zn(e(i));
if(f==='SUM'||f==='AVERAGE'||f==='MIN'||f==='MAX')return ag(f,a);
if(f==='COUNT'){AC(a,1,99);let k=0;for(const x of a){if(x[0]==='g')k+=vs(x[1],0).filter(v=>typeof v==='number').length;else{let v;try{v=ev(x)}catch(err){continue}if(typeof v==='number'||typeof v==='boolean')k++;else if(typeof v==='string'){try{nu(v);k++}catch(err){}}}}return k}
if(f==='IF'){AC(a,2,3);return bo(e(0))?e(1):a.length>2?e(2):false}
if(f==='VLOOKUP'){AC(a,3,4);const v=e(0);if(v===null)throw E;if(a[1][0]!=='g')throw B;const q=a[1][1],c=y(2);let p=true;if(a.length>3)p=bo(e(3));if(c<1)throw B;if(c>q[2]-q[0]+1)throw C;const k=lk(v,vs([q[0],q[1],q[0],q[3]],0),p?1:0);if(k<0)throw E;return gt(q[0]+c-1,q[1]+k)}
if(f==='INDEX'){AC(a,2,3);if(a[0][0]!=='g')throw B;const q=a[0][1];let r,c;if(a.length===2){const x=y(1);if(q[1]===q[3]&&q[2]>q[0]){r=1;c=x}else{r=x;c=1}}else{r=y(1);c=y(2)}if(r<1||c<1)throw B;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw C;return gt(q[0]+c-1,q[1]+r-1)}
if(f==='MATCH'){AC(a,2,3);const v=e(0);if(v===null)throw E;if(a[1][0]!=='g')throw B;const q=a[1][1];let t=1;if(a.length>2)t=Math.sign(Math.trunc(nu(e(2))));if(q[3]-q[1]+1>1&&q[2]-q[0]+1>1)throw E;const k=lk(v,vs(q,0),t);if(k<0)throw E;return k+1}
if(f==='CONCAT'){AC(a,1,99);let s='';for(const x of a){if(x[0]==='g')s+=vs(x[1],1).map(tx).join('');else s+=tx(ev(x))}return s}
if(f==='LEFT'||f==='RIGHT'){AC(a,1,2);const s=tx(e(0));let k=1;if(a.length>1)k=y(1);if(k<0)throw B;return f==='LEFT'?s.slice(0,k):k===0?'':s.slice(-k)}
if(f==='LEN'){AC(a,1,1);return tx(e(0)).length}
if(f==='DATE'){AC(a,3,3);const y0=y(0),m=y(1),d=y(2);if(y0<1900||y0>9999)throw F;return CK(Date.UTC(y0+((m-1)/12|0),(m+11)%12,1)/864e5+d-1-ep)}
if(f==='YEAR'||f==='MONTH'||f==='DAY'){AC(a,1,1);const s=CK(Math.floor(nu(e(0))));const d=new Date((s+ep)*864e5).toISOString();return f==='YEAR'?+d.slice(0,4):f==='MONTH'?+d.slice(5,7):+d.slice(8,10)}
throw D}
const fm=v=>typeof v==='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':v===null?'0':''+(v||0);
function wb(text){cl=new Map();st=[];or=[];for(const line of text.split('\n')){if(!line)continue;const t=line.indexOf('\t'),ref=line.slice(0,t),s=line.slice(t+1),c=ref.charCodeAt(0)-64,r=+ref.slice(1);if(s[0]==='='){cl.set(r*32+c,{ast:ps(s.slice(1))});or.push([ref,c,r])}else cl.set(r*32+c,{v:s[0]=="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':s!==''&&!isNaN(s)?+s:s})}return or.map(([ref,c,r])=>{try{return ref+'\t'+fm(gt(c,r))+'\n'}catch(e){return ref+'\t'+e.e+'\n'}}).join('')}
for(const id of readdirSync(I).sort()){const o=O+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
