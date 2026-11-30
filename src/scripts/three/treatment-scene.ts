import * as THREE from 'three';
import { Viewer, createCamera, createStageLights, isWebGLAvailable } from './core';
import { createMaterials } from './models';
import { createTreatmentModel, type Treatment3DModel } from './treatment-models';

export { isWebGLAvailable };

export interface TreatmentSceneOptions {
  slug: string;
  exploded: boolean;
  rotating: boolean;
  onReady?: () => void;
  onError?: () => void;
}

export interface TreatmentSceneHandle {
  setExploded: (value: boolean) => void;
  setRotating: (value: boolean) => void;
  reset: () => void;
  dispose: () => void;
}

export async function createTreatmentScene(
  container: HTMLElement,
  options: TreatmentSceneOptions,
): Promise<TreatmentSceneHandle> {
  const scene = new THREE.Scene();
  createStageLights(scene);

  const camera = createCamera();
  camera.position.set(0, 0.15, 6.25);
  camera.lookAt(0, 0, 0);

  const models = createMaterials();
  const treatment3D: Treatment3DModel = createTreatmentModel(options.slug, models);
  scene.add(treatment3D.root);

  let explodedTarget = options.exploded ? 1 : 0;
  let explodedValue = explodedTarget;
  let rotating = options.rotating;
  let rotation = -0.28;

  const viewer = new Viewer(container, scene, camera, {
    onReady: options.onReady,
    onError: options.onError,
    update: (delta) => {
      const explodeSettling = Math.abs(explodedValue - explodedTarget) > 0.002;
      if (explodeSettling) {
        explodedValue = THREE.MathUtils.lerp(explodedValue, explodedTarget, 1 - Math.exp(-7 * delta));
        if (Math.abs(explodedValue - explodedTarget) < 0.002) explodedValue = explodedTarget;
      }

      if (rotating) {
        rotation += delta * 0.35;
      } else if (explodedTarget > 0 && Math.abs(rotation - -0.28) > 0.01) {
        // When exploded, smoothly ease to optimal reading angle
        rotation = THREE.MathUtils.lerp(rotation, -0.28, 1 - Math.exp(-5 * delta));
      }
      treatment3D.root.rotation.y = rotation;

      // Animate top, middle, base based on explodedOffsets
      treatment3D.top.position.y =
        treatment3D.assembled.top + explodedValue * treatment3D.explodedOffsets.top;
      treatment3D.middle.position.y =
        treatment3D.assembled.middle + explodedValue * treatment3D.explodedOffsets.middle;
      treatment3D.base.position.y =
        treatment3D.assembled.base + explodedValue * treatment3D.explodedOffsets.base;

      return rotating || explodeSettling;
    },
  });

  return {
    setExploded: (value: boolean) => {
      explodedTarget = value ? 1 : 0;
      viewer.requestRender();
    },
    setRotating: (value: boolean) => {
      rotating = value;
      viewer.requestRender();
    },
    reset: () => {
      explodedTarget = 0;
      rotating = false;
      viewer.requestRender();
    },
    dispose: () => viewer.dispose(),
  };
}
