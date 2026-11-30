import type { TreatmentSceneHandle } from './three/treatment-scene';

type MotionState = 'reduced' | 'full';

const root = document.documentElement;

function setupTreatmentExplorer() {
  const stage = document.querySelector<HTMLElement>('[data-treatment-stage]');
  const canvasHost = document.querySelector<HTMLElement>('[data-treatment-canvas]');
  const hint = document.querySelector<HTMLElement>('[data-treatment-hint]');
  const pillText = document.querySelector<HTMLElement>('[data-stage-pill-text]');

  if (!stage || !canvasHost) return;

  const slug = stage.dataset.treatmentSlug || 'dental-implants';
  let exploded = false;
  let rotating = true; // Always rotates gently by default!
  let handle: TreatmentSceneHandle | null = null;
  let loading = false;
  let fallbackReason: 'motion' | 'webgl' | 'error' | null = null;

  const supportsWebGL2 = (): boolean => {
    try {
      const canvas = document.createElement('canvas');
      return Boolean(canvas.getContext('webgl2'));
    } catch {
      return false;
    }
  };

  const setHint = (message: string): void => {
    if (hint) hint.textContent = message;
  };

  const renderState = (): void => {
    stage.dataset.exploded = String(exploded);

    const hintAssembled = stage.dataset.hintAssembled || 'Assembled view. Illustration only, not to scale.';
    const hintExploded = stage.dataset.hintExploded || 'Exploded view revealing internal anatomical structures.';

    if (pillText) {
      pillText.textContent = exploded ? 'Click to reassemble' : 'Click 3D model to explode';
    }

    if (!handle) {
      if (fallbackReason === 'webgl') {
        setHint('Still illustration active. WebGL required for 3D interaction.');
      } else if (fallbackReason === 'motion') {
        setHint('Still illustration shown due to reduced motion.');
      } else if (fallbackReason === 'error') {
        setHint(`${exploded ? 'Exploded' : 'Assembled'} view active.`);
      } else {
        setHint(hintAssembled);
      }
      return;
    }

    setHint(
      `${exploded ? hintExploded : hintAssembled}${rotating ? ' The 3D model is rotating.' : ' Paused for close inspection.'}`,
    );
  };

  const setRotating = (value: boolean): void => {
    rotating = value;
    handle?.setRotating(value);
    renderState();
  };

  const setExploded = (value: boolean): void => {
    exploded = value;
    handle?.setExploded(value);
    renderState();
  };

  const disposeScene = (): void => {
    handle?.dispose();
    handle = null;
    stage.dataset.rendered = 'false';
    canvasHost.replaceChildren();
  };

  const teardown = (reason: 'motion' | 'webgl' | 'error'): void => {
    disposeScene();
    fallbackReason = reason;
    rotating = false;
    renderState();
  };

  const mount = async (): Promise<void> => {
    if (handle || loading) return;
    if (root.dataset.motion === 'reduced') {
      teardown('motion');
      return;
    }
    if (!supportsWebGL2()) {
      teardown('webgl');
      return;
    }

    loading = true;
    try {
      const module = await import('./three/treatment-scene');
      if (!module.isWebGLAvailable()) {
        teardown('webgl');
        return;
      }
      const created = await module.createTreatmentScene(canvasHost, {
        slug,
        exploded,
        rotating: true, // starts with continuous ambient rotation
        onReady: () => {
          stage.dataset.rendered = 'true';
        },
      });
      handle = created;
      fallbackReason = null;
      renderState();
    } catch (error) {
      console.warn('Treatment 3D scene unavailable, using fallback illustration.', error);
      teardown('error');
    } finally {
      loading = false;
    }
  };

  // 1. Hover pauses rotation when intact so patient can inspect current angle
  stage.addEventListener('mouseenter', () => {
    if (!exploded) {
      setRotating(false);
    }
  });

  // 2. Mouse leave resumes rotation when intact
  stage.addEventListener('mouseleave', () => {
    if (!exploded) {
      setRotating(true);
    }
  });

  // 3. Click / Tap toggles between exploded and assembled view
  const toggleExplode = (e: Event) => {
    e.preventDefault();
    const willExplode = !exploded;
    setExploded(willExplode);

    if (willExplode) {
      // Exploded: pause rotation and display labels
      setRotating(false);
    } else {
      // Re-assembled: resume continuous gentle auto-rotation
      setRotating(true);
    }
  };

  stage.addEventListener('click', toggleExplode);

  // Keyboard accessibility (Enter or Space)
  stage.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      toggleExplode(e);
    }
  });

  window.addEventListener('yali:motionchange', (event) => {
    const detail = (event as CustomEvent<{ motion: MotionState }>).detail;
    if (detail.motion === 'reduced') {
      teardown('motion');
    } else {
      fallbackReason = null;
      void mount();
    }
  });

  let mounted = false;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || mounted) continue;
        mounted = true;
        observer.disconnect();
        void mount();
      }
    },
    { rootMargin: '200px 0px' },
  );
  observer.observe(stage);

  renderState();
}

setupTreatmentExplorer();
document.addEventListener('astro:page-load', setupTreatmentExplorer);

export {};
