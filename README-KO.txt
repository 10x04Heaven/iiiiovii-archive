IIIIOVII's WORLD · LUMINOUS JELLYFISH
기존 iiiiovii-archive 업데이트 전용
=================================================

[중요]
- 새로운 저장소를 만들지 않습니다. 기존 사이트 주소와 배포 브랜치/폴더는 그대로 둡니다.
- 먼저 현재 저장소의 ZIP 백업을 받아두세요. 이 파일은 보내주신 iiiiovii-archive-main(5).zip을 기반으로 작업했습니다. 이후 CMS에서 새로 수정했다면 그 변경사항을 확인 후 업로드하세요.
- 압축 내부 파일만 기존 저장소 최상위(기존 배포 위치)에 덮어씁니다. 기존의 다른 파일과 이미지, CNAME은 삭제하지 마세요.
- .pages.yml은 기존 저장소 최상위에 반드시 덮어써야 새 보석 선택지가 나타납니다.

[GitHub 업로드 방법]
1. ZIP 압축을 풉니다.
2. 기존 저장소 https://github.com/10x04heaven/iiiiovii-archive 의 현재 사용 중인 배포 브랜치에서 Add file > Upload files를 엽니다.
3. 풀린 폴더 자체가 아니라 그 안의 index.html, assets/, data/, uploads/, 개별 HTML, .pages.yml을 함께 드래그합니다. 기존 data 폴더와 uploads 폴더의 다른 파일을 삭제할 필요는 없습니다.
4. Commit changes를 눌러 덮어씁니다. GitHub Pages 배포가 끝나면 기존 주소로 접속합니다.
5. 예전 디자인이 보이면 Ctrl+F5로 새로고침하고 잠시 후 다시 확인합니다.
   https://10x04heaven.github.io/iiiiovii-archive/

[Pages CMS]
- 기존 Pages CMS (https://app.pagescms.org)에서 기존 저장소와 브랜치를 다시 열거나 새로고침합니다.
- 8개 페이지 제목, 문구, 사진, 프롬프트, SNS, 디데이, LOVERS 대사, 작품 목록, 배려 리스트 등은 기존처럼 직접 수정할 수 있습니다.
- 배려 리스트에는 해파리 / 진주 / 조개 / 소라 네 가지 보석 선택지가 있습니다. 선택하지 않은 새 항목은 이름과 장르를 바탕으로 자동 배치됩니다. 같은 장르는 자동 그룹화됩니다.
- 업로드할 때 CMS 미디어에서 이미지 파일을 먼저 등록한 뒤 선택하세요. /uploads/파일명 형식으로 저장됩니다. 이미지 파일명은 영문+숫자+하이픈이 안전합니다.
- 사진이 보이지 않으면 실제 파일이 uploads에 존재하는지, 대소문자와 확장자가 일치하는지, Pages 배포가 완료됐는지 확인하세요.
- .pages.yml이 숨겨져 업로드되지 않으면 Pages CMS의 Configuration에서 제공된 별도 설정 TXT 내용을 붙여 넣거나 GitHub 저장소의 기존 .pages.yml을 직접 수정하세요.
- CMS 저장 후 GitHub Pages 배포가 끝나면 홈페이지에 반영됩니다.
- 스마트폰 프레임, 폰트, 애니메이션, 배경 등 디자인 자체의 변경은 assets/world-site.css 수정이 필요합니다.

[로컬 확인]
- index.html을 크롬 등에서 열면 이번 업데이트의 최신 8개 페이지를 확인할 수 있습니다.
- 실제 배포된 사이트는 data/world/*.json을 읽어 Pages CMS의 최신 데이터를 표시합니다.
- 예전 Bluefairy 별도 페이지는 활성화되지 않으며, 기존 URL은 MY DREAM으로 이동합니다.
