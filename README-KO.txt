IIIIOVII's WORLD — 기존 iiiiovii-archive 업데이트
=================================================

이 패키지는 기존 GitHub Pages 저장소의 사이트를 8페이지 반응형 홈페이지로 교체합니다.
새 저장소나 새 홈페이지 주소, DNS 설정을 만들 필요가 없습니다.

[업데이트 전에]
- 기존 iiiiovii-archive 저장소를 ZIP으로 다운로드해 보관하세요.
- 현재 GitHub Pages의 배포 브랜치와 폴더(루트 또는 docs)를 그대로 사용하세요.
- 현재 CNAME 파일이 있다면 절대 삭제하거나 변경하지 마세요.
- 기존 파일들을 모두 삭제할 필요는 없습니다. 이름이 겹치는 파일만 덮어쓰세요.

[업로드]
1. ZIP 압축을 풉니다.
2. 기존 저장소의 GitHub Pages 배포 폴더에 아래 내용을 함께 업로드합니다.
   index.html, about.html, character-prompt.html, owner-character.html,
   my-dream.html, lovers.html, koi-plot.html, consideration-list.html, epilogue.html
   assets/ (2개 JS와 CSS)
   data/world/ (8개의 JSON)
   uploads/ (world-* 이미지)
   .pages.yml (저장소 최상위; 파일명 맨 앞의 점 포함)
3. 이전 주소로 접속할 때에도 해당 페이지로 이동할 수 있도록 이전 개별 HTML 파일들을
   새 index.html의 해당 페이지로 연결해 두었습니다.
4. Commit changes 후 GitHub의 Actions/Pages 배포가 끝나면 기존 사이트 주소로 접속합니다.

[Pages CMS]
- https://app.pagescms.org 에서 기존 iiiiovii-archive 저장소와 배포 브랜치를 선택합니다.
- .pages.yml 덮어쓰기를 했다면 새로고침 후 01 HOME부터 08 EPILOGUE까지 표시됩니다.
- 이미지, 프롬프트, 문구, SNS, 날짜, 장르, 보석, 작품 목록, LOVERS 대사를 편집할 수 있습니다.
- CMS에서 저장하면 연결된 GitHub 브랜치에 콘텐츠가 반영되고, Pages 배포가 완료된 후 사이트에 표시됩니다.
- 업로드 이미지 경로는 /uploads/... 형식으로 저장되며, 사이트의 서브경로나 커스텀 도메인에 맞춰 표시됩니다.
- 기존 저장소에서 Pages가 docs 폴더에서 배포된다면 별도 경로 조정이 필요합니다.
- .pages.yml이 숨겨진 파일이라 보이지 않으면 GitHub 저장소 최상위에서 Add file > Create new file
  로 기존 설정을 갱신하거나 Pages CMS의 Configuration에서 설정 내용을 붙여 넣어 저장하세요.
  패키지 외부에 제공되는 pages-cms-config.txt는 이 .pages.yml과 내용이 동일합니다.

[추가 / 편집]
- CHARACTERS: 캐릭터 목록에서 추가, 삭제, 순서 변경. 외형/의상/네거티브 복사 기능.
- MY DREAM: 시작 날짜는 YYYY-MM-DD, 시작일은 D+1, 한국 시간 자정 기준.
- LOVERS: 멤버, 오너 링크, 사진, 화자별 대사, 화자 색상 편집.
  이름을 변경할 경우 해당 장면의 화자 이름도 함께 변경하세요.
- MY PLOTS: 제목/대표 사진/소개/URL/컬렉션을 추가합니다.
  같은 컬렉션명은 자동으로 한 컬렉션에 모이고, 일반 플롯은 PC에서 두 개씩 배치됩니다.
- CONSIDERATION LIST: 동일한 장르·제작자 이름은 자동 그룹화되며, 보석 색상도 선택할 수 있습니다.
- EPILOGUE: 사진과 인사, 보석, 돌아가기 버튼의 문구를 변경할 수 있습니다.

[로컬 테스트]
index.html을 더블클릭하면 승인된 초기 콘텐츠를 볼 수 있습니다.
CMS 수정 후 최신 JSON을 확인하려면 배포된 웹사이트 또는 로컬 HTTP 서버에서 열어야 합니다.
