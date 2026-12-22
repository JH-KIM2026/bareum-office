# 바름글 5.1.2 검사 기록

2026년 12월 22일 · Windows Server 2025 · Linux x64 · Chromium · 시험용 파일

| 검사 | 결과 |
|---|---|
| Windows x64 | 이전 콘솔 형식에서 Windows GUI 형식으로 변경했습니다. PE 헤더의 Subsystem 값 2와 내장 자료 449개의 해시를 확인했습니다. |
| [윈도우 실행 검사](https://github.com/JH-KIM2026/bareum-office/actions/runs/50985777289) | GitHub의 Windows Server 2025에서 공식 배포본과 실행 파일의 SHA-256을 대조하고 실행 파일 하나만 추출했습니다. 바름글 창 1개, PC 내부 주소, 복구 폴더 생성과 정상 종료를 확인했습니다. 감시 중 별도 명령 창 프로세스가 발견되지 않았습니다. |
| 실행과 종료 | 편집기 파일만 있는 새 폴더에서 시작했습니다. 창을 새로 고치거나 다른 창을 닫은 뒤에도 남은 창에서 내장 음원을 읽었습니다. 마지막 창 종료 후 6.10초와 6.11초에 프로세스가 끝났습니다. |
| 저장과 복구 | 5.1.1에서 쓴 본문과 자동저장 1분 설정을 옮겼습니다. 복구 후 새 줄을 입력하고 새 프로세스로 재실행해 두 줄을 모두 확인했습니다. 잘린 저장본 거부와 복구본 덮어쓰기 방지도 확인했습니다. |
| 탭과 메뉴 | 한국어와 영어 탭을 대조했습니다. 8개 탭의 명령 161종을 162회 호출했습니다. 녹화 일시 정지와 재개는 같은 명령입니다. 처리되지 않은 예외는 0건이었습니다. |
| 숫자 연동 | 바름글에서 입력한 67298이 바름셀 A3에 반영됐고 재연동 후에도 유지됐습니다. 바름셀 A2를 472310으로 바꾸자 본문에서도 같은 값이 확인됐습니다. |
| 배포 | 5개 배포 파일 내부의 SHA-256, 실행 형식 및 공통 자료를 대조했습니다. 서버 함수에서 이용 조건 확인과 다운로드 분할 파일 재조립을 검사했습니다. |

[실행 목록](coverage.json) · [플랫폼별 파일 해시](SHA256SUMS.txt)

첫 종료 시험에서 창 닫힘 알림이 누락되면 25초를 기다리는 현상이 있었습니다. 대기 시간을 줄인 뒤 여러 창과 종료·복구를 다시 검사했습니다. 메뉴 검사는 실행 조건 미충족 안내를 포함합니다. 캡처 입력은 모의 화면을 사용했습니다. 모든 편집 결과와 원본 프로그램의 출력 일치 여부를 판정하지 않았습니다.

## Test scope

The Linux x64 executable was tested with Chromium. The 161 command checks include precondition messages and simulated capture input. The lifecycle test was repeated after reducing the disconnect timeout. A separate hosted Windows Server 2025 run verified the official download and launched the executable on its own. It found one editor window and no console child processes while sampling startup. It checked local-only listening, the recovery directory and a clean exit. Windows 10/11 desktop hardware, native macOS and Linux ARM64 launches, physical power loss and document rendering in other vendors’ applications were outside these tests.
