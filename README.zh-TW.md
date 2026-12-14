<div align="center">

<img src="docs/assets/readme/banner.svg" width="100%" alt="Ship 42 塔臂接船。星艦第 15 次試飛在 Starbase Pad 2 的一鏡到底三維重建">

<a href="https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb"><img src="docs/assets/readme/zh-TW/download.png" alt="下載 GLB · 35.9 MB · CC BY 4.0" width="260"></a>
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/zh-TW/watch.png" alt="觀看 17 秒一鏡到底短片" width="260"></a>
<a href="#在-blender-中開啟"><img src="docs/assets/readme/zh-TW/open.png" alt="在 Blender 中開啟模型 · 查看匯入步驟" width="260"></a>

<img src="docs/assets/readme/badges/cc-by-4.0.png" alt="CC BY 4.0" width="90" height="28">
<img src="docs/assets/readme/badges/gltf-2.0.png" alt="glTF 2.0" width="83" height="28">
<img src="docs/assets/readme/badges/size-35.9mb.png" alt="35.9 MB" width="78" height="28">
<img src="docs/assets/readme/badges/blender.png" alt="Blender" width="105" height="28">
<img src="docs/assets/readme/badges/hi3d.png" alt="Hi3D" width="58" height="28">

[English](README.en.md) · [简体中文](README.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

<sub>[版本說明](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest) · [授權與署名](#授權與署名)</sub>

</div>

> **一鏡到底，還原 Ship 42 被塔臂接住的過程。**
>
> 鏡頭從進場跟到引擎熄火，再隨船體降到 Starbase Pad 2 的雙臂之間。隨片公開的 GLB 模型定格在接住的一刻，可以在 Blender 裡換個角度看塔臂、船體和發射台的位置關係。

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 一眼看懂

<table>
<tr><td nowrap>🎬 <b>短片</b></td><td>17 秒，一鏡到底（<a href="https://x.com/AYJ1813835/status/2127681112331911260">在 X 上觀看</a>）</td></tr>
<tr><td nowrap>📦 <b>模型</b></td><td>glTF 2.0 二進位（<code>.glb</code>），<b>35.9 MB</b>，由 Blender 匯出</td></tr>
<tr><td nowrap>🧱 <b>幾何</b></td><td>約 <b>78.6 萬個三角面</b>，341 個網格，46 種材質</td></tr>
<tr><td nowrap>🧍 <b>姿態</b></td><td>靜態，定格在接住的一刻。沒有動畫，沒有內嵌貼圖</td></tr>
<tr><td nowrap>🪪 <b>授權</b></td><td><a href="#授權與署名">CC BY 4.0</a>，可分享、改作與商用，需署名</td></tr>
<tr><td nowrap>🛠️ <b>工具</b></td><td>Hi3D 產生初模，Blender 細修、製作動畫、打光並算圖</td></tr>
</table>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 從成片到白模

<div align="center">
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/zh-TW/final-render.webp" alt="成片鏡頭。Blender 算圖中，塔臂接住 Ship 42。" width="405"></a>
<a href="docs/assets/catch-arm-geometry.webp"><img src="docs/assets/readme/zh-TW/clay-model.webp" alt="白模視圖。保留船體、塔架和雙臂的幾何結構，簡化表面材質。" width="405"></a>
</div>

白模讓雙臂與船體的接觸區域更容易辨認。從上方看發射台，可以看到中央開口和兩側傾斜的裝甲導流槽壁。

<div align="center">
<a href="docs/assets/pad2-launch-deck.webp"><img src="docs/assets/readme/zh-TW/launch-deck.webp" alt="從斜上方看 Pad 2 發射台中央的開口和下方的裝甲導流槽。" width="815"></a>
</div>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 在 Blender 中開啟

1. **[下載 Ship42-Pad2-refined.glb](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb)**。
2. 在 Blender 中選擇 **檔案 → 匯入 → glTF 2.0（.glb/.gltf）**，選取該檔案。
3. 在大綱檢視裡選取船體、雙臂與滑架、塔架、發射台或導流槽，即可分別檢視和編輯。

### 大綱檢視裡有什麼

| 頂層群組 | 內容 |
|:--|:--|
| `catch_arms` | 左右兩條塔臂：主桁架、接船軌道、走道板、扶手、滑架組件和接觸靴 |
| `CTRL \| Ship 42 flight transform` → `starship` | Ship 42 船體：不鏽鋼外殼、附隔熱瓦的鉸接翼片、船體標記和接船墊 |
| `launch_tower` | 塔架：角立柱、滑架導軌、頂層平台、頂部機械艙和平台扶手 |
| `Pad 2 \| …` (共 8 組) | 帶貫通開口的發射台、導流槽壁與台座立柱、裝甲導流槽側壁、雙出口與中央分流錐、壓緊座、管線和邊緣蓋板 |

> [!NOTE]
> 幾何依據參考畫面重建，尺寸與比例為估算。它是對場景的如實還原，不是工程圖紙。

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 製作過程

**Created with Hi3D。** 初模和初稿算圖以參考圖在 Hi3D 中完成。接著在 Blender 中細修網格、製作動畫與燈光，並完成最終算圖。短片為獨立三維重建。[觀看 SpaceX 塔頂攝影機實拍](https://x.com/SpaceX/status/2122814338893332591)

| 步驟 | 做了什麼 |
|:-:|:--|
| **1** | 參考圖交給 Hi3D，得到初模和初稿算圖 |
| **2** | 在 Blender 中細修網格：塔架、塔臂、船體、發射台和導流槽 |
| **3** | 在 Blender 中製作一鏡到底的運鏡、燈光和最終算圖 |
| **4** | 把場景定格在接住的一刻，匯出為 glTF 2.0 二進位 |

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 授權與署名

發佈檔案中的原創幾何和材質採用 **CC BY 4.0**，可分享、改作與商用。再散布時請標示作者 **Jay1023CN**，附上專案與授權條款連結，並註明是否做過修改。[授權全文](LICENSE)

可直接複製的署名：

```text
Ship 42 / Pad 2 Reconstruction by Jay1023CN (https://github.com/Jay1023CN/ship42-pad2-reconstruction), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Created with Hi3D. 修改說明：<寫明你的改動，或「無」>。
```

授權範圍僅限本專案的原創模型幾何和材質。第三方名稱、標誌、參考照片、實拍和音訊各自適用原有的權利條款。

<div align="center">

[English](README.en.md) · [简体中文](README.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

<sub>Ship 42 / Pad 2 三維重建 · 作者 Jay1023CN · [專案首頁](https://github.com/Jay1023CN/ship42-pad2-reconstruction) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Created with Hi3D</sub>

</div>
