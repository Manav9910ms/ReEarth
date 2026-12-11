"use client";
import { create } from "zustand";
export type CameraMode = "planner" | "first-person";
export type ToolMode = "select" | "roads" | "buildings" | "parks";
export type ImportedBlock = { type: "grass" | "stone" | "wood" | "glass"; x: number; y: number; z: number };
export type ImportedWorld = { name: string; blocks: ImportedBlock[] };
type CityState = {
  cameraMode: CameraMode; toolMode: ToolMode; showGrid: boolean;
  importedWorld: ImportedWorld | null;
  setCameraMode: (mode: CameraMode) => void;
  setToolMode: (mode: ToolMode) => void;
  toggleGrid: () => void;
  setImportedWorld: (world: ImportedWorld | null) => void;
};
export const useCityStore = create<CityState>((set) => ({
  cameraMode: "planner", toolMode: "select", showGrid: true, importedWorld: null,
  setCameraMode: (cameraMode) => set({ cameraMode }),
  setToolMode: (toolMode) => set({ toolMode }),
  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),
  setImportedWorld: (importedWorld) => set({ importedWorld, cameraMode: "planner", toolMode: "select" })
}));
