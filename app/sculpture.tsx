'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {useRef} from 'react';
import * as THREE from 'three';
function Shape(){
 const group=useRef<THREE.Group>(null);
 useFrame((s,dt)=>{if(!group.current)return; group.current.rotation.y+=dt*.16; group.current.rotation.x+=(s.pointer.y*.18-group.current.rotation.x)*.04; group.current.rotation.z+=dt*.035; group.current.position.y=Math.sin(s.clock.elapsedTime*.7)*.08;});
 return <group ref={group} rotation={[.3,.4,.1]}><mesh><torusKnotGeometry args={[1.05,.32,180,24,2,3]}/><meshStandardMaterial color="#a8a9c2" metalness={.95} roughness={.2}/></mesh></group>
}
export default function Sculpture(){return <Canvas camera={{position:[0,0,5],fov:42}} dpr={[1,1.5]} gl={{alpha:true,antialias:true}}><ambientLight intensity={1.1}/><directionalLight position={[3,4,4]} intensity={3}/><pointLight position={[-3,1,2]} color="#8b5cf6" intensity={35}/><pointLight position={[3,-2,1]} color="#38bdf8" intensity={30}/><Shape/></Canvas>}
