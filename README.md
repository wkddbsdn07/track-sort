# TrackSort

휴대폰/PC용 정적 웹앱. 개인별 계정·서버 DB·쿠키·localStorage·sessionStorage 없이 동작합니다. 입력, 목록, OAuth 토큰은 탭 메모리에만 존재합니다. 일반 웹 호스팅 업체와 Google 자체 로그 및 Google 계정에 실제 추가한 곡은 별개입니다.

## 빠른 실행
- `index.html` 파일을 브라우저로 열면 로그인 없는 분류 체험이 가능합니다.
- 곡명과 가수에 `| 분위기, 장르`를 붙이면 오프라인 키워드 분류가 더 정확해집니다. 예: `곡명 - 가수 | 밴드`.
- 실제 YouTube 연동은 아래 배포 설정이 필요합니다.

## 공개 배포
1. Google Cloud 콘솔에서 프로젝트를 만들고 YouTube Data API v3를 활성화합니다.
2. Google Auth Platform에서 OAuth 동의 화면, 외부 사용자 설정, 앱 이름, 지원 이메일, 개인정보처리방침 URL 등을 구성합니다. 테스트 상태라면 허용된 테스트 계정만 연결 가능합니다.
3. 웹 애플리케이션 유형의 OAuth 클라이언트 ID를 만들고 배포 도메인의 HTTPS origin (예: `https://your-domain.example`, 또는 로컬 테스트 `http://localhost:8000`)을 승인된 JavaScript 원본에 등록합니다.
4. `index.html`의 `PUBLIC_CLIENT_ID`에 공개 클라이언트 ID만 입력합니다. client secret이나 개인 로그인 토큰은 절대 포함하지 않습니다.
5. `index.html`을 HTTPS 정적 호스팅에 배포합니다. 사이트는 쿠키/분석 스크립트 없는 호스팅 설정을 권장합니다. 파일을 직접 열면 OAuth는 작동하지 않습니다. 로컬 테스트: `python3 -m http.server 8000`.
6. 공개 운영 전 Google OAuth 검증 요구사항, YouTube API 서비스 약관 및 개발자 정책을 확인하고 필요한 검증 절차를 완료합니다. 앱 내 개인정보 안내를 배포 운영자 연락처/공개 개인정보처리방침으로 보완합니다. 프로젝트 전체 API 할당량은 여러 사용자에게 공유됩니다.

## 사용
Google 연결 → 기존 재생목록 수록곡 읽기 → 좋아하는 곡 입력 (한 줄에 하나) → 자동 분류 → 검색된 곡 및 재생목록 확인 → 추가. 같은 영상 ID는 제외합니다. 같은 노래의 서로 다른 영상은 중복으로 간주하지 않습니다. 삭제·이동 기능은 없습니다. 연결 해제는 앱 메모리를 지우고 Google 권한 철회를 요청합니다.

분류는 재생목록 제목/키워드, 사용자가 입력한 장르, 기존 수록곡 제목 및 업로더의 일치 정도를 사용합니다. 실제 음원을 분석하거나 AI 장르 분석을 하는 것은 아닙니다. 불확실하면 직접 선택하도록 합니다. 음악 카테고리 검색에 포함되지 않은 영상은 검색 결과가 누락될 수 있습니다. 공개 Google OAuth ID는 기본 제공하지 않으며 실제 계정 연결은 별도로 구성해야 합니다.

## 공식 문서
- https://developers.google.com/identity/oauth2/web/guides/use-token-model
- https://developers.google.com/identity/oauth2/web/guides/get-google-api-clientid
- https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/insert
- https://developers.google.com/youtube/data/determine_quota_cost
