# 바름글 5.2.4 검사 기록

2026년 12월 24일 · [업데이트 검사](https://github.com/JH-KIM2026/bareum-office/actions)

병렬 검사 도중 Chromium 탭이 종료되어 빌드 캐시를 메모리에서 디스크로 옮기고 단독 및 병렬 검사를 다시 진행했습니다.

5.2.3에서 두 배포 서버의 응답을 받는 데 합계 11초 넘게 걸리면 기존 9초 제한을 초과했습니다. 5.2.4에서 실행 직후의 백그라운드 확인 시간을 30초로 늘렸습니다. 두 응답을 합쳐 11.6초가 걸리도록 설정한 검사도 통과했습니다. 두 버전 정보가 일치하면 진행하며 값이 다를 때 중단되는지 검사했습니다.

- 메뉴 162회, 배율 8개 작업 화면, 편집 제한과 일반 문서 직접 열기와 끌어놓기 각 10회, 이미지 픽셀과 PDF 작업, 자동저장과 복구를 다시 확인했습니다.
- 5개 운영체제별 업데이트 파일을 5.2.1, 5.2.2, 5.2.3에서 각각 조립해 완성본과 대조했습니다. Windows 5.1.3부터의 업데이트 경로도 검사했습니다.
- 워키토키는 5.2.3과 같은 코드입니다. 공개 서버에서 연락처로 수신 범위를 제한하고 그룹 생성 후 재접속을 확인했습니다. 다자 음성은 시험 환경에서 모의 마이크로 확인했습니다. 별도로 8명 그룹에서 7명 모두에게 데이터가 전달되는지, 아홉 번째 참여가 차단되는지, 발언권이 만료 후 넘어가는지 검사했습니다.

# 바름글 5.2.3 검사 기록

2026년 12월 24일 · [검사 범위](coverage.json) · [플랫폼 검사](https://github.com/JH-KIM2026/bareum-office/actions)

- 8개 탭에서 100% 시작, 135%와 87% 직접 입력, 10~500% 목록 선택, 작업 내용 변경 없이 배율 조절. 사진 137%, 45%, 333%에서 픽셀과 저장 상태를 비교했습니다.
- 3개 브라우저 환경과 모의 마이크로 1대1 교신과 그룹 수신, 터치와 마우스 해제, 버튼 이탈, 창 전환, 권한 응답 지연을 확인했습니다. 교신 문구 번역과 그룹 발언권 충돌, 차단과 재접속을 검사했습니다.
- 메뉴 명령 162회, 파일 직접 열기와 끌어놓기 각 10회, 편집 제한과 일반 파일 구분, 저장 후 다시 열기, 빈 문서 건너뛰기와 같은 복구 파일 교체, 복구 후 다시 편집을 검사했습니다.
- Windows 5.1.3과 5개 플랫폼 5.2.2 업데이트 경로를 검사했습니다. 서버 배포 조각을 다시 조립해 5개 무설치 ZIP과 대조했습니다.

리눅스 x64와 Chromium에서 검사용 파일로 검사했습니다. 여러 브라우저 검사를 병행할 때 한 차례 탭이 종료되어 배율 검사를 다시 돌려 통과했습니다. 실제 사용자 파일, 각 기기의 음성 인식과 번역 언어 조합, 대규모 동시 접속은 이 검사의 범위에 포함되지 않습니다.

# 바름글 5.2.2 검사 기록

2026년 12월 24일 · [배포 자동 검사](https://github.com/JH-KIM2026/bareum-office/actions) · [검사 목록](coverage.json) · [배포 파일 검증값](SHA256SUMS.txt)

| 점검 | 확인한 결과 |
|---|---|
| 파일 열기 | 직접 선택 10회, 끌어놓기 10회. XLSX 일반 파일과 꺼진 보호 설정은 편집 가능. B3을 54271로 수정해 저장한 뒤 내부 XML과 다시 열기를 확인함 |
| 편집 제한 | 시트 보호와 구조 보호가 적용된 XLSX, 편집 제한 DOCX, 수정 제한 PPTX의 표시와 편집 명령 차단을 확인함. 저장한 사본과 입력 파일의 전체 바이트가 일치함 |
| 자동저장 | 빈 문서, 공백, 열람, 선택, 주기 변경, 유휴 상태와 탭 이동을 확인함. 글자·셀 수정 후 같은 작업의 파일 1개를 교체함. 글자를 모두 지우면 이전 유효 사본이 남음. ‘지금 저장’은 분리 보관함 |
| 복구 | 무설치판과 브라우저 저장 방식에서 다시 열고 수정한 후 같은 키에 갱신됨. 선택한 폴더의 사본은 모의 파일 핸들로 검사함. 이전 저장본이 변경된 요청과 불완전한 쓰기를 거부함 |
| 형식과 PDF | HWP·HWPX·CSV·DOCX·PPTX 등 화면 전환과 XLSX·TXT 등을 포함한 PDF 변환, 새 문서·추가·삽입·교체, 실행 취소, 손상 파일 처리 후 기존 쪽 유지 확인 |
| 8개 탭 | 메뉴 162회 실행. 테스트에서 기록된 오류 0건. 캡처 입력은 모의 장치를 사용함 |
| 업데이트 | 5.2.1의 다섯 운영체제·아키텍처와 Windows 5.1.3에서 업데이트 데이터로 새 실행 파일을 복원해 전체 파일을 비교함. 서버의 다섯 다운로드도 재조립해 전체 크기와 SHA-256을 확인함 |

이번 시험은 Linux x64와 Chromium, 독립 생성한 예제 및 동봉 예제를 사용했습니다. 실제 사용자 파일과 상용 원본 프로그램에서의 서식 비교, 실제 물리적 전원 차단, 개별 기기별 검사는 포함하지 않았습니다. 배포 서버의 정식 검사 결과는 위 자동 검사에서 별도로 확인하세요. 문서 원본과 옛 버전의 복구본은 지우지 않습니다.

Browser and Linux QA used disposable examples. The release keeps restricted documents read-only and updates one automatic recovery file per workspace. Earlier results below describe prior releases only.

---

# 바름글 5.2.1 검사 기록

2026년 12월 22일 · [자동 검사](https://github.com/JH-KIM2026/bareum-office/actions) · [검사 목록](coverage.json) · [배포 파일 검증값](SHA256SUMS.txt)

| 검사 | 관찰 결과 |
|---|---|
| 재검사 | 첫 PDF 검사에서 새 선택 창을 처리하지 못해 본문 읽기 호출이 지연되었습니다. 검사 코드에서 문서 열기를 선택한 뒤 PDF 메뉴 13종 모두를 다시 실행했습니다. |
| 파일 이동 | 사진 편집에서 HWP 열기, 서식툴·PRESEN·바름셀·바름글·PDF로 파일 이동, 열기와 PDF 작업 선택을 확인했습니다. |
| PDF 작업 | 새 PDF, 끝에 추가, 지정 위치 삽입, 한 쪽 교체, 취소와 손상된 파일 거부를 확인했습니다. XLSX 예제의 표시된 두 시트만 넣고 기존 PDF 앞뒤 페이지 및 바름셀 파일을 대조했습니다. 변환 결과의 세부 서식은 다를 수 있습니다. |
| 태블릿 | 820×1180, 1280×800 터치 환경에서 입력·파일 선택·화면 전환·PDF 생성을 검사했습니다. Chromium 모의 검사이며 실제 iPad Safari 및 안드로이드 패드 검증은 남아 있습니다. 휴대폰 전용 기능은 제외했습니다. |
| 얼굴 배경 제거 | Linux Chromium에서 사진 2장으로 얼굴 윤곽, 잔머리, 가장자리를 3차에 걸쳐 검토했습니다. 빈 화면, 중단, 원본 비교, 배경 전환, 복원·지우기·취소, 투명 PNG, 여백 처리, 적용·되돌리기·다시 실행, PDF 전달, 영어 표시와 빠른 저장을 검사했습니다. 이 검사에서 외부 요청은 관찰되지 않았습니다. |
| 브라우저 | 4개 AI와 홈, 보조 창의 명령을 확인했습니다. 한글 검색어, 공식 사이트, 금융·공공 서비스 바로가기는 외부 요청을 가로채 목적지만 확인했습니다. |
| 화면과 탭 | 1366·565·390px에서 화면 너비와 헤더 높이를 검사했습니다. 새 탭·닫기·전환, 뒤로·앞으로·새로고침, 고정, 임시 창, 호환 창과 언어 전환은 모의 브리지로 검사했습니다. |
| 로그인 유지 | Linux Chromium을 다시 시작한 뒤 가상 사이트의 시험용 지속 쿠키가 같은 프로필에만 남는지 확인했습니다. 개인 계정 로그인, 은행 거래, 정부기관 인증 및 전자서명은 미검증입니다. |
| AI 작업창 | 네 서비스의 질문 분리, 전송 전 편집, 붙여넣기와 표 미리보기, 8개 작업 화면의 본문, 6개 화면의 이미지 반영을 검사했습니다. 기존 셀 덮어쓰기를 거부하고 수식처럼 보이는 텍스트를 값으로 처리했습니다. |
| 상단 바로가기 | 넓은 화면에서 15개 항목을 눌러 연결 대상을 확인하고, 작은 화면에서 너비에 따라 줄어드는지 확인했습니다. |
| 연동 범위 | 공식 사이트 4곳의 주소와 질문의 클립보드 전달을 검사했습니다. API는 모의 응답으로 서비스별 요청 형식과 응답 처리, 외부 출처 차단, 전송 취소, 미완료 응답과 오류 처리를 확인했습니다. |
| 시작 안내 | 새 버전이 있고 배포 기록이 일치하면 안내가 표시됩니다. 최신 버전, 오프라인, 배포 기록 불일치에서는 현재 편집 창이 유지됐습니다. 수동 버튼은 없습니다. |
| 선택과 취소 | ‘나중에’는 업데이트 파일을 받지 않았습니다. 다운로드를 취소한 경우 기존 실행 파일이 유지됐습니다. |
| 오류 | 손상된 변경 파일, 복구 공간 접근 불가, 저장 실패에서는 교체가 중단됐습니다. 보관한 시험 문서는 그대로였습니다. |
| 교체 | 변경 파일과 전체 파일 경로에서 각각 새 버전을 열고 복구 목록을 확인했습니다. 기존 실행 파일의 백업과 새 파일을 해시로 대조했습니다. |
| 교체 실패 | 새 버전 실행 실패를 주입해 원래 실행 파일이 복구되는지 확인했습니다. 여러 창 또는 변환 작업이 열렸거나 복구본이 검증되지 않으면 교체를 거부했습니다. |
| 배포 | 5개 운영체제·CPU 조합에서 변경 파일과 재사용한 자료를 조합한 결과가 각 전체 ZIP의 실행 파일과 일치했습니다. 이용 조건 확인과 분할 파일 조합도 검사했습니다. |
| 미리보기 | 8개 탭에서 출력용 페이지 생성, 잘못된 범위 거부, 방향과 여백 변경, 녹화 재생을 검사했습니다. 한국어와 영어에서 320~1366px의 6개 창 너비로 한 쪽 맞춤을 검사했습니다. |
| 배율 | 미리보기 재실행 시 100%, 확대와 축소, 최대화와 복원, 문서와 슬라이드의 탭 전환, 이미지와 PDF 원본 크기를 확인했습니다. |
| 바름셀 | 행과 열 전체 선택 시 스크롤바 모양이 동일하게 유지됐습니다. 휠과 드래그로 화면을 이동했습니다. |
| 바로가기 | 리눅스에서 한글 경로, 바탕화면과 앱 메뉴의 실행 대상, 아이콘과 중복 생성을 확인했습니다. Windows 앱 창, 아이콘 및 바로가기 검사는 위 자동 검사 기록을 참조하세요. 실제 사용자 계정에서의 작업표시줄 고정, macOS Dock 조작은 자동 검사에 포함되지 않습니다. |
| 메뉴 | 8개 탭, 명령 161종, 총 162회 호출에서 처리되지 않은 예외가 없었습니다. 조건 안내와 모의 캡처 입력이 포함됩니다. |

메뉴와 알림창 검사는 리눅스 x64와 Chromium에서 진행했습니다. 자동 업데이트 시험에서는 네트워크와 이전 버전 응답을 제어했습니다. 배포된 5.1.2 자체에는 업데이트 기능이 없습니다. 처음에는 새 실행 파일을 직접 받아야 합니다. 물리적인 전원 차단, 모든 장치에서의 실행과 원본 프로그램과의 서식 일치는 보장하지 않습니다.

The desktop UI tests used Chromium on Linux x64. Update inputs included a simulated prior build and controlled release responses. The target was the actual 5.2.1 release. Download hashes and reconstructed executable hashes were checked for all five packages. The optional hosted Windows integration test uses a disposable earlier program image, not personal data.


실사용 계정, 과금 API, 사이트의 로그인 지속 시간과 파일 저장 위치, 실제 Windows 자격 증명의 재시작 후 유지는 이번 자동 검사 범위에 포함되지 않습니다.

The new AI checks cover four mocked providers, explicit paste and import, eight text destinations, six image destinations, table preview and occupied-cell protection. Live account sign-in, billed API calls, provider downloads and Windows credential persistence are outside the scope of the simulated tests. See [GitHub Actions](https://github.com/JH-KIM2026/bareum-office/actions) for native release checks.


See [Actions](https://github.com/JH-KIM2026/bareum-office/actions) for the Windows run. TestNavigatorWindows uses WebView2 with a local fixture, toolbar clicks and tab switches. Desktop and hosted routes are separate. No certification for online banking or government services is implied. Machine-specific authentication and security modules must be checked on a supported device.

Face Cut was checked with two local portraits in Chromium on Linux x64. The photos are excluded from the release. Difficult hair and similar background colors can require manual edits. Tested file routing and four PDF actions including a two-sheet import with the original tab preserved. Tablet checks used Chromium touch emulation only. Physical iPad and Android tablet results may vary.
