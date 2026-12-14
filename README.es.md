<div align="center">

<img src="docs/assets/readme/banner.svg" width="100%" alt="Ship 42, captura en la torre. Reconstrucción 3D en un solo plano del vuelo 15 en Starbase Pad 2">

<a href="https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb"><img src="docs/assets/readme/es/download.png" alt="Descargar GLB · 35.9 MB · CC BY 4.0" width="260"></a>
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/es/watch.png" alt="Ver el corto de 17 segundos en un solo plano" width="260"></a>
<a href="#abrir-en-blender"><img src="docs/assets/readme/es/open.png" alt="Abrir en Blender · importar e inspeccionar la geometría" width="260"></a>

<img src="docs/assets/readme/badges/cc-by-4.0.png" alt="CC BY 4.0" width="90" height="28">
<img src="docs/assets/readme/badges/gltf-2.0.png" alt="glTF 2.0" width="83" height="28">
<img src="docs/assets/readme/badges/size-35.9mb.png" alt="35.9 MB" width="78" height="28">
<img src="docs/assets/readme/badges/blender.png" alt="Blender" width="105" height="28">
<img src="docs/assets/readme/badges/hi3d.png" alt="Hi3D" width="58" height="28">

[English](README.en.md) · [简体中文](README.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md)

<sub>[Notas de la versión](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest) · [Licencia](#licencia-y-atribución)</sub>

</div>

> **La captura de Ship 42 en la torre, reconstruida en un solo plano.**
>
> Sigue a la nave durante la aproximación final, el apagado de motores y la captura en Starbase Pad 2. El GLB incluido congela la escena en el instante de la captura para que puedas recorrerla en Blender.

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## De un vistazo

<table>
<tr><td nowrap>🎬 <b>Película</b></td><td>17 segundos, un solo plano continuo (<a href="https://x.com/AYJ1813835/status/2127681112331911260">ver en X</a>)</td></tr>
<tr><td nowrap>📦 <b>Modelo</b></td><td>glTF 2.0 binario (<code>.glb</code>), <b>35.9 MB</b>, exportado desde Blender</td></tr>
<tr><td nowrap>🧱 <b>Geometría</b></td><td>Unos <b>786 mil triángulos</b> en 341 mallas, con 46 materiales</td></tr>
<tr><td nowrap>🧍 <b>Pose</b></td><td>Estática, congelada en el momento de la captura. Sin animación ni texturas incrustadas</td></tr>
<tr><td nowrap>🪪 <b>Licencia</b></td><td><a href="#licencia-y-atribución">CC BY 4.0</a>. Comparte y adapta, incluso con fines comerciales, citando la autoría</td></tr>
<tr><td nowrap>🛠️ <b>Herramientas</b></td><td>Hi3D para el modelo inicial; Blender para el refinado, la animación, la iluminación y el render</td></tr>
</table>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## Del render al modelo

<div align="center">
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/es/final-render.webp" alt="El plano final. Ship 42 sujeta por los brazos de captura en el render de Blender." width="405"></a>
<a href="docs/assets/catch-arm-geometry.webp"><img src="docs/assets/readme/es/clay-model.webp" alt="Vista en arcilla. Geometría de la torre, los brazos de captura y la nave con materiales simplificados." width="405"></a>
</div>

La vista en arcilla permite ver mejor dónde se unen los brazos con la nave. La vista de la plataforma de lanzamiento, más abajo, muestra la abertura central y las pendientes blindadas de la trinchera de llamas.

<div align="center">
<a href="docs/assets/pad2-launch-deck.webp"><img src="docs/assets/readme/es/launch-deck.webp" alt="Bajo la torre. Plataforma de lanzamiento de Pad 2 y trinchera de llamas blindada, vistas desde arriba." width="815"></a>
</div>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## Abrir en Blender

1. **[Descarga Ship42-Pad2-refined.glb](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb)**.
2. En Blender, elige **File → Import → glTF 2.0 (.glb/.gltf)**.
3. Usa el Outliner para inspeccionar o editar la nave, los dos brazos de captura con su carro, la torre, la plataforma de lanzamiento y la trinchera de llamas.

### Qué encontrarás en el Outliner

| Grupo principal | Contenido |
|:--|:--|
| `catch_arms` | Los brazos de captura izquierdo y derecho: cerchas principales, carriles de captura, pasarelas, barandillas, conjuntos del carro y zapatas de contacto |
| `CTRL \| Ship 42 flight transform` → `starship` | Ship 42: casco de acero inoxidable, aletas articuladas con losetas, marcas del casco y apoyos de captura |
| `launch_tower` | La torre: montantes de esquina, carriles del carro, cubierta superior, caseta de maquinaria y barandillas |
| `Pad 2 \| …` (8 grupos) | La plataforma de lanzamiento con su abertura pasante, muros de la trinchera y pilares de la mesa, laterales blindados, doble salida con desviador central, alojamientos de anclaje, conductos y remates de borde |

> [!NOTE]
> La geometría se reconstruyó a partir de referencias visuales y las dimensiones se estimaron a partir de imágenes. Es una mirada fiel a la escena, no un plano de ingeniería.

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## Cómo se hizo

**Creado con Hi3D.** El modelo inicial y el render preliminar se hicieron a partir de imágenes de referencia en Hi3D. El refinado de las mallas, la animación, la iluminación y el render final se hicieron en Blender. Es una reconstrucción independiente. [Imágenes originales de la cámara de la torre de SpaceX](https://x.com/SpaceX/status/2122814338893332591)

| Paso | Qué se hizo |
|:-:|:--|
| **1** | Las imágenes de referencia entran en Hi3D, que genera el modelo inicial y un render preliminar |
| **2** | En Blender se refinan las mallas: torre, brazos de captura, nave, plataforma y trinchera de llamas |
| **3** | En Blender se construyen el movimiento de cámara en un solo plano, la iluminación y el render final |
| **4** | La escena se exporta en la pose de captura como glTF 2.0 binario |

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## Licencia y atribución

La geometría y los materiales originales de la reconstrucción están bajo **CC BY 4.0**. Puedes compartirlos y adaptarlos, incluso con fines comerciales, citando a **Jay1023CN**, enlazando el proyecto y la licencia e indicando los cambios que hagas. [Texto de la licencia](LICENSE)

Línea de atribución lista para copiar:

```text
Ship 42 / Pad 2 Reconstruction by Jay1023CN (https://github.com/Jay1023CN/ship42-pad2-reconstruction), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Created with Hi3D. Cambios: <describe los tuyos, o "ninguno">.
```

Los nombres, marcas, fotos de referencia, imágenes y audio de terceros quedan fuera del alcance de esta licencia.

<div align="center">

[English](README.en.md) · [简体中文](README.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md)

<sub>Ship 42 / Pad 2 Reconstruction por Jay1023CN · [Proyecto](https://github.com/Jay1023CN/ship42-pad2-reconstruction) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Created with Hi3D</sub>

</div>
