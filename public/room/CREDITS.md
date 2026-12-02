# Room assets

## Student character

Microsoft Rocketbox Avatar Library, `Male_Adult_06` (Microsoft / Rocketbox).
Source: https://github.com/microsoft/Microsoft-Rocketbox/tree/master/Assets/Avatars/Adults/Male_Adult_06
License: MIT; complete notice retained in ROCKETBOX-LICENSE.md.

Adaptations: converted the non-facial FBX to a geometry-and-skeleton GLB;
resized original m011 body, head, and opacity color textures to 1024px WebP;
authored a seated pose and subtle procedural hand/head motion. This is a
stock character, not a likeness of the portfolio owner.

The original FBX can be converted with:
`node scripts/prepare-room-character.mjs source.fbx public/room/student.glb`
The color maps intentionally retain the source FBX UV orientation.

## Room materials

Wood Table 001 — Dimitrios Savva and Rico Cilliers / Poly Haven.
https://polyhaven.com/a/wood_table_001

Fabric Pattern 07 — Poly Haven.
https://polyhaven.com/a/fabric_pattern_07

License: CC0. https://polyhaven.com/license
Adaptations: 1K maps converted from JPEG to WebP, material tint and tiling
adjusted in the scene. Original file names are recorded in roomAssets.js.

Furniture, curtains, cloth folds, window skyline, vegetation, lighting and
camera choreography are authored in the project. Lighting is real-time;
this scene does not use an offline Blender bake.
