# 바름글 모바일 5.2.11 · Bareum Mobile

[휴대폰으로 열기](https://bareum-global.pirstpark.chatgpt.site/editor?phone=1&lang=ko) · [Open in English](https://bareum-global.pirstpark.chatgpt.site/editor?phone=1&lang=en) · [모바일 웹 파일](https://github.com/JH-KIM2026/bareum-office/releases/download/v5.2.11/Bareum_v5.2.11_Mobile_Web_r2.zip)

휴대폰에서 링크를 열면 바로 시작할 수 있습니다. Android는 브라우저 메뉴에서 **앱 설치** 또는 **홈 화면에 추가**, iPhone은 Safari의 공유 메뉴에서 **홈 화면에 추가**를 선택하세요. 홈 화면에 추가할 계획이라면 그 아이콘으로 처음 실행한 뒤 작업 공간을 등록하세요. 기기와 브라우저에 따라 일반 탭과 홈 화면의 저장소가 다를 수 있습니다.

### 전체 메뉴 열고 닫기

왼쪽 가장자리 가운데의 손잡이를 오른쪽으로 밀거나 왼쪽 위 ☰를 누르세요. 열린 메뉴를 왼쪽으로 밀거나, 메뉴 바깥이나 닫기 버튼을 누르면 문서로 돌아갑니다. 손잡이를 짧게 누르는 방법도 있습니다. 기기의 뒤로 가기 동작과 겹치면 ☰를 사용하세요. 슬라이드의 개체나 그림 위에서는 손잡이에서 밀기 시작하면 편집 중인 내용을 건드리지 않습니다.

문서 이름을 누르면 **문서와 설정**이 열립니다. 전체 메뉴를 연 뒤 상단의 **문서와 설정**을 눌러도 됩니다. 메뉴를 위아래로 움직여 더 많은 도구를 확인하세요.

### 시작과 보관

1. 이메일과 프로그램 암호를 등록하고 인증번호를 기기와 다른 안전한 곳에 보관하세요. 최초로 작업을 저장할 때는 별도의 work 암호도 설정합니다. 인증번호로 work 암호를 복구할 수 없습니다.
2. 하단에서 **바름글, 바름셀, PRESEN, 서식툴**을 선택하세요. 상단 폴더 아이콘으로 기존 문서를 열 수 있습니다. **더보기**에서 사진 편집, 포토에디터, PDF, 캡처·녹화, 교육활용자료, 워키토키와 AI 도우미로 이동합니다.
3. **입력**은 바름글의 커서 위치, 바름셀의 선택한 빈 셀, PRESEN의 새 글상자, 서식툴의 문서 끝에 글을 넣습니다. 바름글의 종이 모양 아이콘은 본문을 크게 보여 줍니다. 복잡한 표와 그림은 미리보기에서 확인하세요.
4. **저장**을 눌러 이름을 정하고 암호화된 사본을 work에 보관하세요. 바름글은 HWPX 또는 HWP를 선택할 수 있습니다. 파일을 다른 기기에서 열려면 **문서와 설정 → work 보관함 → 외부로 저장**으로 내보내세요. 외부 사본에는 work 암호가 적용되지 않습니다.
5. 사이트 데이터 삭제, 저장 공간 정리, 기기 변경 전에 외부 사본을 만드세요. 웹 저장소는 해당 브라우저에만 있습니다. PC·USB·휴대폰 사이에 자동으로 복제되지 않습니다.

## 사용할 때 알아둘 점

- 이 배포판은 설치형 웹 앱(PWA)입니다. 앱스토어용 설치 파일은 제공하지 않습니다. 첫 실행은 네트워크 연결이 필요합니다. 프로그램 파일이 정상적으로 캐시된 뒤에는 연결이 끊겨도 기본 문서 편집을 다시 열 수 있습니다. 캐시가 지워진 경우 다시 연결하세요.
- 화면 녹화, 마이크, 앱 설치, 대용량 문서 및 로컬 AI는 기기·메모리·브라우저에 따라 제한됩니다. 온라인 서비스에는 연결이 필요합니다. 문서 형식과 글꼴에 따라 표시나 서식이 달라질 수 있습니다. 중요한 파일은 원본을 보관하세요.
- [고지와 라이선스](https://bareum-global.pirstpark.chatgpt.site/notices.html#rights) · [검사 범위](QA.md)

## English

Swipe right from the grip at the left edge or tap the top-left menu button. Swipe the panel to the left, tap outside it or tap Close to return to your work. On a drawing or slide, start on the grip to keep objects in place. Use the menu button if the phone's back gesture takes priority. Tap the document title for **Files & settings**.

Open the mobile link above. If you intend to add the web app to your home screen, do so before creating your workspace. In Android use your browser's Install app or Add to Home screen command. In Safari on iPhone use Share and Add to Home Screen.

Use the folder icon to open a file and the bottom tabs to switch editors. Type inserts at the cursor, writes to an empty spreadsheet cell, adds a slide text box or appends to a text document. Save writes an encrypted copy to work. Choose **Files & settings → Open work → Export** for a device file without work encryption. Keep the recovery code, app password and work password safe. Browser data is local and may be cleared. Export files before moving to another device or clearing storage.

The first launch needs a connection. The basic document editor can reopen offline once its program cache is ready. Network features, recording, AI, installation, document layout and memory limits vary by platform.

## Web distribution

Use the r2 archive for the sliding menu. The Mobile Web archive contains the public web client and program assets. Host the contents of public at the root of a dedicated secure origin. Apply the listed security headers, serve /editor as editor.html and support .wasm, .mjs and .webmanifest MIME types. Preserve script restrictions, including the sandbox for education tools. The official site runs online services separately. The static archive excludes those servers, credentials, AI weights, PC installer parts and user data. To use the public service, follow the links above.

## 고지 사항 · Notice

본 제품은 한컴의 HWP 문서 파일(.hwp) 공개 문서를 참고하여 개발하였습니다.
