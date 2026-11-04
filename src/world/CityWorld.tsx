"use client";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense, useEffect, useMemo } from "react";
import { useCityStore } from "@/store/cityStore";

function Building({position,width,depth,height,color}:{position:[number,number,number];width:number;depth:number;height:number;color:string}) {
  const floors=Math.max(2,Math.floor(height/1.25));
  return <group position={position}>
    <mesh position={[0,height/2,0]} castShadow receiveShadow><boxGeometry args={[width,height,depth]}/><meshStandardMaterial color={color} roughness={0.45} metalness={0.18}/></mesh>
    <mesh position={[0,height+0.08,0]}><boxGeometry args={[width*.72,.16,depth*.72]}/><meshStandardMaterial color="#d5e7d9" emissive="#6fae9a" emissiveIntensity={.12}/></mesh>
    {Array.from({length:floors},(_,i)=><mesh key={i} position={[0,.65+i*1.25,depth/2+.012]}><boxGeometry args={[width*.68,.22,.025]}/><meshStandardMaterial color="#c9f5e9" emissive="#55cbb0" emissiveIntensity={.4}/></mesh>)}
  </group>;
}
function Tree({position,scale=1}:{position:[number,number,number];scale?:number}) {
  return <group position={position} scale={scale}>
    <mesh position={[0,.65,0]} castShadow><cylinderGeometry args={[.12,.18,1.3,7]}/><meshStandardMaterial color="#765b45"/></mesh>
    <mesh position={[0,1.65,0]} castShadow><coneGeometry args={[.85,2.1,8]}/><meshStandardMaterial color="#397b62"/></mesh>
  </group>;
}
function CameraRig({mode}:{mode:"planner"|"first-person"}) {
  const {camera}=useThree();
  useEffect(()=>{if(mode==="planner")camera.position.set(72,78,82);else camera.position.set(0,2.2,18);camera.lookAt(0,0,0);camera.updateProjectionMatrix();},[camera,mode]);
  return <OrbitControls makeDefault enableDamping dampingFactor={.08} maxPolarAngle={Math.PI/2.05} minDistance={mode==="planner"?18:1} maxDistance={mode==="planner"?150:22} target={mode==="planner"?[0,0,0]:[0,2,0]}/>;
}
function Scene({showGrid}:{showGrid:boolean}) {
  const blocks=useMemo(()=>{
    const out:{x:number;z:number;w:number;d:number;h:number;c:string}[]=[];
    const colors=["#8fb4a8","#a3bcb1","#789d94","#c2c9b5","#789b9a"];
    for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++){
      if((x===0&&z===0)||(Math.abs(x)===4&&Math.abs(z)===4))continue;
      const seed=Math.abs(Math.sin(x*17.2+z*31.7)*10000);if(seed%1>.82)continue;
      out.push({x:x*10+4.7,z:z*10+4.7,w:3.2+(seed%1)*2.2,d:3.2+((seed*3)%1)*2.2,h:3+(seed%1)*18,c:colors[Math.floor(seed)%colors.length]});
    }return out;
  },[]);
  const trees=useMemo(()=>Array.from({length:34},(_,i)=>{const a=i*2.399,r=7+(i%5)*1.1;return [Math.cos(a)*r-24,0,Math.sin(a)*r+20] as [number,number,number]}),[]);
  return <>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.08,0]} receiveShadow><planeGeometry args={[110,110]}/><meshStandardMaterial color="#182d2c"/></mesh>
    {Array.from({length:11},(_,i)=>i*10-50).map(p=><group key={p}>
      <mesh rotation={[-Math.PI/2,0,0]} position={[p,0,0]}><planeGeometry args={[1.5,100]}/><meshStandardMaterial color="#344747"/></mesh>
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,0,p]}><planeGeometry args={[100,1.5]}/><meshStandardMaterial color="#344747"/></mesh>
    </group>)}
    {showGrid&&<gridHelper args={[100,40,"#4f887d","#31534e"]} position={[0,.015,0]}/>}
    {blocks.map((b,i)=><Building key={i} position={[b.x,0,b.z]} width={b.w} depth={b.d} height={b.h} color={b.c}/>)}
    <mesh rotation={[-Math.PI/2,0,0]} position={[-24,.02,20]}><circleGeometry args={[11,40]}/><meshStandardMaterial color="#285c48"/></mesh>
    {trees.map((p,i)=><Tree key={i} position={p} scale={.7+(i%4)*.12}/>)}
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,.02,-25]}><circleGeometry args={[8,40]}/><meshStandardMaterial color="#244d52"/></mesh>
  </>;
}
export default function CityWorld() {
  const {cameraMode,showGrid}=useCityStore();
  return <Canvas shadows dpr={[1,1.7]} gl={{antialias:true,powerPreference:"high-performance"}}>
    <color attach="background" args={["#0b1718"]}/><fog attach="fog" args={["#0b1718",65,145]}/>
    <ambientLight intensity={1.25}/><directionalLight position={[35,55,20]} intensity={2.2} castShadow shadow-mapSize={[2048,2048]}/><hemisphereLight args={["#b5d9ce","#1a2926",.7]}/>
    <Suspense fallback={null}><Scene showGrid={showGrid}/></Suspense><CameraRig mode={cameraMode}/>
  </Canvas>;
}
