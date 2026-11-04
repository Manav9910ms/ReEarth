"use client";
import dynamic from "next/dynamic";
import { useCityStore, type ToolMode } from "@/store/cityStore";
import { Building2, CarFront, Grid3X3, Layers3, Map, Trees, Waypoints, Orbit } from "lucide-react";
const CityWorld = dynamic(() => import("@/world/CityWorld"), { ssr: false });
const tools: { id: ToolMode; label: string; icon: typeof Map }[] = [
  { id: "select", label: "Select", icon: Map },
  { id: "roads", label: "Roads", icon: Waypoints },
  { id: "buildings", label: "Buildings", icon: Building2 },
  { id: "parks", label: "Parks", icon: Trees }
];
export default function CitySimulator() {
  const { cameraMode, setCameraMode, toolMode, setToolMode, showGrid, toggleGrid } = useCityStore();
  return <main className="sim-shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark">R</span><span>ReEarth<small>WORLD SIMULATOR</small></span></a>
      <div className="world-status"><span className="live-dot"/> SIMULATION READY <span className="status-divider"/> SECTOR 01 / 100</div>
      <div className="top-actions"><span className="top-chip">DESKTOP PREVIEW</span><button className="save-button" onClick={() => window.alert("Save/load is planned for a later milestone.")}>Save world</button></div>
    </header>
    <section className="workspace">
      <aside className="tool-rail"><div className="rail-label">BUILD</div>
        {tools.map(({id,label,icon:Icon}) => <button key={id} className={toolMode===id?"tool-button active":"tool-button"} onClick={()=>setToolMode(id)} title={label}><Icon size={18}/><span>{label}</span></button>)}
        <div className="rail-separator"/><button className="tool-button" onClick={toggleGrid} title="Toggle grid"><Grid3X3 size={18}/><span>Grid {showGrid?"on":"off"}</span></button>
        <div className="rail-bottom"><Layers3 size={17}/><span>v0.1</span></div>
      </aside>
      <div className="viewport"><CityWorld/>
        <div className="viewport-heading"><span className="eyebrow">PLANETARY SETTLEMENT PROJECT</span><h1>ReEarth <span>One world. Shared future.</span></h1></div>
        <div className="coordinate-pill">◈ TERRAIN PREVIEW <span>10 × 10 KM</span></div>
        <div className="mode-switch">
          <button className={cameraMode==="planner"?"mode-button selected":"mode-button"} onClick={()=>setCameraMode("planner")}><Orbit size={15}/> Planner</button>
          <button className={cameraMode==="first-person"?"mode-button selected":"mode-button"} onClick={()=>setCameraMode("first-person")}><CarFront size={15}/> Ground view</button>
        </div>
        <div className="viewport-hint">{cameraMode==="planner"?"DRAG TO ORBIT · SCROLL TO ZOOM · RIGHT-DRAG TO PAN":"GROUND-LEVEL PREVIEW · DRAG TO LOOK · SCROLL TO ZOOM"}</div>
      </div>
      <aside className="inspector">
        <div className="panel-title">CITY OVERVIEW <span className="panel-dot"/></div>
        <div className="city-name">ReEarth <span>PREVIEW WORLD</span></div>
        <div className="metric-grid">
          <div className="metric"><span>PLANNED AREA</span><strong>100 <small>km²</small></strong></div>
          <div className="metric"><span>DISTRICTS</span><strong>10 <small>× 10</small></strong></div>
          <div className="metric"><span>POPULATION</span><strong>— <small>not simulated</small></strong></div>
          <div className="metric"><span>ENERGY</span><strong>— <small>not simulated</small></strong></div>
        </div>
        <div className="panel-section"><div className="section-heading">CITY SYSTEMS <span>PLANNED</span></div>
          { [["Residential","Housing & community"],["Mobility","Metro & electric transit"],["Ecology","Parks & food systems"],["Innovation","Research & production"]].map(([name,detail])=><div className="system-row" key={name}><span className="system-icon"><Layers3 size={15}/></span><span><b>{name}</b><small>{detail}</small></span><i>○</i></div>)}
        </div>
        <div className="panel-section tool-info"><div className="section-heading">ACTIVE TOOL</div><strong>{toolMode.toUpperCase()}</strong><p>{toolMode==="select"?"Explore the city and inspect its districts.":toolMode==="roads"?"Road drawing is planned for the next milestone.":toolMode==="buildings"?"Procedural building placement is coming next.":"Green spaces and parks are planned for the next milestone."}</p></div>
        <div className="privacy-note">◈ Built for people. Designed around shared resources and personal freedom.</div>
      </aside>
    </section>
  </main>;
}
