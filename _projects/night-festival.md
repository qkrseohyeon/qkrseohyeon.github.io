---
title: 밤의 축제
title_en: Night Festival
key: night-festival
order: 1
kind: 미디어파사드, 화성미디어페스티벌 공연
year: 2026
format: wide
surface: 투사면 1840 × 518
context: 화성미디어페스티벌 2026 HCF 미디어아트쇼 공연, 화성 예술의전당 야외공연장
summary: 빛이 어두운 숲을 깨우며 축제를 여는 미디어파사드. 꽃이 오케스트라 음악에 맞춰 춤추며 흩어집니다.

cover: /assets/works/night-festival/cover.jpg
cover_ratio: "1840 / 518"
cover_alt: 투사면 비율로 담은 밤의 축제 장면. 달리아와 해바라기가 화면 가득 피어 있다.
hero: /assets/works/night-festival/hero.jpg
hero_alt: 화성 예술의전당 야외공연장 건물에 투사된 밤의 축제. 무대 벽면 전체가 꽃으로 덮여 있다.

specs:
  - label: 형태
    value: 개인 프로젝트 (100%)
  - label: 기간
    value: 2026. 10 (1개월)
  - label: 규격
    value: 1840 × 518 (투사 영역 해상도)
  - label: 길이
    value: 3분
tools: [Unreal Engine, TouchDesigner, Blender, HiggsField, Premiere Pro]

video:
  id: WJg9xdre450
  poster: /assets/works/night-festival/still-06.jpg

stills:
  columns: 3
  images:
    - /assets/works/night-festival/still-01.jpg
    - /assets/works/night-festival/still-02.jpg
    - /assets/works/night-festival/still-03.jpg
    - /assets/works/night-festival/still-04.jpg
    - /assets/works/night-festival/still-05.jpg
    - /assets/works/night-festival/still-06.jpg
    - /assets/works/night-festival/still-07.jpg
    - /assets/works/night-festival/still-08.jpg
    - /assets/works/night-festival/still-09.jpg
    - /assets/works/night-festival/still-10.jpg
    - /assets/works/night-festival/still-11.jpg
  caption: |
    어린이부터 어른까지 어렵지 않게 관람할 수 있으면서 화려함으로 시선을 사로잡을 수 있도록 파티클과 꽃을 메인으로 제작했습니다.

    오케스트라 리듬에 맞춰 꽃의 움직임을 다채롭게 연출해 보는 재미를 더하고, 빔프로젝터 투사에서도 선명하게 보이도록 채도 높은 색감을 사용했습니다.

sections:
  - title: Image to Particle
    subtitle: 가을 꽃 만개 후 파티클 분해
    layout: split
    figures_layout: stack
    figures:
      - src: /assets/works/night-festival/particle-01.jpg
        caption: AI 생성 장면
      - src: /assets/works/night-festival/particle-02.jpg
      - src: /assets/works/night-festival/particle-03.jpg
      - src: /assets/works/night-festival/particle-04.jpg
        caption: TD의 POP을 이용해 파티클 입자로 전환
      - src: /assets/works/night-festival/particle-network.jpg
        caption: TouchDesigner 네트워크
    problem: |
      가을꽃이 만개한 뒤 입자로 분해되는 장면을 연결해야 했지만, AI로 생성한 영상에는 입체적인 파티클 움직임을 구현하기 위한 깊이 정보가 없다는 제약이 있었습니다.
    solution: |
      TouchDesigner의 POP을 활용해 영상의 R 채널 값을 포인트의 Z축 위치에 매핑해 입체적인 공간을 만들고, RGBA 정보를 파티클 색상으로 적용해 원본 영상의 색감을 유지하면서 자연스럽게 분해되도록 했습니다.

      이후 Noise와 Feedback을 적용해 입자가 자유롭게 흩어지는 움직임을 연출했습니다.
    result: |
      2D 영상 데이터를 입체적인 파티클로 변환해, 꽃이 만개한 장면에서 자연스럽게 분해되는 장면 전환을 구현했습니다.

  - title: Spline-Based Motion Control
    subtitle: 파티클 경로 설계
    layout: split
    figures_layout: stack
    figures:
      - src: /assets/works/night-festival/spline.jpg
        caption: Sequencer에서 Spline의 Progress 키프레임으로 타이밍 제어
    problem: |
      장면 연출 특성상 빛 입자가 건물의 외곽 영역을 벗어나지 않고 이동해야 했기 때문에, 제한된 공간 안에서 복잡한 곡선 경로를 정밀하게 설계하고 제어할 방법이 필요했습니다.
    solution: |
      TouchDesigner의 Line POP은 파라미터로 곡선을 구성하는 반면, Unreal Engine의 Spline은 뷰포트에서 제어점을 직접 배치하고 수정할 수 있어 경로 설계에 적합하다고 판단했습니다.

      Spline으로 건물 외곽 영역에 맞춰 이동 경로를 설계하고, Cloner로 생성한 파티클 입자가 그 경로를 따라 움직이도록 구성했습니다.

      이후 Sequencer에서 Progress 파라미터를 조정해 음악에 맞춰 이동 타이밍을 제어했습니다.
    result: |
      건물의 외곽 영역을 벗어나지 않으면서도 공간을 입체적으로 활용한 역동적인 빛 입자를 연출했습니다.

      음악의 흐름에 맞춘 빛 입자의 움직임으로 시청각적 연결성과 장면의 리듬감을 강화했습니다.
---

화성시문화관광재단 2026 공공공간 미디어아트 MAP의 교육 수료작으로, 화성미디어페스티벌에서 공연한 미디어아트입니다.

빛이 어두운 숲을 깨우면서 축제를 연다는 콘셉트로, 꽃이 오케스트라 음악에 맞춰 춤추며 흩어지는 과정을 담았습니다.
