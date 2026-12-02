import * as THREE from "three";

const vector = (values) => new THREE.Vector3(...values);

// Retain each joint's rest-pose twist while aiming its child at a world-space target.
function aim(bone, child, target) {
  bone.updateWorldMatrix(true, true);
  const start = bone.getWorldPosition(new THREE.Vector3());
  const current = child.getWorldPosition(new THREE.Vector3()).sub(start).normalize();
  const desired = target.clone().sub(start).normalize();
  const world = bone.getWorldQuaternion(new THREE.Quaternion());
  world.premultiply(new THREE.Quaternion().setFromUnitVectors(current, desired));
  bone.quaternion.copy(bone.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(world));
  bone.updateWorldMatrix(true, true);
}

// Two-bone inverse kinematics fits the imported character to this desk, rather than stretching limbs.
function reach(upper, lower, end, target, pole) {
  const origin = upper.getWorldPosition(new THREE.Vector3());
  const joint = lower.getWorldPosition(new THREE.Vector3());
  const tip = end.getWorldPosition(new THREE.Vector3());
  const a = origin.distanceTo(joint), b = joint.distanceTo(tip);
  const direction = target.clone().sub(origin);
  const distance = THREE.MathUtils.clamp(direction.length(), Math.abs(a - b) + 0.001, a + b - 0.001);
  direction.normalize();
  const bend = pole.clone().sub(origin);
  bend.addScaledVector(direction, -bend.dot(direction)).normalize();
  const along = (a * a - b * b + distance * distance) / (2 * distance);
  const elbow = origin.clone().addScaledVector(direction, along).addScaledVector(bend, Math.sqrt(Math.max(0, a * a - along * along)));
  aim(upper, lower, elbow);
  aim(lower, end, origin.clone().addScaledVector(direction, distance));
}

export function prepareStudent(actor, maps) {
  actor.scale.setScalar(0.014);
  actor.rotation.y = Math.PI;
  actor.position.set(1.05, -0.18, -0.93);
  actor.traverse(node => {
    if (!node.isMesh) return;
    node.castShadow = true; node.receiveShadow = true;
    // The imported skeleton moves beyond its original standing bounds.
    node.frustumCulled = false;
    const replaceMaterial = (original) => {
      const name = original.name;
      const isHair = name.includes("opacity");
      const material = new THREE.MeshStandardMaterial({
        name,
        map: isHair ? maps.hair : name.includes("head") ? maps.head : maps.body,
        roughness: isHair ? 0.9 : 0.78,
        metalness: 0,
        side: isHair ? THREE.DoubleSide : THREE.FrontSide,
        alphaTest: isHair ? 0.18 : 0,
      });
      original.dispose();
      return material;
    };
    node.material = Array.isArray(node.material) ? node.material.map(replaceMaterial) : replaceMaterial(node.material);
  });
  const bones = {};
  actor.traverse(node => { if (node.isBone) bones[node.name] = node; });
  actor.updateMatrixWorld(true);
  const spine = bones.Bip01_Spine;
  aim(spine, bones.Bip01_Spine1, spine.getWorldPosition(new THREE.Vector3()).add(vector([0, 1, -0.11])));
  for (const side of ["L", "R"]) {
    const prefix = `Bip01_${side}_`;
    const x = side === "L" ? 0.8 : 1.3;
    reach(bones[prefix + "Thigh"], bones[prefix + "Calf"], bones[prefix + "Foot"], vector([x, 0.18, -1.2]), vector([x, 0.7, -2]));
    const foot = bones[prefix + "Foot"];
    const toe = foot.children.find(child => child.isBone);
    if (toe) aim(foot, toe, foot.getWorldPosition(new THREE.Vector3()).add(vector([0, -0.04, -1])));
    reach(bones[prefix + "UpperArm"], bones[prefix + "Forearm"], bones[prefix + "Hand"], vector([x, 1.72, -1.65]), vector([side === "L" ? 0.3 : 1.8, 1.25, -0.7]));
    const hand = bones[prefix + "Hand"];
    const finger = hand.children.find(child => child.name.includes("Finger1")) || hand.children[0];
    if (finger) {
      aim(hand, finger, hand.getWorldPosition(new THREE.Vector3()).add(vector([0, -0.08, -1])));
      // Roll the palm flat above the keys, retaining inward-facing thumbs.
      const origin = hand.getWorldPosition(new THREE.Vector3());
      const index = bones[prefix + "Finger1"].getWorldPosition(new THREE.Vector3()).sub(origin);
      const pinky = bones[prefix + "Finger4"].getWorldPosition(new THREE.Vector3()).sub(origin);
      const axis = index.clone().normalize();
      const normal = index.clone().cross(pinky).normalize();
      const desired = vector([0, side === "L" ? 1 : -1, 0]);
      desired.addScaledVector(axis, -desired.dot(axis)).normalize();
      const angle = Math.atan2(axis.dot(normal.clone().cross(desired)), normal.dot(desired));
      const world = hand.getWorldQuaternion(new THREE.Quaternion()).premultiply(new THREE.Quaternion().setFromAxisAngle(axis, angle));
      hand.quaternion.copy(hand.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(world));
      hand.updateWorldMatrix(true, true);
    }
  }
  actor.updateMatrixWorld(true);
  const animated = [bones.Bip01_L_Hand, bones.Bip01_R_Hand, bones.Bip01_Head];
  const rest = animated.map(bone => bone.quaternion.clone());
  const axis = new THREE.Vector3(0, 0, 1);
  const offset = new THREE.Quaternion();
  return (time) => {
    animated.forEach((bone, i) => {
      const angle = i < 2 ? Math.sin(time * 5.5 + i * 2.1) * 0.018 : Math.sin(time * 0.65) * 0.009;
      bone.quaternion.copy(rest[i]).multiply(offset.setFromAxisAngle(axis, angle));
    });
    actor.position.y = -0.18 + Math.sin(time * 1.4) * 0.002;
  };
}
