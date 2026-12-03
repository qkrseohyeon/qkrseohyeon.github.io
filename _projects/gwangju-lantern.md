---
title: "광주의 등: 소망의 불빛"
title_en: "Lanterns of Gwangju: Light of Wishes"
key: gwangju-lantern
order: 3
kind: 미디어파사드, 비엔날레 미디어파사드 공모전 제출작
year: 2026
format: ultrawide
surface: 파사드 3면 7680 × 1440
context: 비엔날레 미디어파사드 공모전 제출작
summary: 빛고을 관등회를 모티브로, 소망을 담은 연등이 광주를 밝히는 모습을 건물 세 면에 이어지는 하나의 풍경으로 만든 미디어파사드.

cover: /assets/works/gwangju-lantern/still-02.jpg
cover_ratio: "7680 / 1440"
cover_alt: 파사드 세 면에 걸쳐 형형색색의 연등 행렬이 원근감 있게 늘어선 장면.
hero: /assets/works/gwangju-lantern/hero.jpg
hero_alt: 밤하늘 아래 건물 두 면에 투사된 광주의 등. 한쪽 면에서는 빛줄기가 퍼지고, 다른 면에는 매화와 새가 그려진 화조도가 떠 있다.

specs:
  - label: 형태
    value: 개인 프로젝트 (100%)
  - label: 기간
    value: 2026. 11 (2주)
  - label: 규격
    value: 7680 × 1440 px
  - label: 길이
    value: 3분
tools: [Unreal Engine, TouchDesigner, Blender, HiggsField, Premiere Pro, Claude MCP]

video:
  id: IxwnAurTOB8
  poster: /assets/works/gwangju-lantern/still-01.jpg

stills:
  columns: 1
  images:
    - /assets/works/gwangju-lantern/still-01.jpg
    - /assets/works/gwangju-lantern/still-02.jpg
    - /assets/works/gwangju-lantern/still-03.jpg
    - /assets/works/gwangju-lantern/still-04.jpg
    - /assets/works/gwangju-lantern/still-05.jpg
    - /assets/works/gwangju-lantern/still-06.jpg
  caption: |
    따뜻하고 부드럽게 빛나는 연등 빛을 블러 효과와 원의 패턴으로 표현해 희망찬 소망의 빛을 나타냈습니다.

    무등산과 관등회 연등 행진 루트의 장소를 반영해 광주의 상징을 담았습니다.

sections:
  - title: AI-Assisted Shader Development
    subtitle: GLSL 기반 2D 시각 효과 구현 및 파라미터 제어 환경 구축
    layout: split
    figures_layout: stack
    figures:
      - src: /assets/works/gwangju-lantern/shader-pill.jpg
        caption: Pill 형태로 광주의 주요 장소를 표현한 장면. 크기, 밀도, 색감 등을 조절할 수 있습니다.
      - src: /assets/works/gwangju-lantern/shader-circle.jpg
        caption: 작은 원들이 점점 큰 원(빛)으로 합쳐지는 장면. 타이밍에 관한 파라미터를 구축했습니다.
    problem: |
      부드러운 원형 패턴으로 전환되는 효과와 Pill 형태의 도형으로 광주 풍경을 표현하기 위해 Claude MCP와 TouchDesigner를 연동해 GLSL 기반 시각 효과를 제작했지만, 도형의 크기·색상·위치·타이밍 등 세부 수정마다 AI에 새로운 지시를 입력해야 하는 비효율이 있었습니다.
    solution: |
      반복적인 수정 과정을 개선하기 위해 주요 설정값을 TouchDesigner의 커스텀 파라미터로 구성하고, 슬라이더로 패턴의 형태와 움직임을 직접 조정할 수 있도록 구현했습니다.
    result: |
      패턴의 크기, 밀도, 색감 등 주요 요소를 슬라이더로 제어해 다양한 시각적 표현을 빠르게 테스트하고, 장면의 변화에 맞춰 효과를 유연하게 수정할 수 있게 되었습니다.

  - title: Layer-Based Compositing
    subtitle: 레이어 분리 및 합성을 통한 화면 간 시각적 연속성 구현
    layout: split
    figures_layout: stack
    figures:
      - src: /assets/works/gwangju-lantern/layer-painting.jpg
        caption: 화조도 영상 레이어
      - src: /assets/works/gwangju-lantern/layer-petals.jpg
        caption: 매화 꽃잎 레이어
      - src: /assets/works/gwangju-lantern/layer-fog.jpg
        caption: 안개 레이어
      - src: /assets/works/gwangju-lantern/layer-final.jpg
        caption: 최종 합성 화면
    problem: |
      파사드의 세 면 중 'ㄱ'자로 연결된 건물의 2, 3면을 하나의 제등으로 표현하고자 했지만, 두 면을 합친 5114 × 1440 이상의 해상도와 비율로는 AI 영상을 생성하기 어려웠습니다.

      그래서 영상을 2, 3면 각각 나눠 생성해야 했고, 화면 전체를 가로지르는 매화 꽃잎과 안개의 움직임을 자연스럽게 잇기 위한 별도의 합성 작업이 필요했습니다.
    solution: |
      화조도 영상을 2, 3면 각각 생성하되, 화면 간 움직임이 어긋나지 않도록 화면을 가로지르는 매화 꽃잎과 안개 효과는 빼고 생성했습니다.

      이후 매화 꽃잎 소스를 따로 생성하고, TouchDesigner에서 꽃잎이 흩날리는 움직임과 안개 효과를 구현해 두 영상 위에 합성했습니다.
    result: |
      AI로 한 번에 생성하기 어려운 비율의 영상을 레이어별로 나눠 제작하고 합성해, 건물의 2, 3면이 하나의 화면처럼 자연스럽게 이어지도록 연출했습니다.
---

광주에서 매년 열리는 빛고을 관등회를 모티브로, 소망을 담은 연등이 광주를 밝게 빛내는 모습을 미디어아트로 제작했습니다.

건물의 세 면을 개별 화면이 아닌 하나로 이어진 풍경으로 구성하고, 연등에서 시작된 빛이 공간 전체로 퍼져 나가며 시민들의 소망과 희망이 하나로 연결되는 모습을 연출했습니다.
