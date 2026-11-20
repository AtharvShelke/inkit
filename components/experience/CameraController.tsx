'use client';

import { useEffect } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { CAMERA_DISTANCE, CAMERA_FOV } from './stage';

export function CameraController() {
  const { camera } = useThree();

  useEffect(() => {
    // Lock camera at fixed (0, 0, D) looking at origin with fov = 38
    camera.position.set(0, 0, CAMERA_DISTANCE);
    camera.lookAt(new THREE.Vector3(0, 0, 0));
    if ('fov' in camera) {
      // eslint-disable-next-line react-hooks/immutability
      (camera as THREE.PerspectiveCamera).fov = CAMERA_FOV;
      (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    }
  }, [camera]);

  return null;
}
