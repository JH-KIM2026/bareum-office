# 바름글 5.2.6 검사 기록

2026년 12월 30일 · [운영체제별 자동 검사](https://github.com/JH-KIM2026/bareum-office/actions)

## 시작 암호

- Linux x64 무설치판과 웹 빌드를 Chromium에서 각각 새 프로필로 열었습니다. 웹 빌드는 HTTPS 테스트 주소에서 배포 자산을 가로채 제공하고 같은 콘텐츠 보안 정책을 적용했습니다. 실제 사용자 자료와 암호는 사용하지 않았습니다.
- 13~128자와 영문 대소문자·숫자·특수문자 조건, 24자리 난수 생성, 암호 확인 불일치, 한영 전환을 확인했습니다. 자동저장 후 다시 열어 오입력을 거부하고, 현재 암호로 암호를 변경하고, 기존 자료를 복원한 뒤 새 암호로 다시 열었습니다.
- Go 검사에서 같은 암호에 다른 솔트가 부여됨을 확인했습니다. 5회 실패 뒤 대기, 재시작 시 대기 유지, 다른 경로에 복사한 잠금 자료 거부, 세션 도중 파일 누락 감지, 변조한 복구본 거부와 암호 변경 전후 복구본 바이트 보존을 검사했습니다.
- 물리적인 USB 복사 방지, 분실 암호 복원, 운영체제별 실물 USB 교체, 영구적인 보안 보증은 검증 범위에 포함되지 않습니다. 기존 복구본, 외부 사본, 내보낸 문서는 별도로 보호해야 합니다.

## 기존 동작과 배포 파일

- 메뉴 동작 162회에서 스크립트 오류 0건을 기록했습니다. 직접 열기와 끌어놓기 각 10건, 편집 권한과 저장 후 다시 열기, 빈 문서·공백·유휴 상태의 저장 생략과 같은 자동저장 파일 갱신, 바름셀의 입력값 보존, 수동 복구본을 검사했습니다.
- 8개 작업 화면의 배율 변경, 워키토키 연결 요청과 중계 모의 검사, 압축 문서와 매크로 처리, 검사기 응답 모의를 확인했습니다. 실제 악성코드 탐지 성적이나 모든 메뉴의 모든 조합을 보증하지 않습니다.
- 5.2.5에서 5종 변경 파일로 5.2.6을 재구성했습니다. 결과가 각 배포판의 실행 파일과 바이트 단위로 일치합니다. 서버의 배포 묶음과 전체 ZIP의 SHA-256 및 크기도 비교했습니다. Windows 및 macOS 실행 검사 결과는 상단 링크를 확인하세요.

## Test scope

Linux x64 portable and isolated web assets in Chromium. Checked password enrollment, language selection, generator, rejection, encrypted local recovery, password change and reopening. Go tests cover location checks, cooldown and integrity. The suite also exercised 162 menu actions, document open and drop routes, autosave and zoom. Five updates rebuilt the target binaries byte for byte from the 5.2.5 portable packages. No physical cross-computer USB test was performed. This is not a security certification.
