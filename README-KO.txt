IIIIOVII's WORLD — 업데이트 패키지

포함 파일
- index.html : 메인 페이지. 배경의 움직이는 별가루 효과를 복구했고 ABOUT ME / MY DREAM 메뉴를 실제 페이지로 연결합니다.
- about.html : 기존 ABOUT ME 페이지
- my-dream.html : MY DREAM 페이지
- data/about.json : ABOUT ME 편집 데이터
- data/my-dream.json : MY DREAM 편집 데이터
- .pages.yml : Pages CMS 설정 (두 페이지의 텍스트와 이미지 편집 필드 포함)
- uploads/ : 인물 사진을 올릴 폴더

GitHub 업로드
1. ZIP 압축을 풉니다.
2. 저장소의 index.html, about.html, .pages.yml을 새 파일로 교체합니다.
3. my-dream.html을 저장소 최상위에 추가합니다.
4. data 폴더의 about.json과 my-dream.json을 업로드합니다.
5. uploads 폴더를 만들고 두 인물 사진을 업로드한 뒤, Pages CMS에서 각각 이미지 필드에 연결합니다.
6. Commit changes를 누릅니다.

사진을 넣는 방법
- 업로드된 사진을 왼쪽 오스카 린델(oscar-lindell.webp), 오른쪽 에드가 윈슬로(edgar-winslow.webp)로 미리 배치했습니다.
- 사진이 아직 없으면 현재의 O.L. / E.W. 임시 초상 자리표시자가 보입니다.
- 직접 GitHub에 올리는 경우 uploads/oscar-lindell.webp, uploads/edgar-winslow.webp 같은 경로를 data/my-dream.json의 oscar_image, edgar_image 값에 입력해도 됩니다.

디데이
- 시작일은 2026-11-20으로 설정되어 있습니다.
- 시작일을 1일째로 포함해 오늘 날짜 기준으로 자동 계산합니다.
- 날짜를 바꾸려면 data/my-dream.json 또는 Pages CMS의 시작 날짜 필드를 수정하세요.

참고
- GitHub Pages는 정적 사이트입니다. 관리자 편집은 Pages CMS에서 GitHub 로그인 및 저장소 접근 권한 승인 후 사용할 수 있습니다.

이번 업데이트: MY DREAM 하단 문구의 글꼴을 인물 이름과 동일한 Cormorant Garamond로 적용했습니다. 독립 미리보기 HTML에는 사진이 내장되어 있어 파일을 더블클릭해도 이미지가 표시됩니다.
