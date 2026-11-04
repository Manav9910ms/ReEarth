"use client";
import { create } from "zustand";
export type CameraMode = "planner" | "first-person";
export type ToolMode = "select" | "roads" | "buildings" | "parks";
type CityState = {
  cameraMode: CameraMode; toolMode: ToolMode; showGrid: boolean;
  setCameraMode: (mode: CameraMode) => void;
  setToolMode: (mode: ToolMode) => void;
  toggleGrid: () => void;
};
export const useCityStore = create<CityState>((set) => ({
  cameraMode: "planner", toolMode: "select", showGrid: true,
  setCameraMode: (cameraMode) => set({ cameraMode }),
  setToolMode: (toolMode) => set({ toolMode }),
  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid }))
}));
