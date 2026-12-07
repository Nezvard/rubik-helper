// 3D cube view (CSS 3D, no libraries). Needs CUBE from solver.js.
const CubeView=(()=>{
const {fpos,rot,spec}=CUBE;
const NRM=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const COL={W:'#f4f4f1',Y:'#ffd400',G:'#00a24a',B:'#0a4fd1',R:'#d0182f',O:'#ff6a13'};
const NS='http://www.w3.org/2000/svg';
const eq=(a,b)=>Math.round(a[0])===b[0]&&Math.round(a[1])===b[1]&&Math.round(a[2])===b[2];
const nIdx=n=>NRM.findIndex(m=>eq(m,n));
const I3=[1,0,0,0,1,0,0,0,1];
function mul(A,B){const C=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)C.push(A[r*3]*B[c]+A[r*3+1]*B[3+c]+A[r*3+2]*B[6+c]);return C}
const mv=(A,v)=>[0,1,2].map(r=>A[r*3]*v[0]+A[r*3+1]*v[1]+A[r*3+2]*v[2]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const SG=[1,-1,1];
function m3d(L,t){
  const M=L.map((v,i)=>v*SG[i/3|0]*SG[i%3]);
  return `matrix3d(${M[0]},${M[3]},${M[6]},0,${M[1]},${M[4]},${M[7]},0,${M[2]},${M[5]},${M[8]},0,${t[0]},${-t[1]},${t[2]},1)`;
}
function basis(n){const m=[n[0],-n[1],n[2]],x=Math.abs(m[0])===1?[0,0,1]:[1,0,0];return{m,x,y:cross(m,x)}}
const bmat=b=>`matrix3d(${b.x[0]},${b.x[1]},${b.x[2]},0,${b.y[0]},${b.y[1]},${b.y[2]},0,${b.m[0]},${b.m[1]},${b.m[2]},0,0,0,0,1)`;
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

class View{
  constructor(el,o={}){
    this.el=el;this.vx=o.vx??-26;this.vy=o.vy??-34;this.v0=[this.vx,this.vy];this.speed=1;this.arrow=null;this.S=40;this.K=42;this.max=o.max||74;
    el.classList.add('cv');
    const cube=this.cube=document.createElement('div');cube.className='cv-cube';el.append(cube);
    this.cubes=[];
    for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
      if(!x&&!y&&!z)continue;
      const e=document.createElement('div');e.className='cb';
      const st=NRM.map(n=>{
        const f=document.createElement('div');f.className='f';f.style.transform=bmat(basis(n))+' translateZ(calc(var(--s,40px)/2))';
        const s=document.createElement('div');s.className='st';f.append(s);e.append(f);
        s.hidden=!(n[0]&&n[0]===x||n[1]&&n[1]===y||n[2]&&n[2]===z);
        return s;
      });
      cube.append(e);
      this.cubes.push({p0:[x,y,z],M:I3.slice(),el:e,st,col:Array(6).fill('')});
    }
    this.ov=NRM.map(n=>{const d=document.createElement('div');d.className='ov';const svg=document.createElementNS(NS,'svg');d.append(svg);cube.append(d);return{n,d,svg,b:basis(n)}});
    this.setView(false);
    new ResizeObserver(()=>this.size()).observe(el);
    if(o.drag)this.enableDrag();
    this.build(o.net||CUBE_SOLVED_GS);
  }
  posOf(c){return mv(c.M,c.p0)}
  render(c,A){const L=A?mul(A,c.M):c.M,p=mv(L,c.p0),K=this.K;c.el.style.transform=m3d(L,[p[0]*K,p[1]*K,p[2]*K])}
  renderAll(){this.cubes.forEach(c=>this.render(c))}
  paint(c){c.st.forEach((s,k)=>{const v=c.col[k];s.classList.toggle('empty',!v);s.style.background=v?COL[v]:''})}
  build(net){
    this.cubes.forEach(c=>{c.M=I3.slice();c.col.fill('')});
    for(let i=0;i<54;i++){const{p,n}=fpos(i);const c=this.cubes.find(c=>eq(c.p0,p));c.col[nIdx(n)]=net[i]||''}
    this.cubes.forEach(c=>{this.paint(c);this.render(c)});
  }
  readNet(){
    const out=[];
    for(let i=0;i<54;i++){const{p,n}=fpos(i);const c=this.cubes.find(c=>eq(this.posOf(c),p));out.push(c.col[NRM.findIndex(m=>eq(mv(c.M,m),n))])}
    return out;
  }
  layer(s){return this.cubes.filter(c=>s.ls.includes(Math.round(this.posOf(c)[s.a])))}
  applyMove(m){const s=spec(m),G=rot(s.a,s.ang).map(Math.round);this.layer(s).forEach(c=>{c.M=mul(G,c.M).map(Math.round)})}
  applySeq(seq){CUBE.split(seq).forEach(m=>this.applyMove(m));this.renderAll()}
  animMove(m){
    const s=spec(m),ls=this.layer(s),dur=reduce()?0:(s.rot?760:Math.abs(s.q)===2?640:430)*this.speed;
    this.cube.classList.add('anim');
    return new Promise(res=>{
      const t0=performance.now();
      const tick=now=>{
        const t=dur?Math.min(1,(now-t0)/dur):1,e=t<.5?2*t*t:1-(-2*t+2)**2/2;
        if(t<1){const A=rot(s.a,s.ang*e);ls.forEach(c=>this.render(c,A));requestAnimationFrame(tick)}
        else{this.applyMove(m);ls.forEach(c=>this.render(c));this.cube.classList.remove('anim');res()}
      };
      requestAnimationFrame(tick);
    });
  }
  drawArrows(m){
    this.arrow=m;
    const K=this.K,W=3.4*K,h=W/2;
    this.ov.forEach(o=>{o.svg.innerHTML='';o.svg.setAttribute('viewBox',`0 0 ${W} ${W}`)});
    if(!m)return;
    const s=spec(m),sg=Math.sign(s.ang),e=[0,0,0];e[s.a]=1;
    const lw=.15*K,hd=.42*K,ol=Math.max(2.5,K*.09);
    this.ov.forEach(o=>{
      const n=o.n,lines=[];
      const P=v=>{const c=[v[0]*K,-v[1]*K,v[2]*K];return[dot(c,o.b.x)+h,dot(c,o.b.y)+h]};
      if(n[s.a]!==0){
        if(!(s.rot||s.ls.includes(n[s.a])))return;
        const c=n.map(v=>v*1.5),r0=[0,0,0];r0[(s.a+1)%3]=1.02;
        const pts=[];for(let f=18;f<=300;f+=12){const r=mv(rot(s.a,sg*f),r0);pts.push(P([c[0]+r[0],c[1]+r[1],c[2]+r[2]]))}
        lines.push(pts);
      }else{
        const dir=cross(e,n).map(v=>v*sg);
        for(const l of (s.rot?[0]:s.ls)){
          const c=[0,1,2].map(i=>n[i]*1.5+e[i]*l);
          lines.push([P(c.map((v,i)=>v-dir[i]*1.18)),P(c.map((v,i)=>v+dir[i]*1.18))]);
        }
      }
      const head=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
        return[[b[0]+ux*hd*.55,b[1]+uy*hd*.55],[b[0]-ux*hd*.45-uy*hd*.6,b[1]-uy*hd*.45+ux*hd*.6],[b[0]-ux*hd*.45+uy*hd*.6,b[1]-uy*hd*.45-ux*hd*.6]].map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')};
      let under='',over='';
      for(const pts of lines){
        const tris=[head(pts[pts.length-2],pts[pts.length-1])];
        if(Math.abs(s.q)===2){const j=Math.max(1,Math.round(pts.length*.55));
          tris.push(pts.length>2?head(pts[j-1],pts[j]):head(pts[0],[(pts[0][0]+pts[1][0])/2,(pts[0][1]+pts[1][1])/2]))}
        const d='M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L');
        under+=`<path d="${d}" fill="none" stroke="#0c0d10" stroke-width="${lw+ol*2}" stroke-linecap="round" stroke-linejoin="round"/>`+tris.map(t=>`<polygon points="${t}" fill="#0c0d10" stroke="#0c0d10" stroke-width="${ol*2}" stroke-linejoin="round"/>`).join('');
        over+=`<path d="${d}" fill="none" stroke="#fff" stroke-width="${lw}" stroke-linecap="round" stroke-linejoin="round"/>`+tris.map(t=>`<polygon points="${t}" fill="#fff"/>`).join('');
      }
      o.svg.innerHTML=under+over;
    });
  }
  setView(smooth){this.cube.classList.toggle('smooth',!!smooth);this.cube.style.transform=`rotateX(${this.vx}deg) rotateY(${this.vy}deg)`}
  resetView(){this.vx=this.v0[0];this.vy=this.v0[1]+Math.round((this.vy-this.v0[1])/360)*360;this.setView(true)}
  size(){
    const el=this.el,S=Math.round(Math.max(10,Math.min(this.max,el.clientWidth/5.8,el.clientHeight/4.8)));
    if(S===this.S&&this.sized)return;this.sized=true;
    this.S=S;this.K=S*1.04;this.cube.style.setProperty('--s',S+'px');
    const W=3.4*this.K;
    this.ov.forEach(o=>{Object.assign(o.d.style,{width:W+'px',height:W+'px',left:-W/2+'px',top:-W/2+'px',transform:bmat(o.b)+` translateZ(${1.5*this.K+Math.max(2,S*.08)}px)`})});
    this.renderAll();this.drawArrows(this.arrow);
  }
  enableDrag(){
    const el=this.el;let d=null;el.classList.add('drag');
    el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;d={x:e.clientX,y:e.clientY};el.setPointerCapture(e.pointerId)});
    el.addEventListener('pointermove',e=>{
      if(!d)return;
      this.vy+=(e.clientX-d.x)*.45;this.vx=Math.max(-85,Math.min(85,this.vx-(e.clientY-d.y)*.45));
      d={x:e.clientX,y:e.clientY};this.setView(false);
    });
    const end=()=>{d=null};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
  }
}
View.COL=COL;
return View;
})();
// solved cube in the classic order (white up, green front) and in the guide's order (yellow up, green front)
const CUBE_SOLVED='WWWWWWWWWRRRRRRRRRGGGGGGGGGYYYYYYYYYOOOOOOOOOBBBBBBBBB'.split('');
const CUBE_SOLVED_GS=('Y'.repeat(9)+'O'.repeat(9)+'G'.repeat(9)+'W'.repeat(9)+'R'.repeat(9)+'B'.repeat(9)).split('');
