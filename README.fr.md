<div align="center">

<img src="docs/assets/readme/banner.svg" width="100%" alt="Ship 42, capture par la tour. Reconstruction 3D en plan-séquence du vol 15 à Starbase Pad 2">

<a href="https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb"><img src="docs/assets/readme/fr/download.png" alt="Télécharger le GLB · 35.9 MB · CC BY 4.0" width="260"></a>
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/fr/watch.png" alt="Voir le film de 17 secondes en un seul plan" width="260"></a>
<a href="#ouvrir-dans-blender"><img src="docs/assets/readme/fr/open.png" alt="Ouvrir dans Blender · importer et inspecter la géométrie" width="260"></a>

<img src="docs/assets/readme/badges/cc-by-4.0.png" alt="CC BY 4.0" width="90" height="28">
<img src="docs/assets/readme/badges/gltf-2.0.png" alt="glTF 2.0" width="83" height="28">
<img src="docs/assets/readme/badges/size-35.9mb.png" alt="35.9 MB" width="78" height="28">
<img src="docs/assets/readme/badges/blender.png" alt="Blender" width="105" height="28">
<img src="docs/assets/readme/badges/hi3d.png" alt="Hi3D" width="58" height="28">

[English](README.en.md) · [简体中文](README.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md)

<sub>[Notes de version](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest) · [Licence](#licence-et-attribution)</sub>

</div>

> **La capture de Ship 42 par la tour, reconstruite en un seul plan.**
>
> Suivez le vaisseau de l’approche finale à l’extinction des moteurs, jusqu’à la capture à Starbase Pad 2. Le GLB fourni fige la scène au moment de la capture, pour que vous puissiez en faire le tour dans Blender.

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## En un coup d’œil

<table>
<tr><td nowrap>🎬 <b>Film</b></td><td>17 secondes, un seul plan continu (<a href="https://x.com/AYJ1813835/status/2127681112331911260">à voir sur X</a>)</td></tr>
<tr><td nowrap>📦 <b>Modèle</b></td><td>glTF 2.0 binaire (<code>.glb</code>), <b>35.9 MB</b>, exporté depuis Blender</td></tr>
<tr><td nowrap>🧱 <b>Géométrie</b></td><td>Environ <b>786 k triangles</b> répartis en 341 maillages, avec 46 matériaux</td></tr>
<tr><td nowrap>🧍 <b>Pose</b></td><td>Statique, figée au moment de la capture. Ni animation ni textures intégrées</td></tr>
<tr><td nowrap>🪪 <b>Licence</b></td><td><a href="#licence-et-attribution">CC BY 4.0</a>. Partage et adaptation autorisés, y compris commerciaux, avec attribution</td></tr>
<tr><td nowrap>🛠️ <b>Outils</b></td><td>Hi3D pour le modèle initial ; Blender pour l’affinage, l’animation, l’éclairage et le rendu</td></tr>
</table>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## Du rendu au modèle

<div align="center">
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/fr/final-render.webp" alt="Le plan final. Ship 42 saisi par les bras de capture dans le rendu Blender." width="405"></a>
<a href="docs/assets/catch-arm-geometry.webp"><img src="docs/assets/readme/fr/clay-model.webp" alt="La vue en argile. Géométrie de la tour, des bras de capture et du vaisseau, avec des matériaux simplifiés." width="405"></a>
</div>

La vue en argile permet de mieux voir où les bras rencontrent le vaisseau. La vue de l’aire de lancement, ci-dessous, montre l’ouverture centrale et les pentes blindées de la tranchée de flammes.

<div align="center">
<a href="docs/assets/pad2-launch-deck.webp"><img src="docs/assets/readme/fr/launch-deck.webp" alt="Sous la tour. Aire de lancement de Pad 2 et tranchée de flammes blindée, vues de dessus." width="815"></a>
</div>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## Ouvrir dans Blender

1. **[Téléchargez Ship42-Pad2-refined.glb](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb)**.
2. Dans Blender, choisissez **File → Import → glTF 2.0 (.glb/.gltf)**.
3. Servez-vous de l’Outliner pour inspecter ou modifier le vaisseau, les deux bras de capture et leur chariot, la tour, l’aire de lancement et la tranchée de flammes.

### Ce que vous trouverez dans l’Outliner

| Groupe principal | Contenu |
|:--|:--|
| `catch_arms` | Les bras de capture gauche et droit : poutres principales, rails de capture, passerelles, garde-corps, éléments du chariot et sabots de contact |
| `CTRL \| Ship 42 flight transform` → `starship` | Ship 42 : peau en acier inoxydable, volets articulés avec tuiles, marquages de la coque et patins de capture |
| `launch_tower` | La tour : montants d’angle, rails du chariot, plateforme sommitale, local des machines et garde-corps |
| `Pad 2 \| …` (8 groupes) | L’aire de lancement avec son ouverture traversante, parois de tranchée et piliers de la table, flancs blindés, double sortie avec diviseur central, logements de maintien, réseaux et rebords |

> [!NOTE]
> La géométrie a été reconstruite à partir de références visuelles, et les dimensions sont estimées d’après les images. C’est un regard fidèle sur la scène, pas un plan d’ingénierie.

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## Comment il a été réalisé

**Créé avec Hi3D.** Le modèle initial et le rendu préliminaire ont été réalisés à partir d’images de référence dans Hi3D. L’affinage des maillages, l’animation, l’éclairage et le rendu final ont été faits dans Blender. Il s’agit d’une reconstruction indépendante. [Images originales de la caméra de la tour de SpaceX](https://x.com/SpaceX/status/2122814338893332591)

| Étape | Ce qui a été fait |
|:-:|:--|
| **1** | Les images de référence passent dans Hi3D, qui produit le modèle initial et un rendu préliminaire |
| **2** | Dans Blender, les maillages sont affinés : tour, bras de capture, vaisseau, aire de lancement et tranchée de flammes |
| **3** | Le mouvement de caméra en plan-séquence, l’éclairage et le rendu final sont construits dans Blender |
| **4** | La scène est exportée dans la pose de capture en glTF 2.0 binaire |

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## Licence et attribution

La géométrie et les matériaux originaux de cette reconstruction sont publiés sous **CC BY 4.0**. Vous pouvez les partager et les adapter, y compris à des fins commerciales, en citant **Jay1023CN**, en donnant un lien vers le projet et la licence, et en indiquant les modifications apportées. [Texte de la licence](LICENSE)

Mention d’attribution à copier :

```text
Ship 42 / Pad 2 Reconstruction by Jay1023CN (https://github.com/Jay1023CN/ship42-pad2-reconstruction), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Created with Hi3D. Modifications : <décrivez les vôtres, ou « aucune »>.
```

Les noms, marquages, photos de référence, images et sons de tiers ne sont pas couverts par cette licence.

<div align="center">

[English](README.en.md) · [简体中文](README.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md)

<sub>Ship 42 / Pad 2 Reconstruction par Jay1023CN · [Projet](https://github.com/Jay1023CN/ship42-pad2-reconstruction) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Created with Hi3D</sub>

</div>
