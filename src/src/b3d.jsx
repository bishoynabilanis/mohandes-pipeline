import React from 'react';
import {registerRoot, Composition, useCurrentFrame, interpolate as I, AbsoluteFill, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
const OR='#ff7a1a',FPS=24;
const E=Easing.inOut(Easing.cubic);
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'};
const seg=(t,a,b,x,y,e=E)=>I(t,[a,b],[x,y],{...clamp,easing:e});
const Claw=({color,worn,rot,y,x=0,z=0,metal=0.2})=>{const g=React.useMemo(()=>{const s=new THREE.Shape();const n=8;for(let i=0;i<n*2;i++){const a=Math.PI*i/n;const rr=i%2===0?(worn?0.52:0.6):0.38;const px=rr*Math.cos(a),py=rr*Math.sin(a);i===0?s.moveTo(px,py):s.lineTo(px,py);}s.closePath();const h=new THREE.Path();h.absarc(0,0,0.16,0,Math.PI*2,true);s.holes.push(h);return new THREE.ExtrudeGeometry(s,{depth:0.28,bevelEnabled:true,bevelSize:worn?0.07:0.025,bevelThickness:worn?0.07:0.025,bevelSegments:4});},[worn]);
 return <mesh geometry={g} position={[x,y,z]} rotation={[Math.PI/2,0,rot]} castShadow><meshStandardMaterial color={color} metalness={metal} roughness={0.45}/></mesh>;};
const Rig=({t})=>{const {camera}=useThree();
 const ang=seg(t,0,12,0.55,-0.1,Easing.linear);
 const rad=I(t,[0,3,5.5,8.5,9.5,12],[13.5,15,5.4,5.4,8,13.5],clamp);
 const h=I(t,[0,3,5.5,8.5,9.5,12],[4.8,6.0,3.9,3.9,5.0,5.2],clamp);
 const ty=I(t,[0,3,5.5,8.5,9.5,12],[2.4,3.4,2.5,2.5,2.8,2.6],clamp);
 camera.position.set(Math.sin(ang)*rad,h,Math.cos(ang)*rad);camera.lookAt(0,ty,0);camera.updateProjectionMatrix();return null;};
const Scene=({t})=>{
 const lift=seg(t,3,5.2,0,1.8)-seg(t,9.6,11,0,1.8);
 const drive=t*14; // base drive stub spins whenever motor runs
 const run=t<9.6?1:1;
 // coupling states
 const worn=t<8.7; const slip=Math.sin(t*9)*0.25;
 const cpl=seg(t,8.7,9.4,0,1); // 0 worn in jar, 1 new in jar
 const jitter=(t>=0&&t<8.7)?Math.sin(t*37)*0.015:0;
 const bladeSpin=t>10.6?(t-10.6)*38:0;
 const jarY=1.62+lift;
 const wornOut=seg(t,8.7,9.2,0,1);
 return (<group>
 <Rig t={t}/>
 <ambientLight intensity={0.65}/><directionalLight position={[5,9,6]} intensity={2.6} castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6}/>
 <pointLight position={[-5,3,4]} intensity={35} color="#ffb070"/><pointLight position={[4,2,-4]} intensity={20} color="#7fb0ff"/>
 <mesh rotation={[-Math.PI/2,0,0]} receiveShadow><planeGeometry args={[40,40]}/><meshStandardMaterial color="#0b2a66" roughness={0.9}/></mesh>
 <group position={[jitter,0,0]}>
  <mesh position={[0,0.78,0]} castShadow receiveShadow><cylinderGeometry args={[1.55,1.8,1.55,64]}/><meshStandardMaterial color="#1b4fd1" metalness={0.25} roughness={0.35}/></mesh>
  <mesh position={[0,1.57,0]} castShadow><cylinderGeometry args={[1.5,1.55,0.1,64]}/><meshStandardMaterial color="#10286e" metalness={0.4} roughness={0.4}/></mesh>
  {[-0.7,0,0.7].map(k=>(<mesh key={k} position={[Math.sin(k)*1.6,0.8,Math.cos(k)*1.62]} rotation={[0,k,0]} castShadow><cylinderGeometry args={[0.15,0.15,0.12,24]}/><meshStandardMaterial color={k===0?OR:'#e9eefc'} roughness={0.4}/></mesh>))}
  <mesh position={[0,0.04,0]}><cylinderGeometry args={[1.85,1.85,0.08,64]}/><meshStandardMaterial color="#0a1a44"/></mesh>
  <Claw color="#9fb4ff" metal={0.6} rot={drive} y={1.66}/>
 </group>
 <group position={[jitter*0.5,jarY,0]}>
  <mesh position={[0,0.28,0]} castShadow><cylinderGeometry args={[1.0,1.15,0.56,48]}/><meshStandardMaterial color="#0f2358" metalness={0.5} roughness={0.35}/></mesh>
  <mesh position={[0,2.35,0]} castShadow><cylinderGeometry args={[1.5,1.0,3.5,56,1,true]}/><meshPhysicalMaterial color="#cfe9ff" transparent opacity={0.3} roughness={0.05} side={THREE.DoubleSide}/></mesh>
  <mesh position={[0,4.15,0]} castShadow><cylinderGeometry args={[1.58,1.52,0.2,56]}/><meshStandardMaterial color="#0f2358"/></mesh>
  <mesh position={[1.62,2.7,0]} rotation={[0,0,0]} castShadow><torusGeometry args={[0.55,0.1,16,40,Math.PI]}/><meshStandardMaterial color="#0f2358"/></mesh>
  <group position={[0,0.72,0]} rotation={[0,bladeSpin,0]}>{[0,Math.PI/2].map(a=>(<mesh key={a} rotation={[0,a,0]} castShadow><boxGeometry args={[1.5,0.04,0.2]}/><meshStandardMaterial color="#e8eef8" metalness={0.9} roughness={0.2}/></mesh>))}</group>
  {t>10.6&&<mesh position={[0,1.5,0]}><cylinderGeometry args={[1.12,0.92,1.5,40]}/><meshStandardMaterial color={OR} transparent opacity={0.5}/></mesh>}
  {t>10.6&&[...Array(10)].map((_,i)=>{const a=bladeSpin*0.5+i*0.63;return <mesh key={i} position={[Math.cos(a)*0.6,0.9+((t*1.5+i*0.17)%1)*1.2,Math.sin(a)*0.6]}><sphereGeometry args={[0.07,12,12]}/><meshStandardMaterial color="#ffd6b0"/></mesh>;})}
  {/* worn coupling slips under jar, then removed; new one drops in */}
  {t<9.2&&<group position={[wornOut*2.2,0-wornOut*0.2,0]}><Claw color="#8c93a3" worn rot={worn?slip:0} y={-0.02}/></group>}
  {t>=8.9&&<group position={[(1-seg(t,8.9,9.5,0,1))*2.4,seg(t,8.9,9.5,0.5,0)-0.02,0]}><Claw color={OR} rot={t>=10.6?drive:0} y={0}/></group>}
 </group>
 {t>=5.5&&t<8.7&&<mesh position={[0,jarY-0.02,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[0.72,0.03,12,48]}/><meshBasicMaterial color="#ff3b3b"/></mesh>}
 </group>);};
const caps=[[0,3,'الموتور شغال… والسكينة واقفة'],[3,5.5,'بين الموتور والسكينة فيه وصلة (ترس)'],[5.5,8.7,'أسنانها ممسوحة، فالموتور يلف في الفاضي'],[8.7,10.6,'نركّب وصلة جديدة بنفس المقاس'],[10.6,12,'والخلاط يرجع يشتغل']];
const Vid=()=>{const f=useCurrentFrame();const t=f/FPS;const c=caps.find(x=>t>=x[0]&&t<x[1])||caps[4];
 return (<AbsoluteFill style={{background:'linear-gradient(135deg,#0A3D91,#1166E8 70%,#0b2a66)',fontFamily:"'Noto Sans Arabic',sans-serif",direction:'rtl'}}>
 <ThreeCanvas width={1280} height={720} shadows camera={{position:[4,3.6,8],fov:38}} gl={{antialias:true}}><Scene t={t}/></ThreeCanvas>
 <div style={{position:'absolute',left:30,top:24,background:'#0B1B3A',color:OR,padding:'6px 22px',borderRadius:30,fontSize:34,fontWeight:700}}>المهندس</div>
 <div style={{position:'absolute',bottom:30,left:0,right:0,textAlign:'center'}}><span style={{background:'rgba(11,27,58,0.85)',color:'#fff',fontSize:44,fontWeight:800,padding:'8px 30px',borderRadius:14}}>{c[2]}</span></div></AbsoluteFill>);};
registerRoot(()=> <Composition id="B3" component={Vid} durationInFrames={12*FPS} fps={FPS} width={1280} height={720}/>);
