<div align="center">

<img src="docs/assets/readme/banner.svg" width="100%" alt="Ship 42 タワーキャッチ。スターシップ第15回飛行、Starbase Pad 2 でのキャッチをワンカットで再現した3D作品">

<a href="https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb"><img src="docs/assets/readme/ja/download.png" alt="GLBをダウンロード · 35.9 MB · CC BY 4.0" width="260"></a>
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/ja/watch.png" alt="17秒のワンカット映像を見る" width="260"></a>
<a href="#blenderで開く"><img src="docs/assets/readme/ja/open.png" alt="Blenderで開く · 読み込み手順を見る" width="260"></a>

<img src="docs/assets/readme/badges/cc-by-4.0.png" alt="CC BY 4.0" width="90" height="28">
<img src="docs/assets/readme/badges/gltf-2.0.png" alt="glTF 2.0" width="83" height="28">
<img src="docs/assets/readme/badges/size-35.9mb.png" alt="35.9 MB" width="78" height="28">
<img src="docs/assets/readme/badges/blender.png" alt="Blender" width="105" height="28">
<img src="docs/assets/readme/badges/hi3d.png" alt="Hi3D" width="58" height="28">

[English](README.en.md) · [简体中文](README.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

<sub>[リリースノート](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest) · [ライセンス](#ライセンスとクレジット)</sub>

</div>

> **Ship 42 のタワーキャッチを、ワンカットで再現。**
>
> 最終進入からエンジン停止、そして Starbase Pad 2 のアームにキャッチされるまでを、途切れないカメラで追います。同梱の GLB はキャッチの瞬間で止まっているので、Blender で好きな角度から眺められます。

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## ひと目でわかる概要

<table>
<tr><td nowrap>🎬 <b>映像</b></td><td>17秒、ワンカット（<a href="https://x.com/AYJ1813835/status/2127681112331911260">Xで見る</a>）</td></tr>
<tr><td nowrap>📦 <b>モデル</b></td><td>glTF 2.0 バイナリ（<code>.glb</code>）、<b>35.9 MB</b>、Blender から書き出し</td></tr>
<tr><td nowrap>🧱 <b>ジオメトリ</b></td><td>約 <b>78.6万三角形</b>、341 メッシュ、46 マテリアル</td></tr>
<tr><td nowrap>🧍 <b>ポーズ</b></td><td>静止、キャッチの瞬間で固定。アニメーションも埋め込みテクスチャもなし</td></tr>
<tr><td nowrap>🪪 <b>ライセンス</b></td><td><a href="#ライセンスとクレジット">CC BY 4.0</a>。クレジット表記で共有・改変・商用利用が可能</td></tr>
<tr><td nowrap>🛠️ <b>ツール</b></td><td>初期モデルは Hi3D、仕上げ・アニメーション・ライティング・レンダリングは Blender</td></tr>
</table>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 完成映像からモデルへ

<div align="center">
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/ja/final-render.webp" alt="完成ショット。Blender のレンダリングで、キャッチアームに掴まれた Ship 42。" width="405"></a>
<a href="docs/assets/catch-arm-geometry.webp"><img src="docs/assets/readme/ja/clay-model.webp" alt="クレイビュー。タワー、キャッチアーム、船体の形状を簡易マテリアルで表示。" width="405"></a>
</div>

クレイビューなら、アームと船体が接する位置がわかりやすくなります。下の発射台ビューでは、中央の開口部と、装甲で覆われたフレームトレンチの斜面が見えます。

<div align="center">
<a href="docs/assets/pad2-launch-deck.webp"><img src="docs/assets/readme/ja/launch-deck.webp" alt="タワーの足元。上から見た Pad 2 の発射台と装甲付きフレームトレンチ。" width="815"></a>
</div>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## Blenderで開く

1. **[Ship42-Pad2-refined.glb をダウンロード](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb)**。
2. Blender で **ファイル → インポート → glTF 2.0 (.glb/.gltf)** を選びます。
3. アウトライナーで、船体、左右のキャッチアームとキャリッジ、タワー、発射台、フレームトレンチを個別に確認・編集できます。

### アウトライナーの中身

| 最上位グループ | 内容 |
|:--|:--|
| `catch_arms` | 左右のキャッチアーム：メイントラス、キャッチ用トラック、歩行プレート、手すり、キャリッジ部品、コンタクトシュー |
| `CTRL \| Ship 42 flight transform` → `starship` | Ship 42 本体：ステンレス外板、耐熱タイル付きのヒンジ式フラップ、機体のマーキング、キャッチパッド |
| `launch_tower` | タワー：コーナー支柱、キャリッジレール、最上部のデッキ、頂部の機械室、デッキの手すり |
| `Pad 2 \| …` (8 グループ) | 開口部のある発射台、トレンチ壁とテーブル支柱、装甲トレンチ側壁、2 つの出口と中央ダイバーター、ホールドダウン部、配管、縁のカバー |

> [!NOTE]
> ジオメトリは参考画像から再構築したもので、寸法は画像から推定しています。場面を忠実に見るためのもので、設計図ではありません。

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 制作の流れ

**Created with Hi3D.** 初期モデルと下書きのレンダリングは、参考画像から Hi3D で作成しました。メッシュの仕上げ、アニメーション、ライティング、最終レンダリングは Blender で行っています。これは独立した再現作品です。[SpaceX 公式のタワーカメラ映像](https://x.com/SpaceX/status/2122814338893332591)

| 手順 | 内容 |
|:-:|:--|
| **1** | 参考画像を Hi3D に入力し、初期モデルと下書きレンダリングを作成 |
| **2** | Blender でメッシュを仕上げ：タワー、キャッチアーム、船体、発射台、フレームトレンチ |
| **3** | Blender でワンカットのカメラワーク、ライティング、最終レンダリングを制作 |
| **4** | キャッチの瞬間で固定し、glTF 2.0 バイナリとして書き出し |

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## ライセンスとクレジット

オリジナルの再構築ジオメトリとマテリアルは **CC BY 4.0** で提供します。**Jay1023CN** のクレジット、プロジェクトとライセンスへのリンク、変更内容の明記を条件に、商用利用を含めて共有・改変できます。[ライセンス全文](LICENSE)

そのまま使えるクレジット表記：

```text
Ship 42 / Pad 2 Reconstruction by Jay1023CN (https://github.com/Jay1023CN/ship42-pad2-reconstruction), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Created with Hi3D. 変更点：<変更内容、なければ「なし」>。
```

第三者の名称、マーキング、参考写真、映像、音声は、このライセンスの対象外です。

<div align="center">

[English](README.en.md) · [简体中文](README.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

<sub>Ship 42 / Pad 2 Reconstruction by Jay1023CN · [プロジェクト](https://github.com/Jay1023CN/ship42-pad2-reconstruction) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Created with Hi3D</sub>

</div>
