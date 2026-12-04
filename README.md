# 박서현 미디어아트 포트폴리오

GitHub Pages(Jekyll)로 운영하는 포트폴리오 사이트입니다.
PDF 포트폴리오(1920 × 1080 슬라이드 18장)의 배치와 사진을 그대로 웹으로 옮겼습니다.

- 첫 화면: 표지 → 목차(작품 썸네일) → Thank you. 썸네일을 누르면 그 작품 페이지로 이동합니다.
- 작품별 페이지: `https://아이디.github.io/works/작품이름/` (그 작품의 슬라이드만 + 이전·다음 작업)
- 화면 폭이 1000px보다 좁으면(휴대폰) 슬라이드가 위에서 아래로 읽는 세로 배치로 바뀝니다.
- 사진을 누르면 크게 보이고, 유튜브 주소를 누르면 사이트 안에서 영상이 열립니다.

```
_config.yml          사이트 이름, 주소, 연락처
_projects/           작품 슬라이드 (작품 1개 = 파일 1개)
_posts/              노트 글 (YYYY-MM-DD-제목.md)
about.md             소개 페이지
assets/works/        작품 이미지 (작품별 폴더)
assets/css/main.css  디자인 (색은 맨 위 :root 에서 변경)
_layouts/home.html   표지 · 목차 · Thank you 슬라이드
_includes            공통 조각 (보통은 수정할 필요 없음)
```

---

## 1. 처음 배포하기 (웹에서, 명령어 없이)

1. GitHub에 로그인하고 오른쪽 위 **+ → New repository**를 누릅니다.
2. Repository name을 **`아이디.github.io`** 로 적습니다. (예: 아이디가 `seohyeon-park`이면 `seohyeon-park.github.io`)
   **Public**을 선택하고 **Create repository**를 누릅니다.
3. 새 저장소 화면에서 **uploading an existing file** 링크를 누르고,
   이 폴더 안의 파일과 폴더를 **전부** 끌어다 놓습니다. (`_config.yml`, `_projects`, `assets` 등 밑줄로 시작하는 것도 모두)
   아래 **Commit changes**를 누릅니다.
4. 저장소의 **Settings → Pages**에서
   Source를 **Deploy from a branch**, Branch를 **main / (root)** 로 고르고 **Save**를 누릅니다.
5. 1~3분 뒤 `https://아이디.github.io` 에 사이트가 열립니다.
   진행 상황은 저장소의 **Actions** 탭에서 볼 수 있습니다. (초록색 체크면 완료)

`_config.yml`의 `url`은 내 주소(`https://아이디.github.io`)로 적어 두어야 카카오톡·인스타그램에 링크를 공유할 때 미리보기 이미지가 뜹니다.
올리기 전에 이 폴더의 `_config.yml`을 메모장 등으로 고쳐도 되고, 올린 뒤 GitHub에서 파일을 열어 연필 아이콘으로 고쳐도 됩니다.

> 저장소 이름을 `portfolio`처럼 다르게 지었다면 주소는 `https://아이디.github.io/portfolio` 가 되고,
> `_config.yml`의 `baseurl`을 `"/portfolio"`로 적어야 이미지와 링크가 깨지지 않습니다.

### git 명령어로 올리는 경우

```powershell
git init -b main
git add .
git commit -m "포트폴리오 사이트"
git remote add origin https://github.com/아이디/아이디.github.io.git
git push -u origin main
```

그다음 위 4번(Settings → Pages)을 똑같이 하면 됩니다.

---

## 2. 내용 고치기

| 바꾸고 싶은 것 | 고칠 파일 |
| --- | --- |
| 사이트 이름, 설명, 주소 | `_config.yml` |
| 이메일, 인스타그램 등 연락처 | `_config.yml`의 `contact` (값을 넣은 항목만 표시됨) |
| 작품 설명, 작품 정보, 문제 해결 글 | `_projects/작품이름.html` |
| 목차 썸네일의 제목·부제·도구·사진 | `_projects/작품이름.html` 맨 위의 `title`, `subtitle`, `tools`, `thumb`(없으면 `hero` 사진) |
| 표지, Thank you 장 | `_layouts/home.html` |
| 소개 페이지 | `about.md` |

### 글자 고치기

`_projects/작품이름.html`을 열어 고치고 싶은 문장을 찾아 그대로 고치면 됩니다. (Ctrl+F로 문장 일부를 검색)

```html
<p class="tx f22 abs" style="--x:1059; --y:172;">첫 줄 <br class="l">둘째 줄</p>
```

- `<br class="l">` : PDF에서 줄이 바뀌는 자리입니다. 휴대폰에서는 무시되고 문장이 자연스럽게 이어집니다.
- `<br><br>` : 문단 사이를 한 줄 띄웁니다. (휴대폰에서도 유지)
- 슬라이드 밖으로 넘칠 만큼 글을 길게 늘리면 PDF와 달리 겹칠 수 있으니, 줄 수는 비슷하게 맞추는 것이 좋습니다.

### 위치와 모양

모든 요소는 PDF 슬라이드(가로 1920 × 세로 1080) 기준 좌표로 놓여 있습니다.
화면 크기가 달라져도 슬라이드 전체가 같은 비율로 커지고 작아집니다.

| 표기 | 뜻 |
| --- | --- |
| `--x`, `--y` | 왼쪽 위 기준 위치 (글자는 글자 윗선 기준) |
| `--w`, `--h` | 이미지·상자의 폭과 높이 |
| `f14` ~ `f96` | 글자 크기 (PDF의 pt 크기와 같음) |
| `b` / `w` / `lt` | 굵게 / 흰색 / 밝은 회색 |
| `lb problem` · `lb solution` · `lb result` | 분홍 · 연두 · 노랑 라벨 |
| `zoom` | 누르면 크게 보이는 이미지 |
| `m-only` | 휴대폰에서만 보이는 글 (이미지 안 글씨가 작을 때 설명용) |

### 이미지 바꾸기

`assets/works/작품이름/` 안의 파일을 **같은 이름, 같은 비율**의 이미지로 덮어쓰면 됩니다.
(가로 1600~2400px JPG, 한 장에 500KB 이하 권장)

### 자동 재생 영상

```html
<div class="vclip abs" style="--x:120; --y:150; --w:1660; --h:805;">
  <video data-autoplay muted loop playsinline preload="none" aria-label="영상 설명">
    <source src="{{ img }}영상이름.mp4" type="video/mp4">
  </video>
</div>
```

- 1920×1080으로 뽑은 영상에서 `--x --y --w --h` 영역만 잘라 보여 줍니다. (영상 전체를 쓰려면 `--x:0; --y:0; --w:1920; --h:1080;`)
- 소리 없이 반복 재생되고, 화면에 가까워질 때만 불러와서 데이터를 아낍니다.
- GitHub는 파일 하나에 100MB까지 올릴 수 있습니다. 웹용으로는 20MB 이하를 권장합니다.

### 유튜브 링크

```liquid
{% include yt.html id="영상ID" url="화면에 보일 주소" x=1600 y=767 %}
```

`id`는 `https://youtu.be/` 뒤의 글자입니다. 쇼츠처럼 세로 영상이면 `vertical=true`를 덧붙입니다.

---

## 3. 새 작품 추가하기

1. 이미지를 `assets/works/새작품이름/` 폴더에 올립니다.
2. 비슷한 구성의 작품 파일(예: `_projects/night-festival.html`)을 복사해 `_projects/새작품이름.html`로 저장합니다.
   파일 이름이 주소가 됩니다. → `https://아이디.github.io/works/새작품이름/`
3. 맨 위 `---` 사이의 값을 바꿉니다.

```yaml
key: 새작품이름                 # 파일 이름과 똑같이
title: 작품 제목
subtitle: 미디어파사드                # 목차 썸네일에서 제목 아래 작은 글씨
tools: [언리얼 엔진, 터치디자이너]      # 목차 썸네일에 마우스를 올리면 보이는 도구
order: 4                        # 목차와 첫 화면 순서 (작을수록 앞)
summary: 링크 공유 시 보일 한 줄 설명
hero: /assets/works/새작품이름/hero.jpg       # 링크 공유 시 보일 대표 이미지
thumb: /assets/works/새작품이름/thumb.jpg     # (선택) 목차 썸네일. 없으면 hero 사용
```

4. 아래 `<section class="slide">…</section>` 하나가 슬라이드 한 장입니다.
   필요한 장을 복사·삭제하고 글, 이미지 주소, 좌표를 고칩니다.
   첫 장의 `id="…"`는 `key`와 같게 적어야 목차에서 눌렀을 때 그 작품으로 이동합니다.

목차 썸네일은 작품 파일의 `title`, `subtitle`, `tools`, `thumb`(또는 `hero`), `order`로 자동으로 만들어집니다.

### 회사마다 작품 순서 다르게 보여 주기

사이트는 그대로 두고, 제출하는 **링크 뒤에 순서를 붙이면** 그 순서로 보입니다.

```
https://qkrseohyeon.github.io/?order=jeong,gwangju-lantern,night-festival
```

- 작품 이름은 각 작품 파일의 `key` 값입니다. (`night-festival` 밤의 축제, `jeong` 정, `gwangju-lantern` 광주의 등)
- 기본 순서(`order`) 번호로 써도 됩니다: `?order=2,3,1`. 단, 기본 순서를 바꾸면 번호의 뜻도 바뀌니 이름으로 쓰는 쪽이 안전합니다.
- 일부만 적으면 적은 작품이 앞에 오고, 나머지는 기본 순서대로 뒤에 붙습니다.
- 목차의 01·02·03 번호와 작품 페이지 아래 이전/다음 작업도 같은 순서를 따릅니다. 같은 창에서는 다른 페이지로 이동해도 유지됩니다.
- 링크 없이 그냥 들어오면 기본 순서입니다. `?order=default`로 들어가면 기본 순서로 돌아갑니다.

---

## 4. 노트(블로그 글) 쓰기

> 지금은 노트가 숨겨져 있습니다. 다시 보이게 하려면 `_config.yml`의 `defaults`에 있는 `published: false` 두 곳을 `true`로 바꾸세요.

`_posts` 폴더에 `2027-01-15-글-주소.md` 형식으로 파일을 만듭니다.

```markdown
---
title: 글 제목
summary: 목록에 보일 한 줄 요약
project: jeong        # (선택) 관련 작품의 key. 글 위에 작품 링크가, 작품 페이지 아래에 이 글 링크가 붙습니다.
---

본문은 마크다운으로 씁니다.

## 소제목

- 목록
- **굵게**, `코드`
```

---

## 5. 내 컴퓨터에서 미리 보기 (선택)

Ruby와 Bundler가 설치되어 있다면:

```powershell
bundle install
bundle exec jekyll serve
```

`http://localhost:4000` 에서 확인할 수 있습니다. GitHub에 올리기만 할 거라면 필요 없습니다.
