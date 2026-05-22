# mabinogi_peddler_next

마비노기 교역 NPC 상점 정보와 이동 경로를 확인하는 보부상 도우미입니다.

이 저장소는 기존 Create React App 기반 `mabinogi_peddler` 프로젝트를 Next.js App Router 기반으로 이식한 버전입니다.

## 주요 변경

- Create React App과 `react-scripts` 제거
- Next.js App Router 구조 추가
- `react-router-dom` 라우팅을 Next.js file-system routing과 `next/link`, `next/navigation`으로 변경
- GitHub Pages 정적 배포를 위해 `output: 'export'`와 `/mabinogi_peddler_next` base path 설정
- `public` 이미지 경로와 manifest metadata 정리
- React 19 / Next 16 타입 체크 기준으로 SVG ref 타입 오류 수정

## 실행

```bash
npm install
npm run dev
```

개발 서버는 base path를 사용하므로 다음 주소에서 확인합니다.

```text
http://localhost:3000/mabinogi_peddler_next
```

## 검증

```bash
npm run build
npm run lint
```

`npm run build`는 정적 export 결과를 `out` 디렉터리에 생성합니다.

## 환경 변수

클라이언트에서 Nexon API를 직접 호출하는 기존 구조를 유지했습니다. 공개 가능한 값만 아래 이름으로 설정하세요.

```text
NEXT_PUBLIC_NEXON_API_URL=
NEXT_PUBLIC_NEXON_API_KEY=
```

API 키를 숨겨야 한다면 정적 GitHub Pages 배포 대신 서버 런타임이 있는 배포 환경에서 API route 프록시로 분리해야 합니다.
