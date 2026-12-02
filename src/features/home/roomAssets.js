import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export async function loadRoomAssets() {
  const base = `${import.meta.env.BASE_URL}room/`;
  const loader = new THREE.TextureLoader();
  const names = ["wood-color", "wood-normal", "wood-roughness", "fabric-color", "fabric-normal", "student-body", "student-head", "student-hair"];
  const settled = await Promise.allSettled([
    new GLTFLoader().loadAsync(base + "student.glb"),
    ...names.map(name => loader.loadAsync(base + name + ".webp")),
  ]);
  const textures = new Set();
  settled.slice(1).forEach(result => { if (result.status === "fulfilled") textures.add(result.value); });
  const model = settled[0].status === "fulfilled" ? settled[0].value.scene : null;
  const dispose = () => {
    textures.forEach(texture => texture.dispose());
    model?.traverse(node => {
      if (node.geometry) node.geometry.dispose();
      if (node.material) (Array.isArray(node.material) ? node.material : [node.material]).forEach(material => material.dispose());
      if (node.isSkinnedMesh) node.skeleton.dispose();
    });
  };
  const failed = settled.find(result => result.status === "rejected");
  if (failed) { dispose(); throw failed.reason; }
  const maps = {};
  names.forEach((name, i) => {
    const texture = settled[i + 1].value;
    if (name.endsWith("color") || name.startsWith("student")) texture.colorSpace = THREE.SRGBColorSpace;
    // These maps retain the original FBX UV orientation; the geometry-only GLB has no baked-in texture transform.
    if (name.startsWith("student")) texture.flipY = true;
    else { texture.wrapS = texture.wrapT = THREE.RepeatWrapping; texture.anisotropy = 4; }
    maps[name] = texture;
  });
  return { model, maps, textures, dispose };
}
