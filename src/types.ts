import { Vector3 } from 'three';
import { ThreeElements } from '@react-three/fiber';

export type AppMode = 'TREE' | 'GALAXY' | 'FOCUS';

export type HandGesture = 'NONE' | 'FIST' | 'OPEN_PALM';

export interface ParticleProp {
  position: Vector3;
  color: string;
  size: number;
}

export interface ConstellationPoint {
  x: number;
  y: number;
  z: number;
}

export interface StarConnection {
  start: number; // index of start point
  end: number;   // index of end point
}

export interface PhotoData {
  id: number;
  url: string; // Using placeholder colors or external placeholder services
  title: string;
}

// Global type augmentation for React Three Fiber
declare global {
  namespace JSX {
    interface IntrinsicElements {
      // Explicitly define common R3F elements to fix TS errors
      group: any;
      mesh: any;
      line: any;
      sphere: any;
      points: any;
      bufferGeometry: any;
      bufferAttribute: any;
      pointsMaterial: any;
      ambientLight: any;
      pointLight: any;
      planeGeometry: any;
      meshBasicMaterial: any;
      meshPhysicalMaterial: any;
      boxGeometry: any;
      sprite: any;
      spriteMaterial: any;
      primitive: any;
      // Allow any other elements
      [elemName: string]: any;
    }
  }
}
