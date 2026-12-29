# alarmApp

개인용 iOS 우선 모바일 앱이다. Android도 고려한다. 현재는 초기화 완료 문구만 표시하며 실제 기능은 TBD다.

React Native와 Expo SDK 58, Expo Router, TypeScript strict를 사용한다. npm으로 의존성을 관리하고 Jest로 테스트한다.
최종 빌드는 EAS Build를 사용할 예정이다. 현재 계정 연결이나 배포 설정은 필요 없다.

## Windows에서 시작하기

Git과 Node.js 24 LTS(npm 포함)를 설치한다. 저장소가 비어 있으면 먼저 초기화 커밋이 공유되어야 한다.
작업 브랜치가 GitHub에 올라온 뒤 PowerShell에서 아래 명령을 실행한다. 병합 후에는 브랜치 이름을 main으로 바꾼다.

```powershell
git clone -b chore/expo-init https://github.com/KimSeongHun0627/alarmApp.git
cd alarmApp
npm.cmd ci
npm.cmd start
```

이미 파일을 받았다면 package.json이 있는 폴더에서 npm.cmd ci부터 실행한다.
npm ci는 package-lock.json에 기록된 버전으로 설치한다. npm start는 Metro 개발 서버를 실행한다.
종료는 Ctrl+C를 사용한다.

## iPhone에서 확인하기

1. App Store에서 Expo Go를 설치하거나 업데이트하고 SDK 58 지원 여부를 확인한다.
2. Windows PC와 iPhone을 같은 신뢰할 수 있는 Wi-Fi에 연결한다.
3. iPhone 카메라로 터미널의 QR 코드를 스캔하고 Expo Go에서 연다.
4. 필요하면 Expo Go의 로컬 네트워크 접근을 허용한다. 화면 중앙에 “프로젝트 초기화가 완료되었습니다.”만 보이면 정상이다.

연결되지 않으면 Windows 방화벽의 개인 네트워크에서 Node.js 허용 여부와 공유기의 기기 간 통신 설정을 확인한다.
SDK 호환 오류는 Expo Go의 지원 버전과 프로젝트 버전을 대조한다. 클라우드의 localhost 주소는 iPhone에서 직접 사용할 수 없다.

## 검증

프로젝트 루트에서 실행한다. PowerShell에서 npm 실행이 차단되면 npm.cmd를 사용한다.

| 명령                     | 용도                         |
| ------------------------ | ---------------------------- |
| npm run typecheck        | 컴파일 결과물 없이 타입 검사 |
| npm run lint             | ESLint 정적 분석             |
| npm run format:check     | Prettier 서식 검사           |
| npm run format           | 서식 자동 수정               |
| npm test                 | Jest 화면 테스트             |
| npx expo install --check | Expo 의존성 호환성 확인      |

요구사항, 설계, 진행 상황, 변경 이력은 docs에서 관리한다.

클라우드에서 Expo API 접근이 제한된 경우 설치 후 `npm start -- --offline`으로 Metro를 실행할 수 있다.
온라인 호환성 검사는 api.expo.dev 접근이 필요하다. 로컬 번들 생성만으로 실제 기기 동작을 보장할 수 없다.
