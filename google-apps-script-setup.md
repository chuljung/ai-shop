# 구독자 명단 → 구글 시트 연동 설정 방법

subscribe.html, newsletter.html의 구독 폼에서 입력한 이름·이메일을 구글 시트에 자동으로 쌓이게 하는 설정입니다. 구글 계정 로그인이 필요한 단계라 직접 진행해주셔야 해요.

## 1. 구글 시트 만들기

1. [sheets.google.com](https://sheets.google.com)에서 새 시트를 만듭니다. 이름은 예: `AI SHOP 구독자 명단`
2. 첫 행에 헤더를 입력합니다: `제출일시` / `이름` / `이메일` / `출처`

## 2. Apps Script 붙여넣기

1. 시트 메뉴에서 **확장 프로그램 → Apps Script**를 클릭합니다.
2. 기본으로 열려있는 `Code.gs`의 내용을 지우고, 아래 코드를 붙여넣습니다.

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    new Date(),
    data.name || '',
    data.email || '',
    data.source || ''
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ result: 'success' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. 저장(💾)합니다.

## 3. 웹 앱으로 배포하기

1. 오른쪽 위 **배포 → 새 배포**를 클릭합니다.
2. 유형 선택에서 **웹 앱**을 선택합니다.
3. 설정:
   - 실행 계정: **나**
   - 액세스 권한: **모든 사용자**
4. **배포**를 누르고, 처음이라면 구글 계정 권한 승인 절차를 진행합니다.
5. 배포가 끝나면 나오는 **웹 앱 URL**을 복사합니다. (`https://script.google.com/macros/s/...../exec` 형태)

## 4. 사이트 코드에 URL 연결하기

`script.js` 맨 위쪽에 있는 이 줄을 찾아서:

```javascript
const SHEET_WEBHOOK_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL';
```

`'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL'` 부분을 3단계에서 복사한 웹 앱 URL로 바꿔주세요. 이 값이 `https://script.google.com/`로 시작하지 않으면 전송을 시도하지 않도록 코드에 이미 안전장치가 들어있습니다.

## 5. 확인하기

subscribe.html이나 newsletter.html에서 이름·이메일을 입력하고 제출한 뒤, 구글 시트로 돌아가 새 행이 추가됐는지 확인하면 됩니다. 명단을 볼 땐 이 시트를 열어보시면 됩니다 — 사이트에는 별도의 "명단 페이지"를 만들지 않았습니다.

> 참고: 브라우저 보안 정책상(no-cors) 사이트에서 전송 성공 여부를 화면에 표시할 수는 없습니다. 시트에 행이 쌓이는지로 확인해주세요.
