<div align="center">

<img src="docs/assets/readme/banner.svg" width="100%" alt="Ship 42 Tower Catch. A one-take 3D reconstruction of Flight 15 at Starbase Pad 2">

<a href="https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb"><img src="docs/assets/readme/download.png" alt="Download GLB · 35.9 MB · CC BY 4.0" width="260"></a>
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/watch.png" alt="Watch the 17-second one-take reconstruction" width="260"></a>
<a href="#open-in-blender"><img src="docs/assets/readme/open.png" alt="Open in Blender · import and inspect the geometry" width="260"></a>

<img src="docs/assets/readme/badges/cc-by-4.0.png" alt="CC BY 4.0" width="90" height="28">
<img src="docs/assets/readme/badges/gltf-2.0.png" alt="glTF 2.0" width="83" height="28">
<img src="docs/assets/readme/badges/size-35.9mb.png" alt="35.9 MB" width="78" height="28">
<img src="docs/assets/readme/badges/blender.png" alt="Blender" width="105" height="28">
<img src="docs/assets/readme/badges/hi3d.png" alt="Hi3D" width="58" height="28">

**English** · [简体中文](README.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

<sub>[Release notes](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest) · [License](#license-and-credit)</sub>

</div>

> **Ship 42's Flight 15 tower catch, rebuilt in one continuous shot.**
>
> Follow the ship through final approach, engine shutdown, and capture at Starbase Pad 2. The companion GLB holds the scene at the catch pose so you can look around it in Blender.

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## At a glance

<table>
<tr><td nowrap>🎬 <b>Film</b></td><td>17 seconds, one continuous take (<a href="https://x.com/AYJ1813835/status/2127681112331911260">watch on X</a>)</td></tr>
<tr><td nowrap>📦 <b>Model</b></td><td>glTF 2.0 binary (<code>.glb</code>), <b>35.9 MB</b>, exported from Blender</td></tr>
<tr><td nowrap>🧱 <b>Geometry</b></td><td>About <b>786 k triangles</b> in 341 meshes, with 46 materials</td></tr>
<tr><td nowrap>🧍 <b>Pose</b></td><td>Static, frozen at the moment of the catch. No animation, no embedded textures</td></tr>
<tr><td nowrap>🪪 <b>License</b></td><td><a href="#license-and-credit">CC BY 4.0</a>. Share and adapt, even commercially, with credit</td></tr>
<tr><td nowrap>🛠️ <b>Tools</b></td><td>Hi3D for the first model, Blender for refinement, animation, lighting, and render</td></tr>
</table>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## From render to model

<div align="center">
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/final-render.webp" alt="The final shot. Ship 42 held by the catch arms in the Blender render." width="405"></a>
<a href="docs/assets/catch-arm-geometry.webp"><img src="docs/assets/readme/clay-model.webp" alt="The clay view. Tower, catch arms, and ship geometry with simplified materials." width="405"></a>
</div>

The clay view makes it easier to see where the arms meet the ship. The launch deck view below shows the central opening and the armored slopes of the flame trench.

<div align="center">
<a href="docs/assets/pad2-launch-deck.webp"><img src="docs/assets/readme/launch-deck.webp" alt="Below the tower. Pad 2 launch deck and armored flame trench, viewed from above." width="815"></a>
</div>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## Open in Blender

1. **[Download Ship42-Pad2-refined.glb](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb)**.
2. In Blender, choose **File → Import → glTF 2.0 (.glb/.gltf)**.
3. Use the Outliner to inspect or edit the ship, both catch arms and their carriage, the tower, the launch deck, and the flame trench.

### What you will find in the Outliner

| Top-level group | Contents |
|:--|:--|
| `catch_arms` | The left and right catch arms: main trusses, catch tracks, walk plates, handrails, carriage assemblies, and the contact shoes |
| `CTRL \| Ship 42 flight transform` → `starship` | Ship 42: stainless skin, hinged flaps with tiles, hull markings, and catch pads |
| `launch_tower` | The tower: corner uprights, carriage rails, cap deck, crown machinery housing, and deck handrails |
| `Pad 2 \| …` (8 groups) | The launch deck with its through opening, trench walls and table piers, armored trench cheeks, twin exits and center diverter, hold-down housings, utility runs, and edge caps |

> [!NOTE]
> The geometry was reconstructed from visual references, with dimensions estimated from imagery. It is a faithful look at the scene, not an engineering drawing.

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## How it was made

**Created with Hi3D.** The initial model and draft render were made from reference images in Hi3D. Mesh refinement, animation, lighting, and final rendering were done in Blender. This is an independent reconstruction. [Original SpaceX tower-camera footage](https://x.com/SpaceX/status/2122814338893332591)

| Step | What happened |
|:-:|:--|
| **1** | Reference images go into Hi3D, which produces the initial model and a draft render |
| **2** | In Blender, the meshes are refined: tower, catch arms, ship, launch deck, and flame trench |
| **3** | The one-take camera move, lighting, and final render are built in Blender |
| **4** | The scene is exported at the catch pose as a glTF 2.0 binary |

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## License and credit

The original reconstruction geometry and materials are available under **CC BY 4.0**. You can share and adapt them, including commercially, with credit to **Jay1023CN**, a link to the project and license, and a note describing any changes. [License text](LICENSE)

Copy-ready credit line:

```text
Ship 42 / Pad 2 Reconstruction by Jay1023CN (https://github.com/Jay1023CN/ship42-pad2-reconstruction), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Created with Hi3D. Changes: <describe yours, or "none">.
```

Third-party names, markings, reference photos, footage, and audio are outside the scope of this license.

<div align="center">

**English** · [简体中文](README.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

<sub>Ship 42 / Pad 2 Reconstruction by Jay1023CN · [Project](https://github.com/Jay1023CN/ship42-pad2-reconstruction) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Created with Hi3D</sub>

</div>
