const CUBE=(()=>{
const FACES='URFDLB';
const NORM={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]};
// facelet i -> position and outward normal (x right, y up, z towards you)
function fpos(i){
  const f=FACES[i/9|0],k=i%9,r=k/3|0,c=k%3;
  if(f==='U')return{p:[c-1,1,r-1],n:[0,1,0]};
  if(f==='R')return{p:[1,1-r,1-c],n:[1,0,0]};
  if(f==='F')return{p:[c-1,1-r,1],n:[0,0,1]};
  if(f==='D')return{p:[c-1,-1,1-r],n:[0,-1,0]};
  if(f==='L')return{p:[-1,1-r,c-1],n:[-1,0,0]};
  return{p:[1-c,1-r,-1],n:[0,0,-1]};
}
const key=(p,n)=>p.join(',')+'|'+n.join(',');
const IDX={},PF={};
for(let i=0;i<54;i++){const{p,n}=fpos(i);IDX[key(p,n)]=i;(PF[p.join(',')]=PF[p.join(',')]||[]).push(i)}
function rot(a,deg){
  const t=deg*Math.PI/180,c=Math.cos(t),s=Math.sin(t);
  if(a===0)return[1,0,0,0,c,-s,0,s,c];
  if(a===1)return[c,0,s,0,1,0,-s,0,c];
  return[c,-s,0,s,c,0,0,0,1];
}
const mv=(A,v)=>[0,1,2].map(r=>A[r*3]*v[0]+A[r*3+1]*v[1]+A[r*3+2]*v[2]);
const RD=v=>v.map(x=>Math.round(x)+0);
const BASE={R:[0,[1],-1],L:[0,[-1],1],U:[1,[1],-1],D:[1,[-1],1],F:[2,[1],-1],B:[2,[-1],1],x:[0,[-1,0,1],-1],y:[1,[-1,0,1],-1],z:[2,[-1,0,1],-1]};
function spec(m){const[a,ls,d]=BASE[m[0]];const q=m[1]==='2'?2:m[1]==="'"?-1:1;return{f:m[0],a,ls,ang:d*q*90,q,rot:'xyz'.includes(m[0])}}
const TC={};
function T(m){
  if(TC[m])return TC[m];
  const s=spec(m),G=rot(s.a,s.ang),t=[];
  for(let i=0;i<54;i++){const{p,n}=fpos(i);t[i]=s.ls.includes(p[s.a])?IDX[key(RD(mv(G,p)),RD(mv(G,n)))]:i}
  return TC[m]=t;
}
const split=s=>s.split(' ').filter(Boolean);
function apply(st,m){const t=T(m),o=new Array(54);for(let i=0;i<54;i++)o[t[i]]=st[i];return o}
const applySeq=(st,s)=>{for(const m of split(s))st=apply(st,m);return st};
function movePos(p,m){const s=spec(m);return s.ls.includes(p[s.a])?RD(mv(rot(s.a,s.ang),p)):p.slice()}
const eqv=(a,b)=>a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2];
const cen=(st,f)=>st[FACES.indexOf(f)*9+4];
const faceOf=n=>[...FACES].find(f=>eqv(NORM[f],n));
const at=(st,p,n)=>st[IDX[key(p,n)]];
const sticks=(st,p)=>PF[p.join(',')].map(i=>({i,n:fpos(i).n,c:st[i]}));
const sig=a=>a.slice().sort().join('');
const POS=[];for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){const k=Math.abs(x)+Math.abs(y)+Math.abs(z);if(k>1)POS.push([x,y,z])}
const findPiece=(st,cols)=>POS.find(p=>sig(sticks(st,p).map(s=>s.c))===sig(cols));
const solvedAt=(st,p)=>sticks(st,p).every(s=>s.c===cen(st,faceOf(s.n)));
const isSolved=st=>[...FACES].every((f,fi)=>st.slice(fi*9,fi*9+9).every(c=>c===st[fi*9+4]));
const ROTS=['','y','y2',"y'"];
const bring=(p,to,turns)=>turns.find(r=>eqv(r?movePos(p,r):p,to));
const FM=[];for(const f of FACES)for(const s of ['',"'",'2'])FM.push(f+s);

// IDDFS over face turns, tracking only a few stickers
function track(cur,tgt,maxD){
  const ok=c=>c.every((v,i)=>v===tgt[i]);
  if(ok(cur))return[];
  const path=[];
  const dfs=(c,d,lf)=>{
    if(d===0)return ok(c);
    for(const m of FM){
      const fi=FACES.indexOf(m[0]);
      if(fi===lf||(lf>=0&&(fi+3)%6===lf&&fi<lf))continue;
      const t=T(m);path.push(m);
      if(dfs(c.map(v=>t[v]),d-1,fi))return true;
      path.pop();
    }
    return false;
  };
  for(let d=1;d<=maxD;d++)if(dfs(cur,d,-1))return path.slice();
  return null;
}
// IDDFS over whole macros (setup turns + one algorithm)
function macro(st,goal,macros,maxD){
  if(goal(st))return[];
  const path=[];
  const setup=m=>split(m).length===1;
  const dfs=(s,d,last)=>{
    if(goal(s))return true;
    if(d===0)return false;
    for(const m of macros){
      if(last!==null&&setup(m)&&setup(last))continue;
      path.push(m);
      if(dfs(applySeq(s,m),d-1,m))return true;
      path.pop();
    }
    return false;
  };
  for(let d=1;d<=maxD;d++)if(dfs(st,d,null))return path.slice();
  return null;
}

const PIF="R U R' U'";
const RIGHT="U R U' R' U' F' U F",LEFT="U' L' U L U F U' F'";
const YCROSS="F R U R' U' F'",SUNE="R U R' U R U2 R'",NIK="U R U' L' U R' U' L";
const UE=[[0,1,1],[1,1,0],[0,1,-1],[-1,1,0]],UC=[[1,1,1],[1,1,-1],[-1,1,-1],[-1,1,1]];
const DC=[[1,-1,1],[1,-1,-1],[-1,-1,-1],[-1,-1,1]],ME=[[1,0,1],[1,0,-1],[-1,0,-1],[-1,0,1]];

// Layer-by-layer ("пиф-паф") method. Returns list of {m,stage,grp,alg,rep,of}
function lbl(input){
  let st=input.slice();const items=[];let stage=0,grp=0;
  const A=cen(st,'U'),Z=cen(st,'D');
  const emit=(s,alg,rep,of)=>{grp++;for(const m of split(s)){st=apply(st,m);items.push({m,stage,grp,alg,rep,of})}};
  const reps=(s,alg,n)=>{for(let k=1;k<=n;k++)emit(s,alg,k,n)};
  const countUntil=(seq,done,max)=>{let s=st,n=0;while(!done(s)&&n<max){s=applySeq(s,seq);n++}return done(s)?n:-1};
  const fail=()=>{throw new Error('lbl stage '+stage)};

  emit('z2','flip');
  // 1: cross on D
  stage=1;const tg=[],cu=[];
  for(const f of ['F','R','B','L']){
    const S=cen(st,f),p=findPiece(st,[A,S]),pt=[NORM[f][0],-1,NORM[f][2]];
    const ss=sticks(st,p);
    const now=[...cu,ss.find(s=>s.c===A).i,ss.find(s=>s.c===S).i];
    const want=[...tg,IDX[key(pt,[0,-1,0])],IDX[key(pt,NORM[f])]];
    const sol=track(now,want,8);if(!sol)fail();
    if(sol.length)emit(sol.join(' '),'cross:'+S);
    tg.push(...want.slice(-2));cu.length=0;cu.push(...tg);
  }
  // 2: first-layer corners with pif-paf
  stage=2;
  for(let g=0;g<24&&!DC.every(p=>solvedAt(st,p));g++){
    const top=UC.find(p=>sticks(st,p).some(s=>s.c===A));
    if(top){
      const cols=sticks(st,top).map(s=>s.c),other=cols.filter(c=>c!==A);
      const slot=DC.find(q=>sig([at(st,[0,0,q[2]],[0,0,q[2]]),at(st,[q[0],0,0],[q[0],0,0])])===sig(other));
      const r=bring(slot,[1,-1,1],ROTS);if(r)emit(r,'rot');
      const u=bring(findPiece(st,cols),[1,1,1],['','U','U2',"U'"]);if(u===undefined)fail();if(u)emit(u,'aim');
      const n=countUntil(PIF,s=>solvedAt(s,[1,-1,1]),6);if(n<0)fail();reps(PIF,'pif',n);
    }else{
      const q=DC.find(p=>!solvedAt(st,p));const r=bring(q,[1,-1,1],ROTS);if(r)emit(r,'rot');
      reps(PIF,'pifout',1);
    }
  }
  if(!DC.every(p=>solvedAt(st,p)))fail();
  // 3: middle layer
  stage=3;
  for(let g=0;g<24&&!ME.every(p=>solvedAt(st,p));g++){
    const e=UE.find(p=>sticks(st,p).every(s=>s.c!==Z));
    if(e){
      const T0=at(st,e,[0,1,0]),S=sticks(st,e).find(s=>s.n[1]===0).c;
      const f=['F','R','B','L'].find(f=>cen(st,f)===S);
      const r=bring(NORM[f],[0,0,1],ROTS);if(r)emit(r,'rot');
      const u=bring(findPiece(st,[T0,S]),[0,1,1],['','U','U2',"U'"]);if(u)emit(u,'aim');
      if(T0===cen(st,'R'))emit(RIGHT,'right');else if(T0===cen(st,'L'))emit(LEFT,'left');else fail();
    }else{
      const q=ME.find(p=>!solvedAt(st,p));const r=bring(q,[1,0,1],ROTS);if(r)emit(r,'rot');
      emit(RIGHT,'out');
    }
  }
  if(!ME.every(p=>solvedAt(st,p)))fail();
  // 4: yellow cross (orientation)
  stage=4;
  const g4=s=>UE.every(p=>at(s,p,[0,1,0])===Z);
  let ms=macro(st,g4,['U','U2',"U'",YCROSS],6);if(!ms)fail();
  ms.forEach(m=>emit(m,m===YCROSS?'ycross':'aim'));
  // 5: yellow edges in place
  stage=5;
  const g5=s=>g4(s)&&UE.every(p=>solvedAt(s,p));
  ms=macro(st,g5,['U','U2',"U'",SUNE],7);if(!ms)fail();
  ms.forEach(m=>emit(m,m===SUNE?'sune':'aim'));
  // 6: yellow corners in place (any twist)
  stage=6;
  const cornerHome=(s,p)=>sig(sticks(s,p).map(x=>x.c))===sig([cen(s,'U'),cen(s,p[0]>0?'R':'L'),cen(s,p[2]>0?'F':'B')]);
  const g6=s=>g5(s)&&UC.every(p=>cornerHome(s,p));
  ms=macro(st,g6,['y','y2',"y'",NIK],6);if(!ms)fail();
  ms.forEach(m=>emit(m,m===NIK?'nik':'rot'));
  // 7: twist yellow corners with pif-paf, yellow down
  stage=7;emit('z2','flip');
  for(let g=0;g<4;g++){
    const c=DC.find(p=>at(st,p,[0,-1,0])!==Z);if(!c)break;
    const d=bring(c,[1,-1,1],['','D','D2',"D'"]);if(d)emit(d,'aimD');
    const n=countUntil(PIF,s=>at(s,[1,-1,1],[0,-1,0])===Z,6);if(n<0)fail();reps(PIF,'pif',n);
  }
  const d=['','D','D2',"D'"].find(m=>isSolved(m?apply(st,m):st));if(d===undefined)fail();if(d)emit(d,'aimD');
  if(!isSolved(st))fail();
  return items;
}
return{FACES,fpos,rot,spec,apply,applySeq,isSolved,lbl,split};
})();
