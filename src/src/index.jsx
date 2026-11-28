import React from 'react';
import {registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill, Sequence, Easing} from 'remotion';
import script from './script.json';
const BLUE='#0A3D91',BLUE2='#1166E8',OR='#FF7A1A',INK='#0B1B3A',WH='#fff';
const FONT="'Noto Sans Arabic','DejaVu Sans',sans-serif";
const gearPts=(r,teeth,worn)=>{const p=[];for(let i=0;i<teeth*2;i++){const a=Math.PI*i/teeth;let rr=i%2===0?r:r*0.76;if(worn&&i%2===0&&i%4===0)rr=r*0.80;p.push(`${(rr*Math.cos(a)).toFixed(1)},${(rr*Math.sin(a)).toFixed(1)}`);}return p.join(' ');};
const Gear=({x,y,r,rot=0,worn=false,fill=OR,teeth=12})=>(<g transform={`translate(${x},${y}) rotate(${rot})`}><polygon points={gearPts(r,teeth,worn)} fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round"/><circle r={r*0.28} fill={INK}/></g>);
const Frame=({children,cap,t})=>{const o=interpolate(t,[0,8],[0,1],{extrapolateRight:'clamp'});
 return (<AbsoluteFill style={{background:`linear-gradient(135deg,${BLUE},${BLUE2} 70%,#0b2a66)`,fontFamily:FONT,direction:'rtl'}}>
 <svg width="1280" height="720" viewBox="0 0 1280 720" style={{position:'absolute',inset:0}}>{[...Array(15)].map((_,i)=><line key={i} x1={i*90} y1="0" x2={i*90} y2="720" stroke="rgba(255,255,255,0.06)"/>)}{children}</svg>
 <div style={{position:'absolute',left:30,top:24,background:INK,color:OR,padding:'6px 22px',borderRadius:30,fontSize:34,fontWeight:700}}>المهندس</div>
 <div style={{position:'absolute',bottom:34,left:0,right:0,textAlign:'center',opacity:o}}><span style={{background:'rgba(11,27,58,0.82)',color:WH,fontSize:46,fontWeight:800,padding:'8px 30px',borderRadius:14}}>{cap}</span></div></AbsoluteFill>);};
// blender in cutaway: base (motor + drive gear) and jar (blade + coupling gear)
const Blender=({t,mode})=>{
 const shake=mode==='hook'?Math.sin(t*1.9)*3:0;
 const motorRot=t*18; const bladeRot=mode==='reveal'?t*40:(mode==='cause'?0:0);
 const driven=mode==='reveal'?t*18:(mode==='cause'?Math.sin(t/6)*3:0);
 return (<g transform={`translate(${640+shake},0)`}>
 <rect x="-190" y="470" width="380" height="190" rx="26" fill="#14306b" stroke={INK} strokeWidth="6"/>
 <rect x="-160" y="490" width="320" height="150" rx="14" fill="#0d2250"/>
 <g><circle cx="-70" cy="565" r="46" fill="#445" stroke={INK} strokeWidth="5"/><g transform={`rotate(${motorRot} -70 565)`}>{[0,60,120,180,240,300].map(a=><line key={a} x1="-70" y1="565" x2={-70+40*Math.cos(a*Math.PI/180)} y2={565+40*Math.sin(a*Math.PI/180)} stroke="#cbd" strokeWidth="7"/>)}</g><text x="-70" y="640" fill="#cfe0ff" fontSize="20" textAnchor="middle">موتور</text></g>
 <Gear x={60} y={582} r={42} rot={motorRot*-1.3} fill="#9fb4ff"/>
 <polygon points="-120,-20 120,-20 90,455 -90,455" fill="rgba(190,230,255,0.28)" stroke={INK} strokeWidth="6"/>
 <rect x="-130" y="-50" width="260" height="34" rx="12" fill={INK}/>
 <g transform={`rotate(${bladeRot} 0 430)`}><ellipse cx="-55" cy="430" rx="62" ry="9" fill="#e8eef8" stroke={INK} strokeWidth="4"/><ellipse cx="55" cy="430" rx="62" ry="9" fill="#e8eef8" stroke={INK} strokeWidth="4"/></g>
 <line x1="0" y1="430" x2="60" y2="500" stroke={INK} strokeWidth="9"/>
 <Gear x={60} y={506} r={42} rot={driven} worn={mode==='hook'||mode==='cause'||mode==='anatomy'} fill={mode==='reveal'||mode==='fix'?OR:'#9aa4b5'}/>
 </g>);};
const S={
 hook:({t})=>(<><Blender t={t} mode="hook"/><text x="1010" y="260" fill={OR} fontSize="84" fontWeight="900" textAnchor="middle" opacity={interpolate(t,[0,10],[0,1],{extrapolateRight:'clamp'})}>مين المشكلة؟</text></>),
 anatomy:({t})=>{const k=interpolate(t,[10,60],[0,1],{extrapolateRight:'clamp'});return(<><Blender t={t} mode="anatomy"/>
  <g opacity={k}><path d="M 835 400 L 705 500" stroke={OR} strokeWidth="7" fill="none"/><rect x="840" y="360" width="220" height="70" rx="14" fill={INK}/><text x="950" y="408" fill={OR} fontSize="46" fontWeight="800" textAnchor="middle">الترس</text></g></>);},
 cause:({t})=>{const k=interpolate(t,[8,40],[0,1],{extrapolateRight:'clamp'});return(<><Blender t={t} mode="cause"/>
  <g opacity={k}><circle cx="700" cy="506" r="62" fill="none" stroke="#ff3b3b" strokeWidth="7"/><rect x="820" y="360" width="360" height="80" rx="14" fill={INK}/><text x="1005" y="414" fill="#ff8a8a" fontSize="44" fontWeight="800" textAnchor="middle">أسنان ممسوحة</text><path d="M 840 420 L 735 490" stroke="#ff3b3b" strokeWidth="6"/></g></>);},
 safety:({t})=>{const p=interpolate(t,[0,12],[0.8,1],{extrapolateRight:'clamp',easing:Easing.out(Easing.back(2))});return(<g transform={`translate(640,300) scale(${p})`}><rect x="-440" y="-120" width="880" height="240" rx="30" fill={INK} stroke={OR} strokeWidth="8"/><text y="-20" fill={OR} fontSize="46" fontWeight="800" textAnchor="middle">سلامتك الأول</text><text y="62" fill={WH} fontSize="64" fontWeight="900" textAnchor="middle">افصل الجهاز من الكهربا</text></g>);},
 fix:({t})=>{const x=interpolate(t,[10,70],[420,0],{extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});return(<><Blender t={t} mode="fix"/>
  <g transform={`translate(${-x*0},0)`} opacity={interpolate(t,[0,10],[0,1],{extrapolateRight:'clamp'})}><Gear x={1010} y={560} r={60} fill={OR} rot={t*2}/><Gear x={260} y={560} r={60} worn fill="#9aa4b5"/><text x="1010" y="660" fill={WH} fontSize="40" textAnchor="middle">ترس جديد</text><text x="260" y="660" fill="#cfe0ff" fontSize="40" textAnchor="middle">القديم</text></g></>);},
 reveal:({t})=>(<><Blender t={t} mode="reveal"/>{[...Array(14)].map((_,i)=>{const a=(t*0.18+i*0.45);const y=420-((t*3+i*30)%260);return <circle key={i} cx={640+Math.sin(a*3+i)*70} cy={y+40} r={6+(i%3)*3} fill={OR} opacity={0.75}/>;})}</>)
};
const Video=()=>{let from=0;const fps=script.fps;
 return (<AbsoluteFill>{script.scenes.map(sc=>{const d=sc.sec*fps;const el=(<Sequence key={sc.id} from={from} durationInFrames={d}><SceneWrap sc={sc}/></Sequence>);from+=d;return el;})}</AbsoluteFill>);};
const SceneWrap=({sc})=>{const f=useCurrentFrame();const C=S[sc.id];const g=sc.id==='safety'?'':'translate(179,106) scale(0.72)';return <Frame cap={sc.cap} t={f}><g transform={g}><C t={f}/></g></Frame>;};
const total=script.scenes.reduce((a,s)=>a+s.sec,0)*script.fps;
registerRoot(()=> <Composition id="V" component={Video} durationInFrames={total} fps={script.fps} width={1280} height={720}/>);
