# 바름글 5.2.9 검사 기록

2026년 12월 31일 · [운영체제별 자동 검사](https://github.com/JH-KIM2026/bareum-office/actions)

## 워키토키 WR–160 · 1.1

Linux Chromium의 가상 마이크와 메모리 중계 서버에서 검사했습니다. 실제 이용자 명단에 접속하거나 물리 무전기와 송수신하지 않았습니다.

- 기존에는 상대 없이 버튼을 눌렀을 때 마이크 요청이 없었습니다. 수정 후 혼자 입력 신호를 확인하는 동안 음성과 자막 전송, 그룹 발언권 요청이 모두 0회였습니다.
- 마우스, 터치, 스페이스바로 켜고 놓을 때 꺼지는지 확인했습니다. 권한 대기 중 해제, 창 전환, 포인터 이탈, 입력 장치 연결 종료 이벤트에서도 트랙이 중단됐습니다.
- 권한 차단, 장치 없음, 입력 장치 사용 중 오류를 각각 구분했습니다. 누름음과 해제음은 각각 약 92ms, 110ms이며 재생 신호의 시작과 끝, 최대 진폭을 검사했습니다.
- 44.1kHz 환경에서 16kHz 음성 수신, 1대1 교신, 3인 그룹의 양쪽 수신을 확인했습니다. 별도 48kHz 환경에서 비접속 입력 확인, 음소거, 대체 입력 처리와 창 닫힘을 검사했습니다.
- 배포 전 자동 검사 범위에는 실제 하드웨어 음질 평가와 Windows WebView2의 장치별 권한 창이 포함되지 않습니다.

## 잠금과 복구

Linux x64 무설치판과 배포용 웹 편집기에서 각각 임시 사용자로 다음 동작을 확인했습니다. 웹판은 별도 미리보기 구성이 없어 배포 자산과 동일한 보안 정책을 적용한 격리 브라우저로 검사했습니다.

- 새 계정에 이메일과 프로그램 암호를 등록하고 40자리 복구 인증번호를 복사했습니다. 빈 작업 공간에서는 폴더 암호를 요구하지 않았습니다.
- 첫 작업 저장 시 3자리 암호는 거부하고 0으로 시작하는 4자리 암호는 허용했습니다. 앱을 다시 연 뒤 프로그램 암호에 이어 폴더 암호까지 맞아야 편집기가 열렸습니다. 같은 실행 중에는 추가 입력 없이 파일을 저장했습니다.
- 자동저장본을 복구하고 보관한 파일 이름을 확인했습니다. Linux에서 보관 파일에 테스트 문구가 평문으로 남지 않았고 잠금 파일에는 이메일과 인증번호가 평문으로 남지 않았습니다.
- 잘못된 이메일과 잘못된 현재 암호를 거부했습니다. 복구 후 같은 프로그램 암호를 다시 설정하고 기존 작업을 불러왔습니다. 인증번호 교체 뒤 이전 번호가 거부됐습니다.
- 초기화 취소 후 자료가 유지됐습니다. 확인란과 지정 문구로 승인하자 내부 자료가 삭제되고 첫 설정으로 돌아갔습니다. 무설치판 work에 따로 넣어 둔 일반 파일은 유지됐습니다.
- Linux에서 5.2.7로 만든 시험용 자동저장본을 새 버전에서 열고 새 폴더 암호로 이전했습니다.

## 구버전 암호를 잊은 경우

5.2.7에서 만든 시험용 계정에 복구 인증번호가 없는 상태로 시작했습니다. Linux x64와 격리한 웹판 모두에서 새 등록을 취소하고 원래 화면으로 돌아온 뒤, 이전 암호 없이 별도 공간을 만들었습니다. 기존 문서는 나타나지 않았습니다. 다른 암호로 새 문서를 저장하고 재실행 후 자동저장본이 분리됐는지 확인했습니다. 새 공간을 초기화해도 기존 공간에 예전 암호로 다시 들어가 원래 문서를 열 수 있었습니다. 검사 코드는 qa/register529.py에 있습니다.

## 편집기와 업데이트

8개 도구의 메뉴를 162회 실행했습니다. 자동 검사 중 잡힌 예외는 0건입니다. Windows x64, macOS Apple Silicon과 Intel, Linux x64와 ARM64용 파일을 만들고 5.2.7에 업데이트를 적용해 재구성한 실행 파일을 각 배포 파일과 대조했습니다. 서버에서 제공할 파일도 조각을 합쳐 해시를 확인했습니다.

모든 운영체제의 실제 USB 이동과 전원 차단, 모든 문서 형식의 내용과 인쇄 결과, 외부 서비스 로그인은 이번 자동 검사의 범위에 포함되지 않습니다. 브라우저 사이트 데이터 삭제나 폴더 암호 분실로 사라진 자료는 프로그램 암호 복구로 되살릴 수 없습니다. 외부 저장 사본은 따로 관리하세요.

## Reproducing the checks

Use disposable folders and profiles. The reset test erases its own test workspace. See qa/work528.py, qa/migrate528.py, qa/rebuild529.py and build/folder_test.go in the source selection. The menu run exercised 162 actions on eight tools. Checks covered Linux x64 and an isolated Chromium session with the web assets and site policy. All five patches were reconstructed and compared to their target binaries. Physical USB transfers, real power failures and full fidelity across file types were outside this run. Earlier regression records in coverage.json describe previous runs. See work529 for this release.
