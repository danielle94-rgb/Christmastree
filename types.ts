export enum TreeMode {
  SCATTERED = 'SCATTERED',
  TREE_SHAPE = 'TREE_SHAPE'
}

export interface ParticleData {
  id: number;
  // Position in the scattered state (random sphere)
  scatterPos: [number, number, number];
  // Position in the tree state (cone spiral)
  treePos: [number, number, number];
  // Random scale for variety
  scale: number;
  // Random rotation speed
  speed: number;
  // Color variation
  type: 'gold' | 'emerald' | 'ruby';
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      pointLight: any;
      spotLight: any;
      instancedMesh: any;
      mesh: any;
      group: any;
      octahedronGeometry: any;
      icosahedronGeometry: any;
      sphereGeometry: any;
      torusGeometry: any;
      meshStandardMaterial: any;
      meshPhysicalMaterial: any;
    }
  }
}