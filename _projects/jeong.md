---
title: 静 (정)
title_en: Stillness
key: jeong
order: 2
kind: 인터랙티브 아트, Kyoto Seika University 졸업 작품
year: 2026
format: portrait
surface: 65인치 세로 모니터
context: 2026 Kyoto Seika University 졸업 작품
summary: 화면 앞 의자에 가만히 앉아 있으면 관객이 점차 돌이 되어 가는, 정지와 명상을 주제로 한 인터랙티브 아트.

cover: /assets/works/jeong/hero.jpg
cover_ratio: "920 / 1207"
cover_alt: 어두운 전시장의 세로 모니터 속에서 꽃과 풀이 자란 돌 형상이 빛나고, 관객이 그 앞에 앉아 있다.
hero: /assets/works/jeong/hero.jpg
hero_alt: 어두운 전시장의 세로 모니터 속에서 꽃과 풀이 자란 돌 형상이 빛나고, 관객이 그 앞에 앉아 있다.
hero_layout: portrait

specs:
  - label: 형태
    value: 개인 프로젝트 (100%)
  - label: 기간
    value: 2025. 11 ~ 2026. 01 (3개월)
  - label: 분류
    value: 인터랙티브 아트
  - label: 출력
    value: 65인치 모니터
tools: [TouchDesigner, Kinect V2]

video:
  id: _3EegWQqJM8

sections:
  - title: 전시 구조
    subtitle: 의자, Kinect 센서, 65인치 모니터, 스피커
    figures_layout: single
    figures:
      - src: /assets/works/jeong/exhibit.jpg
        alt: 전시 구조도. 관객이 의자에 앉아 세로 모니터를 바라보고, Kinect 센서와 스피커가 TouchDesigner를 실행하는 PC에 연결되어 있다.
        caption: 왼쪽은 전시 구조, 오른쪽은 사용 장치와 연결 구성입니다.
    text: |
      의자에 앉는 순간, 화면 속 관객의 모습이 돌로 변하며 체험이 시작됩니다. 관객이 의자에 오래 앉아 있을수록 돌 위로 파티클, 잔디, 꽃 등이 시간차를 두고 등장하며 체험에 대한 몰입을 유도합니다.

  - title: Kinect 기반 인터랙션 플로우차트
    subtitle: 정지 상태 유지 시간에 따라 달라지는 연출
    figures_layout: single
    figures:
      - src: /assets/works/jeong/flowchart.jpg
        alt: "인터랙션 플로우차트. Kinect V2에서 관절 데이터를 받아 엉덩이 관절이 의자 위에 있고 움직임이 없으면(값 변화 0.5 이하) 관객 모습이 돌로 변하며 명상 음악이 재생된다. 10초 이상 정지하면 반딧불이 파티클, 30초 이상 정지하면 바위 위로 풀과 꽃이 피어난다. 움직이면 기본 화면으로 돌아간다."
        caption: 이미지를 누르면 크게 볼 수 있습니다.
    text: |
      Kinect로 관객의 위치와 움직임을 감지하고, 상태에 따라 시각·청각 콘텐츠를 제어합니다. 명상이라는 주제에 맞춰 정지 상태를 유지한 시간에 따라 보이는 시각적 연출이 달라지도록 구현했습니다.

  - title: Kinect 데이터 처리 및 3D 렌더링 구조 개선
    subtitle: 트러블슈팅
    problem: |
      - 체험자가 가만히 앉아 있어도 Kinect 관절 좌표의 미세한 변화 때문에 움직임이 감지되는 문제
      - 고정된 크기의 돌을 사용해 체험자의 실제 신체 크기가 시각적으로 반영되지 않아 몰입감이 떨어지는 문제
      - TouchDesigner만으로 자연물을 사실적인 3D 그래픽으로 표현하는 데 따른 제작상의 한계
    solution: |
      - **움직임 판별 로직 개선**: Kinect의 Hip 좌표 변화량에 임계값을 적용해 미세한 좌표 흔들림을 실제 움직임과 구분하도록 수정
      - **체험자별 오브젝트 크기 조절**: Kinect에서 얻은 머리 위치 데이터를 기준으로 돌의 크기를 결정하는 로직 추가
      - **3D 렌더링 구조 개선**: 이후 디벨롭 작업에서 TouchDesigner의 실시간 데이터 처리와 Unreal Engine의 3D 렌더링을 분리하는 방식으로 시스템 테스트 진행
    result: |
      - Kinect 센서의 미세한 좌표 변화로 생기던 불필요한 움직임 감지를 줄여 정지 상태 판별의 안정성 개선
      - 체험자의 신체 정보에 따라 돌의 크기가 달라지도록 구성해 개인별 특성을 반영한 인터랙션 구현
      - Unreal Engine을 활용한 3D 렌더링 구조를 테스트해 실시간 인터랙션과 사실적인 자연물 표현을 결합할 수 있는 제작 방향 검토

  - chapter: true
    title: 静 (정) 디벨롭 작업
    subtitle: Media Pipe × Unreal Engine 활용
    video:
      id: SIfC4ac2_o0
      poster: /assets/works/jeong/develop.jpg
      vertical: true
    text: |
      정적이었던 静(정)의 인터랙션을 동적으로 확장한 디벨롭 작업입니다. TouchDesigner에서 Media Pipe의 손동작 데이터를 수집하고, OSC 통신으로 Unreal Engine에 전달했습니다.

      전달받은 손동작 데이터에 따라 돌의 파괴와 복구가 반복되고, 그 과정에서 식물이 자라나는 인터랙티브 콘텐츠입니다.
    specs:
      - label: 형태
        value: 개인 프로젝트 (100%)
      - label: 연도
        value: "2026"
      - label: 분류
        value: 인터랙티브 아트
    tools: [Unreal Engine, Media Pipe]

  - title: 인터랙션 시스템 구조
    subtitle: 데이터 처리는 TouchDesigner, 실시간 렌더링은 Unreal Engine
    figures_layout: single
    figures:
      - src: /assets/works/jeong/system.jpg
        alt: "시스템 구조도. 웹캠 앞 손동작에서 hand1 주먹 상태(make_fist), hand1 상하 이동(hand_z), hand2 pinch 회전값(rotate_trigger)을 TouchDesigner에서 계산해 OSC로 보내고, Unreal Engine 블루프린트가 돌 파괴 시퀀스 재생·역재생, 식물 성장·사라짐, 돌 360도 회전을 실행한다."
        caption: 이미지를 누르면 크게 볼 수 있습니다.
    text: |
      TouchDesigner에서 데이터 처리와 실시간 렌더링을 모두 처리하던 기존 시스템에서, Media Pipe 데이터 처리와 실시간 렌더링을 각각 TouchDesigner와 Unreal Engine으로 분리한 인터랙션 시스템을 구현했습니다.

  - title: OSC 신호 중복 실행 및 수신 중단 문제 해결
    subtitle: 트러블슈팅
    note: unreal-osc
    problem: |
      - TouchDesigner에서 전송한 OSC 신호가 초당 수십 회 반복 수신되면서 같은 인터랙션이 중복 실행되는 문제
      - 콘텐츠 실행 초기에는 OSC 신호가 정상적으로 수신되었으나, 일정 시간이 지나면 신호 수신이 중단되는 문제
    solution: |
      **1. 인터랙션 중복 실행 방지**

      OSC 신호를 받을 때마다 인터랙션이 실행되는 문제를 해결하기 위해, Unreal Engine의 Do Once 노드로 같은 신호가 반복 수신되더라도 인터랙션이 한 번만 실행되도록 제한했습니다. 신호가 바뀌면 Reset해 다음 인터랙션을 실행할 수 있도록 로직을 구성했습니다.

      **2. OSC 수신 안정성 개선**

      Create OSC Server 노드에서 생성한 서버 객체가 참조되지 않아 Garbage Collection 대상이 되는 문제를 확인했습니다. Return Value를 멤버 변수에 저장해, 블루프린트 실행 중 서버 객체에 대한 참조가 유지되도록 수정했습니다.
    result: |
      - 반복 수신되는 OSC 신호로 인한 인터랙션 중복 실행을 막고, 신호 변화에 따라 인터랙션이 정상 동작하도록 구현
      - OSC Server 객체의 참조를 유지해 실행 중 발생하던 신호 수신 중단 문제 해결
      - OSC 통신과 인터랙션 실행 로직의 안정성을 높여 지속적인 사용자 입력에 대응할 수 있는 시스템 구현
---

정지와 명상을 주제로 한 인터랙티브 아트 작품입니다. 관객이 화면 앞의 의자에 가만히 앉아 있으면 점차 '돌'이 되어 가며 다양한 시각적 효과를 체험할 수 있도록 제작했습니다.
