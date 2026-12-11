"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { ImportedBlock } from "@/store/cityStore";

const blockColors: Record<ImportedBlock["type"], string> = {
  grass: "#78a95b", stone: "#92999b", wood: "#9a693f", glass: "#82cbd0"
};

function BlockInstances({ blocks, type }: { blocks: ImportedBlock[]; type: ImportedBlock["type"] }) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: blockColors[type], roughness: type === "glass" ? .22 : .88,
    transparent: type === "glass", opacity: type === "glass" ? .72 : 1
  }), [type]);
  const selected = useMemo(() => blocks.filter((block) => block.type === type), [blocks, type]);
  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    selected.forEach((block, index) => {
      dummy.position.set(block.x, block.y, block.z);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [selected]);
  if (!selected.length) return null;
  return <instancedMesh ref={meshRef} args={[geometry, material, selected.length]} castShadow receiveShadow />;
}

export default function ImportedVoxelWorld({ blocks }: { blocks: ImportedBlock[] }) {
  const extent = useMemo(() => {
    if (!blocks.length) return { width: 12, depth: 12 };
    const xs = blocks.map((block) => block.x);
    const zs = blocks.map((block) => block.z);
    return {
      width: Math.max(12, Math.max(...xs) - Math.min(...xs) + 4),
      depth: Math.max(12, Math.max(...zs) - Math.min(...zs) + 4)
    };
  }, [blocks]);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.56, 0]} receiveShadow>
      <planeGeometry args={[extent.width, extent.depth]} />
      <meshStandardMaterial color="#263b35" roughness={1} />
    </mesh>
    <BlockInstances blocks={blocks} type="grass" />
    <BlockInstances blocks={blocks} type="stone" />
    <BlockInstances blocks={blocks} type="wood" />
    <BlockInstances blocks={blocks} type="glass" />
  </>;
}
