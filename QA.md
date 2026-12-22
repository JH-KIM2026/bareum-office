# 바름글 5.1.1 배포 검사

2026년 12월 22일 · Linux x64 · Chromium · 시험용 문서

| 항목 | 이번에 확인한 범위 |
|---|---|
| 이름과 메뉴 | 한국어·영어 탭 이름과 버튼 영역을 대조했습니다. 웹 미리보기에서 한국어 탭과 자동저장 표시를 확인했습니다. |
| 명령 찾기 | 8개 탭의 161종을 한 차례 점검했습니다. 녹화 일시 정지와 재개는 같은 명령을 사용해 162회 호출했습니다. 처리되지 않은 예외가 기록되지 않았습니다. |
| 숫자 연동 | 바름글에 추가한 67298이 바름셀 A3에 반영됐고 재연동 후에도 유지되었습니다. A2를 472310으로 변경했을 때 문서 본문에서 같은 값을 확인했습니다. |
| 저장과 복구 | 한 작업의 8개 탭을 새 프로세스에서 다시 열었습니다. 문서 본문·첫 시트·첫 슬라이드·서식문서의 XML, 세 이미지의 PNG, PDF 첫 페이지 글자를 비교했습니다. 비교한 데이터가 모두 일치했습니다. |
| 무설치판 | 5개 ZIP에서 내부 파일의 SHA-256, 실행 파일의 시스템·CPU 형식, 공통 편집기 일치를 확인했습니다. |
| 다운로드 | 로컬 서버 함수에서 이용 조건 동의가 없거나 잘못된 요청을 거부하는지 확인하고, 다섯 가지 결과 파일의 크기와 SHA-256을 검증했습니다. |

[세부 실행 목록](coverage.json) · [플랫폼별 해시](SHA256SUMS.txt)

명령 실행에는 사전 조건이 충족되지 않아 안내가 표시되는 경우가 포함됩니다. 모든 출력값과 원제조사 앱에서의 서식 재현을 검증하지는 않았습니다. Windows, macOS, Linux ARM64는 파일 및 패키지 검사를 했습니다. 실제 실행 시험은 Linux x64에서 했습니다. 정전 직전 데이터와 중단된 녹화의 전체 재생은 보장되지 않습니다.

## Test scope

The portable build was exercised on Linux x64 with Chromium. The command checks include precondition messages. The eight-tab comparison covered selected XML parts, three rendered images and first-page PDF text. Windows, macOS and Linux ARM64 received package and binary-format checks. Native execution on those platforms, physical power loss and complete document fidelity are outside this run.

The source archive contains the launcher's Go tests and selected browser scripts. Run browser checks on a disposable copy with temporary data. The official ZIP archives contain the editor resources. The repository does not include every upstream build input.

