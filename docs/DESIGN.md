# 초기 설계

Expo Router의 expo-router/entry가 src/app/_layout.tsx의 Slot에 현재 경로의 화면을 렌더링한다.
루트 경로 /는 src/app/index.tsx에 대응한다. Spring MVC의 URL 매핑처럼 파일 경로가 화면을 결정한다.
별도 헤더 없이 React Native의 View와 Text로 두 플랫폼에 동일한 문구를 표시한다.

TypeScript strict로 타입을 검사한다. 테스트는 라우트 자동 등록을 피하도록 tests에 분리하고 Jest와 jest-expo로 실행한다.
DB, 상태 관리 라이브러리, 외부 API, 백엔드, 앱 식별자와 EAS Build 프로필은 TBD다.
