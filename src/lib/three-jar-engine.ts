import * as THREE from "three";

export interface JarEngineConfig {
  CYL_TOP: number;
  CYL_BOT: number;
  CYL_WIDTH: number;
  CYL_CURV: number;
  GAP_LABEL: number;
  FRONT_ROT: number;
  LIGHT_INT: number;
  LIGHT_AMB: number;
  LIGHT_X: number;
}

export const DEFAULT_JAR_CONFIG: JarEngineConfig = {
  CYL_TOP: 0.27,
  CYL_BOT: 0.87,
  CYL_WIDTH: 0.885,
  CYL_CURV: 3,
  GAP_LABEL: 0.08,
  FRONT_ROT: 182,
  LIGHT_INT: 0.65,
  LIGHT_AMB: 0.85,
  LIGHT_X: -1.0,
};

export interface JarMaterialInstance {
  material: THREE.MeshStandardMaterial;
  setOffset: (offset: number) => void;
  dispose: () => void;
}

export interface ThreeJarEngine {
  createMaterial: (
    textureUrl: string,
    onLoad?: () => void,
    onError?: (err: unknown) => void
  ) => JarMaterialInstance;
  render: (instance: JarMaterialInstance, offset: number) => void;
  blit: (ctx: CanvasRenderingContext2D) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
  readonly domElement: HTMLCanvasElement;
  readonly width: number;
  readonly height: number;
}

/**
 * Creates the high-performance offscreen Three.js WebGL cylinder renderer
 * exactly conforming to the original Nuxt / Agrumea Farm lathe cylinder architecture.
 */
export function createThreeJarEngine(
  aspectRatio: number = 630 / 1013,
  customConfig?: Partial<JarEngineConfig>
): ThreeJarEngine {
  const config: JarEngineConfig = { ...DEFAULT_JAR_CONFIG, ...customConfig };

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
  const textureLoader = new THREE.TextureLoader();

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(
    -aspectRatio / 2,
    aspectRatio / 2,
    0.5,
    -0.5,
    0.01,
    10
  );
  camera.position.z = 5;

  const ambientLight = new THREE.AmbientLight(0xffffff, config.LIGHT_AMB);
  scene.add(ambientLight);

  const spotLight = new THREE.SpotLight(0xffffff, config.LIGHT_INT * 5);
  spotLight.distance = 6;
  spotLight.angle = Math.PI / 4;
  spotLight.penumbra = 0.7;
  spotLight.decay = 1.2;
  spotLight.position.set(config.LIGHT_X, 0.5, 0.6);
  spotLight.target.position.set(0, 0, 0);
  scene.add(spotLight, spotLight.target);
  spotLight.target.updateMatrixWorld();

  const mesh = new THREE.Mesh();
  scene.add(mesh);

  const cylinderHeight = config.CYL_BOT - config.CYL_TOP;
  const cylinderRadius = (config.CYL_WIDTH * aspectRatio) / 2;
  const profilePoints: THREE.Vector2[] = [];
  const segments = 16;
  for (let i = 0; i <= segments; i++) {
    profilePoints.push(
      new THREE.Vector2(cylinderRadius, (i / segments - 0.5) * cylinderHeight)
    );
  }

  const geometry = new THREE.LatheGeometry(profilePoints, 128);
  mesh.geometry = geometry;
  mesh.position.y = 0.5 - (config.CYL_TOP + config.CYL_BOT) / 2;
  mesh.rotation.x = (config.CYL_CURV * Math.PI) / 180;

  let renderWidth = 0;
  let renderHeight = 0;

  return {
    get domElement() {
      return renderer.domElement;
    },
    get width() {
      return renderWidth;
    },
    get height() {
      return renderHeight;
    },

    createMaterial: (textureUrl, onLoad, onError) => {
      const uGap = { value: config.GAP_LABEL };
      const uOffset = { value: config.FRONT_ROT / 360 };

      const texture = textureLoader.load(
        textureUrl,
        () => {
          onLoad?.();
        },
        undefined,
        (err) => {
          onError?.(err);
        }
      );

      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.generateMipmaps = true;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.anisotropy = maxAnisotropy;

      const material = new THREE.MeshStandardMaterial({
        map: texture,
        side: THREE.FrontSide,
        roughness: 0.68,
        metalness: 0.08,
      });

      material.onBeforeCompile = (shader) => {
        shader.uniforms.uGap = uGap;
        shader.uniforms.uOffset = uOffset;

        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <common>",
          `#include <common>
           uniform float uGap;
           uniform float uOffset;
          `
        );

        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <map_fragment>",
          `#ifdef USE_MAP
             float _u = fract(vMapUv.x + uOffset);
             if (_u >= 1.0 - uGap) discard;
             float _r = _u / max(1.0 - uGap, 0.001);
             vec4 sampledDiffuseColor = texture2D(map, vec2(_r, vMapUv.y));
             diffuseColor *= sampledDiffuseColor;
           #endif
          `
        );
      };

      return {
        material,
        setOffset: (offset: number) => {
          uOffset.value = offset;
        },
        dispose: () => {
          material.dispose();
          texture.dispose();
        },
      };
    },

    render: (instance, offset) => {
      instance.setOffset(offset);
      mesh.material = instance.material;
      renderer.render(scene, camera);
    },

    blit: (ctx) => {
      if (renderWidth === 0 || renderHeight === 0) return;
      ctx.clearRect(0, 0, renderWidth, renderHeight);
      ctx.drawImage(renderer.domElement, 0, 0);
    },

    resize: (width, height) => {
      if (width <= 0 || height <= 0) return;
      renderWidth = width;
      renderHeight = height;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
    },

    dispose: () => {
      geometry.dispose();
      renderer.dispose();
      renderer.forceContextLoss?.();
    },
  };
}

