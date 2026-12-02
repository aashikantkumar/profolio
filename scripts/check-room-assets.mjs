// Validate the actual shipped skeleton against the desk/floor and catch asset replacement regressions.
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { prepareStudent } from "../src/features/home/roomCharacter.js";

globalThis.self = globalThis;
const root = new URL("../public/room/", import.meta.url);
const buffer = await fs.readFile(new URL("student.glb", root));
const { scene } = await new GLTFLoader().parseAsync(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength), "");
const texture = new THREE.Texture();
const animate = prepareStudent(scene, { body: texture, head: texture, hair: texture });
for (const time of [0, 1, 20, 300, 0]) {
  animate(time); scene.updateMatrixWorld(true);
  for (const side of ["L", "R"]) {
    const hand = scene.getObjectByName(`Bip01_${side}_Hand`).getWorldPosition(new THREE.Vector3());
    assert(hand.y > 1.68 && hand.y < 1.76 && hand.z < -1.55 && hand.z > -1.75, `${side} wrist must stay above laptop palm rest`);
    const foot = scene.getObjectByName(`Bip01_${side}_Foot`).getWorldPosition(new THREE.Vector3());
    assert(foot.y > 0.1 && foot.y < 0.25, `${side} foot must stay near floor`);
  }
  scene.traverse(node => assert(node.matrixWorld.elements.every(Number.isFinite), `${node.name}: invalid pose transform`));
}
for (const name of ["wood-color", "wood-normal", "wood-roughness", "fabric-color", "fabric-normal", "student-body", "student-head", "student-hair"]) {
  const bytes = await fs.readFile(new URL(name + ".webp", root));
  assert.equal(bytes.toString("ascii", 8, 12), "WEBP", `${name}: invalid texture`);
}
texture.dispose();
scene.traverse(node => {
  node.geometry?.dispose();
  if (node.material) (Array.isArray(node.material) ? node.material : [node.material]).forEach(material => material.dispose());
  if (node.isSkinnedMesh) node.skeleton.dispose();
});
console.log("Room asset checks passed: GLB skeleton, seated pose, animation bounds, and eight WebP maps.");
