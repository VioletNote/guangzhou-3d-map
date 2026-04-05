import React, { useMemo, useRef, useLayoutEffect } from 'react';
import * as THREE from 'three';

export const createBuildingMaterial = () => {
  const material = new THREE.MeshStandardMaterial({
    color: '#0f172a',
    roughness: 0.8,
    metalness: 0.2,
  });

  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
       varying vec3 vScaledPos;
       varying vec3 vInstNormal;`
    ).replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       vec3 instScale = vec3(
           length(instanceMatrix[0].xyz),
           length(instanceMatrix[1].xyz),
           length(instanceMatrix[2].xyz)
       );
       vScaledPos = position * instScale;
       vInstNormal = normal;`
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      `#include <common>
       varying vec3 vScaledPos;
       varying vec3 vInstNormal;
       float customRand(vec2 co){ return fract(sin(dot(co.xy ,vec2(12.9898,78.233))) * 43758.5453); }`
    ).replace(
      '#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
       vec2 gridUv;
       if (abs(vInstNormal.x) > 0.5) {
           gridUv = vScaledPos.zy;
       } else if (abs(vInstNormal.y) > 0.5) {
           gridUv = vScaledPos.xz;
       } else {
           gridUv = vScaledPos.xy;
       }
       
       // Scale the grid to make windows look like small rectangles
       vec2 grid = fract(gridUv * vec2(15.0, 25.0));
       float isWindow = step(0.2, grid.x) * step(0.4, grid.y);
       
       // Randomize window lights
       float r = customRand(floor(gridUv * vec2(15.0, 25.0)) + floor(vScaledPos.xz * 10.0));
       vec3 windowColor = vec3(0.0);
       
       // 10-20% light density, warm orange or cool cyan, lower intensity
       if (r > 0.92) {
         windowColor = vec3(1.0, 0.4, 0.1) * 0.8; // Warm orange
       } else if (r > 0.85) {
         windowColor = vec3(0.1, 0.8, 1.0) * 0.5; // Cool cyan
       }
       
       totalEmissiveRadiance += windowColor * isWindow;
      `
    );
  };
  return material;
};

function pointInPolygon(point: number[], vs: number[][]) {
  let x = point[0], y = point[1];
  let inside = false;
  for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
    let xi = vs[i][0], yi = vs[i][1];
    let xj = vs[j][0], yj = vs[j][1];
    let intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

export function CityBuildings({ points, density = 60 }: { points: number[][], density?: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const material = useMemo(() => createBuildingMaterial(), []);
  
  const [instances, setInstances] = React.useState<THREE.Matrix4[]>([]);
  const [geometry, setGeometry] = React.useState<THREE.BoxGeometry | null>(null);

  React.useEffect(() => {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    points.forEach(p => {
      if (p[0] < minX) minX = p[0];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] < minY) minY = p[1];
      if (p[1] > maxY) maxY = p[1];
    });

    const validPoints: number[][] = [];
    for (let i = 0; i < density * 10; i++) {
      const x = minX + Math.random() * (maxX - minX);
      const y = minY + Math.random() * (maxY - minY);
      if (pointInPolygon([x, y], points)) {
        validPoints.push([x, y]);
        if (validPoints.length >= density) break;
      }
    }

    const geom = new THREE.BoxGeometry(1, 1, 1);
    geom.translate(0, 0.5, 0);
    setGeometry(geom);

    const inst = validPoints.map((p) => {
      const height = 0.5 + Math.random() * 2.5;
      const width = (0.15 + Math.random() * 0.25) * 0.75;
      const depth = (0.15 + Math.random() * 0.25) * 0.75;
      const rotation = Math.random() * Math.PI;
      
      const matrix = new THREE.Matrix4();
      const position = new THREE.Vector3(p[0], p[1], 0.6); 
      const quaternion = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), rotation);
      const scale = new THREE.Vector3(width, depth, height);
      
      matrix.compose(position, quaternion, scale);
      return matrix;
    });

    setInstances(inst);
  }, [points, density]);

  useLayoutEffect(() => {
    if (meshRef.current && instances.length > 0) {
      instances.forEach((matrix, i) => {
        meshRef.current!.setMatrixAt(i, matrix);
      });
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [instances]);

  if (!geometry || instances.length === 0) return null;

  return (
    <instancedMesh ref={meshRef} args={[geometry, material, instances.length]} />
  );
}
