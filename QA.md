# 바름글 5.1.3 검사 기록

2026년 12월 22일 · [자동 검사](https://github.com/JH-KIM2026/bareum-office/actions) · [검사 목록](coverage.json) · [배포 파일 검증값](SHA256SUMS.txt)

| 검사 | 관찰 결과 |
|---|---|
| 시작 안내 | 새 버전이 있고 배포 기록이 일치하면 안내가 표시됩니다. 최신 버전, 오프라인, 배포 기록 불일치에서는 현재 편집 창이 유지됐습니다. 수동 버튼은 없습니다. |
| 선택과 취소 | ‘나중에’는 업데이트 파일을 받지 않았습니다. 다운로드를 취소한 경우 기존 실행 파일이 유지됐습니다. |
| 오류 | 손상된 변경 파일, 복구 공간 접근 불가, 저장 실패에서는 교체가 중단됐습니다. 보관한 시험 문서는 그대로였습니다. |
| 교체 | 변경 파일과 전체 파일 경로에서 각각 새 버전을 열고 복구 목록을 확인했습니다. 기존 실행 파일의 백업과 새 파일을 해시로 대조했습니다. |
| 교체 실패 | 새 버전 실행 실패를 주입해 원래 실행 파일이 복구되는지 확인했습니다. 여러 창 또는 변환 작업이 열렸거나 복구본이 검증되지 않으면 교체를 거부했습니다. |
| 배포 | 5개 운영체제·CPU 조합에서 변경 파일과 재사용한 자료를 조합한 결과가 각 전체 ZIP의 실행 파일과 일치했습니다. 이용 조건 확인과 분할 파일 조합도 검사했습니다. |
| 메뉴 | 8개 탭, 명령 161종, 총 162회 호출에서 처리되지 않은 예외가 없었습니다. 조건 안내와 모의 캡처 입력이 포함됩니다. |

리눅스 x64와 Chromium을 사용했습니다. 자동 업데이트 시험에서는 네트워크와 이전 버전 응답을 제어했습니다. 배포된 5.1.2 자체에는 업데이트 기능이 없습니다. 처음에는 새 실행 파일을 직접 받아야 합니다. 물리적인 전원 차단, 모든 장치에서의 실행과 원본 프로그램과의 서식 일치는 보장하지 않습니다.

The desktop UI tests used Chromium on Linux x64. Update inputs included a simulated prior build and controlled release responses. The target was the actual 5.1.3 release. Download hashes and reconstructed executable hashes were checked for all five packages. The optional hosted Windows integration test uses a disposable earlier program image, not personal data.
