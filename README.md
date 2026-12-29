# 에버그린테크 홈페이지

현재 `main` 브랜치에는 첫 화면에 배경 영상이 적용된 최종 홈페이지 소스 코드가 있습니다.

- **최신 공개 홈페이지 (영상 버전):** https://comforting-basbousa-5c1828.netlify.app/
- 기존 홈페이지 (이미지 버전): https://charming-kataifi-50b0cc.netlify.app/

## 파일 안내

- `index.html`: 회사 소개, 사업 분야, 사회공헌, 한마음복지카드 신청 안내와 연락처 등 본문 및 첫 화면 영상
- `style.css`: 배치, 색상, 글자 크기, 반응형 디자인 및 배경 사진·영상
- `app.js`: 메뉴와 페이지 이동 등 동작, 배경 영상 재생·일시정지
- `assets/`: 홈페이지 소개 사진 (사업 이해를 돕기 위한 이미지)
- `assets/hero-video.mp4`: 첫 화면 배경 영상 (자동·반복 재생, 음소거)

## 사진과 영상을 변경하는 방법

`assets/market.jpg` (농산물), `assets/package.jpg` (먹거리 꾸러미), `assets/card.jpg` (카드 안내), `assets/care.jpg` (복지 상담)을 같은 이름의 새 사진으로 교체할 수 있습니다. 같은 이미지가 여러 위치에 사용될 수 있으므로 한 곳만 변경하려면 새 이미지 파일명을 쓰고 해당 HTML 또는 CSS 참조만 변경합니다. 첫 화면 영상을 바꾸려면 `assets/hero-video.mp4`를 교체합니다. GitHub에서 파일을 수정한 후 변경 사항을 커밋합니다.

## 배포

빌드 도구 없이 `index.html`을 열어 확인할 수 있습니다. 현재 Netlify 사이트는 수동 배포로 운영되므로 GitHub 변경 사항이 자동으로 반영되지는 않습니다. 기존 Netlify 프로젝트에서 전체 홈페이지 폴더(HTML, CSS, JS, assets)를 재배포하면 기존 공개 주소를 유지할 수 있습니다.
