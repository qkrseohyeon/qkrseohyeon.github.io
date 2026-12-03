---
layout: page
title: 소개
lead: 미디어파사드와 인터랙티브 아트를 만드는 박서현입니다. 건물의 벽면과 관객의 몸짓을 화면 삼아, 빛과 움직임으로 공간의 분위기를 바꾸는 작업을 합니다.
---

TouchDesigner로 센서와 영상 데이터를 실시간으로 다루고, Unreal Engine으로 입체적인 장면과 렌더링을 만듭니다. AI로 생성한 영상도 그대로 쓰기보다 파티클, 셰이더, 레이어 합성으로 다시 가공해 공간에 맞는 화면으로 완성합니다.

## 활동

<ol class="timeline">
  <li><time>2026. 11</time><span>비엔날레 미디어파사드 공모전 제출, <a href="{{ '/works/gwangju-lantern/' | relative_url }}">광주의 등: 소망의 불빛</a></span></li>
  <li><time>2026. 10</time><span>화성미디어페스티벌 2026 HCF 미디어아트쇼 공연, <a href="{{ '/works/night-festival/' | relative_url }}">밤의 축제</a> (화성 예술의전당 야외공연장)</span></li>
  <li><time>2026</time><span>화성시문화관광재단 2026 공공공간 미디어아트 MAP 교육 수료</span></li>
  <li><time>2026</time><span><a href="{{ '/works/jeong/' | relative_url }}">静 (정)</a> 디벨롭 작업, Media Pipe × Unreal Engine</span></li>
  <li><time>2026</time><span>Kyoto Seika University 졸업 작품, <a href="{{ '/works/jeong/' | relative_url }}">静 (정)</a></span></li>
</ol>

## 다루는 도구

| 분야 | 도구 |
| --- | --- |
| 실시간 인터랙션 | TouchDesigner, Kinect V2, Media Pipe, OSC |
| 3D와 렌더링 | Unreal Engine, Blender |
| 영상 생성과 편집 | HiggsField, Premiere Pro |
| 셰이더 | GLSL (Claude MCP 연동) |

## 연락

{% include contact.html %}
{% if site.contact.email == "" and site.contact.instagram == "" and site.contact.youtube == "" and site.contact.github == "" %}
<p class="empty-note">연락처는 <code>_config.yml</code>의 <code>contact</code> 항목에 적으면 이곳과 페이지 아래에 표시됩니다.</p>
{% endif %}
