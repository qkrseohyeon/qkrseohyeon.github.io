# 박서현 미디어아트 포트폴리오

GitHub Pages(Jekyll)로 운영하는 포트폴리오 블로그입니다.
작품은 `_projects` 폴더, 노트(블로그 글)는 `_posts` 폴더에 마크다운 파일로 들어 있어서, 파일만 추가하면 사이트가 자동으로 갱신됩니다.

```
_config.yml          사이트 이름, 소개 문장, 주소, 연락처
_projects/           작품 페이지 (작품 1개 = 파일 1개)
_posts/              노트 글 (YYYY-MM-DD-제목.md)
about.md             소개 페이지
assets/works/        작품 이미지 (작품별 폴더)
assets/css/main.css  디자인 (색은 맨 위 :root 에서 변경)
_layouts, _includes  페이지 틀 (보통은 수정할 필요 없음)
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
6. 마지막으로 `_config.yml`을 열어 연필 아이콘(Edit)을 누르고 `url`을 내 주소로 고칩니다.

   ```yaml
   url: "https://아이디.github.io"
   ```

   이 값은 카카오톡·인스타그램 등에 링크를 공유할 때 미리보기 이미지가 뜨게 해 줍니다.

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
| 첫 화면 소개 문장, 사이트 설명 | `_config.yml`의 `intro`, `description` |
| 이메일, 인스타그램 등 연락처 | `_config.yml`의 `contact` (값을 넣은 항목만 표시됨) |
| 소개 페이지, 활동 이력, 도구 | `about.md` |
| 작품 설명, 스펙, 트러블슈팅 | `_projects/작품.md` |
| 색, 글자 크기 | `assets/css/main.css` 맨 위 `:root` |

GitHub 웹에서 파일을 열고 연필 아이콘으로 바로 고친 뒤 **Commit changes**를 누르면 1~2분 뒤 사이트에 반영됩니다.

---

## 3. 새 작품 추가하기

1. 이미지를 `assets/works/새작품이름/` 폴더에 올립니다. (가로 1600~2400px JPG 권장, 한 장에 500KB 이하)
2. `_projects/night-festival.md`를 복사해 `_projects/새작품이름.md`로 저장합니다.
   파일 이름이 주소가 됩니다. → `https://아이디.github.io/works/새작품이름/`
3. 맨 위 `---` 사이의 값을 바꿉니다. 자주 쓰는 항목은 아래와 같습니다.

```yaml
title: 작품 제목
order: 4                       # 첫 화면에 나오는 순서 (작을수록 위)
kind: 미디어파사드, 전시 이름     # 첫 화면 제목 아래 한 줄
year: 2027
format: wide                   # wide(가로) / portrait(세로) / ultrawide(아주 넓은 파사드)
surface: 투사면 1920 × 1080     # 첫 화면 오른쪽에 보이는 출력 규격
cover: /assets/works/새작품이름/cover.jpg
cover_ratio: "1920 / 1080"     # 첫 화면 썸네일 비율 = 실제 출력 비율
hero: /assets/works/새작품이름/hero.jpg      # 작품 페이지 맨 위 큰 사진
video:
  id: 유튜브영상ID              # https://youtu.be/ 뒤의 글자
```

`specs`(작품 정보), `stills`(스틸컷), `sections`(제작 과정, Problem·Solution·Result)는
기존 작품 파일의 형식을 그대로 따라 쓰면 됩니다. 필요 없는 항목은 지워도 됩니다.

- `sections`의 `layout: split` → 왼쪽 이미지, 오른쪽 글
- `sections`에 `problem` / `solution` / `result`를 쓰면 분홍 → 보라 → 파랑 라벨로 표시됩니다.
- `chapter: true` → 디벨롭 작업처럼 하위 작업을 영상과 함께 따로 소개하는 블록

---

## 4. 노트(블로그 글) 쓰기

`_posts` 폴더에 `2027-01-15-글-주소.md` 형식으로 파일을 만듭니다.

```markdown
---
title: 글 제목
summary: 목록에 보일 한 줄 요약
project: jeong        # (선택) 관련 작품 파일 이름. 글 위에 작품 링크가 붙습니다.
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
