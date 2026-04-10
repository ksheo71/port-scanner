# Task 01: 프로젝트 스캐폴딩

## 상태
✅ 완료

## 설명
Electron 앱의 기본 골격을 생성한다.

## 생성 파일
- `apps/port-scanner/package.json`
- `apps/port-scanner/main.js`
- `apps/port-scanner/preload.js`
- `apps/port-scanner/index.html`
- `apps/port-scanner/renderer.js`
- `docs/tasks/dashboard.md`

## 완료 조건
- `npm install` 성공
- Electron 창이 열리고 "Loading..." 표시

## 관련 요구사항
- NFR-01 (Windows 플랫폼)

## 참고
- Electron 4.0.1 사용 (사내 Nexus 레지스트리 제약)
- nodeIntegration: true, contextIsolation: false (Electron 4.x 호환)
