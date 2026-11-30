# TrackSort

일반 사용자는 공개 또는 일부 공개 YouTube/YouTube Music 재생목록 공유 링크만 입력합니다. 곡명·채널명과 입력한 취향 키워드를 비교하여 정렬합니다. 음원 분석이나 AI 장르 판정, 외부 신곡 검색은 하지 않습니다. 최대 200개 항목, 동일 영상 ID 중복 제외, 자동 믹스/비공개 목록 미지원.

## 운영자 최초 설정 (Vercel)
- Google Cloud에서 YouTube Data API v3 활성화.
- Vercel 프로젝트 Settings > Environment Variables에 `YOUTUBE_API_KEY` (서버 전용, YouTube Data API로 API 제한) 등록. 클라이언트 코드 또는 GitHub에 키를 넣지 않음.
- Google Auth Platform에서 웹 앱 OAuth 클라이언트 생성, 사용 중인 정상 HTTPS 사이트 origin을 승인된 JavaScript 원본에 등록. Vercel 환경변수 `GOOGLE_CLIENT_ID`에 공개 클라이언트 ID 설정. Client secret 불필요.
- 운영자만 설정하며 사용자에게 키 입력을 요구하지 않음. OAuth 동의 화면 및 외부 사용자 공개/검증은 Google 요구사항에 따름. 미설정 상태에서는 예시 데이터 체험 가능.
- 환경변수 설정 후 기존 프로젝트를 재배포. 공개 운영 시 API 할당량 모니터링과 요청 제한 정책을 설정할 것.

## 사용
링크 붙여넣기 → 불러오기 → 취향 입력 → 정렬 → 복사 또는 새 비공개 YouTube 목록에 저장. 저장 시에만 Google 권한 동의. 선택한 곡을 정렬 순서대로 새 목록에 추가하며 원본은 수정하지 않음. 중간 실패 시 생성된 목록은 일부만 저장될 수 있음.

## 개인정보
서버 DB, 회원가입, 자체 쿠키/분석, localStorage/sessionStorage 없음. 공개 목록 읽기에는 ID만 서버에 전달하며 취향과 Google 토큰은 탭 메모리에만 존재. 토큰은 직접 Google API 호출에 사용 후 철회 요청. 호스팅 및 Google 자체 로그와 저장한 YouTube 목록은 별개. API 응답에 no-store 적용. 운영자 연락처 및 필요한 공개 개인정보처리방침과 약관을 구성할 것.
