## 스토어 제목
탭 링크 – 탭 URL 복사 및 링크 한꺼번에 열기

## 짧은 설명
탭 URL을 복사하고 여러 링크를 한꺼번에 여는 오픈 소스 확장 프로그램으로, 클립보드를 읽거나 네트워크에 연결하지 않습니다.

## 상세 설명

탭 링크는 선택한 탭, 현재 창 또는 모든 창의 URL을 복사하고, 붙여넣은 목록의 주소를 한꺼번에 열어 주는 Chrome 확장 프로그램입니다. 처리는 기기 안에서 이루어지며 클립보드를 읽거나 네트워크 요청을 보내지 않습니다. Manifest V3를 사용하며 MIT 라이선스의 오픈 소스로, 인터페이스는 10개 이상의 언어를 지원합니다.

### 어떻게 사용하나요?

툴바 아이콘을 누르고 복사 범위를 선택하세요. 결과는 한 줄에 주소 하나씩 표시됩니다. 웹페이지나 확장 프로그램 아이콘을 마우스 오른쪽 버튼으로 클릭하면 복사 범위 세 가지를 선택할 수 있습니다. 탭 표시줄 메뉴를 지원하는 Chrome에서는 오른쪽 버튼을 눌러 선택한 탭의 주소를 바로 복사할 수 있습니다. 주소 목록을 팝업에 붙여넣고 전체 열기 버튼을 누르세요. 현재 창이나 새 창을 사용할 수 있습니다. 단축키는 `chrome://extensions/shortcuts`에서 설정할 수 있습니다. 입력한 순서대로 열리며, 같은 주소가 여러 번 나오면 그 횟수만큼 열립니다.

### 권한 네 가지는 어디에 쓰나요?

`tabs`는 주소를 가져오고, `contextMenus`는 메뉴를 추가하며, `clipboardWrite`는 결과를 클립보드에 씁니다. `offscreen`은 메뉴나 단축키를 사용할 때 백그라운드에서 쓰기를 처리합니다. 웹사이트 접근 권한을 요청하거나 데이터를 수집하지 않습니다.

### 고른 탭만 복사할 수 있나요?

네. 같은 창에서 여러 탭을 선택한 뒤 선택 범위로 복사하세요. HTTP 또는 HTTPS 주소가 섞인 글도 붙여넣을 수 있습니다.

[권한](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/manifest.json) · [개인정보 처리방침](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md) · [복사 및 열기 테스트](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/urls.test.js)

소스 코드는 GitHub에 공개되어 있으며, 유용했다면 별을 남겨 주세요. https://github.com/jy-ppp/tab-links-copy-open-urls
