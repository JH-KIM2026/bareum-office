# Bareum 5.1 · 배포 전 검사

검사 대상은 [versions.json](versions.json)에 기록된 로컬 저장판입니다. 시험용 문서와 임시 브라우저 프로필을 사용했습니다. [실행 항목](coverage.json)에서 명령과 메뉴별 기록을 볼 수 있습니다.

| 검사 | 확인한 결과 |
| --- | --- |
| 기능 찾기 | 8개 탭의 명령 161개를 모두 호출했습니다. 녹화 일시 정지와 재개를 포함해 162회 실행했고 처리되지 않은 예외는 없었습니다. |
| 바름한글 상단 메뉴 | 일반 문서에서 171개 항목을 실행했습니다. 처음에 비활성 상태였던 36개는 글자·그림·표 선택, 복사, 실행 취소 등 필요한 조건을 갖추고 실행했습니다. 같은 명령을 사용하는 여러 양식이 포함됩니다. |
| 추가 조작 | PRESEN의 슬라이드 우클릭, 사진 편집, 그림판, PDF, 저장, 제작 도구 등 48개 동작을 확인했습니다. |
| 통합셀 | 100%, 125%, 150% 배율에서 행과 열 전체를 각각 선택했습니다. 가로·세로 스크롤바를 12회씩 촬영해 비교했습니다. 선택 후 스크롤바 픽셀 변화, 스크롤 위치 변경, 영역 크기 변화는 관찰되지 않았습니다. 휠과 두 방향의 스크롤바 드래그도 확인했습니다. |
| 미리보기 | 8개 탭에서 시험 문서나 이미지를 열고 인쇄할 쪽을 준비했습니다. 두 쪽 문서의 쪽 이동, 현재 편집 내용, 선택 영역, 방향, 여백, 잘못된 범위 입력, 녹화 영상 재생, 한국어·영어 전환을 확인했습니다. |
| 저장·다시 열기 | 그림 설명 8개 위치와 삭제를 실행하고 HWPX 내부 기록을 점검했습니다. 아래쪽 설명을 넣은 그림과 크기를 조정한 표를 각각 저장하고 다시 열었습니다. 두 문서의 인쇄 화면을 브라우저에서 PDF로 변환하고 쪽 수와 이미지 포함 여부를 확인했습니다. |
| 연동과 보존 | 숫자 추가, 앞자리 0, 수식처럼 보이는 글자, 연결된 값의 변경, 수동 재연동, 작업 묶음 재열기 및 인접 셀 보호를 확인했습니다. 로컬 저장 시 파일 선택창을 시험용 저장소로 대체하고 실제 다운로드 경로도 확인했습니다. |
| 배포 파일 | 웹과 무설치판 5종의 공통 편집기 내용을 비교했습니다. 각 ZIP의 무결성 및 다운로드 조각 재조립 후 크기와 SHA-256을 검증했습니다. 서버 코드에서 잘못된 동의 정보와 타 사이트의 요청을 거절하고, 올바른 동의로 5종의 정보를 반환하는지 확인했습니다. |

이 수치는 메뉴 항목을 호출한 범위입니다. 중복 명령과 대화상자가 포함됩니다. 메뉴 검사는 대화상자를 열고 닫거나 적용 조건이 충족되지 않았을 때 안내가 나오는 경우도 포함합니다. 모든 설정 조합, 모든 문서의 편집 결과, 다른 제품의 전체 기능과의 일치 여부를 보증하지 않습니다.

실행 환경은 Linux x64와 Chromium입니다. 화면 공유와 녹화에는 시험용 영상 스트림을 사용했습니다. 실제 Windows·macOS·ARM 기기, 외부 편집기의 모든 버전, 실제 인쇄 장치와 시스템 권한 창은 확인하지 않았습니다. 배율 시험은 해당 브라우저에서의 결과입니다. 큰 시트는 작은 범위를 선택하고 한 번에 50쪽 이하로 인쇄하세요. 구형 문서 변환에는 무설치판과 지원되는 변환 프로그램이 필요할 수 있습니다. 중요한 원본을 별도로 보관하세요.

## Reproducing the browser checks

The command picker exposed 161 commands across eight tabs. The document menu exposed 207 entries, including templates and 36 actions that required additional context. There were 48 further panel and context actions. These are activation checks with overlap. They cover dialog opening and expected guard messages as well as edits. They do not establish complete feature or layout parity with other editors.

The tests ran on Linux x64 with Chromium. Display capture used a synthetic stream. Native Windows and macOS applications, ARM devices, physical printers and all combinations of settings were outside the test. Checksums are in [SHA256SUMS.txt](SHA256SUMS.txt). The archive tests used the server code and output files before publication.

Use a disposable folder with the Linux x64 portable executable, Python 3.12 and the DejaVu Sans font. Set `BAREUM_EXECUTABLE` to the absolute path of the extracted executable. Optionally set `CHROMIUM_PATH` to a Chromium executable. Extract [the source and checks](Bareum_5.1_Editor_and_QA.zip) and run the following from the extracted folder.

```sh
python -m pip install -r qa/requirements.txt
python -m playwright install chromium
python qa/menus51.py
python qa/advanced51.py
python qa/advanced51.py extras
python qa/context51.py
python qa/remaining51.py
python qa/persist51.py
python qa/preview51.py
for scale in 1 1.25 1.5
do
  DPR="$scale" python qa/rails51.py
done
```

The checks create temporary browser profiles and write their own sample documents and screenshots. The separate `qa/verify51.mjs` check takes the path of the built Site distribution and requires Node.js. The Site build is maintained separately from this public distribution repository.

