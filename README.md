<div align="center">

<img src="docs/assets/readme/banner.svg" width="100%" alt="Ship 42 塔臂接船。星舰第 15 次试飞在 Starbase Pad 2 的一镜到底三维重建">

<a href="https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb"><img src="docs/assets/readme/zh-CN/download.png" alt="下载 GLB · 35.9 MB · CC BY 4.0" width="260"></a>
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/zh-CN/watch.png" alt="观看 17 秒一镜到底短片" width="260"></a>
<a href="#在-blender-中打开"><img src="docs/assets/readme/zh-CN/open.png" alt="在 Blender 中打开模型 · 查看导入步骤" width="260"></a>

<img src="docs/assets/readme/badges/cc-by-4.0.png" alt="CC BY 4.0" width="90" height="28">
<img src="docs/assets/readme/badges/gltf-2.0.png" alt="glTF 2.0" width="83" height="28">
<img src="docs/assets/readme/badges/size-35.9mb.png" alt="35.9 MB" width="78" height="28">
<img src="docs/assets/readme/badges/blender.png" alt="Blender" width="105" height="28">
<img src="docs/assets/readme/badges/hi3d.png" alt="Hi3D" width="58" height="28">

[English](README.en.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

<sub>[版本说明](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest) · [许可与署名](#许可与署名)</sub>

</div>

> **一镜到底，还原 Ship 42 被塔臂接住的过程。**
>
> 镜头从进场跟到发动机熄火，再随船体降到 Starbase Pad 2 的双臂之间。随片公开的 GLB 模型定格在接住的一刻，可以在 Blender 里换个角度看塔臂、船体和发射台的位置关系。

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 一眼看懂

<table>
<tr><td nowrap>🎬 <b>短片</b></td><td>17 秒，一镜到底（<a href="https://x.com/AYJ1813835/status/2127681112331911260">在 X 上观看</a>）</td></tr>
<tr><td nowrap>📦 <b>模型</b></td><td>glTF 2.0 二进制（<code>.glb</code>），<b>35.9 MB</b>，从 Blender 导出</td></tr>
<tr><td nowrap>🧱 <b>几何</b></td><td>约 <b>78.6 万个三角面</b>，341 个网格，46 种材质</td></tr>
<tr><td nowrap>🧍 <b>姿态</b></td><td>静态，定格在接住的一刻。没有动画，没有内嵌贴图</td></tr>
<tr><td nowrap>🪪 <b>许可</b></td><td><a href="#许可与署名">CC BY 4.0</a>，可分享、改作和商用，需署名</td></tr>
<tr><td nowrap>🛠️ <b>工具</b></td><td>Hi3D 生成初模，Blender 细化、做动画、打光并渲染</td></tr>
</table>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 从成片到白模

<div align="center">
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/zh-CN/final-render.webp" alt="成片镜头。Blender 渲染中，塔臂接住 Ship 42。" width="405"></a>
<a href="docs/assets/catch-arm-geometry.webp"><img src="docs/assets/readme/zh-CN/clay-model.webp" alt="白模视图。保留船体、塔架和双臂的几何结构，简化表面材质。" width="405"></a>
</div>

白模让双臂与船体的接触区域更容易辨认。从上方看发射台，可以看到中央开口和两侧倾斜的装甲导流槽壁。

<div align="center">
<a href="docs/assets/pad2-launch-deck.webp"><img src="docs/assets/readme/zh-CN/launch-deck.webp" alt="从斜上方看 Pad 2 发射台中央的开口和下方的装甲导流槽。" width="815"></a>
</div>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 在 Blender 中打开

1. **[下载 Ship42-Pad2-refined.glb](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb)**。
2. 在 Blender 中选择 **文件 → 导入 → glTF 2.0（.glb/.gltf）**，选中该文件。
3. 在大纲视图里选取船体、双臂和滑架、塔架、发射台或导流槽，即可分别查看和编辑。

### 大纲视图里有什么

| 顶层分组 | 内容 |
|:--|:--|
| `catch_arms` | 左右两条塔臂：主桁架、接船轨道、走道板、扶手、滑架组件和接触靴 |
| `CTRL \| Ship 42 flight transform` → `starship` | Ship 42 船体：不锈钢外壳、带隔热瓦的铰接翼片、船体标记和接船垫 |
| `launch_tower` | 塔架：角立柱、滑架导轨、顶层平台、顶部机械舱和平台扶手 |
| `Pad 2 \| …` (共 8 组) | 带贯通开口的发射台、导流槽壁和台座立柱、装甲导流槽侧壁、双出口与中央分流锥、压紧座、管线和边缘盖板 |

> [!NOTE]
> 几何依据参考画面重建，尺寸与比例为估算。它是对场景的如实还原，不是工程图纸。

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 制作过程

**Created with Hi3D。** 初模和初稿渲染用参考图在 Hi3D 中完成。随后在 Blender 中细化网格、制作动画和灯光，并完成最终渲染。短片为独立三维重建。[观看 SpaceX 塔顶相机实拍](https://x.com/SpaceX/status/2122814338893332591)

| 步骤 | 做了什么 |
|:-:|:--|
| **1** | 参考图交给 Hi3D，得到初模和初稿渲染 |
| **2** | 在 Blender 中细化网格：塔架、塔臂、船体、发射台和导流槽 |
| **3** | 在 Blender 中制作一镜到底的运镜、灯光和最终渲染 |
| **4** | 把场景定格在接住的一刻，导出为 glTF 2.0 二进制 |

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 许可与署名

发布文件中的原创几何和材质采用 **CC BY 4.0**，可分享、改作和商用。再分发时请注明作者 **Jay1023CN**，附项目和许可证链接，并标明是否做过修改。[许可证全文](LICENSE)

可直接复制的署名：

```text
Ship 42 / Pad 2 Reconstruction by Jay1023CN (https://github.com/Jay1023CN/ship42-pad2-reconstruction), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Created with Hi3D. 修改说明：<写明你的改动，或"无">。
```

许可范围限于本项目的原创模型几何和材质。第三方名称、标志、参考照片、实拍和音频各自适用原有权利条款。

<div align="center">

[English](README.en.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

<sub>Ship 42 / Pad 2 三维重建 · 作者 Jay1023CN · [项目主页](https://github.com/Jay1023CN/ship42-pad2-reconstruction) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Created with Hi3D</sub>

</div>
