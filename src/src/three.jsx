import React from 'react';
import {registerRoot, Composition, useCurrentFrame, AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
const Gear=({r,rot,color,x,y,z,worn})=>{const sh=React.useMemo(()=>{const s=new THREE.Shape();const n=14;for(let i=0;i<n*2;i++){let rr=i%2===0?r:r*0.8;if(worn&&i%4===0)rr=r*0.83;const a=Math.PI*i/n;const px=rr*Math.cos(a),py=rr*Math.sin(a);i===0?s.moveTo(px,py):s.lineTo(px,py);}s.closePath();const h=new THREE.Path();h.absarc(0,0,r*0.3,0,Math.PI*2,true);s.holes.push(h);return s;},[r,worn]);
 return <mesh position={[x,y,z]} rotation={[Math.PI/2,0,rot]} castShadow><extrudeGeometry args={[sh,{depth:0.35,bevelEnabled:true,bevelSize:0.04,bevelThickness:0.04}]}/><meshStandardMaterial color={color} metalness={0.5} roughness={0.35}/></mesh>;};
const Scene=()=>{const f=useCurrentFrame();const t=f/30;
 return (<AbsoluteFill style={{background:'linear-gradient(135deg,#0A3D91,#1166E8)'}}><ThreeCanvas width={1280} height={720} shadows camera={{position:[4.2,3.2,6.5],fov:38}} gl={{antialias:true}}>
 <ambientLight intensity={0.55}/><directionalLight position={[5,8,5]} intensity={2.2} castShadow shadow-mapSize={[1024,1024]}/><pointLight position={[-4,2,3]} intensity={25} color="#ffb070"/>
 <mesh position={[0,-0.05,0]} receiveShadow rotation={[-Math.PI/2,0,0]}><planeGeometry args={[20,20]}/><meshStandardMaterial color="#0b2a66"/></mesh>
 <mesh position={[0,0.7,0]} castShadow><cylinderGeometry args={[1.5,1.75,1.4,48]}/><meshStandardMaterial color="#1b4fd1" metalness={0.3} roughness={0.35}/></mesh>
 <mesh position={[0,3,0]} castShadow><cylinderGeometry args={[1.45,1.0,3.2,48,1,true]}/><meshPhysicalMaterial color="#cfe9ff" transparent opacity={0.28} roughness={0.05} side={THREE.DoubleSide}/></mesh>
 <group position={[0,1.6,0]} rotation={[0,t*10,0]}><mesh castShadow><boxGeometry args={[2.3,0.05,0.28]}/><meshStandardMaterial color="#e8eef8" metalness={0.9} roughness={0.2}/></mesh></group>
 <Gear r={0.5} rot={t*2} color="#ff7a1a" x={0.9} y={1.45} z={0}/><Gear r={0.5} rot={-t*2+0.2} color="#9fb4ff" x={-0.1} y={1.45} z={0} worn/>
 <mesh position={[0,0.7,1.77]}><sphereGeometry args={[0.16,24,24]}/><meshStandardMaterial color="#ff7a1a"/></mesh>
 </ThreeCanvas></AbsoluteFill>);};
registerRoot(()=> <Composition id="T3" component={Scene} durationInFrames={90} fps={30} width={1280} height={720}/>);
