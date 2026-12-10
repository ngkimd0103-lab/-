# 고명지 — THE BLUE FALL

**팬메이드 시네마틱 앨범 사이트 / 2026**

고명지의 푸른 에너지 일러스트와 사용자 제공 음원으로 구성하는 반응형 앨범 페이지입니다.

## 구성

- `index.html` — GitHub에서 바로 수정 가능한 랜딩 페이지.
- `assets/myeongji-cover.webp` — 제공된 앨범 아트워크.
- `assets/myeongji-track.mp3` — 사용자가 제공한 영상에서 추출한 오디오.
- `assets/original-video.mp4` — 원본 영상의 웹 최적화 버전.
- `style.css` / `script.js` — ZIP 안의 고급 전체 버전에서 분리된 스타일과 기능.
- 고급 전체 버전에는 비주얼 아카이브, 영상 모달, 음원 다운로드, 모바일 최적화, 애니메이션 등이 있습니다.

## 완성된 버전 올리는 방법

1. ChatGPT 대화에서 전달된 `myeongji_blue_fall_album_site.zip`을 다운로드하고 압축을 풉니다.
2. 압축을 풀면 `myeongji_album` 폴더 안에 `index.html`, `style.css`, `script.js`, `assets` 폴더가 있습니다.
3. **이 폴더 안의 파일과 assets 폴더를 저장소 루트**에 업로드합니다. 기존 `index.html`은 전체 버전으로 교체합니다.
4. GitHub 저장소의 Settings → Pages → Build and deployment → **GitHub Actions**를 선택합니다.
5. Pages 작업이 완료되면 이 저장소의 Pages URL로 열립니다.

> 연결된 GitHub 기능은 이미지와 영상 같은 로컬 바이너리 파일을 업로드하지 못하므로, 먼저 동작하는 HTML 소스를 커밋했습니다. 음원·아트워크가 포함된 완성본은 ZIP에 들어 있습니다. 미디어 업로드 전에는 GitHub 페이지의 재생 버튼이 작동하지 않을 수 있습니다.

## 사용한 실제 곡

- 곡 제목: **고명지의 패배 (코이시는 떠났다)**
- 길이: 약 93초
- 스타일: Korean comedic diss rap / aggressive drill & trap
- [원본 Suno 곡 페이지](https://suno.com/song/398c0be8-a0d5-4c75-b22f-bc67f1dac443)

사이트명 **THE BLUE FALL**은 이 페이지를 위해 정한 연출용 프로젝트 제목이며, 음원이 정식 발매되었다는 뜻은 아닙니다.
