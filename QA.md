# 바름글 5.1.4 검사 기록

2026년 12월 22일 · [자동 검사](https://github.com/JH-KIM2026/bareum-office/actions) · [검사 목록](coverage.json) · [배포 파일 검증값](SHA256SUMS.txt)

| 검사 | 관찰 결과 |
|---|---|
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

The desktop UI tests used Chromium on Linux x64. Update inputs included a simulated prior build and controlled release responses. The target was the actual 5.1.4 release. Download hashes and reconstructed executable hashes were checked for all five packages. The optional hosted Windows integration test uses a disposable earlier program image, not personal data.

## [Windows Server 2025 실행 기록](https://github.com/JH-KIM2026/bareum-office/actions/runs/50990527872)

GitHub Releases의 Windows x64 ZIP을 내려받아 ZIP과 실행 파일의 SHA-256을 대조했습니다. 단독 실행에서 편집 창 1개와 복구 폴더 생성, PC 내부 주소와 정상 종료를 확인했습니다. 시작 과정을 관찰하는 동안 명령 창을 여는 자식 프로세스가 나타나지 않았습니다.

GitHub의 변경 파일 5개와 내장 자료 449개를 검증했습니다. 업데이트 시험에는 구버전 역할을 하는 임시 실행 파일을 사용했습니다. 앱의 실제 조회 코드가 GitHub와 공식 사이트의 버전 정보를 확인했고 7,886,047바이트의 Windows 업데이트 파일을 처리했습니다. 실행 중인 시험용 파일을 교체하고 새 실행 파일이 배포본과 일치하는지, 편집기가 응답한 뒤 종료되는지 확인했습니다. 파일 교체 실패 시 되돌리기와 저장 중단 검사도 통과했습니다.

초기 검사에서 웹사이트가 검사 서버의 PowerShell 요청을 차단했습니다. 공개 ZIP을 받는 경로를 GitHub Releases로 바꾸고 프로그램 자체의 두 배포처 확인 절차는 그대로 시험했습니다. 두 곳 중 하나에 접속할 수 없으면 앱은 변경 없이 현재 버전을 유지합니다. Windows 10·11 개인 PC와 macOS 및 ARM64 실기기에서는 이번 검사를 진행하지 않았습니다.

The Windows Server 2025 run checked the public GitHub ZIP, GUI startup, a single loopback listener, recovery directory and clean exit. It verified the five update packages and all 449 embedded resources. The updater checked the two live release records, installed the public Windows executable over a running disposable test image, verified its digest, contacted the editor and confirmed exit. A previous direct PowerShell request for the website record was blocked. Users on restricted networks may see no prompt.
