<div align="center">

<img src="docs/assets/readme/banner.svg" width="100%" alt="Ship 42 타워 캐치. 스타십 15차 비행, Starbase Pad 2의 캐치를 원테이크로 재구성한 3D 작업">

<a href="https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb"><img src="docs/assets/readme/ko/download.png" alt="GLB 다운로드 · 35.9 MB · CC BY 4.0" width="260"></a>
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/ko/watch.png" alt="17초 원테이크 영상 보기" width="260"></a>
<a href="#blender에서-열기"><img src="docs/assets/readme/ko/open.png" alt="Blender에서 열기 · 가져오기 방법 보기" width="260"></a>

<img src="docs/assets/readme/badges/cc-by-4.0.png" alt="CC BY 4.0" width="90" height="28">
<img src="docs/assets/readme/badges/gltf-2.0.png" alt="glTF 2.0" width="83" height="28">
<img src="docs/assets/readme/badges/size-35.9mb.png" alt="35.9 MB" width="78" height="28">
<img src="docs/assets/readme/badges/blender.png" alt="Blender" width="105" height="28">
<img src="docs/assets/readme/badges/hi3d.png" alt="Hi3D" width="58" height="28">

[English](README.en.md) · [简体中文](README.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

<sub>[릴리스 노트](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest) · [라이선스](#라이선스와-출처-표기)</sub>

</div>

> **Ship 42의 타워 캐치를 원테이크로 다시 만들었습니다.**
>
> 최종 접근과 엔진 정지, 그리고 Starbase Pad 2의 캐치 암에 붙잡히는 순간까지 끊김 없는 카메라로 따라갑니다. 함께 공개한 GLB는 캐치 순간에 멈춰 있어, Blender에서 원하는 각도로 둘러볼 수 있습니다.

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 한눈에 보기

<table>
<tr><td nowrap>🎬 <b>영상</b></td><td>17초, 원테이크(<a href="https://x.com/AYJ1813835/status/2127681112331911260">X에서 보기</a>)</td></tr>
<tr><td nowrap>📦 <b>모델</b></td><td>glTF 2.0 바이너리(<code>.glb</code>), <b>35.9 MB</b>, Blender에서 내보냄</td></tr>
<tr><td nowrap>🧱 <b>지오메트리</b></td><td>약 <b>78만 6천 개 삼각형</b>, 메시 341개, 머티리얼 46개</td></tr>
<tr><td nowrap>🧍 <b>포즈</b></td><td>정지 상태, 캐치 순간에 고정. 애니메이션과 내장 텍스처 없음</td></tr>
<tr><td nowrap>🪪 <b>라이선스</b></td><td><a href="#라이선스와-출처-표기">CC BY 4.0</a>. 출처를 밝히면 상업적 이용을 포함해 공유·변형 가능</td></tr>
<tr><td nowrap>🛠️ <b>도구</b></td><td>초기 모델은 Hi3D, 다듬기·애니메이션·조명·렌더링은 Blender</td></tr>
</table>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 완성 영상에서 모델까지

<div align="center">
<a href="https://x.com/AYJ1813835/status/2127681112331911260"><img src="docs/assets/readme/ko/final-render.webp" alt="최종 장면. Blender 렌더에서 캐치 암에 안긴 Ship 42." width="405"></a>
<a href="docs/assets/catch-arm-geometry.webp"><img src="docs/assets/readme/ko/clay-model.webp" alt="클레이 뷰. 타워, 캐치 암, 선체의 형상을 단순한 머티리얼로 표시." width="405"></a>
</div>

클레이 뷰에서는 암과 선체가 맞닿는 부분을 더 쉽게 알아볼 수 있습니다. 아래 발사대 뷰에서는 중앙 개구부와 장갑으로 덮인 화염 도랑의 경사면이 보입니다.

<div align="center">
<a href="docs/assets/pad2-launch-deck.webp"><img src="docs/assets/readme/ko/launch-deck.webp" alt="타워 아래. 위에서 내려다본 Pad 2 발사대와 장갑 화염 도랑." width="815"></a>
</div>

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## Blender에서 열기

1. **[Ship42-Pad2-refined.glb 다운로드](https://github.com/Jay1023CN/ship42-pad2-reconstruction/releases/latest/download/Ship42-Pad2-refined.glb)**.
2. Blender에서 **File → Import → glTF 2.0 (.glb/.gltf)** 을 선택합니다.
3. 아웃라이너에서 선체, 좌우 캐치 암과 캐리지, 타워, 발사대, 화염 도랑을 따로 살펴보고 편집할 수 있습니다.

### 아웃라이너에서 볼 수 있는 것

| 최상위 그룹 | 내용 |
|:--|:--|
| `catch_arms` | 좌우 캐치 암: 메인 트러스, 캐치 트랙, 보행 플레이트, 난간, 캐리지 부품, 접촉 슈 |
| `CTRL \| Ship 42 flight transform` → `starship` | Ship 42 선체: 스테인리스 외판, 타일이 붙은 힌지식 플랩, 선체 마킹, 캐치 패드 |
| `launch_tower` | 타워: 모서리 기둥, 캐리지 레일, 상단 데크, 정상부 기계실, 데크 난간 |
| `Pad 2 \| …` (8개 그룹) | 개구부가 있는 발사대, 도랑 벽과 테이블 기둥, 장갑 도랑 측벽, 두 개의 출구와 중앙 분류기, 홀드다운 하우징, 배관, 가장자리 덮개 |

> [!NOTE]
> 지오메트리는 참고 이미지를 바탕으로 재구성했으며, 치수는 이미지에서 추정한 값입니다. 장면을 충실히 보여 주는 작업이지 설계 도면이 아닙니다.

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 제작 과정

**Created with Hi3D.** 초기 모델과 초안 렌더는 참고 이미지를 바탕으로 Hi3D에서 만들었습니다. 메시 다듬기, 애니메이션, 조명, 최종 렌더링은 Blender에서 진행했습니다. 독립적으로 재구성한 작업입니다. [SpaceX 타워 카메라 원본 영상](https://x.com/SpaceX/status/2122814338893332591)

| 단계 | 내용 |
|:-:|:--|
| **1** | 참고 이미지를 Hi3D에 넣어 초기 모델과 초안 렌더 생성 |
| **2** | Blender에서 메시 다듬기: 타워, 캐치 암, 선체, 발사대, 화염 도랑 |
| **3** | Blender에서 원테이크 카메라 워크, 조명, 최종 렌더링 제작 |
| **4** | 캐치 순간에 고정한 장면을 glTF 2.0 바이너리로 내보내기 |

<p align="center"><img src="docs/assets/readme/divider.png" width="360" alt=""></p>

## 라이선스와 출처 표기

원본 재구성 지오메트리와 머티리얼은 **CC BY 4.0** 으로 제공됩니다. **Jay1023CN** 을 밝히고, 프로젝트와 라이선스 링크를 붙이고, 변경 사항을 표시하면 상업적 이용을 포함해 공유하고 변형할 수 있습니다. [라이선스 전문](LICENSE)

그대로 복사해 쓸 수 있는 출처 표기:

```text
Ship 42 / Pad 2 Reconstruction by Jay1023CN (https://github.com/Jay1023CN/ship42-pad2-reconstruction), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Created with Hi3D. 변경 사항: <직접 변경한 내용, 없으면 "없음">.
```

제3자의 명칭, 표식, 참고 사진, 영상, 음원은 이 라이선스의 적용 대상이 아닙니다.

<div align="center">

[English](README.en.md) · [简体中文](README.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

<sub>Ship 42 / Pad 2 Reconstruction by Jay1023CN · [프로젝트](https://github.com/Jay1023CN/ship42-pad2-reconstruction) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Created with Hi3D</sub>

</div>
