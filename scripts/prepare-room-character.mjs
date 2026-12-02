// Convert the attributed Rocketbox FBX to a browser-ready GLB, without its oversized TGA maps.
// Usage: node scripts/prepare-room-character.mjs source.fbx public/room/student.glb
import fs from "node:fs/promises";
import * as THREE from "three";
import { FBXLoader } from "three/addons/loaders/FBXLoader.js";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";

const [source, destination] = process.argv.slice(2);
if (!source || !destination) throw new Error("Provide source FBX and destination GLB paths.");
globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then(result => { this.result = result; this.onloadend?.(); });
  }
};
const manager = new THREE.LoadingManager();
manager.addHandler(/\.tga$/i, { setPath() { return this; }, load() { return new THREE.Texture(); } });
const bytes = await fs.readFile(source);
const actor = new FBXLoader(manager).parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), "");
actor.children.filter(node => node.isLight).forEach(node => actor.remove(node));
actor.traverse(node => {
  if (!node.isMesh) return;
  node.material = node.material.map(original => {
    Object.values(original).forEach(value => { if (value?.isTexture) value.dispose(); });
    const replacement = new THREE.MeshStandardMaterial({ name: original.name, roughness: 0.85 });
    original.dispose();
    return replacement;
  });
});
const result = await new GLTFExporter().parseAsync(actor, { binary: true, animations: [] });
await fs.writeFile(destination, Buffer.from(result));
console.log(`Prepared ${destination}: ${result.byteLength} bytes`);
