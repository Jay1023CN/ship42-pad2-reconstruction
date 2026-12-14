<div align="center">

<img src="docs/assets/readme/banner.svg" width="100%" alt="Ship 42 Turmfang. Eine 3D-Rekonstruktion von Flug 15 in Starbase Pad 2 in einer einzigen Einstellung">

<a href="https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb"><img src="docs/assets/readme/de/download.png" alt="GLB herunterladen · 35.9 MB · CC BY 4.0" width="260"></a>
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/de/watch.png" alt="Den 17-sekündigen Film in einer Einstellung ansehen" width="260"></a>
<a href="#in-blender-öffnen"><img src="docs/assets/readme/de/open.png" alt="In Blender öffnen · Geometrie importieren und prüfen" width="260"></a>

<img src="docs/assets/readme/badges/cc-by-4.0.png" alt="CC BY 4.0" width="90" height="28">
<img src="docs/assets/readme/badges/gltf-2.0.png" alt="glTF 2.0" width="83" height="28">
<img src="docs/assets/readme/badges/size-35.9mb.png" alt="35.9 MB" width="78" height="28">
<img src="docs/assets/readme/badges/blender.png" alt="Blender" width="105" height="28">
<img src="docs/assets/readme/badges/hi3d.png" alt="Hi3D" width="58" height="28">

[English](README.en.md) · [简体中文](README.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch**

<sub>[Versionshinweise](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest) · [Lizenz](#lizenz-und-namensnennung)</sub>

</div>

> **Der Turmfang von Ship 42, in einer einzigen Einstellung nachgebaut.**
>
> Die Kamera begleitet das Schiff durch den Endanflug und das Abschalten der Triebwerke bis zum Fang an Starbase Pad 2. Das beiliegende GLB hält die Szene im Moment des Fangs fest, sodass du sie in Blender von allen Seiten betrachten kannst.

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## Auf einen Blick

<table>
<tr><td nowrap>🎬 <b>Film</b></td><td>17 Sekunden, eine durchgehende Einstellung (<a href="https://x.com/AYJ1813835/status/2127681112331911260">auf X ansehen</a>)</td></tr>
<tr><td nowrap>📦 <b>Modell</b></td><td>glTF 2.0 Binary (<code>.glb</code>), <b>35.9 MB</b>, aus Blender exportiert</td></tr>
<tr><td nowrap>🧱 <b>Geometrie</b></td><td>Etwa <b>786 Tsd. Dreiecke</b> in 341 Meshes mit 46 Materialien</td></tr>
<tr><td nowrap>🧍 <b>Pose</b></td><td>Statisch, im Moment des Fangs eingefroren. Keine Animation, keine eingebetteten Texturen</td></tr>
<tr><td nowrap>🪪 <b>Lizenz</b></td><td><a href="#lizenz-und-namensnennung">CC BY 4.0</a>. Teilen und Bearbeiten, auch kommerziell, mit Namensnennung</td></tr>
<tr><td nowrap>🛠️ <b>Werkzeuge</b></td><td>Hi3D für das erste Modell; Blender für Feinarbeit, Animation, Beleuchtung und Rendering</td></tr>
</table>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## Vom Render zum Modell

<div align="center">
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/de/final-render.webp" alt="Die finale Einstellung. Ship 42 in den Fangarmen, im Blender-Render." width="405"></a>
<a href="docs/assets/catch-arm-geometry.webp"><img src="docs/assets/readme/de/clay-model.webp" alt="Die Clay-Ansicht. Geometrie von Turm, Fangarmen und Schiff mit vereinfachten Materialien." width="405"></a>
</div>

In der Clay-Ansicht sieht man leichter, wo die Arme das Schiff berühren. Die Ansicht des Startdecks unten zeigt die zentrale Öffnung und die gepanzerten Schrägen des Flammengrabens.

<div align="center">
<a href="docs/assets/pad2-launch-deck.webp"><img src="docs/assets/readme/de/launch-deck.webp" alt="Unter dem Turm. Das Startdeck von Pad 2 und der gepanzerte Flammengraben von oben." width="815"></a>
</div>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## In Blender öffnen

1. **[Ship42-Pad2-refined.glb herunterladen](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb)**.
2. Wähle in Blender **File → Import → glTF 2.0 (.glb/.gltf)**.
3. Im Outliner kannst du das Schiff, beide Fangarme samt Schlitten, den Turm, das Startdeck und den Flammengraben einzeln prüfen oder bearbeiten.

### Das findest du im Outliner

| Gruppe auf oberster Ebene | Inhalt |
|:--|:--|
| `catch_arms` | Der linke und der rechte Fangarm: Haupt-Fachwerke, Fangschienen, Laufroste, Geländer, Schlittenbaugruppen und Kontaktschuhe |
| `CTRL \| Ship 42 flight transform` → `starship` | Ship 42: Edelstahlhaut, Klappen mit Kacheln, Rumpfmarkierungen und Fangpads |
| `launch_tower` | Der Turm: Eckstützen, Schlittenschienen, oberes Deck, Maschinenhaus an der Spitze und Deckgeländer |
| `Pad 2 \| …` (8 Gruppen) | Das Startdeck mit durchgehender Öffnung, Grabenwände und Tischpfeiler, gepanzerte Grabenflanken, Doppelausgang mit Mittelteiler, Haltegehäuse, Leitungen und Randabdeckungen |

> [!NOTE]
> Die Geometrie wurde anhand visueller Referenzen rekonstruiert, die Maße sind aus Bildmaterial geschätzt. Sie ist ein getreuer Blick auf die Szene, keine technische Zeichnung.

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## So ist es entstanden

**Erstellt mit Hi3D.** Das erste Modell und der Entwurfs-Render entstanden aus Referenzbildern in Hi3D. Die Feinarbeit an den Meshes, die Animation, die Beleuchtung und das finale Rendering wurden in Blender erledigt. Es handelt sich um eine unabhängige Rekonstruktion. [Originalmaterial der SpaceX-Turmkamera](https://x.com/SpaceX/status/2122814338893332591)

| Schritt | Was geschah |
|:-:|:--|
| **1** | Referenzbilder gehen in Hi3D, das das erste Modell und einen Entwurfs-Render liefert |
| **2** | In Blender werden die Meshes verfeinert: Turm, Fangarme, Schiff, Startdeck und Flammengraben |
| **3** | Die durchgehende Kamerafahrt, die Beleuchtung und das finale Rendering entstehen in Blender |
| **4** | Die Szene wird in der Fangpose als glTF 2.0 Binary exportiert |

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## Lizenz und Namensnennung

Die originale Rekonstruktionsgeometrie und die Materialien stehen unter **CC BY 4.0**. Du darfst sie teilen und bearbeiten, auch kommerziell, wenn du **Jay1023CN** nennst, auf Projekt und Lizenz verlinkst und angibst, was du geändert hast. [Lizenztext](LICENSE)

Namensnennung zum Kopieren:

```text
Ship 42 / Pad 2 Reconstruction by Jay1023CN (https://github.com/Jay1023CN/ship42-pad2-reconstruction), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Created with Hi3D. Änderungen: <deine Änderungen beschreiben, oder „keine“>.
```

Namen, Markierungen, Referenzfotos, Filmmaterial und Audio Dritter fallen nicht unter diese Lizenz.

<div align="center">

[English](README.en.md) · [简体中文](README.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch**

<sub>Ship 42 / Pad 2 Reconstruction von Jay1023CN · [Projekt](https://github.com/Jay1023CN/ship42-pad2-reconstruction) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Created with Hi3D</sub>

</div>
